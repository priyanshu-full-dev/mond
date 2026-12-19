"use client";
import React, { useRef, useEffect, useState, useMemo } from "react";
import "./RunTable.css";
import { formatAmount, renderMinMaxBox } from "@/libs/utils";
import CommonModal from "./CommonModal";

const FancyBetsTable = ({
  data,
  onSelect,
  spotsData,
  isPart = true,
  isKhado = false,
  isCasino = false,
  selectedBet,
  stake,
  bet_limit,
  renderInlineBetBox,
}) => {
  // const minLimit = bet_limit?.min;
  // const maxLimit = bet_limit?.max;
  const prevOddsRef = useRef({});
  const [blinkCells, setBlinkCells] = useState({});
  const [setRunAmount, setShowRunAmount] = useState(null);
  const [isMobile, setIsMobile] = useState(false); // 👈 state for screen size

  const grouped = [[], []];
  data.section.forEach((item, i) => {
    if (isPart && !isMobile) {
      grouped[i % 2].push(item);
    } else {
      grouped[0].push(item);
    }
  });

  const runDialogData = useMemo(() => {
    return spotsData?.sdata?.find((data) => String(data?.sid) === String(setRunAmount));
  }, [setRunAmount]);

  // 👇 handle screen resize
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 768);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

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
    const profitLoss = spotsData?.sdata?.find(
      (data) => String(data?.sid) === String(item?.sid)
    )?.amount || 0;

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
      <div className={`multi-odds`}>
        {list.slice(0, 3).map((o, idx) => {
          const key = `${rowIdx}-${type}-${idx}`;
          return (
            <div
              key={idx}
              className={`text-center odds-block ${
                blinkCells[key] ? "bet-blink" : ""
              } ${type === "back" ? "bg-info text-dark" : "bg-pink"}`}
              onClick={() => !suspended && onSelect(item, o, data)}
            >
              <div className="market-odd">{o.odds || "-"}</div>
              <div className="market-volume">{o.size || "-"}</div>
            </div>
          );
        })}
      </div>
    );

    const inlineBetEl = renderInlineBetBox?.(data, item);

    return (
      <React.Fragment key={item.sid}>
        <tr>
          <td className="cursor-pointer p-0 vertical-align-unset">
            <div
              className="common-market-nation-detail"
              onClick={() => setShowRunAmount(item.sid)}
            >
              <div className="common-market-nation-detail-inner">
                {item.nat}
              </div>
              <div className="market-nation-book common-market-nation-detail-result w-auto">
                <span
                  className={`${
                    Number(profitLoss) >= 0 ? "text-success" : "text-danger"
                  } market-book font-weight-normal`}
                >
                  {Number(profitLoss) !== 0 ? profitLoss : ""}
                </span>

              </div>
            </div>
          </td>
          {suspended ? (
            <td
              colSpan={isMobile ? 2 : 3} // 👈 adjust colspan for mobile
              className={`text-center text-danger ${isMobile ? "w-160" : ""}`}
              style={{ background: "#373636d6" }}
            >
              <div
                className="d-flex justify-content-center align-items-center"
                style={{
                  minHeight: "36px",
                  fontSize: "16px",
                  color: "#ff0000",
                  zIndex: 99,
                }}
              >
                <b>{item.gstatus}</b>
              </div>
            </td>
          ) : (
            <>
              {!isKhado && (
                <td className="text-center market-responsive-w-80">
                  {renderOddsList(noList, "lay")}
                </td>
              )}
              <td className="text-center market-responsive-w-80">
                {renderOddsList(yesList, "back")}
              </td>
              {!isMobile && ( // 👈 hide on mobile
                <td className="text-muted small text-center market-responsive-w-80">
                  {renderMinMaxBox(item?.min, item?.max, false)}
                </td>
              )}
            </>
          )}
        </tr>
        {inlineBetEl && (
          <tr className="mob-inline-bet-row">
            <td colSpan={isMobile ? (isKhado ? 2 : 3) : 4} className="p-0 border-0">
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
              <td colSpan={isKhado ? 2 : 3}>
                {Number(item?.min) > 0 ? `Min:${fmt(item.min)}` : ""}
                {Number(item?.min) > 0 && Number(item?.max) > 0 ? " " : ""}
                {Number(item?.max) > 0 ? `Max:${fmt(item.max)}` : ""}
              </td>
            </tr>
          );
        })()}
        {item?.rem && (
          <tr>
            <td colSpan={isMobile ? 3 : 4}>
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
    <div className="fancy-table FancyBetsTableNew">
      {grouped
        ?.filter((item) => item?.length > 0)
        ?.map((col, colIdx) => (
          <div key={colIdx} className="fancy-row">
            <table className="common-table table table-bordered table-sm">
              <thead>
                <tr>
                  <th></th>
                  {!isKhado && (
                    <th className="text-center bg-pink text-dark market-responsive-w-80">
                      No
                    </th>
                  )}
                  <th className="text-center bg-info text-dark market-responsive-w-80">
                    {isKhado ? "Back" : "Yes"}
                  </th>
                  {!isMobile && <th className="market-responsive-w-80"></th>}
                </tr>
              </thead>
              <tbody>
                {col.map((item, rowIdx) =>
                  renderRow(item, colIdx * data.section.length + rowIdx)
                )}
              </tbody>
            </table>
          </div>
        ))}
      <CommonModal
        show={!!runDialogData}
        className="rules-model"
        onHide={() => setShowRunAmount(false)}
        title="Run Amount"
        size="sm"
      >
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead>
              <tr>
                <th>Run</th>
                <th className="text-end">Amount</th>
              </tr>
            </thead>
            <tbody>
              {runDialogData?.calcTable?.map((item, index) => (
                <tr key={index}>
                  <td>{item?.run}</td>
                  <td
                    className={`${
                      item?.profitLoss >= 0 ? "text-success" : "text-danger"
                    } text-end`}
                  >
                    {item?.profitLoss}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CommonModal>
    </div>
  );
};

export default FancyBetsTable;
