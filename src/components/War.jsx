"use client";
import React, { useEffect, useState } from "react";
import "./Dtl20.css";
import BetLock from "./BetLock"; // Optional if using lock icon

const War = ({ onSelect, data, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const [tab, setTab] = useState(1);
  const getLabel = (base) => {
    switch (base) {
      case "Winner":
        return "Winner";
      case "Black":
        return (
          <>
            <div class="casino-nation-name">
              <span>Black</span>
              <span class="card-icon ms-1">
                <span class="card-black ">{"}"}</span>
              </span>
              <span class="card-icon ms-1">
                <span class="card-black ">{"]"}</span>
              </span>
            </div>
          </>
        );
      case "Red":
        return (
          <>
            <div class="casino-nation-name">
              <span>Red</span>
              <span class="card-icon ms-1">
                <span class="card-red ">{"{"}</span>
              </span>
              <span class="card-icon ms-1">
                <span class="card-red ">{"["}</span>
              </span>
            </div>
          </>
        );
      case "Odd":
        return "Odd";
      case "Even":
        return "Even";
      case "Spade":
        return (
          <div class="casino-nation-name">
            <img src="/v91/static/front/img/icons/spade.png" />
          </div>
        );
      case "Heart":
        return (
          <div class="casino-nation-name">
            <img src="/v91/static/front/img/icons/heart.png" />
          </div>
        );
      case "Club":
        return (
          <div class="casino-nation-name">
            <img src="/v91/static/front/img/icons/club.png" />
          </div>
        );
      case "Diamond":
        return (
          <div class="casino-nation-name">
            <img src="/v91/static/front/img/icons/diamond.png" />
          </div>
        );
      default:
        return base;
    }
  };

  // Group rows by label (e.g., Winner, Black, Red, etc.)
  const groupedRows = {};
  data?.sub?.forEach((item) => {
    const [label, col] = item.nat.split(" ");
    if (!groupedRows[label]) groupedRows[label] = [];
    groupedRows[label][parseInt(col) - 1] = item;
  });

  const tableHeaders = [
    "",
    ...Array.from({ length: 6 }, (_, i) => (
      <img
        key={i}
        src={`/v91/static/front/img/cards/${data?.card?.split(",")?.[i]}.jpg`}
        alt={`Card ${i + 1}`}
        width={30}
      />
    )),
  ];

  return (
    <div
      className="table-responsive w-100 dtl20 casino-war p-0  lock-top"
      style={{ marginTop: "5px" }}
    >
      <div className="casino-table-header w-100 d-md-none d-lg-none d-xl-none">
        {tableHeaders?.slice(1).map((header, i) => (
          <div
            key={i}
            className="casino-table-header-inner d-flex max-auto justify-content-center"
          >
            {header}
          </div>
        ))}
      </div>
      <ul
        className="menu-tabs  d-md-none d-lg-none d-xl-none nav nav-tabs"
        role="tablist"
      >
        {" "}
        {[1, 2, 3, 4, 5, 6]?.map((item) => (
          <li className="nav-item" role="presentation" key={item}>
            <button
              type="button"
              id="uncontrolled-tab-example-tab-0"
              role="tab"
              data-rr-ui-event-key={0}
              aria-controls="uncontrolled-tab-example-tabpane-0"
              aria-selected="false"
              className={`nav-link ${item === tab ? "active" : ""}`}
              tabIndex={-1}
              onClick={() => setTab(item)}
            >
              {item}
            </button>
          </li>
        ))}
      </ul>
      <div className="d-none d-md-block">
        <table className=" table table-bordered text-center align-middle common-table-padding ">
          <thead>
            <tr>
              {tableHeaders.map((header, i) => (
                <th key={i} className="bg-table" style={{ padding: "2px 0px" }}>
                  {header}
                </th>
              ))}
            </tr>
            <tr>
              <th className="bg-table-row"></th>
              {[1, 2, 3, 4, 5, 6].map((num) => (
                <th
                  key={num}
                  className="bg-table-row"
                  style={{ padding: "2px 0px" }}
                >
                  {num}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {Object.keys(groupedRows).map((key, rowIdx) => (
              <tr key={rowIdx}>
                <td className="responsive-w-40 bg-table-row">
                  {getLabel(key)}
                </td>
                {Array.from({ length: 6 }, (_, colIdx) => {
                  const cellData = groupedRows[key][colIdx];
                  const profitLoss = spotsData?.sdata?.find(
                    (data) => data?.sid === cellData?.sid
                  )?.amount;
                  return (
                    <td
                      key={colIdx}
                      className="bg-primary text-white position-relative cursor-pointer responsive-w-10"
                      onClick={() =>
                        onSelect({ ...cellData, otype: "back" }, data)
                      }
                      style={{ padding: "2px 0px" }}
                    >
                      <div className="common-casino-nation-detail text-center">
                        {cellData?.gstatus === "SUSPENDED" ? (
                          <BetLock content={<div className="lock-img" />} />
                        ) : (
                          <span className="mx-auto">
                            {parseFloat(cellData?.b || 0).toFixed(2)}
                          </span>
                        )}
                        {profitLoss && (
                          <div className=" casino-nation-book  text-center zIndex-1 justify-content-center mx-auto">
                            <span
                              className={`${
                                profitLoss >= 0 ? "text-success" : "text-danger"
                              } market-book `}
                            >
                              {profitLoss}
                            </span>
                          </div>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="d-md-none">
        <div className="row p-0 m-0">
          {/* Left side table */}
          {/* Left side table */}
          <div className="col-6 p-0 m-0">
            <table className="table mb-0 common-table-padding ">
              <tbody>
                {["Winner", "Black", "Red", "Odd", "Even"].map(
                  (label, rowIdx) => {
                    // Find first item for this label
                    const cellData = data?.sub?.find((item) =>
                      item.nat?.endsWith(tab)
                    );
                    const profitLoss = spotsData?.sdata?.find(
                      (s) => s?.sid === cellData?.sid
                    )?.amount;

                    return (
                      <tr key={rowIdx}>
                        {/* Label cell */}
                        <td
                          className="responsive-w-60"
                          style={{ verticalAlign: "middle" }}
                        >
                          {getLabel(label)}
                        </td>

                        {/* Odds cell */}
                        <td
                          className="bg-primary text-white position-relative cursor-pointer responsive-w-40 p-0"
                          onClick={() =>
                            onSelect({ ...cellData, otype: "back" }, data)
                          }
                          style={{ padding: "2px 0px" }}
                        >
                          <div className="common-casino-nation-detail text-center">
                            {/* Suspended / Odds */}
                            {cellData?.gstatus === "SUSPENDED" ? (
                              <BetLock content={<div className="lock-img" />} />
                            ) : (
                              <span className="mx-auto">
                                {parseFloat(cellData?.b || 0).toFixed(2)}
                              </span>
                            )}

                            {/* Profit / Loss */}
                            {profitLoss !== undefined && (
                              <div className="casino-nation-book text-center zIndex-1 justify-content-center mx-auto">
                                <span
                                  className={`${
                                    profitLoss >= 0
                                      ? "text-success"
                                      : "text-danger"
                                  } market-book`}
                                >
                                  {profitLoss}
                                </span>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  }
                )}
              </tbody>
            </table>
          </div>

          {/* Right side table */}
          <div className="col-6 p-0 m-0">
            <table className="table mb-0 common-table-padding ">
              <tbody>
                {["Spade", "Club", "Heart", "Diamond"].map((label, rowIdx) => {
                  // Get first item for this label
                  const cellData = data?.sub?.find((item) =>
                    item.nat?.endsWith(tab)
                  );
                  const profitLoss = spotsData?.sdata?.find(
                    (s) => s?.sid === cellData?.sid
                  )?.amount;

                  return (
                    <tr key={rowIdx}>
                      {/* Label cell (with icon via getLabel) */}
                      <td
                        className="responsive-w-60"
                        style={{ verticalAlign: "middle" }}
                      >
                        {getLabel(label)}
                      </td>

                      {/* Odds cell */}
                      <td
                        className="bg-primary text-white position-relative cursor-pointer responsive-w-40 p-0"
                        onClick={() =>
                          onSelect({ ...cellData, otype: "back" }, data)
                        }
                        style={{ padding: "2px 0px" }}
                      >
                        <div className="common-casino-nation-detail text-center">
                          {/* Suspended / Odds */}
                          {cellData?.gstatus === "SUSPENDED" ? (
                            <BetLock content={<div className="lock-img" />} />
                          ) : (
                            <span className="mx-auto">
                              {parseFloat(cellData?.b || 0).toFixed(2)}
                            </span>
                          )}

                          {/* Profit / Loss */}
                          {profitLoss !== undefined && (
                            <div className="casino-nation-book text-center zIndex-1 justify-content-center mx-auto">
                              <span
                                className={`${
                                  profitLoss >= 0
                                    ? "text-success"
                                    : "text-danger"
                                } market-book`}
                              >
                                {profitLoss}
                              </span>
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default War;
