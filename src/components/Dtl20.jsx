import React, { useState } from "react";
import "./Dtl20.css";
import BetLock from "./BetLock";

const Dtl20 = ({ onSelect, data, bookBet }) => {
  const [activeTab, setActiveTab] = useState("Dragon");

  const tableHeaders = ["", "Dragon", "Tiger", "Lion"];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getSubValue = (nat) => data?.sub?.find((item) => item.nat === nat);

  const renderCell = (nat) => {
    const item = getSubValue(nat);
    const isSuspended = item?.gstatus === "SUSPENDED";
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;

    return (
      <td
        className="bg-primary text-black position-relative responsive-w-20 cursor-pointer p-0"
        onClick={() => onSelect({ ...item, otype: "back" }, data)}
      >
        {isSuspended && <BetLock content={<div className="lock-img" />} />}
        <div className="common-casino-nation-detail ">
          <span className="mx-auto">{item?.b ?? "0"}</span>
          {profitLoss && (
            <span
              className={`${
                profitLoss >= 0 ? "text-success" : "text-danger"
              } market-book casino-nation-book mx-auto`}
            >
              {profitLoss}
            </span>
          )}
        </div>
      </td>
    );
  };

  const staticRows = [
    { label: "Winner", nats: ["Winner D", "Winner T", "Winner L"] },
    {
      label: (
        <>
          Black <span className="text-black">♠ ♣</span>
        </>
      ),
      nats: ["Black D", "Black T", "Black L"],
    },
    {
      label: (
        <>
          Red <span className="text-danger">♥ ♦</span>
        </>
      ),
      nats: ["Red D", "Red T", "Red L"],
    },
    { label: "Odd", nats: ["Odd D", "Odd T", "Odd L"] },
    { label: "Even", nats: ["Even D", "Even T", "Even L"] },
  ];

  const cardRows = [
    "A",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
  ];
  const leftCards = cardRows.slice(0, 4);
  const rightCards = cardRows.slice(4);

  const renderCardRow = (card) => (
    <tr key={card}>
      <td className="responsive-w-40">
        <img
          src={`/v91/static/front/img/cards/${card}.png`}
          alt={`Card ${card}`}
          width={30}
          className="table-card-img"
        />
      </td>
      {["Dragon", "Tiger", "Lion"].map((type) => renderCell(`${type} ${card}`))}
    </tr>
  );

  const renderHeader = () => (
    <thead>
      <tr>
        {tableHeaders.map((header, idx) => (
          <th
            key={idx}
            className={`${
              idx !== 0
                ? "bg-primary text-white responsive-w-20"
                : "responsive-w-40"
            }`}
            style={{ padding: "2px" }}
          >
            {header}
          </th>
        ))}
      </tr>
    </thead>
  );

  const renderStaticRows = () =>
    staticRows.map((row, idx) => (
      <tr key={idx}>
        <td className="responsive-w-40">{row.label}</td>
        {row.nats.map((nat) => renderCell(nat))}
      </tr>
    ));

  /** For md screen: only one column **/
  const renderMdTable = () => {
    const tabIndex = activeTab === "Dragon" ? 0 : activeTab === "Tiger" ? 1 : 2;

    const renderMdTablePart = (cards) => (
      <table className="table table-bordered text-center align-middle mb-0 pb-0 common-table-padding bg-table-row">
        <thead>
          <tr>
            <th className="responsive-w-60"></th>
            <th className="bg-primary text-white responsive-w-40">
              {activeTab}
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Only render static rows in first table */}
          {cards === leftCards &&
            staticRows.map((row, idx) => (
              <tr key={idx}>
                <td className="responsive-w-40">{row.label}</td>
                {renderCell(row.nats[tabIndex])}
              </tr>
            ))}

          {/* Card rows */}
          {cards.map((card) => (
            <tr key={card}>
              <td className="responsive-w-60">
                <img
                  src={`/v91/static/front/img/cards/${card}.png`}
                  alt={`Card ${card}`}
                  width={30}
                  className="table-card-img"
                />
              </td>
              {renderCell(`${activeTab} ${card}`)}
            </tr>
          ))}
        </tbody>
      </table>
    );

    return (
      <div className="d-flex gap-2">
        <div className="table-responsive w-50">
          {renderMdTablePart(leftCards)}
        </div>
        <div className="table-responsive w-50">
          {renderMdTablePart(rightCards)}
        </div>
      </div>
    );
  };

  return (
    <div className="dtl20 bg-table" style={{ marginTop: "5px" }}>
      {/* Large screen (lg) two tables side by side */}
      <div className="d-none d-lg-flex com-casino-table-box">
        <div className="com-casino-table-child-box bg-table-row">
          <div className="table-responsive w-100">
            <table className="table table-bordered text-center align-middle mb-0 pb-0 common-table-padding">
              {renderHeader()}
              <tbody>
                {renderStaticRows()}
                {leftCards.map(renderCardRow)}
              </tbody>
            </table>
          </div>
        </div>
        <div className="com-casino-table-child-box bg-table-row">
          <div className="table-responsive w-100">
            <table className="table table-bordered text-center align-middle mb-0 pb-0 common-table-padding">
              {renderHeader()}
              <tbody>{rightCards.map(renderCardRow)}</tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Medium screen (md) with tabs */}
      <div className="d-md-block d-lg-none">
        <ul className="nav nav-tabs nav-pills dtl20-nav-pills">
          {["Dragon", "Tiger", "Lion"].map((tab) => (
            <li key={tab} className="nav-item">
              <button
                className={`nav-link ${activeTab === tab ? "active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            </li>
          ))}
        </ul>
        <div className="" style={{ padding: "5px" }}>
          {renderMdTable()}
        </div>
      </div>
    </div>
  );
};

export default Dtl20;
