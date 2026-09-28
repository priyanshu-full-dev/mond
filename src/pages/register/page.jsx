import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import "./register.css";
import {
  auth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "../../../firebaseConfig";
import OtpInput from "@/components/OtpInput";
import { showToast } from "@/libs/toast-utilis";
import { create } from "@/services/layout";
import { useDomainConfig } from "@/Context/DomainProvider";
const STORAGE_URL = import.meta.env.VITE_API_STORAGE;
const RegisterPage = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [isReset, setIsReset] = useState(false);
  const [confirmationResult, setConfirmationResult] = useState(null);
  const [isVerify, setIsVerify] = useState(false);
  const config = useDomainConfig();
  const [verifying, setVerifying] = useState(false);
  const [timer, setTimer] = useState(30);
  const [resendDisabled, setResendDisabled] = useState(true);
  const route = useNavigate();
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
      password: "",
      confirmPassword: "",
      phone: "",
    },
    validationSchema: Yup.object({
      username: Yup.string()
        .min(3, "Must be at least 3 characters")
        .required("Username is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords must match")
        .required("Confirm your password"),
      phone: Yup.string().required("Phone number is required"),
    }),
    onSubmit: async (values, { resetForm, setSubmitting }) => {
      if (!isVerify) {
        showToast.error("Please verify your phone number first");
        return;
      }

      try {
        const payload = {
          username: values.username,
          password: values.password,
          phone: values.phone,
        };
        await create(payload);
        await route("/login");
        showToast.success("Registration successful!");
      } catch (error) {
        console.error(error);
        resetForm();
        setVerifying(false);
        setOtpSent(false);
        setIsVerify(false);
        showToast.error(error?.message ?? "Registration failed");
      } finally {
        setSubmitting(false);
      }
    },
  });
  const handleSendOtp = async () => {
    if (!formik.values.username) {
      showToast.error("Enter Username!");
      return;
    }

    if (!formik.values.phone) {
      showToast.error("Please enter phone number first!");
      return;
    }
    setupRecaptcha();
    const phoneNumber = `+${formik.values.phone}`;
    setIsLoading(true);
    try {
      const appVerifier = window.recaptchaVerifier;
      const confirmation = await signInWithPhoneNumber(
        auth,
        phoneNumber,
        appVerifier
      );
      setConfirmationResult(confirmation);
      setOtpSent(true);
      setIsReset(false);
      showToast.success("OTP sent successfully!");
      setIsLoading(false);
    } catch (error) {
      console.error(error);
      setIsReset(true);
      showToast.error("Failed to send OTP. Try again.");
      setIsLoading(false);
    }
  };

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
      showToast.success("OTP Verified successfully!");
      setVerifying(false);
      setIsReset(false);
    } catch (error) {
      console.error(error);
      setIsReset(true);
      showToast.error("Invalid OTP");
      setVerifying(false);
    }
  };
  // OTP Handlers
  // const handleSendOtp = () => {
  //   if (!formik.values.phone) {
  //     alert("Please enter phone number first!");
  //     return;
  //   }
  //   setOtpSent(true);
  //   setResendDisabled(true);
  //   setTimer(30);
  // };

  const handleResendOtp = () => {
    setTimer(30);
    setResendDisabled(true);
    setIsReset(true);
  };

  return (
    <div className="wrapper">
      <div className="login-page">
        <div className="login-box">
          {/* Logo */}
          <div className="logo-login">
            {config?.login_logo && (
              <Link href="/">
                <img
                  src={`${STORAGE_URL}${config.login_logo}`}
                  alt="Logo"
                  width={200}
                  height={80}
                />
              </Link>
            )}
          </div>

          {/* Form */}
          <div className="login-form mt-4">
            <h4 className="text-center login-title">
              Register <i className="fas fa-hand-point-down"></i>
            </h4>

            <form onSubmit={formik.handleSubmit}>
              {/* WhatsApp Box */}
              {config?.socialLinks?.whatsapp && (
                <div className="whatsapp-box">
                  <div>
                    <span>Register as New User</span>
                    <h4>Get your instant ID from WhatsApp</h4>
                  </div>
                  <a
                    href={config?.socialLinks?.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="create-whatsapp-link"
                  >
                    <div className="whatsapp-icon">
                      <i className="fab fa-whatsapp"></i>
                    </div>
                    <div className="click-here">click here</div>
                  </a>
                </div>
              )}

              <div className="create-account-seperator">OR</div>

              {/* Username */}
              <div className="mb-4 input-group position-relative username-text">
                <input
                  name="username"
                  type="text"
                  className={`form-control ${
                    formik.touched.username && formik.errors.username
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="Username"
                  autoComplete="new-username"
                  {...formik.getFieldProps("username")}
                />
                <span className="input-group-text">
                  <i className="fas fa-user"></i>
                </span>
                {formik.touched.username && formik.errors.username && (
                  <div className="invalid-feedback text-start">
                    {formik.errors.username}
                  </div>
                )}
              </div>

              {/* Password */}
              <div className="mb-4 input-group position-relative">
                <input
                  name="password"
                  type="password"
                  className={`form-control ${
                    formik.touched.password && formik.errors.password
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="Password"
                  autoComplete="new-create-password"
                  {...formik.getFieldProps("password")}
                />
                <span className="input-group-text">
                  <i className="fas fa-key"></i>
                </span>
                {formik.touched.password && formik.errors.password && (
                  <div className="invalid-feedback text-start">
                    {formik.errors.password}
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="mb-4 input-group position-relative">
                <input
                  name="confirmPassword"
                  type="password"
                  className={`form-control ${
                    formik.touched.confirmPassword &&
                    formik.errors.confirmPassword
                      ? "is-invalid"
                      : ""
                  }`}
                  placeholder="Confirm Password"
                  {...formik.getFieldProps("confirmPassword")}
                />
                <span className="input-group-text">
                  <i className="fas fa-key"></i>
                </span>
                {formik.touched.confirmPassword &&
                  formik.errors.confirmPassword && (
                    <div className="invalid-feedback text-start">
                      {formik.errors.confirmPassword}
                    </div>
                  )}
              </div>

              {/* Phone Input */}
              <div
                className={`mb-4 input-group position-relative phonenumber-text ${
                  otpSent ? "full-phonenumber-text" : ""
                }`}
              >
                <PhoneInput
                  country={"in"}
                  value={formik.values.phone}
                  onChange={(value) => formik.setFieldValue("phone", value)}
                  inputClass="form-control"
                />
                <span className="input-group-text">
                  <i className="fas fa-phone"></i>
                </span>
                {!otpSent && (
                  <button
                    type="button"
                    className="btn btn-sm btn-success"
                    onClick={handleSendOtp}
                    disabled={otpSent || isLoading}
                  >
                    {isLoading ? (
                      <>
                        <i
                          className="fas fa-spinner fa-spin"
                          aria-hidden="true"
                        />{" "}
                        Verifying...
                      </>
                    ) : otpSent ? (
                      "OTP Sent"
                    ) : (
                      "Verify Number"
                    )}
                  </button>
                )}

                {formik.touched.phone && formik.errors.phone && (
                  <div className="invalid-feedback d-block w-100">
                    {formik.errors.phone}
                  </div>
                )}
              </div>

              {/* OTP Box */}
              {!isVerify && otpSent && (
                <div className="otp-box">
                  <span className="d-block text-center">Enter OTP</span>
                  <div style={{ display: "flex", justifyContent: "center" }}>
                    {/* {otp.map((digit, index) => (
                      <input
                        key={index}
                        type="tel"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleOtpChange(e.target.value, index)}
                        style={{
                          width: "2em",
                          textAlign: "center",
                          margin: "0 3px",
                          fontSize: "1.2rem",
                        }}
                      />
                    ))} */}
                    <OtpInput
                      length={6}
                      onComplete={(otp) => {
                        setIsReset(false);
                        setOtp(otp);
                        if (otp?.length === 6) {
                          handleVerifyOtp(otp);
                        }
                      }}
                      isReset={isReset}
                    />
                  </div>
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
                </div>
              )}

              {/* Submit */}
              <div className="d-grid mt-3">
                <button
                  type="submit"
                  className="btn btn-primary btn-block"
                  disabled={!isVerify || formik.isSubmitting}
                >
                  {formik.isSubmitting ? "Submitting... " : "Register "}
                  {formik.isSubmitting && (
                    <i className="fas fa-spinner fa-spin" />
                  )}
                  <i className="fas fa-sign-in-alt float-end mt-1"></i>
                </button>
              </div>

              {/* Login Link */}
              <div className="mt-3 mb-1 text-center">
                <b>Already have User?</b>
                <Link className="ms-1" to="/login">
                  <b>Login here</b>
                </Link>
              </div>

              {/* Terms */}
              <small className="recaptchaTerms mt-1 text-center d-block">
                This site is protected by reCAPTCHA and the Google{" "}
                <a href="https://policies.google.com/privacy">Privacy Policy</a>{" "}
                and{" "}
                <a href="https://policies.google.com/terms">Terms of Service</a>{" "}
                apply.
              </small>
            </form>
          </div>
        </div>
      </div>
      <div id="recaptcha-container"></div>
    </div>
  );
};

export default RegisterPage;
