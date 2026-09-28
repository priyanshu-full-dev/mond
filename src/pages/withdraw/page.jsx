"use client";

import { useEffect, useMemo, useState } from "react";
import "./withdraw.css";
import CommonModal from "@/components/CommonModal";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  createWithdrawRequest,
  addWithdrawAccount,
  getAddedAccount,
} from "@/services/layout";
import { showToast } from "@/libs/toast-utilis";
import { useDomainConfig } from "@/Context/DomainProvider";
import { useNavigate } from "react-router-dom";

const WithdrawPage = () => {
  const [amount, setAmount] = useState("");
  const [withdrawType, setWithdrawType] = useState("NORMAL");
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [accountList, setAccountList] = useState([]);

  const config = useDomainConfig();
  const navigate = useNavigate();

  useEffect(() => {
    if (!!config && !config?.online_deposit_withdrawal) {
      navigate("/", { replace: true });
    }
  }, [config, navigate]);
  const handleAmountChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    setAmount(value);
  };
  const fetchAccount = async () => {
    try {
      const response = await getAddedAccount();
      setAccountList(response);
    } catch (error) {
      console.error("Fetch account error:", error);
    }
  };

  useEffect(() => {
    fetchAccount();
  }, []);

  // try {
  //         setSubmitting(true);
  //         const payload = {
  //           methodId: id,
  //           amount: Number(paymentDetail?.amount),
  //           utr: values.utr,
  //           remarks: "",
  //           transactionId: paymentDetail?.transactionId,
  //         };

  //         const res = await submitManualPayment(payload);

  //         showToast.success("Payment submitted successfully!");
  //         navigate("/payment-processing");
  //       } catch (err) {
  //         console.error(err);
  //         showToast.error("Failed to submit payment. Please try again.");
  //       } finally {
  //         setSubmitting(false);
  //       }
  const handleWithdraw = async () => {
    if (!amount || !selectedAccount) {
      showToast.error("Please enter amount and select an account.");
      return;
    }
    try {
      const payload = {
        methodId: selectedAccount,
        amount: Number(amount),
        remarks: "Withdrawal request",
      };
      const res = await createWithdrawRequest(payload);
      showToast.success(
        res?.message || "Withdrawal request submitted successfully!"
      );
      setAmount("");
      setSelectedAccount(null);
    } catch (error) {
      console.error("Withdraw error:", error);
      showToast.error(error?.message || "Failed to submit withdraw request.");
      setAmount("");
      setSelectedAccount(null);
    }
  };

  const openModal = (type) => {
    setModalType(type);
    setShowModal(true);
  };
  const closeModal = () => {
    setShowModal(false);
    setModalType("");
  };
  const accounts = useMemo(() => {
    if (!accountList || !Array.isArray(accountList))
      return {
        NORMAL: [],
        "UPI WITHDRAWAL (2% CHARGES)": [],
      };

    const result = {
      NORMAL: [],
      "UPI WITHDRAWAL (2% CHARGES)": [],
    };

    accountList.forEach((acc) => {
      if (acc.type?.toUpperCase() === "IMPS") {
        result.NORMAL.push(acc);
      } else if (acc.type?.toUpperCase() === "UPI") {
        result["UPI WITHDRAWAL (2% CHARGES)"].push(acc);
      }
    });

    return result;
  }, [accountList]);

  return (
    <div className="deposit-page withdraw-page">
      <div className="deposit-options report-form">
        {/* Amount Input */}
        <div className="form-group pr mb-4">
          <label>Amount</label>
          <input
            type="text"
            placeholder="Amount"
            className="form-control"
            value={amount}
            onChange={handleAmountChange}
          />
        </div>

        {/* Type Select */}
        <div className="form-group pr mb-4">
          <label>Type</label>
          <select
            className="form-select"
            value={withdrawType}
            onChange={(e) => setWithdrawType(e.target.value)}
          >
            <option value="NORMAL">NORMAL</option>
            {/* <option value="Crypto">Crypto</option> */}
            {/* <option value="EXPRESS WITHDRAWAL">EXPRESS WITHDRAWAL</option> */}
            <option value="UPI WITHDRAWAL (2% CHARGES)">
              UPI WITHDRAWAL (2% CHARGES)
            </option>
          </select>
        </div>

        <div className="form-group pr mb-4">
          <label className="d-block">&nbsp;</label>
          <button
            className="btn btn-danger rounded-0"
            onClick={handleWithdraw}
            disabled={!amount || !selectedAccount}
          >
            Withdraw
          </button>
        </div>
      </div>

      <div className="add-new-detail-container">
        {Object.keys(accounts).map((type) => (
          <div className="add-new-detail" key={type}>
            <div className="payment-icons-title">
              <div>
                <h3>{type}</h3>
              </div>
              <div className="btn btn-primary" onClick={() => openModal(type)}>
                Add New
              </div>
            </div>

            <div className="account-detail">
              {accounts[type].length > 0 ? (
                accounts[type].map((acc) => (
                  <div className="form-check" key={acc._id}>
                    <input
                      type="radio"
                      className="form-check-input"
                      id={acc._id}
                      name="wid-radio"
                      value={acc._id}
                      checked={selectedAccount === acc._id}
                      onChange={() => setSelectedAccount(acc._id)}
                    />
                    <label className="form-check-label" htmlFor={acc._id}>
                      <div className="account-detail-box">
                        <div className="payment-detail-box">
                          <span>Holder Name</span>
                          <span className="text-right">
                            {acc.accountHolder}
                          </span>
                        </div>

                        {type === "UPI WITHDRAWAL (2% CHARGES)" ? (
                          <div className="payment-detail-box">
                            <span>UPI ID</span>
                            <span className="text-right">{acc.upiId}</span>
                          </div>
                        ) : (
                          <>
                            <div className="payment-detail-box">
                              <span>Bank Name</span>
                              <span className="text-right">{acc.bankName}</span>
                            </div>
                            <div className="payment-detail-box">
                              <span>Account Number</span>
                              <span className="text-right">
                                {acc.accountNumber}
                              </span>
                            </div>
                            <div className="payment-detail-box">
                              <span>IFSC Code</span>
                              <span className="text-right">{acc.ifscCode}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </label>
                  </div>
                ))
              ) : (
                <p className="text-muted small mt-2">No accounts added yet</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <AddAccountModal
          type={modalType}
          onClose={closeModal}
          onSuccess={() => {
            closeModal();
            fetchAccount();
          }}
        />
      )}
    </div>
  );
};

export default WithdrawPage;

const AddAccountModal = ({ type, onClose, onSuccess }) => {
  const validationSchema = Yup.object().shape(
    type === "Crypto"
      ? {
          walletAddress: Yup.string().required("Wallet address is required"),
        }
      : type === "UPI WITHDRAWAL (2% CHARGES)"
      ? {
          accountHolder: Yup.string().required("Holder name is required"),
          upiId: Yup.string()
            .required("UPI ID is required")
            .matches(/^[\w.-]+@[\w.-]+$/, "Enter valid UPI ID"),
        }
      : {
          accountHolder: Yup.string().required("Holder name required"),
          bankName: Yup.string().required("Bank name required"),
          accountNumber: Yup.string()
            .required("Account number required")
            .matches(/^\d+$/, "Only numbers allowed"),
          ifscCode: Yup.string()
            .required("IFSC code required")
            .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code"),
        }
  );

  const formik = useFormik({
    initialValues:
      type === "Crypto"
        ? { walletAddress: "" }
        : type === "UPI WITHDRAWAL (2% CHARGES)"
        ? { accountHolder: "", upiId: "" }
        : { accountHolder: "", bankName: "", accountNumber: "", ifscCode: "" },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          type: type === "UPI WITHDRAWAL (2% CHARGES)" ? "UPI" : "IMPS",
          ...values,
        };
        await addWithdrawAccount(payload);
        showToast.success("Account added successfully!");
        onSuccess?.();
      } catch (error) {
        console.error("Add account error:", error);
        showToast.error("Failed to add account.");
      }
    },
  });

  return (
    <CommonModal
      show
      onHide={onClose}
      title="Add New Detail"
      className="rules-model"
      size="md"
    >
      <form onSubmit={formik.handleSubmit}>
        {type === "Crypto" && (
          <div className="form-group mb-3">
            <label>Crypto Wallet Address</label>
            <input
              type="text"
              name="walletAddress"
              className="form-control"
              onChange={formik.handleChange}
              value={formik.values.walletAddress}
            />
            {formik.errors.walletAddress && (
              <small className="text-danger">
                {formik.errors.walletAddress}
              </small>
            )}
          </div>
        )}

        {type === "UPI WITHDRAWAL (2% CHARGES)" && (
          <>
            <div className="form-group mb-3">
              <label>Holder Name</label>
              <input
                type="text"
                name="accountHolder"
                className="form-control"
                onChange={formik.handleChange}
                value={formik.values.accountHolder}
              />
              {formik.errors.accountHolder && (
                <small className="text-danger">
                  {formik.errors.accountHolder}
                </small>
              )}
            </div>
            <div className="form-group mb-3">
              <label>UPI ID</label>
              <input
                type="text"
                name="upiId"
                className="form-control"
                onChange={formik.handleChange}
                value={formik.values.upiId}
              />
              {formik.errors.upiId && (
                <small className="text-danger">{formik.errors.upiId}</small>
              )}
            </div>
          </>
        )}

        {(type === "NORMAL" || type === "EXPRESS WITHDRAWAL") && (
          <>
            <div className="form-group mb-3">
              <label>Account Name</label>
              <input
                type="text"
                name="accountHolder"
                className="form-control"
                onChange={formik.handleChange}
                value={formik.values.accountHolder}
              />
              {formik.errors.accountHolder && (
                <small className="text-danger">
                  {formik.errors.accountHolder}
                </small>
              )}
            </div>
            <div className="form-group mb-3">
              <label>Bank Name</label>
              <input
                type="text"
                name="bankName"
                className="form-control"
                onChange={formik.handleChange}
                value={formik.values.bankName}
              />
              {formik.errors.bankName && (
                <small className="text-danger">{formik.errors.bankName}</small>
              )}
            </div>
            <div className="form-group mb-3">
              <label>Account Number</label>
              <input
                type="text"
                name="accountNumber"
                className="form-control"
                onChange={formik.handleChange}
                value={formik.values.accountNumber}
              />
              {formik.errors.accountNumber && (
                <small className="text-danger">
                  {formik.errors.accountNumber}
                </small>
              )}
            </div>
            <div className="form-group mb-3">
              <label>IFSC Code</label>
              <input
                type="text"
                name="ifscCode"
                className="form-control"
                onChange={formik.handleChange}
                value={formik.values.ifscCode}
              />
              {formik.errors.ifscCode && (
                <small className="text-danger">{formik.errors.ifscCode}</small>
              )}
            </div>
          </>
        )}

        <button
          type="submit"
          className="btn btn-danger rounded-0 w-100"
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Saving..." : "Submit"}
        </button>
      </form>
    </CommonModal>
  );
};
