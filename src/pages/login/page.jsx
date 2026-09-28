import React, { useEffect } from "react";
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

const STORAGE_URL = getEnv("VITE_API_STORAGE");
const validationSchema = Yup.object({
  username: Yup.string().trim().required("Username is required"),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});
const Page = () => {
  const route = useNavigate();
  const { user, fetchUser, updateAuth, setIsAcceptRules } = useUser();
  const config = useDomainConfig();

  useEffect(() => {
    if (user && (user?.role === "user" || user?.role === "demo")) {
      route("/");
    }
  }, [user]);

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
        fetchUser();
        updateAuth(true);
        if (res?.user?.isLogin) {
          if (!res?.user?.isAcceptRules) {
            setIsAcceptRules(true);
          }
          await route("/");
        } else {
          await route("/change-password");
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
    } catch (error) { }
  };

  const showLoginPage = config?.show_login_page;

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
                  {" "}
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
                  {showLoginPage && <div className="d-grid mt-2">
                    <button
                      type="button"
                      className="btn btn-primary btn-block"
                      disabled={isSubmitting}
                      onClick={createDemoUser}
                    >
                      Login with demo ID{" "}
                      <i className="fas fa-sign-in-alt float-end mt-1"></i>
                    </button>
                  </div>}
                  {/* Forgot Password */}
                  {!showLoginPage && <div className="form-group text-end forgot-font">
                    <a
                      href="/forgot-password"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <u>Forgot Password?</u>
                    </a>
                  </div>}
                  {/* Register */}
                  {!config?.hide_register_page && !showLoginPage && <div className="mt-2 mb-4">
                    <b>{"Don't have User?"}</b>
                    <Link className="ms-1" to="/register">
                      <b>Register here</b>
                    </Link>
                  </div>}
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
    </div>
  );
};

export default Page;
