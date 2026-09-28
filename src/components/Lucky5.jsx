import React from "react";
import "./Lucky5.css";
import BetLock from "./BetLock";

const cardIcons = {
  Red: ["{", "["],
  Black: ["}", "]"],
};

const cardList = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J"];

const Lucky5 = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => data?.mid == item?.mid);
  const getSubItem = (name) => {
    const item = data?.sub?.find((s) => s.nat === name);
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };

  const getCardImgSrc = (card) =>
    `/v91/static/front/img/cards/${card === "1" ? "A" : card}.png`;

  const highCardItem = getSubItem("High Card");
  const lowCardItem = getSubItem("Low Card");

  const isHighCardBet = Math.abs(highCardItem?.profitLoss || 0) > 0;
  const isLowCardBet = Math.abs(lowCardItem?.profitLoss || 0) > 0;

  const renderOddsBox = (item, label) => {
    return (
      <div className="lucky7odds" key={label}>
        <div className="casino-odds text-center">{item?.b}</div>
        <div
          className="casino-odds-box-lucky back casino-odds-box-theme position-relative"
          onClick={() => onSelect({ ...item, otype: "back" }, data)}
        >
          {item?.gstatus === "SUSPENDED" && (
            <BetLock content={<div className="lock-img" />} />
          )}
          <span className="casino-odds">{label}</span>
        </div>
        <div className="casino-nation-book  market-nation-book text-center mt-1">
          <span
            className={`${
              item?.profitLoss >= 0 ? "text-success" : "text-danger"
            } market-book mx-auto`}
          >
            {item?.profitLoss}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="casino-table" style={{}}>
      <div className="casino-table-full-box bg-table-row">
        {/* Low Card */}
        {
          <div className="lucky7low">
            <div className="casino-odds text-center">
              {lowCardItem?.b}
            </div>
            <div
              className={`casino-odds-box-lucky back casino-odds-box-theme position-relative ${
                isHighCardBet ? "cursor-not-allowed" : ""
              }`}
              onClick={() => {
                if (isHighCardBet) return;
                onSelect({ ...lowCardItem, otype: "back" }, data);
              }}
            >
              {lowCardItem?.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <span className="casino-odds">Low Card</span>
            </div>
            <div className="casino-nation-book  market-nation-book text-center mt-1">
              <span
                className={`${
                  lowCardItem?.profitLoss >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book mx-auto`}
              >
                {lowCardItem?.profitLoss}
              </span>
            </div>
          </div>
        }

        {/* Center Card */}
        <div className="lucky7">
          <img src={getCardImgSrc("6")} alt="Card" />
        </div>

        {/* High Card */}
        {
          <div className="lucky7high">
            <div className="casino-odds text-center">
              {highCardItem?.b}
            </div>
            <div
              className={`casino-odds-box-lucky back casino-odds-box-theme position-relative ${
                isLowCardBet ? "cursor-not-allowed" : ""
              }`}
              onClick={() => {
                if (isLowCardBet) return;
                onSelect({ ...highCardItem, otype: "back" }, data);
              }}
            >
             {highCardItem?.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <span className="casino-odds">High Card</span>
            </div>
            <div className="casino-nation-book  market-nation-book text-center mt-1">
              <span
                className={`${
                  highCardItem?.profitLoss >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book mx-auto`}
              >
                {highCardItem?.profitLoss}
              </span>
            </div>
          </div>
        }
      </div>

      {/* Even/Odd and Red/Black */}
      <div className="casino-table-box mt-3 flex-nowrap">
        <div className="casino-table-left-box justify-content-center">
          {["Even", "Odd"].map((label) =>
            renderOddsBox(getSubItem(label), label)
          )}
        </div>

        <div className="casino-table-right-box justify-content-center">
          {["Red", "Black"].map((color) => {
            const item = getSubItem(color);

            return (
              <div className="lucky7odds" key={color}>
                <div className="casino-odds text-center">{item?.b}</div>
                <div
                  className="casino-odds-box-lucky back casino-odds-box-theme position-relative"
                  onClick={() => onSelect({ ...item, otype: "back" }, data)}
                >
                  {item?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <span className="casino-odds">
                    {cardIcons[color].map((icon, i) => (
                      <span className="card-icon ms-1" key={i}>
                        <span className={`card-${color?.toLowerCase()}`}>
                          {icon}
                        </span>
                      </span>
                    ))}
                  </span>
                </div>
                <div className="casino-nation-book  market-nation-book text-center mt-1">
                  <span
                    className={`${
                      item?.profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book mx-auto`}
                  >
                    {item?.profitLoss}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Cards */}
      <div className="mt-3 mx-auto w-100 bg-table-row">
        <div className="casino-odds w-100 text-center">
          {getSubItem("Card 1")?.b}
        </div>
        <div className="d-flex justify-content-center gap-2 flex-wrap">
          {cardList.map((card) => {
            const item = getSubItem(`Card ${card}`);
            return (
              <div
                className="card-odd-box cursor-pointer"
                key={card}
                onClick={() => onSelect({ ...item, otype: "back" }, data)}
              >
                <div className="position-relative">
                  {item?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <img src={getCardImgSrc(card)} alt={`Card ${card}`} />
                </div>
                <div className="casino-nation-book  market-nation-book text-center">
                  <span
                    className={`${
                      item?.profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book mx-auto`}
                  >
                    {item?.profitLoss}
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

export default Lucky5;
