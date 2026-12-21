import React, { useState } from "react";
import { createPortal } from "react-dom";
import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { changePassword } from "@/services/layout";
import { showToast } from "@/libs/toast-utilis";
import "./ChangePasswordModal.css";

const validationSchema = Yup.object({
  oldPassword: Yup.string().required("Old password is required"),
  newPassword: Yup.string()
    .required("New password is required")
    .min(8, "Password must be at least 8 characters"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword"), null], "Passwords must match")
    .required("Confirm password is required"),
});

export const ChangePasswordFormFields = ({
  initialValues = { oldPassword: "", newPassword: "", confirmPassword: "" },
  onSubmit,
  submitLabel = "Change Password",
}) => {
  const [visible, setVisible] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const toggle = (field) => {
    setVisible((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const fields = [
    { name: "oldPassword", label: "Old Password" },
    { name: "newPassword", label: "New Password" },
    { name: "confirmPassword", label: "Confirm Password" },
  ];

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
    >
      {({ isSubmitting }) => (
        <Form autoComplete="off">
          {fields.map(({ name, label }) => {
            const isShown = visible[name];
            return (
              <div className="cp-field-group" key={name}>
                <label className="cp-label">{label}</label>
                <div className="cp-input-wrap">
                  <Field
                    name={name}
                    type={isShown ? "text" : "password"}
                    className="cp-input"
                  />
                  <button
                    type="button"
                    className={`cp-eye-btn ${isShown ? "is-visible" : ""}`}
                    onClick={() => toggle(name)}
                    aria-label={isShown ? `Hide ${label}` : `Show ${label}`}
                  >
                    <i className={`fas ${isShown ? "fa-eye-slash" : "fa-eye"}`} />
                  </button>
                </div>
                <ErrorMessage
                  name={name}
                  component="div"
                  className="cp-error"
                />
              </div>
            );
          })}

          <button
            type="submit"
            className="cp-submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Updating..." : submitLabel}
          </button>
        </Form>
      )}
    </Formik>
  );
};

const ChangePasswordModal = ({ show, onClose, onSuccess }) => {
  if (!show) return null;

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    try {
      await changePassword(values);
      showToast.success("Password changed successfully ✅");
      resetForm();
      onSuccess?.();
    } catch (error) {
      showToast.error(error?.message || "Failed to change password");
    } finally {
      setSubmitting(false);
    }
  };

  const modal = (
    <div className="cp-modal-backdrop" role="dialog" aria-modal="true">
      <div className="cp-modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="cp-modal-header">
          <span className="cp-modal-title">Change Password</span>
          <button
            type="button"
            className="cp-modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            <i className="fas fa-times" />
          </button>
        </div>
        <div className="cp-modal-body">
          <ChangePasswordFormFields onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};

export default ChangePasswordModal;
