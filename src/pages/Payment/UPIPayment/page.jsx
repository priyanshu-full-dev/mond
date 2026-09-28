import React, { useEffect, useMemo, useState } from "react";
import "../PaymentPage.css";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  getPaymentGatewayDetails,
  submitManualPayment,
} from "@/services/layout";
import { decryptPayload } from "@/libs/crypto";
import { formatBalance } from "@/libs/utils";
import { QRCodeCanvas } from "qrcode.react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { showToast } from "@/libs/toast-utilis";
import { useDomainConfig } from "@/Context/DomainProvider";

const UPIPaymentPage = () => {
  const { id } = useParams();
  const [loading, setLoading] = useState(false);
  const [paymentDetail, setPaymentDetail] = useState(null);
  const [timeLeft, setTimeLeft] = useState(600); // ⏱️ 10 seconds timer
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const config = useDomainConfig();

  useEffect(() => {
    if (!!config && !config?.online_deposit_withdrawal) {
      navigate("/", { replace: true });
    }
  }, [config, navigate]);
  // Fetch payment details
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
      navigate("/");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) {
      fetchPaymentDetails();
    }
  }, [id, location.search]);

  // 🕒 Countdown Timer + Redirect
  useEffect(() => {
    if (timeLeft <= 0) {
      navigate("/payment-processing");
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, navigate]);

  const upiUrl = useMemo(() => {
    return `upi://pay?pa=${paymentDetail?.upiId}&pn=${encodeURIComponent(
      paymentDetail?.name || "Merchant"
    )}&am=${paymentDetail?.amount}&cu=INR`;
  }, [paymentDetail]);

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

        const res = await submitManualPayment(payload);

        showToast.success("Payment submitted successfully!");
        navigate("/payment-processing");
      } catch (err) {
        console.error(err);
        showToast.error(
          err?.message ?? "Failed to submit payment. Please try again."
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  if (loading || !paymentDetail) {
    return <div className="loading">Loading...</div>;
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
                      <div className="qr-code">
                        <QRCodeCanvas
                          value={upiUrl}
                          size={200}
                          includeMargin={true}
                        />
                        <p className="text-center mt-2">
                          Scan QR Code With Your PSP App
                        </p>
                      </div>
                      <div className="or-divider-container">
                        <div className="or-circle">OR</div>
                      </div>
                      <div className="row">
                        <InputField
                          label="Pay to VPA"
                          value={paymentDetail?.upiId}
                        />
                      </div>
                      <div className="row">
                        <div className="col-12 mb-3">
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

                      {/* Countdown Message */}
                      <div className="countdown-message">
                        {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
                        {String(timeLeft % 60).padStart(2, "0")} minutes
                        remaining
                      </div>

                      <button
                        type="submit"
                        className="btn btn-base w-100 py-3 mt-3 mb-30"
                        disabled={submitting}
                      >
                        {submitting ? "Submitting..." : "Submit"}
                      </button>

                      <div className="wallet-note">
                        <p>
                          <strong>Note:</strong> Customers should always send
                          money using the wallet shown on the checkout page. UPI
                          wallet banking requirements often change, so it is
                          important to carefully read the wallet instructions.
                        </p>
                        <p>
                          <strong>नोट:</strong> प्राहकों को हमेशा चेकआउट पेज पर
                          दिखाई दे रहे वॉलेट का उपयोग करके धनराशि भेजनी चाहिए।
                          UPI वॉलेट बैंकिंग आवश्यकताएँ अक्सर बदलती रहती हैं,
                          इसलिए वॉलेट निर्देशों को ध्यान से पढ़ना महत्वपूर्ण है।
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

// Reusable Input Field Component
const InputField = ({ label, value }) => (
  <div className="col-12 mb-3">
    <label className="form-label">{label}</label>
    <div className="position-relative">
      <input
        type="text"
        readOnly
        className="form-control readonly-input"
        value={value}
      />
      <div className="copy-icon">
        <i className="fa-regular fa-clone"></i>
      </div>
    </div>
  </div>
);

export default UPIPaymentPage;
