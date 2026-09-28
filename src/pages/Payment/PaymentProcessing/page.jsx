import { useDomainConfig } from "@/Context/DomainProvider";
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const STORAGE_URL = import.meta.env.VITE_API_STORAGE;
const PaymentProcessing = () => {
  const config = useDomainConfig();

  const navigate = useNavigate();

  useEffect(() => {
    if (!!config && !config?.online_deposit_withdrawal) {
      navigate("/", { replace: true });
    }
  }, [config, navigate]);
  return (
    <div className="wrapper-processing">
      <div className="about-us-container">
        <div className="container">
          <div className="text-center logo">
            <img src={STORAGE_URL + config?.logo} alt="Logo" />
          </div>
          <div className="dep-with-box">
            <i className="fa fa-clock text-warning"></i>
            <h3>Payment Processing</h3>
            <p className="mt-2">
              Your payment will be proceed after checking with bank.
              <br />
              Close page and wait for your credit points.
              <br />
              Thank you for your convenience!
            </p>
            <p className="mt-2 text-danger">
              Note: if you didn't get points, contact to your agent.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentProcessing;
