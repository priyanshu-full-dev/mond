import React from "react";
import "./TeenSin.css";
import BetLock from "./BetLock";

const TeenSin = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getBet = (nat) => {
    const item = data?.sub?.find((x) => x.nat === nat);
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };

  const renderCell = (nat) => {
    const bet = getBet(nat);
    return (
      <td
        className="back-cell position-relative p-0"
        onClick={() => onSelect({ ...bet, otype: "back" }, data)}
      >
        {bet?.gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <div className="common-casino-nation-detail text-center">
          <span className="mx-auto">{bet?.b}</span>
          <div className="casino-nation-book  market-nation-book text-center">
            <span
              className={`${
                bet?.profitLoss >= 0 ? "text-success" : "text-danger"
              } market-book mx-auto`}
            >
              {bet?.profitLoss}
            </span>
          </div>
        </div>
      </td>
    );
  };

  const lucky9 = getBet("Lucky 9");
  const isLucky9Suspended = lucky9?.gstatus === "SUSPENDED";

  const playerRows = (prefix) => (
    <tr>
      {["", "High Card", "Pair", "Color Plus"].map((type, i) =>
        renderCell(type ? `${type} ${prefix}` : `Player ${prefix}`)
      )}
    </tr>
  );

  return (
    <div className="baccarat29 lock-top bg-table" style={{ marginTop: "5px" }}>
      <div className="com-casino-table-box ">
        {/* Player A */}
        <div
          className="com-casino-table-child-box"
          style={{ background: "#f2f2f2" }}
        >
          <div className="casino-table-header">
            <div className="">
              <b>Player A</b>
            </div>
          </div>
          <table className="casino-table-poison w-100">
            <tbody>
              <tr>
                <td className="p-0">
                  <div className="casino-odds-box">Winner</div>{" "}
                </td>
                <td className="p-0">
                  <div className="casino-odds-box">High Card</div>
                </td>
                <td className="p-0">
                  <div className="casino-odds-box">Pair</div>
                </td>
                <td className="p-0">
                  <div className="casino-odds-box">Color Plus</div>
                </td>
              </tr>
              {playerRows("A")}
            </tbody>
          </table>
        </div>

        {/* Player B */}
        <div
          className="com-casino-table-child-box"
          style={{ background: "#f2f2f2" }}
        >
          <div className="casino-table-header">
            <div className="">
              <b>Player B</b>
            </div>
          </div>
          <table className="casino-table-poison w-100">
            <tbody>
              <tr>
                <td className="p-0">
                  <div className="casino-odds-box">Winner</div>{" "}
                </td>
                <td className="p-0">
                  <div className="casino-odds-box">High Card</div>
                </td>
                <td className="p-0">
                  <div className="casino-odds-box">Pair</div>
                </td>
                <td className="p-0">
                  <div className="casino-odds-box">Color Plus</div>
                </td>
              </tr>
              {playerRows("B")}
            </tbody>
          </table>
        </div>
      </div>

      {/* Lucky 9 */}
      <div className="casino-table-full-box mt-3">
        <img src="/v91/static/front/img/lucky9.png" alt="Lucky 9" />
        <div className="casino-table-full-box-w-box">
          <div
            className="casino-odds-box back w-50 position-relative"
            onClick={() => onSelect({ ...lucky9, otype: "back" }, data)}
          >
            <span className="casino-odds">
              {isLucky9Suspended && (
                <BetLock content={<div className="lock-img" />} />
              )}
              {lucky9?.b}
            </span>
          </div>
          <div
            className="casino-odds-box lay w-50 position-relative"
            onClick={() => onSelect({ ...lucky9, otype: "lay" }, data)}
          >
            <span className="casino-odds ">
              {isLucky9Suspended && (
                <BetLock content={<div className="lock-img" />} />
              )}
              {lucky9?.l}
            </span>
          </div>
          <div className="casino-nation-book  w-100 text-center">
            <span
              className={`${
                lucky9?.profitLoss >= 0 ? "text-success" : "text-danger"
              } market-book mx-auto`}
            >
              {lucky9?.profitLoss}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeenSin;
