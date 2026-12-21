"use client";
import React from "react";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import "./change-password.css";
import CasinoHeader from "@/components/CasinoHeader";
import { changePassword } from "@/services/layout";
import { showToast } from "@/libs/toast-utilis";
import { useUser } from "@/Context/UserProvider";
import { useNavigate } from "react-router-dom";
import { ChangePasswordFormFields } from "@/components/ChangePasswordModal";

const validationSchema = Yup.object({
  oldPassword: Yup.string().required("Current password is required"),
  newPassword: Yup.string()
    .required("New password is required")
    .min(8, "Password must be at least 8 characters"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
    .required("Confirm Password is required"),
});

const ChangePasswordPage = () => {
  const router = useNavigate();
  const { user, logout } = useUser();
  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      const isFirstTime = user?.isLogin;
      await changePassword(values);
      showToast.success("Password changed successfully ✅");
      resetForm();
      if (!isFirstTime) {
        await logout();
        router("/login");
      }
    } catch (error) {
      showToast.error(error?.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="report-page">
      <div className="center-container">
        <div className="card">
          <div className="d-none d-xl-block">
            <CasinoHeader title="Change Password" className="card-header report-title-card-header" />
          </div>
          <div className="d-xl-none cp-modal-header">
            <span className="cp-modal-title">Change Password</span>
          </div>
          <div className="card-body d-xl-none cp-modal-body">
            <ChangePasswordFormFields onSubmit={handleSubmit} />
          </div>
          <div className="card-body d-none d-xl-block">
            <Formik
              initialValues={{
                oldPassword: "",
                newPassword: "",
                confirmPassword: "",
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, status }) => (
                <Form autoComplete="off">
                  <div className="row row10">
                    <div className="mb-3 col-md-6">
                      <label className="form-label">Current Password</label>
                      <Field
                        name="oldPassword"
                        type="password"
                        placeholder="Enter Current Password"
                        className="form-control"
                      />
                      <ErrorMessage
                        name="oldPassword"
                        component="small"
                        className="text-danger"
                      />
                    </div>
                  </div>

                  <div className="row row10">
                    <div className="mb-3 col-md-6">
                      <label className="form-label">New Password</label>
                      <Field
                        name="newPassword"
                        type="password"
                        placeholder="Enter New Password"
                        className="form-control"
                      />
                      <ErrorMessage
                        name="newPassword"
                        component="small"
                        className="text-danger"
                      />
                    </div>
                  </div>

                  <div className="row row10">
                    <div className="mb-3 col-md-6">
                      <label className="form-label">Confirm Password</label>
                      <Field
                        name="confirmPassword"
                        type="password"
                        placeholder="Confirm New Password"
                        className="form-control"
                      />
                      <ErrorMessage
                        name="confirmPassword"
                        component="small"
                        className="text-danger"
                      />
                    </div>
                  </div>
                  <div className="row row10">
                    <div className="mb-3 col-md-6">
                      <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? "Updating..." : "Change Password"}
                      </button>
                    </div>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChangePasswordPage;
