"use client";
import React, { useRef, useEffect, useState } from "react";
import "./MatchTable.css";
import { renderMinMaxBox } from "@/libs/utils";

const MatchTable = ({
  data,
  onSelect,
  selectedBet,
  stake,
  spotsData,
  renderInlineBetBox,
  // bet_limit,
}) => {
  const prevOddsRef = useRef({});
  const [blinkCells, setBlinkCells] = useState({});
  // const minLimit = bet_limit?.min;
  // const maxLimit = bet_limit?.max;
  const toNum = (v, fallback = 0) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
  };

  /** Get Top 3 Odds (Back / Lay) */
  const getOdds = (item, type) =>
    item.odds
      ?.filter((o) => o.otype === type)
      .sort((a, b) => (type === "back" ? b.tno - a.tno : a.tno - b.tno))
      .slice(0, 3);

  /** Blink When Odds Change */
  useEffect(() => {
    let newBlinks = {};
    data.section.forEach((item, idx) => {
      ["back", "lay"].forEach((type) => {
        const arr = getOdds(item, type) || [];
        arr.forEach((o, i) => {
          const key = `${idx}-${type}-${i}`;
          const prev = prevOddsRef.current[key];

          if (prev !== undefined && Number(prev) !== Number(o.odds)) {
            newBlinks[key] = true;
          }
          prevOddsRef.current[key] = o.odds;
        });
      });
    });

    if (Object.keys(newBlinks).length > 0) {
      setBlinkCells(newBlinks);
      const timer = setTimeout(() => setBlinkCells({}), 200);
      return () => clearTimeout(timer);
    }
  }, [data]);

  /** Check if Market Has Only Single Back */
  const hasOnlySingleBack =
    data?.section?.every((item) => getOdds(item, "lay")?.length === 0) &&
    data?.section
      ?.filter((item) => getOdds(item, "back")?.length > 0)
      .every((item) => getOdds(item, "back")?.length === 1);
  const checkMinMax = () => {
    // if (gameEtId === "1") {
    return renderMinMaxBox(
      data?.min,
      !data?.iplay ? 1 : data?.maxb > 0 ? data?.maxb : data?.max,
      false,
    );
    // }

    // return renderMinMaxBox(
    //   false,
    //   data?.maxb > 0 ? data?.maxb : data?.max,
    //   false,
    // );
  };

  return (
    <div className="game-market MatchTableNew">
      <div className="market-main">
        {/* HEADER */}
        <div className={`${hasOnlySingleBack ? "d-none" : "market-header"}`}>
          <div className="market-nation-detail">
            <span className="market-nation-name">{checkMinMax()}</span>
          </div>

          {/* Empty for spacing like old table */}
          {data?.ocnt > 2 && (
            <>
              <div className="market-odd-box no-border d-none d-md-block empty-box"></div>
              <div className="market-odd-box no-border d-none d-md-block empty-box"></div>
            </>
          )}

          {data?.section?.some((item) => getOdds(item, "back")?.length > 0) && (
            <div className="market-odd-box back">
              <b>Back</b>
            </div>
          )}
          {data?.section?.some((item) => getOdds(item, "lay")?.length > 0) && (
            <div className="market-odd-box lay">
              <b>Lay</b>
            </div>
          )}
          {data?.ocnt > 2 && (
            <>
              <div className="market-odd-box empty-box"></div>
              <div className="market-odd-box no-border empty-box"></div>
            </>
          )}
        </div>

        {/* Body */}
        <div
          className={hasOnlySingleBack ? "market-single-row" : "market-body"}
          data-title="OPEN"
        >
          {data.section.map((item, idx) => {
            const backOdds = getOdds(item, "back");
            const layOdds = getOdds(item, "lay");

            const isMarketClosed =
              Number(data?.gscode) === 0 ||
              (data?.status === "SUSPENDED" && Number(data?.gscode) !== 1);
            const itemStatusUpper = String(item?.gstatus || "").trim().toUpperCase();
            const isSuspended =
              isMarketClosed ||
              Number(item?.gscode) === 0 ||
              (itemStatusUpper.length > 0 &&
                !["ACTIVE", "OPEN"].includes(itemStatusUpper));
            const itemStatus =
              isMarketClosed ? "SUSPENDED" : (item?.gstatus || "SUSPENDED");

            /** profitLoss (existing book aggregated for this runner) */

            const profitLoss = (() => {
              // if no spotsData.sdata, keep old behaviour (0)
              if (!Array.isArray(spotsData?.sdata)) return 0;

              // If spotsData includes a market id (mid) and it doesn't match current data.mid,
              // then ignore it (prevents cross-market bleed)
              if (
                spotsData?.mid &&
                data?.mid &&
                String(spotsData.mid) !== String(data.mid)
              ) {
                return 0;
              }

              // aggregate all spots for this runner (defensive Number parsing)
              const sidStr = String(item?.sid);
              const matched = spotsData.sdata.filter(
                (d) => String(d?.sid) === sidStr,
              );
              const raw = matched.reduce(
                (acc, cur) => acc + (Number(cur?.amount) || 0),
                0,
              );
              if (selectedBet?.customBetType === "cashoutBet") {
                const sidNum = toNum(item?.sid, null);
                if (sidNum === null) return 0;

                const matched = spotsData.sdata.filter(
                  (d) => toNum(d?.sid, null) === sidNum,
                );

                const sum = matched.reduce((acc, cur) => {
                  const cleaned = String(cur?.amount ?? "0").replace(
                    /[,₹$£]/g,
                    "",
                  );
                  const val = Number(cleaned);
                  return acc + (Number.isFinite(val) ? val : 0);
                }, 0);

                return Number(sum.toFixed(2));
              }
              // round to 2 decimals to remove float artifacts
              return Number(raw.toFixed(2));
            })();

            /** Bet Profit / Loss Calculation (normal mode) */
            const stakeNum = toNum(stake, 0);
            const selOddsNum = toNum(selectedBet?.odds?.odds, 0);
            const selOType = String(
              selectedBet?.odds?.otype || "back",
            ).toLowerCase();
            const profitLossNum = toNum(profitLoss, 0);

            // Normal BACK bet logic (as confirmed): win = (odds-1)*stake, loss = -stake
            const winAmount = Number(((selOddsNum - 1) * stakeNum).toFixed(2));
            const lossAmount = -stakeNum;

            // Selected runner shows win (plus existing book) for BACK, or negative for other conventions
            // We add profitLossNum to reflect existing book for display
            const selectedRunnerValue =
              selOType === "back"
                ? Number((profitLossNum + winAmount).toFixed(2))
                : Number((profitLossNum - winAmount).toFixed(2));

            // Other runners show the loss combined with existing book
            const otherRunnerValue =
              selOType === "back"
                ? Number((profitLossNum + lossAmount).toFixed(2))
                : Number((profitLossNum - lossAmount).toFixed(2));

            /** Identify if this row is selected (robust) */
            // Check matching market first
            const selectedMid =
              selectedBet?.data?.mid !== undefined
                ? toNum(selectedBet.data.mid, null)
                : undefined;
            const itemMid =
              data?.mid !== undefined ? toNum(data.mid, null) : undefined;
            const isSameMarket =
              selectedMid !== undefined &&
              itemMid !== undefined &&
              selectedMid === itemMid;

            // Prioritize SID (Selection ID)
            const itemSid = toNum(item?.sid, null);
            const selectedSid =
              selectedBet?.data?.sid !== undefined
                ? toNum(selectedBet.data.sid, null)
                : undefined;
            const fallbackSid =
              selectedBet?.bet?.sid !== undefined
                ? toNum(selectedBet.bet.sid, null)
                : undefined;

            // Fallback to SNO (Selection Number) if SID unavailable or 0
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
              // If we have valid SIDs, use them
              if (itemSid && (selectedSid || fallbackSid)) {
                return itemSid === selectedSid || itemSid === fallbackSid;
              }
              // Otherwise fallback to SNO
              return itemSno === selectedSno || itemSno === fallbackSno;
            })();

            const betProfitLoss = isSelectedRunner
              ? selectedRunnerValue
              : otherRunnerValue;

            /** ------------------------------
             * Cashout / Hedged display logic
             * If selectedBet.strategy exists (e.g. 'layHigher' / 'backLower') we should
             * display the exact `after` values returned by your cashout engine.
             * That must be shown only for the same market.
             * ------------------------------ */
            const isCashoutMode = !!selectedBet?.strategy && isSameMarket;
            // helper to read after value with string/number keys
            const getAfterValueForSid = (afterObj, sid) => {
              if (!afterObj) return 0;
              // try numeric key, then string key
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
            const inlineBetEl = renderInlineBetBox?.(data, item);
            return (
              <React.Fragment key={idx}>
              <div
                className={
                  hasOnlySingleBack
                    ? "market-1-item position-relative"
                    : "market-row"
                }
                data-title={item?.gstatus || "ACTIVE"}
              >
                {/* Label + Books */}
                <div
                  className={` ${
                    backOdds?.length === 1 && layOdds?.length === 0
                      ? "full-w-market-nation-detail"
                      : "market-nation-detail"
                  }`}
                >
                  <span className="market-nation-name">{item.nat}</span>

                  <div className="market-nation-book">
                    {/* EXISTING BOOK (GREEN/RED) */}
                    {spotsData?.sdata && (
                      <span
                        className={`${
                          profitLoss >= 0 ? "text-success" : "text-danger"
                        } market-book`}
                      >
                        {profitLoss.toFixed(2).replace(/\.00$/, "")}
                      </span>
                    )}

                    {/* LIVE BET PROFIT/LOSS or CASHOUT AFTER value */}
                    {isCashoutMode ? (
                      <span
                        className={`${
                          afterValue >= 0 ? "text-success" : "text-danger"
                        } market-live-book d-none d-xl-block`}
                      >
                        {afterValue.toFixed(2).replace(/\.00$/, "")}
                      </span>
                    ) : stake && isSameMarket ? (
                      <span
                        className={`${
                          betProfitLoss >= 0 ? "text-success" : "text-danger"
                        } market-live-book d-none d-xl-block`}
                      >
                        {betProfitLoss.toFixed(2).replace(/\.00$/, "")}
                      </span>
                    ) : null}
                  </div>
                </div>

                {/* SUSPENDED */}
                {isSuspended ? (
                  <div
                    className={`no-border ${
                      hasOnlySingleBack
                        ? "market-odd-box-single-box"
                        : "market-odd-box"
                    }`}
                    style={{
                      flex: hasOnlySingleBack ? "unset" : 1,
                      textAlign: "center",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: "#373636d6",
                      color: "#ff0000",
                      position: hasOnlySingleBack ? "absolute" : "",
                      left: hasOnlySingleBack ? "0" : "",
                      right: hasOnlySingleBack ? "0" : "",
                      width: hasOnlySingleBack ? "100%" : "",
                      minHeight: hasOnlySingleBack ? "38px" : "",
                    }}
                  >
                    <b>
                      {hasOnlySingleBack ? (
                        <div className="lock-img" />
                      ) : (
                        itemStatus
                      )}
                    </b>
                  </div>
                ) : (
                  <>
                    {/* BACK */}
                    {backOdds?.map((o, i) => {
                      const key = `${idx}-back-${i}`;
                      const hasExtra = backOdds.length > 1;

                      return (
                        <div
                          key={key}
                          className={`market-odd-box back${
                            hasExtra ? (i === 1 ? "1" : i === 2 ? "" : "2") : ""
                          } ${blinkCells[key] ? "bet-blink" : ""}`}
                          onClick={() =>
                            (backOdds.length > 1 ? i === 2 : true) &&
                            onSelect(item, o, data)
                          }
                        >
                          <span className="market-odd">{o.odds ?? "-"}</span>
                          <span className="market-volume">{o.size ?? "-"}</span>
                        </div>
                      );
                    })}

                    {/* LAY */}
                    {layOdds?.map((o, i) => {
                      const key = `${idx}-lay-${i}`;

                      return (
                        <div
                          key={key}
                          className={`market-odd-box lay${
                            i === 1 ? "1" : i === 2 ? "2" : ""
                          } ${blinkCells[key] ? "bet-blink" : ""}`}
                          onClick={() => i === 0 && onSelect(item, o, data)}
                        >
                          <span className="market-odd">{o.odds ?? "-"}</span>
                          <span className="market-volume">{o.size ?? "-"}</span>
                        </div>
                      );
                    })}
                  </>
                )}
              </div>
              {inlineBetEl && (
                <div className="mob-inline-bet-flex-row">{inlineBetEl}</div>
              )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MatchTable;
