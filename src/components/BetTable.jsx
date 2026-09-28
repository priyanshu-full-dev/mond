import React from "react";
import "./BetTable.css";
import Spinner from "./spinner";

const BetTable = ({ columns, rows, loading }) => {
  return (
    <div className="bet-table">
      {/* Header */}
      <div className="bet-table-header">
        {columns.map((col, idx) => (
          <div
            key={idx}
            className={`${idx === 0 ? "bet-nation-name" : "bet-nation-odd"}`}
          >
            <b>{col}</b>
          </div>
        ))}
      </div>

      {/* Body */}
      <div className="bet-table-body">
        {loading ? (
          <div
            className="bet-table-row text-center"
            style={{ width: "100%", height: "15rem" }}
          >
            <Spinner />
          </div>
        ) : rows && rows.length > 0 ? (
          rows.map((row, rowIndex) => (
            <div key={rowIndex} className="bet-table-row">
              {/* Game Name */}
              <div className="bet-nation-name">{row[columns[0]]}</div>

              {/* Mobile-only labels */}
              {columns.slice(1).map((col, idx) => (
                <div key={`label-${idx}`} className="bet-nation-odd d-xl-none">
                  <b>{col}</b>
                </div>
              ))}

              {/* Actual Odds/Values */}
              {columns.slice(1).map((col, idx) => (
                <div key={`value-${idx}`} className="bet-nation-odd">
                  {row[col]}
                </div>
              ))}
            </div>
          ))
        ) : (
          <div className="bet-table-row text-center" style={{ width: "100%" }}>
            No data available
          </div>
        )}
      </div>
    </div>
  );
};

export default BetTable;
