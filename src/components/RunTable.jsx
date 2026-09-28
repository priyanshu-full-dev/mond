"use client";
import React, { useEffect, useState } from "react";
import "./RunTable.css";
import CommonTable from "./CommonTable";
import { Link } from "react-router-dom";
import { groupColumnMajor, renderMinMaxBox } from "@/libs/utils";
import Title from "./Title";

// Update: Accepts a flag to toggle suspended box visibility
const renderBackBox = (label, back, stake, showSuspended, onClick) => (
  <div
    className="odd-even-block"
    onClick={() => {
      if (!showSuspended) {
        onClick();
      }
    }}
    style={{ cursor: showSuspended ? "not-allowed" : "pointer" }}
  >
    {showSuspended && (
      <div className="suspended-box">
        <div className="lock-img" />
      </div>
    )}
    <div className="odd-even-value">{back}</div>
    <div className="odd-even-stake">{stake}</div>
  </div>
);

const createRow = (
  label,
  back,
  stake,
  min = "50.00",
  max = "25K",
  showSuspended,
  onClick,
  profitLoss
) => ({
  " ": (
    <div className="d-flex justify-content-space-between">
      <div className="w-100 table-text-details">
        {label}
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
    </div>
  ),
  Back: renderBackBox(label, back, stake, showSuspended, onClick),
  "": renderMinMaxBox(min, max),
});

const RunTable = ({ onSelect, data, bookBet }) => {
  const [showSuspended, setShowSuspended] = useState(true);
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  useEffect(() => {
    let timeoutId;

    const toggleSuspended = () => {
      setShowSuspended((prev) => {
        const next = !prev;
        timeoutId = setTimeout(toggleSuspended, next ? 17000 : 10000);
        return next;
      });
    };

    timeoutId = setTimeout(toggleSuspended, 17000);

    return () => clearTimeout(timeoutId);
  }, []);

  const columns = [" ", "Back", ""];

  const groupedTables = groupColumnMajor(data?.sub);

  return (
    <>
      <Title label="Runs" className="mt-1" />
      <div className="row row5 run-table-wrapper p-0 m-0">
        {groupedTables?.map((group, index) => {
          const rows = group?.map((item) =>
            createRow(
              item.nat,
              item?.b?.toFixed(2),
              item.max,
              item?.min?.toFixed(2),
              item.max >= 1000
                ? `${Math.floor(item.max / 1000)}K`
                : item.max.toString(),
              item.gstatus === "SUSPENDED",
              () => onSelect({ ...item, otype: "back" }, data),
              spotsData?.sdata?.find((data) => data?.sid === item?.sid)?.amount
            )
          );

          return (
            <div key={index} className="col-12 col-md-4 px-1 lucky15-table">
              <CommonTable columns={columns} rows={rows} />
            </div>
          );
        })}
      </div>
    </>
  );
};
export default RunTable;
