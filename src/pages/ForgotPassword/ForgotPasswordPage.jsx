import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import {
  auth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "../../../firebaseConfig";
import OtpInput from "@/components/OtpInput";
import { showToast } from "@/libs/toast-utilis";
import { forgotPasswordRequest, getUserByUsername } from "@/services/layout";
import { useDomainConfig } from "@/Context/DomainProvider";
const STORAGE_URL = import.meta.env.VITE_API_STORAGE;
const ForgotPasswordPage = () => {
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [isReset, setIsReset] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [isVerify, setIsVerify] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [timer, setTimer] = useState(30);
  const [user, setUser] = useState(null);
  const [resendDisabled, setResendDisabled] = useState(true);

  const config = useDomainConfig();
  const navigate = useNavigate();

  const setupRecaptcha = () => {
    if (typeof window !== "undefined" && !window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "invisible",
          callback: () => {},
          "expired-callback": () => {
            showToast.error("Recaptcha expired. Please try again.");
          },
        }
      );
    }
  };

  useEffect(() => {
    let interval;
    if (otpSent && timer > 0) {
      interval = setInterval(() => setTimer((t) => t - 1), 1000);
    } else if (timer === 0) {
      setResendDisabled(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [otpSent, timer]);

  const formik = useFormik({
    initialValues: {
      username: "",
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object({
      username: Yup.string().required("username is required"),
      newPassword: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("New password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("newPassword")], "Passwords must match")
        .required("Confirm your password"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      if (!isVerify) {
        showToast.error("Please verify your account first");
        return;
      }
      try {
        const payload = {
          password: values.newPassword,
        };
        await forgotPasswordRequest(payload, user?._id);
        showToast.success("Password updated successfully!");
        setUser(null);
        navigate("/login");
      } catch (err) {
        console.error(err);
        showToast.error("Failed to update password");
      } finally {
        setSubmitting(false);
      }
    },
  });

  // --- Send OTP ---
  const handleSendOtp = async () => {
    if (!formik.values.username) {
      showToast.error("Please enter username!");
      return;
    }
    try {
      const user = await getUserByUsername(formik.values.username);
      setUser(user);
      setupRecaptcha();
      const phoneNumber = `+${user.phone}`;
      const appVerifier = window.recaptchaVerifier;
      const confirmation = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        appVerifier
      );
      setConfirmationResult(confirmation);
      setOtpSent(true);
      setIsReset(false);
      setTimer(30);
      setResendDisabled(true);
      showToast.success("OTP sent successfully!");
    } catch (error) {
      setIsReset(true);
      showToast.error(error?.message ?? "Failed to send OTP. Try again.");
    }
  };

  // --- Verify OTP ---
  const handleVerifyOtp = async (otp) => {
    if (!confirmationResult) {
      showToast.error("Please send OTP first!");
      return;
    }
    setVerifying(true);
    try {
      const result = await confirmationResult.confirm(otp);
      const user = result.user;
      setIsVerify(true);
      showToast.success("Phone number verified successfully!");
    } catch (error) {
      console.error(error);
      setIsReset(true);
      showToast.error("Invalid OTP");
    } finally {
      setVerifying(false);
    }
  };

  const handleResendOtp = () => {
    handleSendOtp();
  };

  return (
    <div className="wrapper">
      <div className="login-page">
        <div className="login-box">
          {/* Logo */}
          <div className="logo-login text-center mb-3">
            {config?.login_logo && (
              <img
                src={`${STORAGE_URL}${config.login_logo}`}
                alt="Logo"
                width={200}
                height={80}
              />
            )}
          </div>

          <div className="login-form mt-4">
            <h4 className="text-center login-title">
              Forgot Password <i className="fas fa-key"></i>
            </h4>

            <form onSubmit={formik.handleSubmit}>
              {/* Phone Input */}
              <div className="mb-4 input-group position-relative">
                <input
                  name="username"
                  type="text"
                  className={`form-control ${
                    formik.touched.username && formik.errors.username
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="Username"
                  {...formik.getFieldProps("username")}
                />
                <span className="input-group-text">
                  <i className="fas fa-key"></i>
                </span>
                {formik.touched.username && formik.errors.username && (
                  <div className="invalid-feedback text-start">
                    {formik.errors.username}
                  </div>
                )}
              </div>
              {/* <PhoneInput
                  country={"in"}
                  value={formik.values.phone}
                  onChange={(value) => formik.setFieldValue("phone", value)}
                  inputClass="form-control"
                />
                {formik.touched.phone && formik.errors.phone && (
                  <div className="invalid-feedback d-block">
                    {formik.errors.phone}
                  </div>
                )} */}
              {/* <button
                type="button"
                className="btn btn-sm btn-success mt-2"
                onClick={handleSendOtp}
                disabled={otpSent && resendDisabled}
              >
                {otpSent ? "OTP Sent" : "Verify Number"}
              </button> */}

              {/* OTP Box */}
              {!isVerify && otpSent && (
                <div className="otp-box">
                  <span className="d-block text-center">Enter OTP</span>
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    <OtpInput
                      length={6}
                      onComplete={(code) => {
                        setOtp(code);
                        setIsReset(false);
                        if (otp?.length === 6) {
                          handleVerifyOtp(otp);
                        }
                      }}
                      isReset={isReset}
                    />
                  </div>
                  {resendDisabled && (
                    <span className="timer-countdown mt-1">
                      Resend OTP in (
                      {String(Math.floor(timer / 60)).padStart(2, "0")}:
                      {String(timer % 60).padStart(2, "0")})
                    </span>
                  )}

                  {!resendDisabled && (
                    <button
                      type="button"
                      className="btn btn-sm btn-success mt-1"
                      onClick={handleResendOtp}
                      disabled={resendDisabled}
                    >
                      Resend OTP{" "}
                      <span className="resend-msg">
                        (Attempt resend otp only once)
                      </span>
                    </button>
                  )}
                  {/* <button
                    type="button"
                    className="btn btn-sm btn-success mt-2"
                    onClick={handleVerifyOtp}
                    disabled={verifying}
                  >
                    {verifying ? "Verifying..." : "Verify OTP"}
                  </button> */}

                  {/* <button
                    type="button"
                    className="btn btn-sm btn-secondary mt-1"
                    onClick={handleResendOtp}
                    disabled={resendDisabled}
                  >
                    Resend OTP{" "}
                    {resendDisabled && (
                      <span className="resend-msg">
                        ({String(Math.floor(timer / 60)).padStart(2, "0")}:
                        {String(timer % 60).padStart(2, "0")})
                      </span>
                    )}
                  </button> */}
                </div>
              )}

              {/* Password fields after OTP verification */}
              {isVerify && (
                <>
                  <div className="mb-4 input-group position-relative">
                    <input
                      type="password"
                      name="newPassword"
                      placeholder="New Password"
                      className={`form-control ${
                        formik.touched.newPassword && formik.errors.newPassword
                          ? "is-invalid"
                          : ""
                      }`}
                      {...formik.getFieldProps("newPassword")}
                    />
                    <span className="input-group-text">
                      <i className="fas fa-lock"></i>
                    </span>
                    {formik.touched.newPassword &&
                      formik.errors.newPassword && (
                        <div className="invalid-feedback text-start">
                          {formik.errors.newPassword}
                        </div>
                      )}
                  </div>

                  <div className="mb-4 input-group position-relative">
                    <input
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      className={`form-control ${
                        formik.touched.confirmPassword &&
                        formik.errors.confirmPassword
                          ? "is-invalid"
                          : ""
                      }`}
                      {...formik.getFieldProps("confirmPassword")}
                    />
                    <span className="input-group-text">
                      <i className="fas fa-lock"></i>
                    </span>
                    {formik.touched.confirmPassword &&
                      formik.errors.confirmPassword && (
                        <div className="invalid-feedback text-start">
                          {formik.errors.confirmPassword}
                        </div>
                      )}
                  </div>
                </>
              )}

              {/* Submit */}
              {isVerify ? (
                <div className="d-grid mt-3">
                  <button
                    type="submit"
                    className="btn btn-primary btn-block"
                    disabled={!isVerify || formik.isSubmitting}
                  >
                    {formik.isSubmitting ? "Updating..." : "Update Password"}
                    <i className="fas fa-sign-in-alt float-end mt-1"></i>
                  </button>
                </div>
              ) : (
                <div className="d-grid mt-3">
                  <button
                    type="button"
                    className="btn btn-primary btn-block"
                    onClick={handleSendOtp}
                    disabled={otpSent && resendDisabled}
                  >
                    {otpSent ? "OTP Sent" : "Verify Username"}
                    <i className="fas fa-sign-in-alt float-end mt-1"></i>
                  </button>
                </div>
              )}

              <div className="mt-3 text-center">
                <Link to="/login">Back to Login</Link>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div id="recaptcha-container"></div>
    </div>
  );
};

export default ForgotPasswordPage;
