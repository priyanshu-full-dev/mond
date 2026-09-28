import React from "react";
import "./Lucky5.css";
import BetLock from "./BetLock";

const Aaa = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const players = ["Amar", "Akbar", "Anthony"];
  const evenOdd = ["Even", "Odd"];
  const redBlack = ["Red", "Black"];
  const underOver = ["Under 7", "Over 7"];
  const cards = [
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

  const getSubByNat = (nat) => data?.sub?.find((item) => item.nat === nat);

  const renderLockIfSuspended = (item) =>
    item?.gstatus === "SUSPENDED" && (
      <BetLock content={<div className="lock-img" />} />
    );

  return (
    <div className="casino-table" style={{ marginTop: "5px" }}>
      {/* <div className="d-flex"> */}
      <div className="aaa-top-box-main">
        {players.map((name, i) => {
          const item = getSubByNat(name);
          const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
          return (
            <div className="aaa-top-box" key={name}>
              <div className="text-center title-responsive">
                <b>{`${String.fromCharCode(65 + i)}. ${name}`}</b>
                <div className="casino-nation-book  d-md-none">
                  <span
                    className={`${
                      profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book `}
                  >
                    {profitLoss}
                  </span>
                </div>
              </div>
              <div>
                <div className="d-flex gap-0 gap-md-2">
                  <div
                    className="casino-odds-box back w-100 rounded-0 position-relative"
                    onClick={() => onSelect({ ...item, otype: "back" })}
                  >
                    {renderLockIfSuspended(item)}
                    {item?.b}
                  </div>
                  <div
                    className="casino-odds-box lay w-100 rounded-0 position-relative"
                    onClick={() => onSelect({ ...item, otype: "lay" })}
                  >
                    {renderLockIfSuspended(item)}
                    {item?.l}
                  </div>
                </div>
                <div className="casino-nation-book  text-center d-none d-md-block">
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
          );
        })}
      </div>
      {/* </div> */}

      <div className="casino-table-box flex-nowrap p-0 d-flex mt-3 gap-1 pe-1">
        {/* EVEN/ODD */}
        <div
          className="casino-table-left-box border-new p-1 pb-0 flex-column"
          style={{ width: "33.33%" }}
        >
          {evenOdd.map((label) => {
            const item = getSubByNat(label);
            const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
            return (
              <div className="lucky7odds w-100 mb-1" key={label}>
                <div className="casino-odds text-center">{item?.b}</div>
                <div
                  className="casino-odds-box back casino-odds-box-theme position-relative"
                  style={{ margin: "5px 0px" }}
                  onClick={() => onSelect({ ...item, otype: "back" })}
                >
                  {renderLockIfSuspended(item)}
                  <span className="casino-odds">{label}</span>
                </div>
                <div className="casino-nation-book text-center">
                  <span
                    className={`${
                      profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book mx-auto`}
                  >
                    {profitLoss}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* RED/BLACK */}
        <div
          className="casino-table-left-box border-new p-1  pb-0 flex-column"
          style={{ width: "33.33%" }}
        >
          {redBlack.map((label) => {
            const item = getSubByNat(label);
            const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
            return (
              <div className="lucky7odds w-100 mb-1" key={label}>
                <div className="casino-odds text-center">{item?.b}</div>
                <div
                  className="casino-odds-box back casino-odds-box-theme position-relative"
                  style={{ margin: "5px 0px" }}
                  onClick={() => onSelect({ ...item, otype: "back" })}
                >
                  {renderLockIfSuspended(item)}
                  <span className="casino-odds">
                    <span className="card-icon">
                      <span
                        className={label === "Red" ? "card-red" : "card-black"}
                      >
                        <span>{label === "Red" ? "{ [" : "} ]"}</span>
                      </span>
                    </span>
                  </span>
                </div>
                <div className="casino-nation-book  text-center">
                  <span
                    className={`${
                      profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book mx-auto`}
                  >
                    {profitLoss}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* UNDER/OVER 7 */}
        <div
          className="casino-table-left-box border-new p-1 pb-0 flex-column"
          style={{ width: "33.33%" }}
        >
          {underOver.map((label) => {
            const item = getSubByNat(label);
            const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
            return (
              <div className="lucky7odds w-100 mb-1" key={label}>
                <div className="casino-odds text-center">{item?.b}</div>
                <div
                  className="casino-odds-box back casino-odds-box-theme position-relative"
                  style={{ margin: "5px 0px" }}
                  onClick={() => onSelect({ ...item, otype: "back" })}
                >
                  {renderLockIfSuspended(item)}
                  <span className="casino-odds">{label}</span>
                </div>
                <div className="casino-nation-book text-center">
                  <span
                    className={`${
                      profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book mx-auto`}
                  >
                    {profitLoss}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cards */}
      <div className="casino-table-full-box-aaa aaacards mt-3">
        <div className="casino-odds w-100 text-center mb-2">
          {getSubByNat(`Card A`)?.b ?? 0}
        </div>
        <div className="d-flex justify-content-center flex-wrap">
          {cards.map((card) => {
            const item = getSubByNat(`Card ${card}`);
            const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
            return (
              <div className="card-odd-box-ab cursor-pointer" key={card}>
                <div
                  className="position-relative position-relative text-center"
                  onClick={() => onSelect({ ...item, otype: "back" })}
                >
                  {renderLockIfSuspended(item)}
                  <img
                    src={`/v91/static/front/img/cards/${card}.png`}
                    alt={`Card ${card}`}
                  />
                </div>
                <div className="casino-nation-book  text-center">
                  <span
                    className={`${
                      profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book `}
                  >
                    {profitLoss}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Aaa;
