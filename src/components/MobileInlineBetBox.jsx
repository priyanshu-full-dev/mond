"use client";

import React, { useEffect, useState } from "react";
import "./MobileInlineBetBox.css";
import Spinner from "./spinner";

const DEFAULT_QUICK_BUTTONS = [
  { label: "1000", value: 1000 },
  { label: "2000", value: 2000 },
  { label: "5000", value: 5000 },
  { label: "10000", value: 10000 },
  { label: "20000", value: 20000 },
  { label: "25000", value: 25000 },
];

export const isRowSelectedBet = (selectedBet, data, item) => {
  if (!selectedBet || !data || !item) return false;
  return (
    String(selectedBet?.data?.mid) === String(data?.mid) &&
    String(selectedBet?.bet?.sid) === String(item?.sid)
  );
};

const MobileInlineBetBox = ({
  selectedBet,
  stake,
  setStake,
  onSubmit,
  handleBetReset,
  buttonList,
  buttonListType = "game",
  setSelectedBet,
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [odds, setOdds] = useState(parseFloat(selectedBet?.odds?.odds) || 0);

  useEffect(() => {
    const parsed = parseFloat(selectedBet?.odds?.odds);
    setOdds(Number.isFinite(parsed) ? parsed : 0);
  }, [selectedBet?.odds?.odds]);

  const rawButtons =
    buttonList?.[buttonListType]?.length > 0
      ? buttonList[buttonListType]
      : DEFAULT_QUICK_BUTTONS;
  const quickButtons = rawButtons.slice(0, 6);

  const isLay = ["lay", "andar"].includes(
    String(selectedBet?.odds?.otype || "").toLowerCase(),
  );

  const profit =
    stake &&
    selectedBet?.odds?.odds &&
    ["match1", "match"].includes(selectedBet?.data?.gtype)
      ? selectedBet?.data?.gtype === "match1"
        ? isLay
          ? stake
          : ((stake * selectedBet?.odds?.odds) / 100).toFixed(2)
        : isLay
          ? stake
          : ((parseFloat(selectedBet?.odds?.odds) - 1) * stake).toFixed(2)
      : 0;

  const isSubmitDisabled =
    !selectedBet ||
    stake <= 0 ||
    isLoading ||
    (typeof selectedBet?.selected?.submitButtonEnable === "boolean"
      ? !selectedBet.selected.submitButtonEnable
      : false);

  const handleAddStake = (val) => {
    const n = Number(val) || 0;
    setSelectedBet?.((prev) =>
      prev ? { ...prev, strategy: null, customBetType: null } : prev,
    );
    setStake((prev) => Number(prev || 0) + n);
  };

  const hasStake = Number(stake) > 0;

  return (
    <div
      className={`mob-inline-bet-box ${isLay ? "is-lay" : "is-back"} ${
        hasStake ? "has-stake" : ""
      }`}
      onClick={(e) => e.stopPropagation()}
    >
      {isLoading && <Spinner />}

      <div className="mob-ibet-top">
        <span className="mob-ibet-name">{selectedBet?.bet?.nat || "--"}</span>
        <span className="mob-ibet-profit">Profit: {profit}</span>
      </div>

      <div className="mob-ibet-mid">
        <div className="mob-ibet-grid">
          {quickButtons.map((btn, idx) => {
            const val = Number(btn?.value) || 0;
            const text = val > 0 ? `+${val}` : `+${btn?.label || ""}`;
            return (
              <button
                key={idx}
                type="button"
                className="mob-ibet-chip"
                onClick={() => handleAddStake(val)}
              >
                {text}
              </button>
            );
          })}
        </div>

        <div className="mob-ibet-right">
          <div className="mob-ibet-odds">{odds || "-"}</div>
          <input
            type="number"
            inputMode="decimal"
            className="mob-ibet-amount"
            placeholder="Amount"
            value={stake <= 0 ? "" : stake}
            onChange={(e) => {
              setSelectedBet?.((prev) =>
                prev ? { ...prev, strategy: null, customBetType: null } : prev,
              );
              setStake(Number(e.target.value));
            }}
          />
        </div>
      </div>

      <div className="mob-ibet-actions">
        <div className="mob-ibet-left-btns">
          <button
            type="button"
            className="mob-ibet-btn mob-ibet-close"
            onClick={handleBetReset}
          >
            Close
          </button>
          <button
            type="button"
            className="mob-ibet-btn mob-ibet-clear"
            onClick={() => setStake(0)}
          >
            Clear
          </button>
        </div>

        <button
          type="button"
          className={`mob-ibet-btn mob-ibet-submit ${
            isSubmitDisabled ? "is-disabled" : ""
          }`}
          disabled={isSubmitDisabled}
          onClick={async () => {
            setIsLoading(true);
            await onSubmit(profit, odds);
            setIsLoading(false);
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default MobileInlineBetBox;
