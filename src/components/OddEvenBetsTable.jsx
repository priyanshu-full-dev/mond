"use client";
import React, { useRef, useEffect, useState } from "react";
import "./RunTable.css";
import { formatAmount, renderMinMaxBox } from "@/libs/utils";

const OddEvenBetsTable = ({ data, onSelect, spotsData, bet_limit, bookBet, renderInlineBetBox }) => {
  const grouped = [[], []]; // 2 columns
  const prevOddsRef = useRef({});
  const [blinkCells, setBlinkCells] = useState({});
  const [isMobile, setIsMobile] = useState(false);

  // const minLimit = bet_limit?.min;
  // const maxLimit = bet_limit?.max;
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  data.section.forEach((item, i) => {
    if (!isMobile) {
      grouped[i % 2].push(item);
    } else {
      grouped[0].push(item);
    }
  });

  // Detect changes in odds
  useEffect(() => {
    let newBlinks = {};

    data.section.forEach((item, rowIdx) => {
      ["back", "lay"].forEach((type) => {
        const oddsList = item.odds
          ?.filter((o) => o.otype === type)
          .sort((a, b) => a.tno - b.tno)
          .slice(0, 3);

        oddsList.forEach((o, idx) => {
          const key = `${rowIdx}-${type}-${idx}`;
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

  const renderRow = (item, rowIdx) => {
    const bets = (bookBet?.bets || []).filter((bet) => String(bet.sectionId) === String(item?.sid));
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    const yesList = item.odds
      ?.filter((o) => o.otype === "back")
      .sort((a, b) => a.tno - b.tno);
    const noList = item.odds
      ?.filter((o) => o.otype === "lay")
      .sort((a, b) => a.tno - b.tno);
    const gStatusUpper = String(item?.gstatus || "").trim().toUpperCase();
    const suspended =
      Number(data?.gscode) === 0 ||
      Number(item?.gscode) === 0 ||
      (gStatusUpper.length > 0 && !["ACTIVE", "OPEN"].includes(gStatusUpper));

    const renderOddsList = (list, type) => (
      <>
        {list.slice(0, 3).map((o, idx) => {
          const key = `${rowIdx}-${type}-${idx}`;
          return (
            <td
              key={idx}
              className={`odds-block text-center market-responsive-w-80 ${
                blinkCells[key] ? "bet-blink" : ""
              } ${type === "back" ? "bg-info text-dark" : "bg-pink"}`}
              onClick={() => !suspended && onSelect(item, o, data)}
            >
              <div className="market-odd">{o.odds || "-"}</div>
              <div className="market-volume">{o.size || "-"}</div>
            </td>
          );
        })}
      </>
    );

    const inlineBetEl = renderInlineBetBox?.(data, item);

    return (
      <React.Fragment key={item.sid}>
        <tr>
          <td className="p-0 vertical-align-unset">
            <div className="common-market-nation-detail">
              <span className="common-market-nation-name"> {item.nat} </span>
              <div className="market-nation-book common-market-nation-detail-result w-auto">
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
          {suspended ? (
            <td
              colSpan={isMobile ? 2 : 3}
              className="text-center  text-danger"
              style={{ background: "#373636d6" }}
            >
              <div
                className="d-flex justify-content-center align-items-center"
                style={{
                  height: "36px",
                  fontSize: "16px",
                  color: "#ff0000",
                }}
              >
                <b>{item.gstatus}</b>
              </div>
            </td>
          ) : (
            <>
              <>{renderOddsList(noList, "lay")}</>
              <>{renderOddsList(yesList, "back")}</>
              {!isMobile && (
                <td className="text-muted small text-center market-responsive-w-80">
                  {renderMinMaxBox(item?.min, item?.max, false)}
                </td>
              )}
            </>
          )}
        </tr>
        {inlineBetEl && (
          <tr className="mob-inline-bet-row">
            <td colSpan={isMobile ? 3 : 4} className="p-0 border-0">
              {inlineBetEl}
            </td>
          </tr>
        )}
        {isMobile && (Number(item?.min) > 0 || Number(item?.max) > 0) && (() => {
          const fmt = (val) => {
            const n = Number(val);
            if (!Number.isFinite(n) || n <= 0) return "";
            if (n >= 10000000) return `${+(n / 10000000).toFixed(2)}Cr`;
            if (n >= 100000) return `${+(n / 100000).toFixed(2)}L`;
            if (n >= 1000) return `${+(n / 1000).toFixed(2)}K`;
            return String(Math.round(n));
          };
          return (
            <tr className="gd-mobile-minmax-row">
              <td colSpan={3}>
                {Number(item?.min) > 0 ? `Min:${fmt(item.min)}` : ""}
                {Number(item?.min) > 0 && Number(item?.max) > 0 ? " " : ""}
                {Number(item?.max) > 0 ? `Max:${fmt(item.max)}` : ""}
              </td>
            </tr>
          );
        })()}
        {item?.rem && (
          <tr>
            <td colSpan={4}>
              <marquee scrollamount="3" className="market-remark-table">
                {item?.rem}
              </marquee>
            </td>
          </tr>
        )}
      </React.Fragment>
    );
  };

  return (
    <div className="fancy-table OddEvenBetsTableNew">
      {grouped
        ?.filter((item) => item?.length > 0)
        ?.map((col, colIdx) => (
          <div key={colIdx} className="fancy-row">
            <table className="common-table table table-bordered table-sm">
              {isMobile && (
                <thead>
                  <tr>
                    <th></th>
                    <th className="text-center bg-info text-dark market-responsive-w-80">
                      Odd
                    </th>
                    <th className="text-center bg-info text-dark market-responsive-w-80">
                      Even
                    </th>
                  </tr>
                </thead>
              )}
              <tbody>
                {col.map((item, rowIdx) =>
                  renderRow(item, colIdx * data.section.length + rowIdx)
                )}
              </tbody>
            </table>
          </div>
        ))}
    </div>
  );
};

export default OddEvenBetsTable;
