import React, { useEffect, useState } from "react";
import "../PaymentPage.css";
import {
  getPaymentGatewayDetails,
  submitManualPayment,
} from "@/services/layout";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { decryptPayload } from "@/libs/crypto";
import { formatBalance } from "@/libs/utils";
import { useFormik } from "formik";
import * as Yup from "yup";
import { showToast } from "@/libs/toast-utilis";
import { useDomainConfig } from "@/Context/DomainProvider";
import toast from "react-hot-toast";

const PaymentIMPSPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [paymentDetail, setPaymentDetail] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const navigation = useNavigate();
  const location = useLocation();
  const config = useDomainConfig();

  useEffect(() => {
    if (!!config && !config?.online_deposit_withdrawal) {
      navigation("/", { replace: true });
    }
  }, [config, navigation]);
  const fetchPaymentDetails = async () => {
    try {
      setLoading(true);
      const res = await getPaymentGatewayDetails(id);
      const query = new URLSearchParams(location.search);
      const encodedData = query.get("data");
      let data = {};

      if (encodedData) {
        try {
          const decodedData = decodeURIComponent(encodedData);
          const decryptData = await decryptPayload(decodedData);
          data = decryptData;
        } catch (error) {
          console.error("Decryption error:", error);
        }
      }

      setPaymentDetail({ ...res, ...data });
    } catch (error) {
      console.log(error, "error");
      navigation("/");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchPaymentDetails();
    }
  }, [id, location.search]);

  const formik = useFormik({
    initialValues: {
      utr: "",
    },
    validationSchema: Yup.object({
      utr: Yup.string()
        .required("Bank Ref. No is required")
        .matches(/^\d{12}$/, "Enter a valid 12-digit UTR number"),
    }),
    onSubmit: async (values) => {
      try {
        setSubmitting(true);
        const payload = {
          methodId: id,
          amount: Number(paymentDetail?.amount),
          utr: values.utr,
          remarks: "",
          transactionId: paymentDetail?.transactionId,
        };

        await submitManualPayment(payload);

        showToast.success("Payment submitted successfully!");
        navigation("/payment-processing");
      } catch (err) {
        console.error(err);
        showToast.error(err?.message ?? "Failed to submit payment. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  if (loading || !paymentDetail) {
    return (
      <div className="loader-overlay">
        <img
          src="/loder/loader-ten.gif"
          alt="Loading..."
          className="loader-ten-img"
        />
      </div>
    );
  }

  return (
    <div className="main-page">
      <div className="container">
        <div className="row justify-content-center padb-5">
          <div className="payment-wrapper">
            <div className="payment-card">
              <div className="row g-0">
                {/* Left Illustration Panel */}
                <div className="col-lg-4 d-none d-lg-block">
                  <div className="illustration-panel">
                    <h2>Secure &amp; Hassle-Free Payments</h2>
                    <div className="sparkle-container">
                      <div className="sparkle sparkle-1" />
                      <div className="sparkle sparkle-2" />
                      <div className="sparkle sparkle-3" />
                      <div className="triangle">
                        <div className="triangle-shape" />
                        <div className="triangle-line" />
                      </div>
                      <div className="illustration">
                        <img
                          src="https://payments.cheasdpay.com/Frame.png"
                          alt="payment"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Form Panel */}
                <div className="col-lg-8 col-md-12">
                  <div className="form-panel">
                    {/* Back Button */}
                    <div className="mb-30">
                      <a href="/deposit" className="back-link">
                        <i className="fa-regular fa-circle-left"></i>
                        <span>Back</span>
                      </a>
                    </div>

                    {/* Transaction Info */}
                    <div className="row align-items-center mb-4">
                      <div className="col-md-6 info-label-main">
                        <div className="info-label">
                          <i className="fa-solid fa-credit-card"></i>
                          <span>Transaction ID</span>
                        </div>
                        <h4>{paymentDetail?.transactionId}</h4>
                      </div>
                      <div className="col-md-6 text-end">
                        <div className="info-label justify-content-end">
                          Payable amount
                        </div>
                        <h4 className="amount">
                          ₹{formatBalance(paymentDetail?.amount)}
                        </h4>
                      </div>
                    </div>

                    {/* Payment Form */}
                    <form onSubmit={formik.handleSubmit}>
                      <div className="row">
                        <InputField
                          label="Account Number"
                          value={paymentDetail?.accountNumber}
                        />
                        <InputField
                          label="IFSC Code"
                          value={paymentDetail?.ifscCode}
                        />
                      </div>
                      <div className="row">
                        <InputField
                          label="Account Holder"
                          value={paymentDetail?.accountHolder}
                        />
                        <InputField
                          label="Bank Name"
                          value={paymentDetail?.bankName}
                        />
                      </div>

                      {/* 🔹 UTR Field */}
                      <div className="row">
                        <div className="col-sm-12">
                          <div className="mb-4">
                            <label className="form-label">
                              Bank Ref. No (Mandatory)
                            </label>
                            <input
                              placeholder="Enter 12 Digit UTR No"
                              type="text"
                              name="utr"
                              className={`form-control utr-field ${
                                formik.touched.utr && formik.errors.utr
                                  ? "is-invalid"
                                  : ""
                              }`}
                              value={formik.values.utr}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                            />
                            {formik.touched.utr && formik.errors.utr && (
                              <div className="invalid-feedback">
                                {formik.errors.utr}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* 🔹 Submit Button */}
                      <button
                        type="submit"
                        className="btn btn-base w-100 py-3 mt-3 mb-30"
                        disabled={submitting}
                      >
                        {submitting ? "Submitting..." : "Submit"}
                      </button>

                      {/* 🔹 Note Box */}
                      <div className="note-box">
                        <p className="p-0 m-0">
                          <strong>Note:</strong> Please use only the provided
                          details for your payment to avoid any delays or loss
                          of funds. Also please fill all of the mandatory
                          fields. If not submitted properly within 1 hour of the
                          transaction payment will be canceled and the funds may
                          be lost. False claims will have legal consequences.
                        </p>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const InputField = ({ label, value }) => (
  <div className="col-lg-6 col-md-12 mb-3">
    <label className="form-label">{label}</label>
    <div className="position-relative">
      <input
        type="text"
        readOnly
        className="form-control readonly-input"
        value={value || ""}
      />
      <div className="copy-icon" onClick={async () => {
        await navigator.clipboard.writeText(value);
        toast.success("Copied to clipboard!");
      }}>
        <i className="fa-regular fa-clone"></i>
      </div>
    </div>
  </div>
);

export default PaymentIMPSPage;
