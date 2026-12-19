"use client";
import React, { useRef, useEffect, useState } from "react";
import "./RunTable.css";
import { renderMinMaxBox } from "@/libs/utils";

const CricketCasinoTable = ({ data, onSelect, spotsData, bet_limit, bookBet, renderInlineBetBox }) => {
  const prevOddsRef = useRef({});
  const [blinkCells, setBlinkCells] = useState({});
  // const minLimit = bet_limit?.min;
  // const maxLimit = bet_limit?.max;
  useEffect(() => {
    let newBlinks = {};

    data.section.forEach((item, rowIdx) => {
      const back = item.odds?.find((o) => o.otype === "back");
      const key = `${rowIdx}-back`;
      const prev = prevOddsRef.current[key];

      if (prev !== undefined && Number(prev) !== Number(back?.odds)) {
        newBlinks[key] = true;
      }

      prevOddsRef.current[key] = back?.odds;
    });

    if (Object.keys(newBlinks).length > 0) {
      setBlinkCells(newBlinks);
      const timer = setTimeout(() => setBlinkCells({}), 200);
      return () => clearTimeout(timer);
    }
  }, [data]);

  return (
    <div className="bookmaker-table CricketCasinoTableNew">
      <table className="common-table table table-bordered table-sm m-0">
        <thead>
          <tr>
            <th>{renderMinMaxBox(data?.min, data?.max, true)}</th>
            <th className="text-center bg-info text-dark market-responsive-w-80">
              Back
            </th>
          </tr>
        </thead>
        <tbody>
          {data.section.map((item, idx) => {
            const back = item.odds?.find((o) => o.otype === "back");
            const gStatusUpper = String(item?.gstatus || "").trim().toUpperCase();
            const isSuspended =
              Number(data?.gscode) === 0 ||
              Number(item?.gscode) === 0 ||
              (gStatusUpper.length > 0 && !["ACTIVE", "OPEN"].includes(gStatusUpper));
            const bets = (bookBet?.bets || []).filter((bet) => String(bet.sectionId) === String(item?.sid));
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    const inlineBetEl = renderInlineBetBox?.(data, item);
            return (
              <React.Fragment key={idx}>
                <tr>
                  <td className="p-0 vertical-align-unset">
                    <div className="common-market-nation-detail">
                      <div className="common-market-nation-name">
                        {item.nat}
                      </div>
                      <div className="market-nation-book">
                        <span
                          className={`${
                            profitLoss >= 0 ? "text-success" : "text-danger"
                          } market-book `}
                        >
                          {profitLoss}
                        </span>
                      </div>
                    </div>
                  </td>
                  {isSuspended ? (
                    <td
                      colSpan={2}
                      className="text-center position-relative"
                      style={{ background: "#373636d6", height: "31px" }}
                    >
                      <div className="d-flex justify-content-center align-items-center">
                        <div className="lock-img" />
                      </div>
                    </td>
                  ) : (
                    <td
                      className={`text-center market-responsive-w-80  text-dark ${
                        blinkCells[`${idx}-back`] ? "bet-blink" : "bg-info"
                      }`}
                      onClick={() => onSelect(item, back, data)}
                    >
                      <div className="market-odd">{back?.odds || "-"}</div>
                      <div className="market-volume">{back?.size || "-"}</div>
                    </td>
                  )}
                </tr>
                {inlineBetEl && (
                  <tr className="mob-inline-bet-row">
                    <td colSpan={2} className="p-0 border-0">
                      {inlineBetEl}
                    </td>
                  </tr>
                )}
                {item?.rem && (
                  <tr>
                    <td colSpan={2}>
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

export default CricketCasinoTable;
