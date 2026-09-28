// components/CommonTable.js
import React from "react";
import { Table } from "react-bootstrap";
import "./CommonTable.css";
import BetLock from "./BetLock";
const CommonTable = ({
  columns = [],
  rows = [],
  className = "",
  title = "", // <-- add title
}) => {
  return (
    <div className="common-table-wrapper">
      <Table
        bordered
        responsive
        className={`common-table text-center p-0 m-0 ${className}`}
      >
        <thead>
          {title && (
            <tr>
              <th colSpan={columns.length} className="text-center">
                {title}
              </th>
            </tr>
          )}
          <tr>
            {columns.map((col, i) => {
              // ✅ class for each <th>
              const thClass = `th-col-${i} th-${col
                .toLowerCase()
                .replace(/\s+/g, "-")}`;
              return (
                <th key={i} className={thClass}>
                  {col}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIdx) => {
            const isLocked = row?.isLock;
            const updateCol = isLocked
              ? columns?.filter((_, index) => index === 0)
              : columns;

            return (
              <tr key={rowIdx}>
                {updateCol.map((col, colIdx) => {
                  const value = row[col] ?? "-";

                  // ✅ class for each <td>
                  const tdClass = `td-col-${colIdx} td-${col
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`;

                  return (
                    <React.Fragment key={colIdx}>
                      <td className={tdClass}>{value}</td>

                      {isLocked && colIdx === 0 && (
                        <td
                          colSpan={columns?.length - 1}
                          key={"SUSPENDED"}
                          className="position-relative td-locked"
                          style={{ height: isLocked ? "40px" : "" }}
                        >
                          <BetLock content={"SUSPENDED"} />
                        </td>
                      )}
                    </React.Fragment>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};
export default CommonTable;
