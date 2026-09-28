"use client";

import React, { useEffect, useState } from "react";
import "./PlaceBetBox.css";
import CommonModal from "./CommonModal";
import PriceTabs from "./PriceTabs";
import Spinner from "./spinner";
import { useWindowWidth } from "@/hook/useWindowWidth";
import { formatAmount } from "@/libs/utils";

const PlaceBetBox = ({
  selectedBet,
  stake,
  setStake,
  onSubmit,
  handleBetReset,
  buttonList,
  buttonListType,
  fetchButtonList,
  isCasino = false,
  setSelectedBet,
  isMobileView = false,
  bookBet = {},
}) => {
  const toNum = (v, fallback = 0) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  };
  const [buttonValueModalShow, setButtonValueModalShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [odds, setOdds] = useState(parseFloat(selectedBet?.odds?.odds) || 0);
  useEffect(() => {
    setOdds(parseFloat(selectedBet?.odds?.odds));
  }, [selectedBet?.odds?.odds]);
  const width = useWindowWidth();
  const handleAddStake = (amount) => {
    setStake((prev) => prev + amount);
  };

  const handleClear = () => {
    setStake(0);
  };

  const profit =
    stake &&
    selectedBet?.odds?.odds &&
    ["match1", "match"].includes(selectedBet?.data?.gtype)
      ? selectedBet?.data?.gtype === "match1" && !isCasino
        ? selectedBet?.odds?.otype === "lay"
          ? stake
          : ((stake * selectedBet?.odds?.odds) / 100).toFixed(2)
        : selectedBet?.odds?.otype === "lay"
        ? stake
        : ((parseFloat(selectedBet?.odds?.odds) - 1) * stake).toFixed(2)
      : 0;
  const increaseOdds = () => {
    setOdds((prev) => parseFloat((prev + 0.02).toFixed(2)));
  };

  const decreaseOdds = () => {
    setOdds((prev) => {
      const newVal = parseFloat((prev - 0.02).toFixed(2));
      return newVal > 0 ? newVal : 0;
    });
  };
  return (
    <>
      <div
        className={`place-bet-box position-relative ${
          ["lay", "andar"].includes(selectedBet?.odds?.otype)
            ? "bg-pink"
            : "bg-info"
        }`}
      >
        {isLoading && <Spinner />}
        <div className="place-bet-box-header">
          <div className="place-bet-for">(Bet for)</div>
          <div className="place-bet-odds">Odds</div>
          <div className="place-bet-stake">Stake</div>
          <div className="place-bet-profit">Profit</div>
        </div>

        <div className="place-bet-box-body">
          <div className="place-bet-for">
            {selectedBet?.bet?.subtype === "teenunique" ? (
              selectedBet?.selected?.value?.map((item, index) => {
                return (
                  <img
                    key={item}
                    className="count-icon unique-teen20-image"
                    src={`/v91/static/front/img/sequence/s${item}-icon.png`}
                    alt={`sequence-${index + 1}`}
                  />
                );
              })
            ) : selectedBet?.bet?.subtype === "lottcard" &&
              selectedBet?.selected?.value?.length > 0 ? (
              selectedBet?.selected?.value?.map((item, index) => {
                return (
                  <div className="lottery-place-balls" key={item}>
                    <img
                      className="count-icon unique-teen20-image"
                      src={`/v91/static/front/img/lottery/ball${item}.png`}
                      alt={`sequence-${index + 1}`}
                    />
                  </div>
                );
              })
            ) : selectedBet?.bet?.gtype === "kbc" ? (
              <div className="kbcbtesbox">
                <div className="bet-box">
                  <span>{selectedBet?.selected?.value?.redblack?.nat}</span>
                  {!!selectedBet?.selected?.value?.redblack && (
                    <i
                      className="float-right fas fa-times"
                      onClick={() => {
                        const updateData = selectedBet?.selected?.value;
                        delete updateData.redblack;
                        selectedBet?.selected?.setVal(updateData);
                        if (width < 1199) {
                          setSelectedBet(null);
                        }
                      }}
                    ></i>
                  )}
                </div>
                <div className="bet-box">
                  <span>{selectedBet?.selected?.value?.oddeven?.nat}</span>
                  {!!selectedBet?.selected?.value?.oddeven && (
                    <i
                      className="float-right fas fa-times"
                      onClick={() => {
                        const updateData = selectedBet?.selected?.value;
                        delete updateData.oddeven;
                        selectedBet?.selected?.setVal(updateData);
                        if (width < 1199) {
                          setSelectedBet(null);
                        }
                      }}
                    ></i>
                  )}
                </div>
                <div className="bet-box">
                  <span>{selectedBet?.selected?.value?.updown?.nat}</span>
                  {!!selectedBet?.selected?.value?.updown && (
                    <i
                      className="float-right fas fa-times"
                      onClick={() => {
                        const updateData = selectedBet?.selected?.value;
                        delete updateData.updown;
                        selectedBet?.selected?.setVal(updateData);
                        if (width < 1199) {
                          setSelectedBet(null);
                        }
                      }}
                    ></i>
                  )}
                </div>
                <div className="bet-box">
                  <span>{selectedBet?.selected?.value?.Cardj?.nat}</span>
                  {!!selectedBet?.selected?.value?.Cardj && (
                    <i
                      className="float-right fas fa-times"
                      onClick={() => {
                        const updateData = selectedBet?.selected?.value;
                        delete updateData.Cardj;
                        selectedBet?.selected?.setVal(updateData);
                        if (width < 1199) {
                          setSelectedBet(null);
                        }
                      }}
                    ></i>
                  )}
                </div>
                <div className="bet-box">
                  <span>{selectedBet?.selected?.value?.color?.nat}</span>
                  {!!selectedBet?.selected?.value?.color && (
                    <i
                      className="float-right fas fa-times"
                      onClick={() => {
                        const updateData = selectedBet?.selected?.value;
                        delete updateData.color;
                        selectedBet?.selected?.setVal(updateData);
                        if (width < 1199) {
                          setSelectedBet(null);
                        }
                      }}
                    ></i>
                  )}
                </div>
              </div>
            ) : (
              <span>{selectedBet?.bet?.nat || "--"}</span>
            )}
          </div>

          {/* <div className="place-bet-odds">
            <input
              type="text"
              className="form-control"
              disabled
              value={selectedBet?.odds?.odds || ""}
            />
          </div> */}
          <div className="place-bet-odds">
            <input
              type="text"
              className="form-control text-center"
              value={odds}
              disabled
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (!isNaN(val)) setOdds(val);
              }}
            />
            {!isCasino && (
              <div className="spinner-buttons input-group-btn btn-group-vertical">
                <button
                  type="button"
                  className="btn-default"
                  disabled={selectedBet?.data?.gtype !== "match"}
                  onClick={increaseOdds}
                >
                  <i className="fa fa-angle-up" />
                </button>
                <button
                  type="button"
                  className="btn-default"
                  disabled={selectedBet?.data?.gtype !== "match"}
                  onClick={decreaseOdds}
                >
                  <i className="fa fa-angle-down" />
                </button>
              </div>
            )}
          </div>
          <div className="place-bet-stake">
            <input
              type="number"
              className="form-control"
              value={stake <= 0 ? "" : stake}
              onChange={(e) => {
                setSelectedBet((prev) => ({
                  ...prev,
                  strategy: null,
                  customBetType: null,
                }));
                setStake(Number(e.target.value));
              }}
            />
          </div>

          <div className="place-bet-profit">{profit}</div>
        </div>

        <div className="place-bet-buttons">
          {buttonList?.[buttonListType]?.length > 0 &&
            buttonList?.[buttonListType]?.map(({ label, value }, index) => (
              <button
                key={index}
                className="btn btn-place-bet"
                onClick={() => handleAddStake(value)}
              >
                +{label}
              </button>
            ))}
          <button
            className="btn btn-sm btn-link text-dark flex-fill text-end d-none d-xl-block"
            onClick={handleClear}
          >
            clear
          </button>
        </div>

        <div className="place-bet-action-buttons">
          <div>
            <button
              className="btn btn-sm btn-link text-dark flex-fill text-center d-xl-none"
              onClick={handleClear}
            >
              clear
            </button>
            <button
              className="btn btn-info"
              onClick={async () => {
                if (!buttonList?.game?.length > 0) {
                  await fetchButtonList("game");
                }
                if (!buttonList?.casino?.length > 0) {
                  await fetchButtonList("casino");
                }
                setButtonValueModalShow(true);
              }}
            >
              Edit
            </button>
            {selectedBet?.selected?.image && (
              <img src={selectedBet?.selected?.image} alt={`card-1`} />
            )}
          </div>
          <div>
            <button className="btn btn-danger me-xl-1" onClick={handleBetReset}>
              Reset
            </button>
            <button
              className="btn btn-success"
              disabled={
                !selectedBet ||
                stake <= 0 ||
                isLoading ||
                (typeof selectedBet?.selected?.submitButtonEnable === "boolean"
                  ? !selectedBet.selected.submitButtonEnable
                  : false)
              }
              onClick={async () => {
                setIsLoading(true);
                await onSubmit(profit, odds);
                setIsLoading(false);
              }}
            >
              Submit
            </button>
          </div>
          {isMobileView && <b>Range: {formatAmount(selectedBet?.bet?.min)} to {formatAmount(selectedBet?.bet?.max)}</b>}
        </div>

        {isMobileView &&
          ["match", "match1"].includes(selectedBet?.data?.gtype) && (
            <div className="odds-count mt-1" style={{ background: "#ffffff45" }}>
              {selectedBet?.data?.section?.map((item, index) => {
                const profitLoss = (() => {
                  const spotsData = bookBet?.find(
                    (s) => s?.mid === selectedBet?.data?.mid
                  );
                  if (!Array.isArray(spotsData?.sdata)) return 0;

                  if (
                    spotsData?.mid &&
                    selectedBet?.data?.mid &&
                    Number(spotsData.mid) !== Number(selectedBet?.data.mid)
                  ) {
                    return 0;
                  }

                  const sidNum = Number(item?.sid);
                  const matched = spotsData.sdata.filter(
                    (d) => Number(d?.sid) === sidNum
                  );
                  const raw = matched.reduce(
                    (acc, cur) => acc + (Number(cur?.amount) || 0),
                    0
                  );
                  if (selectedBet?.customBetType === "cashoutBet") {
                    const sidNum = toNum(item?.sid, null);
                    if (sidNum === null) return 0;

                    const matched = spotsData.sdata.filter(
                      (d) => toNum(d?.sid, null) === sidNum
                    );

                    const sum = matched.reduce((acc, cur) => {
                      const cleaned = String(cur?.amount ?? "0").replace(
                        /[,₹$£]/g,
                        ""
                      );
                      const val = Number(cleaned);
                      return acc + (Number.isFinite(val) ? val : 0);
                    }, 0);

                    return Number(sum.toFixed(2));
                  }

                  return Number(raw.toFixed(2));
                })();

                const selectedMid =
                  selectedBet?.data?.mid !== undefined
                    ? toNum(selectedBet.data.mid, null)
                    : undefined;
                const itemMid =
                  selectedBet?.data?.mid !== undefined
                    ? toNum(selectedBet?.data?.mid, null)
                    : undefined;

                const isSameMarket =
                  selectedMid !== undefined &&
                  itemMid !== undefined &&
                  selectedMid === itemMid;
                const isCashoutMode = !!selectedBet?.strategy && isSameMarket;

                const getAfterValueForSid = (afterObj, sid) => {
                  if (!afterObj) return 0;
                  const nKey = sid;
                  const sKey = String(sid);
                  if (Object.prototype.hasOwnProperty.call(afterObj, nKey))
                    return toNum(afterObj[nKey], 0);
                  if (Object.prototype.hasOwnProperty.call(afterObj, sKey))
                    return toNum(afterObj[sKey], 0);
                  return 0;
                };

                const afterValue = isCashoutMode
                  ? getAfterValueForSid(selectedBet.after || {}, item?.sid)
                  : null;
                const stakeNum = toNum(stake, 0);
                const selOddsNum = toNum(selectedBet?.odds?.odds, 0);
                const selOType = String(
                  selectedBet?.odds?.otype || "back"
                ).toLowerCase();
                const profitLossNum = toNum(profitLoss, 0);
                const winAmount =
                  selectedBet?.data?.gtype === "match1" && !isCasino
                    ? Number(((stakeNum * selOddsNum) / 100).toFixed(2))
                    : Number(((selOddsNum - 1) * stakeNum).toFixed(2));

                const lossAmount = -stakeNum;
                // Corrected P/L math
                const selectedRunnerValue =
                  selOType === "back"
                    ? Number((profitLossNum + winAmount).toFixed(2))
                    : Number((profitLossNum - winAmount).toFixed(2));

                const otherRunnerValue =
                  selOType === "back"
                    ? Number((profitLossNum + lossAmount).toFixed(2))
                    : Number((profitLossNum - lossAmount).toFixed(2));

                // Robust Selection Logic (SID Preference)
                const itemSid = toNum(item?.sid, null);
                const selectedSid =
                  selectedBet?.data?.sid !== undefined
                    ? toNum(selectedBet.data.sid, null)
                    : undefined;
                const fallbackSid =
                  selectedBet?.bet?.sid !== undefined
                    ? toNum(selectedBet.bet.sid, null)
                    : undefined;

                const itemSno = toNum(item?.sno, null);
                const selectedSno =
                  selectedBet?.data?.sno !== undefined
                    ? toNum(selectedBet.data.sno, null)
                    : undefined;
                const fallbackSno =
                  selectedBet?.bet?.sno !== undefined
                    ? toNum(selectedBet.bet.sno, null)
                    : undefined;
                
                const isSelectedRunner = (() => {
                  if (!isSameMarket) return false;
                  if (itemSid && (selectedSid || fallbackSid)) {
                    return itemSid === selectedSid || itemSid === fallbackSid;
                  }
                  return itemSno === selectedSno || itemSno === fallbackSno;
                })();

                const betProfitLoss = isSelectedRunner
                  ? selectedRunnerValue
                  : otherRunnerValue;

                // Only show if book exists (non-zero or implicitly active)
                const showBookValue = profitLoss !== 0;

                return (
                  <div className="row row5 mt-2" key={index}>
                    <div className="col-6">
                      <span>{item?.nat}</span>
                    </div>
                    <div className="col-3 text-center">
                      {showBookValue && (
                        <span
                          className={
                            profitLoss >= 0 ? "text-success" : "text-danger"
                          }
                        >
                          {profitLoss.toFixed(2).replace(/\.00$/, "")}
                        </span>
                      )}
                    </div>
                    <div className="col-3 text-end">
                      {isCashoutMode ? (
                        <span
                          className={
                            afterValue >= 0 ? "text-success" : "text-danger"
                          }
                        >
                          {afterValue.toFixed(2).replace(/\.00$/, "")}
                        </span>
                      ) : stake && isSameMarket ? (
                        <span
                          className={
                            betProfitLoss >= 0 ? "text-success" : "text-danger"
                          }
                        >
                          {betProfitLoss.toFixed(2).replace(/\.00$/, "")}
                        </span>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
      </div>
      <CommonModal
        show={buttonValueModalShow}
        onHide={() => setButtonValueModalShow(false)}
        title="Set Button Value"
        size="md"
      >
        <PriceTabs
          buttonList={buttonList}
          fetchButtonList={fetchButtonList}
          onClose={() => setButtonValueModalShow(false)}
        />
      </CommonModal>
    </>
  );
};

export default PlaceBetBox;
