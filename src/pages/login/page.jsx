import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./login.css";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { demoLogin, login } from "@/services/layout";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/Context/UserProvider";
import { useDomainConfig } from "@/Context/DomainProvider";
import { encryptPayload, getEnv } from "@/libs/crypto";
import { getWhatsAppNumber, LOCALSTORAGE_KEY } from "@/libs/utils";
import { showToast } from "@/libs/toast-utilis";
import ChangePasswordModal from "@/components/ChangePasswordModal";

const STORAGE_URL = getEnv("VITE_API_STORAGE");
const validationSchema = Yup.object({
  username: Yup.string().trim().required("Username is required"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const SecureSslBadge = () => (
  <div className="mob-ssl-badge">
    <svg
      width="34"
      height="38"
      viewBox="0 0 34 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="mob-ssl-shield"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sslShieldGrad" x1="0" y1="0" x2="0" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94e34b" />
          <stop offset="55%" stopColor="#5ec72d" />
          <stop offset="100%" stopColor="#3aa318" />
        </linearGradient>
      </defs>
      <path
        d="M17 1.5L2.5 7.2V17.4C2.5 26.2 8.7 34 17 36.5C25.3 34 31.5 26.2 31.5 17.4V7.2L17 1.5Z"
        fill="url(#sslShieldGrad)"
        stroke="#e8ffd8"
        strokeWidth="1.5"
      />
      <path
        d="M10.5 18.8L15 23.3L23.8 14"
        stroke="#ffffff"
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    <div className="mob-ssl-ribbon">
      <div className="mob-ssl-top">SECURE</div>
      <div className="mob-ssl-sub">SSL ENCRYPTION</div>
    </div>
  </div>
);

const Page = () => {
  const route = useNavigate();
  const { user, logout, fetchUser, updateAuth, setIsAcceptRules } = useUser();
  const config = useDomainConfig();
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [showChangePwdModal, setShowChangePwdModal] = useState(false);

  useEffect(() => {
    if (showChangePwdModal) return;
    if (user && (user?.role === "user" || user?.role === "demo")) {
      if (user?.role === "user" && user?.isLogin === false) {
        setShowChangePwdModal(true);
        return;
      }
      route("/");
    }
  }, [user, showChangePwdModal]);

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const res = await login(values);
      if (res?.user?._id) {
        const encryptToken = encryptPayload({
          accessToken: res?.accessToken,
          refreshToken: res?.refreshToken,
          user: res?.user,
        });
        localStorage.setItem(LOCALSTORAGE_KEY, encryptToken);
        localStorage.removeItem("seenPopup");
        localStorage.removeItem("self-signout");
        if (res?.user?.isLogin) {
          fetchUser();
          updateAuth(true);
          if (!res?.user?.isAcceptRules) {
            setIsAcceptRules(true);
          }
          await route("/");
        } else {
          setShowChangePwdModal(true);
          fetchUser();
          updateAuth(true);
        }
      }
    } catch (error) {
      if (error?.message) {
        showToast.error(error?.message);
      }
    } finally {
      resetForm();
      setSubmitting(false);
    }
  };

  const createDemoUser = async () => {
    try {
      const res = await demoLogin();
      if (res?.user?._id) {
        const encryptToken = encryptPayload({
          accessToken: res?.accessToken,
          refreshToken: res?.refreshToken,
          user: res?.user,
        });
        localStorage.setItem(LOCALSTORAGE_KEY, encryptToken);
        fetchUser();
        updateAuth(true);
        await route("/");
      }
    } catch (error) {}
  };

  const showLoginPage = config?.show_login_page;
  const mobileLogo = config?.logo || config?.login_logo;
  const fullLogoUrl = mobileLogo ? `${STORAGE_URL}${mobileLogo}` : "";
  const cachedLogoSrc =
    mobileLogo === "/uploads/localhost/logo-1797702231983.png"
      ? "/login/logo-cached.png"
      : fullLogoUrl;

  return (
    <div className="wrapper">
      {/* Desktop Login (Unchanged) */}
      <div className="login-page d-none d-xl-flex">
        <div className="login-box">
          {/* Logo */}
          <div className="logo-login">
            {config?.login_logo && (
              <Link to="/">
                <img
                  src={`${STORAGE_URL}${config.login_logo}`}
                  alt="Logo"
                  width={200}
                  height={80}
                />
              </Link>
            )}
          </div>

          {/* Login Form */}
          <div className="login-form mt-4">
            <h4 className="text-center login-title">
              Login <i className="fas fa-hand-point-down"></i>
            </h4>
            <Formik
              initialValues={{ username: "", password: "" }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form autoComplete="off" className="form-horizontal">
                  {/* Username */}
                  <div className="mb-4 input-group">
                    <div className="position-relative input-group">
                      <Field
                        name="username"
                        type="text"
                        placeholder="Username"
                        className="form-control"
                      />
                      <span className="input-group-text">
                        <i className="fas fa-user"></i>
                      </span>
                    </div>
                    <ErrorMessage
                      name="username"
                      component="p"
                      className="error-form"
                    />
                  </div>
                  {/* Password */}
                  <div className="mb-4 input-group">
                    <div className="position-relative input-group">
                      <Field
                        name="password"
                        type="password"
                        placeholder="Password"
                        className="form-control"
                      />
                      <span className="input-group-text">
                        <i className="fas fa-key"></i>
                      </span>
                    </div>
                    <ErrorMessage
                      name="password"
                      component="p"
                      className="error-form"
                    />
                  </div>
                  {/* Submit */}
                  <div className="d-grid">
                    <button
                      type="submit"
                      className="btn btn-primary btn-block"
                      disabled={isSubmitting}
                    >
                      Login{" "}
                      <i className="fas fa-sign-in-alt float-end mt-1"></i>
                    </button>
                  </div>
                  {showLoginPage && (
                    <div className="d-grid mt-2">
                      <button
                        type="button"
                        className="btn btn-primary btn-block"
                        disabled={isSubmitting}
                        onClick={createDemoUser}
                      >
                        Login with demo ID{" "}
                        <i className="fas fa-sign-in-alt float-end mt-1"></i>
                      </button>
                    </div>
                  )}
                  {/* Forgot Password */}
                  {!showLoginPage && (
                    <div className="form-group text-end forgot-font">
                      <a
                        href="/forgot-password"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <u>Forgot Password?</u>
                      </a>
                    </div>
                  )}
                  {/* Register */}
                  {!config?.hide_register_page && !showLoginPage && (
                    <div className="mt-2 mb-4">
                      <b>{"Don't have User?"}</b>
                      <Link className="ms-1" to="/register">
                        <b>Register here</b>
                      </Link>
                    </div>
                  )}
                  {/* reCAPTCHA Notice */}
                  <small className="recaptchaTerms mt-1">
                    This site is protected by reCAPTCHA and the Google{" "}
                    <a
                      href="https://policies.google.com/privacy"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Privacy Policy
                    </a>{" "}
                    and{" "}
                    <a
                      href="https://policies.google.com/terms"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Terms of Service
                    </a>{" "}
                    apply.
                  </small>
                  {/* Footer */}
                  <section className="footer footer-login">
                    <div className="footer-top">
                      {/* Links */}
                      <div className="footer-links">
                        <nav className="navbar navbar-expand-sm">
                          <ul className="navbar-nav">
                            <li className="nav-item">
                              <a
                                className="nav-link"
                                href="/terms-and-conditions"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Terms and Conditions
                              </a>
                            </li>
                            <li className="nav-item">
                              <a
                                className="nav-link"
                                href="/responsible-gaming"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                Responsible Gaming
                              </a>
                            </li>
                          </ul>
                        </nav>
                      </div>

                      {/* Support */}
                      {config?.socialLinks?.whatsapp?.length > 0 && (
                        <div className="support-detail">
                          <h2 className="p-0 m-0">24X7 Support</h2>
                          <p className="p-0 m-0">
                            {getWhatsAppNumber(config?.socialLinks?.whatsapp)}
                          </p>
                        </div>
                      )}

                      {/* Social Icons */}
                      <div className="social-icons-box">
                        {config?.socialLinks &&
                          Object?.keys(config?.socialLinks) &&
                          Object?.keys(config?.socialLinks)
                            ?.filter(
                              (item) => config?.socialLinks?.[item]?.length > 0
                            )
                            ?.map((item, index) => {
                              return (
                                <div key={index} className="social-icon">
                                  <a
                                    href={config?.socialLinks?.[item]}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    <img
                                      src={`/v91/static/front/img/social-icons/${item}.png`}
                                      alt={item}
                                      width={30}
                                      height={30}
                                    />
                                  </a>
                                </div>
                              );
                            })}
                      </div>
                    </div>
                  </section>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>

      {/* Mobile Login (TenExch Style) */}
      <div className="mob-login-page d-xl-none">
        <div className="mob-login-center">
          <div className="mob-login-card">
            <div className="mob-login-card-header">
              <Link to="/" className="mob-login-logo-link">
                <img
                  src={cachedLogoSrc || "/logo.png"}
                  alt="Logo"
                  className="mob-login-logo"
                  decoding="sync"
                  fetchPriority="high"
                  onError={(e) => {
                    if (e.currentTarget.dataset.fallbackApplied) return;
                    e.currentTarget.dataset.fallbackApplied = "1";
                    e.currentTarget.src = fullLogoUrl || "/logo.png";
                  }}
                />
              </Link>
            </div>

            <div className="mob-login-card-body">
              <Formik
                initialValues={{ username: "", password: "" }}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
              >
                {({ isSubmitting }) => (
                  <Form autoComplete="off" className="mob-login-form">
                    <div className="mob-login-field">
                      <label className="mob-login-label">Username</label>
                      <Field
                        name="username"
                        type="text"
                        placeholder="Enter username"
                        className="mob-login-input"
                      />
                      <ErrorMessage
                        name="username"
                        component="p"
                        className="mob-login-error"
                      />
                    </div>

                    <div className="mob-login-field">
                      <label className="mob-login-label">Password</label>
                      <div className="mob-login-pass-wrap">
                        <Field
                          name="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter Password"
                          className="mob-login-input mob-login-pass-input"
                        />
                        <button
                          type="button"
                          className="mob-login-eye-btn"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                        >
                          <i
                            className={`fas ${
                              showPassword ? "fa-eye-slash" : "fa-eye"
                            }`}
                          />
                        </button>
                      </div>
                      <ErrorMessage
                        name="password"
                        component="p"
                        className="mob-login-error"
                      />
                    </div>

                    <label className="mob-login-terms">
                      <input
                        type="checkbox"
                        className="mob-login-checkbox"
                        checked={acceptedTerms}
                        onChange={(e) => setAcceptedTerms(e.target.checked)}
                      />
                      <span className="mob-login-check-box" aria-hidden="true">
                        {acceptedTerms && (
                          <i className="fas fa-check mob-login-check-icon" />
                        )}
                      </span>
                      <span className="mob-login-terms-text">
                        I am at least{" "}
                        <span className="mob-terms-red">18 years</span> of age
                        and I have read, accept and agree to the{" "}
                        <span className="mob-terms-green">
                          Terms and Conditions , Responsible Gaming , GamCare,
                          Gambling Therapy
                        </span>
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="mob-login-submit-btn"
                      disabled={isSubmitting || !acceptedTerms}
                    >
                      Login
                    </button>

                    {showLoginPage && (
                      <button
                        type="button"
                        className="mob-login-submit-btn mob-login-demo-btn"
                        disabled={isSubmitting}
                        onClick={createDemoUser}
                      >
                        Login with demo ID
                      </button>
                    )}

                    <p className="mob-login-recaptcha">
                      This site is protected by reCAPTCHA and the Google{" "}
                      <a
                        href="https://policies.google.com/privacy"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Privacy Policy
                      </a>{" "}
                      and{" "}
                      <a
                        href="https://policies.google.com/terms"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Terms of Service
                      </a>{" "}
                      apply.
                    </p>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>

        {/* Mobile Dark Footer */}
        <footer className="mob-login-footer">
          <div className="mob-login-footer-main">
            <div className="mob-login-footer-support">24X7 Support</div>
            <div className="mob-login-footer-ssl">
              <SecureSslBadge />
            </div>

            <div className="mob-login-footer-links">
              <a
                href="/terms-and-conditions"
                target="_blank"
                rel="noopener noreferrer"
              >
                Terms and Conditions
              </a>
              <a
                href="/responsible-gaming"
                target="_blank"
                rel="noopener noreferrer"
              >
                Responsible Gaming
              </a>
            </div>

            <div className="mob-login-footer-badges">
              <span className="mob-footer-badge-item">
                <img
                  src="/v91/static/front/img/18plus.png"
                  alt="18+"
                  className="mob-footer-icon-sm"
                />
              </span>
              <span className="mob-footer-sep">|</span>
              <span className="mob-footer-badge-item">
                <img
                  src="/v91/static/front/img/gamecare.png"
                  alt="GamCare"
                  className="mob-footer-icon-md"
                />
              </span>
              <span className="mob-footer-sep">|</span>
              <span className="mob-footer-badge-item">
                <img
                  src="/v91/static/front/img/gt.png"
                  alt="Gambling Therapy"
                  className="mob-footer-icon-md"
                />
              </span>
              <span className="mob-footer-sep">|</span>
              <span className="mob-footer-badge-text">BeGambleAware</span>
              <span className="mob-footer-sep">|</span>
              <span className="mob-footer-gamstop">
                <span className="gam">GAM</span>
                <span className="stop">STOP</span>
              </span>
              <span className="mob-footer-sep">|</span>
            </div>

            <div className="mob-login-footer-prohibited">
              Prohibited Territories
            </div>
          </div>

          <div className="mob-login-footer-copy">
            © Copyright 2026. All Rights Reserved.
          </div>
        </footer>
      </div>

      <ChangePasswordModal
        show={showChangePwdModal}
        onClose={async () => {
          setShowChangePwdModal(false);
          await logout();
        }}
        onSuccess={async () => {
          setShowChangePwdModal(false);
          await logout();
        }}
      />
    </div>
  );
};

export default Page;
