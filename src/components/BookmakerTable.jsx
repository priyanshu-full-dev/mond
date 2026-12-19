"use client";
import React, { useRef, useEffect, useState } from "react";
import "./RunTable.css";
import { formatNumber, renderMinMaxBox } from "@/libs/utils";

const BookmakerTable = ({
  data,
  onSelect,
  selectedBet,
  stake,
  spotsData,
  isCasino = false,
  renderInlineBetBox,
  // bet_limit,
}) => {
  const prevOddsRef = useRef({});
  const [blinkCells, setBlinkCells] = useState({});
  // const minLimit = bet_limit?.min;
  // const maxLimit = bet_limit?.max;
  useEffect(() => {
    let newBlinks = {};

    data.section.forEach((item, idx) => {
      ["back", "lay"].forEach((type) => {
        const oddsObj = item.odds?.find((o) => o.otype === type);
        const key = `${idx}-${type}`;
        const prev = prevOddsRef.current[key];

        if (prev !== undefined && Number(prev) !== Number(oddsObj?.odds)) {
          newBlinks[key] = true; // trigger blink
        }

        prevOddsRef.current[key] = oddsObj?.odds;
      });
    });

    if (Object.keys(newBlinks).length > 0) {
      setBlinkCells(newBlinks);
      const timer = setTimeout(() => setBlinkCells({}), 200);
      return () => clearTimeout(timer);
    }
  }, [data]);

  return (
    <div className={`bookmaker-table BookmakerTableNew`}>
      <table className="common-table table table-bordered table-sm m-0">
        <thead>
          <tr>
            <th className="p-0">
              {renderMinMaxBox(data?.min, data?.max, true)}
            </th>
            <th className="text-center bg-info text-dark market-responsive-w-80">
              Back
            </th>
            <th className="text-center bg-pink text-dark market-responsive-w-80">
              Lay
            </th>
          </tr>
        </thead>
        <tbody>
          {data.section.map((item, idx) => {
            const getOdd = (otype, name) => {
                if (!item.odds) return undefined;
                return item.odds.find((o) => o.otype === otype && o.oname === name);
            };

            const back = getOdd("back", "back1");
            const lay = getOdd("lay", "lay1");

            const gStatusUpper = String(item?.gstatus || "").trim().toUpperCase();
            const isMarketClosed =
              Number(data?.gscode) === 0 ||
              (data?.status === "SUSPENDED" && Number(data?.gscode) !== 1);
            const isSuspended =
              isMarketClosed ||
              Number(item?.gscode) === 0 ||
              (gStatusUpper.length > 0 && !["ACTIVE", "OPEN"].includes(gStatusUpper));
            const profitLoss =
              spotsData?.sdata?.find((data) => String(data?.sid) === String(item?.sid))
                ?.amount ?? 0;
            const newAmt = Number(
              (item?.sid === selectedBet?.bet?.sid
                ? (selectedBet?.odds?.otype === "lay" ? -1 : 1) *
                  ((stake * parseFloat(selectedBet?.odds?.odds)) / 100)
                : (selectedBet?.odds?.otype === "lay" ? 1 : -1) * stake
              ).toFixed(2)
            );

            const latestAmount = profitLoss + newAmt;
            const inlineBetEl = renderInlineBetBox?.(data, item);
            return (
              <React.Fragment key={idx}>
                <tr>
                  <td className="p-0 vertical-align-unset">
                    <div className="common-market-nation-detail">
                      <span className="common-market-nation-name">
                        <b>{item.nat}</b>
                      </span>
                      <div className="market-nation-book">
                        {/* casino-nation-book common-market-nation-detail-result w-auto */}
                        {spotsData?.sdata && (
                          <span
                            className={`${
                              profitLoss >= 0 ? "text-success" : "text-danger"
                            } market-book `}
                          >
                            {formatNumber(profitLoss)}
                          </span>
                        )}
                        {stake &&
                        selectedBet?.odds?.odds &&
                        (isCasino
                          ? selectedBet?.data?.gtype === data?.gtype
                          : selectedBet?.data?.mid === data?.mid) ? (
                          <span
                            className={`${
                              latestAmount >= 0
                                ? "text-success "
                                : "text-danger"
                            } market-live-book d-none d-xl-block `}
                          >
                            {`${formatNumber(latestAmount)}`}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  {isSuspended ? (
                    <td
                      colSpan={2}
                      className="text-center  text-danger"
                      style={{ background: "#373636d6" }}
                    >
                      <div
                        className="d-flex justify-content-center align-items-center"
                        style={{
                          height: "33px",
                          fontSize: "16px",
                          color: "#ff0000",
                        }}
                      >
                        <b>{item.gstatus}</b>
                      </div>
                    </td>
                  ) : (
                    <>
                      <td
                        className={`text-center market-responsive-w-80 text-dark ${
                          blinkCells[`${idx}-back`] ? "bet-blink" : "bg-info"
                        }`}
                        onClick={() => onSelect(item, back, data)}
                      >
                        <div
                          className="market-odd"
                          style={{ paddingTop: "2px" }}
                        >
                          {back?.odds || "-"}
                        </div>

                        <div
                          className="market-volume"
                          style={{ paddingBottom: "2px" }}
                        >
                          {back?.size || "-"}
                        </div>
                      </td>
                      <td
                        className={`text-center market-responsive-w-80 text-dark ${
                          blinkCells[`${idx}-lay`] ? "bet-blink" : "bg-pink"
                        }`}
                        onClick={() => onSelect(item, lay, data)}
                      >
                        <div
                          className="market-odd"
                          style={{ paddingTop: "2px" }}
                        >
                          {lay?.odds || "-"}
                        </div>
                        <div
                          className="market-volume"
                          style={{ paddingBottom: "2px" }}
                        >
                          {lay?.size || "-"}
                        </div>
                      </td>
                    </>
                  )}
                </tr>
                {inlineBetEl && (
                  <tr className="mob-inline-bet-row">
                    <td colSpan={3} className="p-0 border-0">
                      {inlineBetEl}
                    </td>
                  </tr>
                )}
                {item?.rem && (
                  <tr>
                    <td colSpan={3}>
                      <marquee scrollamount="3" className="market-remark-table">
                        {item?.rem}
                      </marquee>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
      {data?.rem && (
        <marquee scrollamount="3" className="market-remark-table">
          {data?.rem}
        </marquee>
      )}
    </div>
  );
};

export default BookmakerTable;
