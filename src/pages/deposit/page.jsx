"use client";
import { useEffect, useState } from "react";
import "./deposit.css";
import { getPaymentGateway } from "@/services/layout";
import { formatAmount } from "@/libs/utils";
import { encryptPayload } from "@/libs/crypto";
import objectId from "bson-objectid";
import { useDomainConfig } from "@/Context/DomainProvider";
import { useNavigate } from "react-router-dom";
const DepositPage = () => {
  const [amount, setAmount] = useState("");
  const [paymentOptions, setPaymentOptions] = useState([]);
  const handleInputChange = (e) => {
    const value = e.target.value.replace(/\D/g, ""); // allow only numbers
    setAmount(value);
  };
  const config = useDomainConfig();
  const navigate = useNavigate();

  useEffect(() => {
    if (!!config && !config?.online_deposit_withdrawal) {
      navigate("/", { replace: true });
    }
  }, [config, navigate]);
  const increaseAmount = (val) => {
    setAmount((prev) => String(parseInt(prev || 0) + val));
  };

  const decreaseAmount = () => {
    setAmount((prev) => {
      const newVal = Math.max(0, parseInt(prev || 0) - 1);
      return String(newVal);
    });
  };

  const fetchPaymentOption = async () => {
    try {
      const data = await getPaymentGateway();
      setPaymentOptions(data);
    } catch (error) {
      setPaymentOptions([]);
    }
  };
  useEffect(() => {
    fetchPaymentOption();
  }, []);
  return (
    <div className="deposit-page">
      <div className="deposit-form">
        <div className="row row5 mt-2 px-0 mx-0">
          <div className="col-md-3 col-12">
            <label className="w-100">Enter Amount:</label>
            <div className="form-group mb-3 depo-amount">
              <button
                type="button"
                className="deposit-minus"
                onClick={decreaseAmount}
              >
                <i className="fas fa-minus"></i>
              </button>
              <input
                className="form-control"
                placeholder="Amount"
                type="text"
                value={amount}
                onChange={handleInputChange}
              />
              <button
                type="button"
                className="deposit-plus"
                onClick={() => increaseAmount(1)}
              >
                <i className="fas fa-plus"></i>
              </button>
            </div>
          </div>

          <div className="col-md-9 col-12">
            <label className="w-100 d-none-mobile">&nbsp;</label>
            <div className="btn-add-container">
              {[100, 500, 1000, 5000].map((val) => (
                <button
                  key={val}
                  type="button"
                  className="btn btn-sm btn-add"
                  onClick={() => increaseAmount(val)}
                >
                  +{val}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="payment-icons crypto-icons-box">
        {paymentOptions.map((option, idx) => {
          const amt = parseInt(amount || 0);
          const isValid = amt >= option.minAmount && amt <= option.maxAmount;

          return (
            <div className="payment-icon-box-container" key={idx}>
              <div className="payment-icon-box">
                <div>
                  <div className="blink-message">
                    <div>{`${option?.title} [R.${formatAmount(
                      option?.minAmount
                    )}-${formatAmount(option?.maxAmount)}]`}</div>
                  </div>
                  <div>{option.description}</div>
                </div>
                <div className="btn-autopay">
                  <button
                    className="btn btn-primary"
                    disabled={!isValid}
                    onClick={async () => {
                      setAmount("");
                      const id = objectId().toString();
                      const payload = {
                        amount,
                        transactionId: id,
                      };
                      const encodedData = await encryptPayload(payload);
                      const safeEncodedData = encodeURIComponent(encodedData);

                      window.open(
                        `/payment-${option?.type?.toLowerCase()}/${
                          option?._id
                        }?data=${safeEncodedData}`,
                        "_blank"
                      );
                    }}
                  >
                    Pay Now
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="payment-ions-container"></div>
    </div>
  );
};

export default DepositPage;
