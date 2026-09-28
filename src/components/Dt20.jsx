import React from "react";
import BetLock from "./BetLock";

const Dt20 = ({ onSelect, data, bookBet }) => {
  const sub = data?.sub || [];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const imageUrl = (card) =>
    `/v91/static/front/img/cards/${card == 1 ? "A" : card}.png`;

  const getByNat = (nat) => {
    const item = sub.find((item) => item.nat === nat);
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };
  const getCards = (side) =>
    sub
      .filter((item) => item.nat.startsWith(`${side} Card`))
      .sort((a, b) => a.sr - b.sr);

  const dragonItem = getByNat("Dragon");
  const tigerItem = getByNat("Tiger");

  const isDragonBet = Math.abs(dragonItem?.profitLoss || 0) > 0;
  const isTigerBet = Math.abs(tigerItem?.profitLoss || 0) > 0;

  const renderOddBox = (bet, label, className = "", isDisabled = false) => (
    <div key={label} className={`dt20-odd-box ${className} w-100 text-center`}>
      <div className="casino-odds text-center ">
        <b>{bet?.b ?? "-"}</b>
      </div>
      <div
        className={`casino-odds-box back casino-odds-box-theme position-relative ${
          isDisabled ? "cursor-not-allowed" : ""
        }`}
        style={isDisabled ? { opacity: 0.6, cursor: "not-allowed" } : {}}
        onClick={() => {
          if (isDisabled) return;
          onSelect({ ...bet, otype: "back" }, data);
        }}
      >
        {bet?.gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <span className="casino-odds">{label}</span>
      </div>
      <span
        className={`${
          bet?.profitLoss >= 0 ? "text-success" : "text-danger"
        } market-book casino-nation-book mx-auto`}
      >
        {bet?.profitLoss}
      </span>
    </div>
  );

  const renderColorBox = (key) => {
    const bet = getByNat(key);
    const isRed = key.includes("Red");
    const colors = isRed ? ["{", "["] : ["}", "]"];
    const colorClass = isRed ? "card-red" : "card-black";
    return (
      <div key={key} className="dt20-odd-box dt20odds w-100  text-center">
        <div className="casino-odds text-center ">
          {" "}
          <b>{bet?.b ?? "-"}</b>
        </div>

        <div
          className="casino-odds-box back casino-odds-box-theme position-relative"
          onClick={() => onSelect({ ...bet, otype: "back" }, data)}
        >
          {bet?.gstatus === "SUSPENDED" && (
            <BetLock content={<div className="lock-img" />} />
          )}
          <div className="casino-odds">
            {colors.map((icon, i) => (
              <span key={i} className="card-icon ms-1">
                <span className={colorClass}>{icon}</span>
              </span>
            ))}
          </div>
        </div>
        <span
          className={`${
            bet?.profitLoss >= 0 ? "text-success" : "text-danger"
          } market-book casino-nation-book mx-auto`}
        >
          {bet?.profitLoss}
        </span>
      </div>
    );
  };

  const renderSection = (title, evensOdds, colors) => (
    <div className="dt20-casino-table-left-box bg-table-row">
      <h4 className="w-100 text-center mb-2">
        <b>{title.toUpperCase()}</b>
      </h4>
      <div className="d-flex gap-1 w-100">
        {evensOdds.map((key) =>
          renderOddBox(getByNat(key), key.split(" ")[1], "dt20odds")
        )}
        {colors.map((key) => renderColorBox(key))}
      </div>
    </div>
  );

  const renderCards = (title, side) => (
    <div className="dt20-casino-table-left-box bg-table">
      <div className="dt20cards">
        <h4 className="w-100 text-center mb-2">
          <b>
            {title.toUpperCase()} {getCards(side)?.[0]?.b}
          </b>
        </h4>
        <div className="d-flex justify-content-center flex-wrap">
          {getCards(side).map((item, i) => {
            const cardValue = item.nat.split(" ").at(-1);
            const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
            return (
              <div key={i} className="card-odd-img-box text-center">
                <div
                  className="card-odd-box cursor-pointer text-center position-relative"
                  onClick={() => onSelect({ ...item, otype: "back" }, data)}
                >
                  {item?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <img
                    src={imageUrl(cardValue)}
                    alt={item.nat}
                    className="card-odd-box-img"
                  />
                </div>

                <span
                  className={`${
                    profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book  casino-nation-book mx-auto`}
                >
                  {profitLoss}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const topBets = [
    { key: "Dragon", className: "dt20dragon" },
    { key: "Tie", className: "dt20tie" },
    { key: "Tiger", className: "dt20tiger" },
    { key: "Pair", className: "dt20pair" },
  ];

  return (
    <div className="casino-table dt20 bg-table" style={{ marginTop: "5px" }}>
      <div className="dt20-casino-table-box p-1 bg-table-row">
        {topBets.map(({ key, className }) => {
          let isDisabled = false;
          if (key === "Dragon" && isTigerBet) isDisabled = true;
          if (key === "Tiger" && isDragonBet) isDisabled = true;
          return renderOddBox(getByNat(key), key, className, isDisabled);
        })}
      </div>

      <div className="dt20-casino-table-box mt-3">
        {renderSection(
          "Dragon",
          ["Dragon Even", "Dragon Odd"],
          ["Dragon Red", "Dragon Black"]
        )}
        {renderSection(
          "Tiger",
          ["Tiger Even", "Tiger Odd"],
          ["Tiger Red", "Tiger Black"]
        )}
      </div>

      <div className="dt20-casino-table-box mt-3 p-0">
        {renderCards("Dragon", "Dragon")}
        {renderCards("Tiger", "Tiger")}
      </div>

      <div className="casino-remark mt-1">
        <marquee scrollamount="3">{data?.remark || ""}</marquee>
      </div>
    </div>
  );
};

export default Dt20;
