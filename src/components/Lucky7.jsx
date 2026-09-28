import React from "react";
import "./Lucky5.css";
import BetLock from "./BetLock";

const Lucky7 = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getOption = (name) => {
    const item = data?.sub?.find((item) => item.nat === name);
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };

  const isSuspended = (name) => getOption(name)?.gstatus === "SUSPENDED";
  const getOdds = (name) => getOption(name)?.b ?? 0;

  const highCardItem = getOption("High Card");
  const lowCardItem = getOption("Low Card");

  const isHighCardBet = Math.abs(highCardItem?.profitLoss || 0) > 0;
  const isLowCardBet = Math.abs(lowCardItem?.profitLoss || 0) > 0;

  const cardList = [
    "1",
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

  return (
    <div className="casino-table" style={{ marginTop: "5px" }}>
      <div className="casino-table-full-box bg-table-row">
        <div className="lucky7low">
          <div className="casino-odds text-center">{getOdds("Low Card")}</div>
          <div
            className={`casino-odds-box back casino-odds-box-theme position-relative ${
              isHighCardBet ? "cursor-not-allowed" : ""
            }`}
            onClick={() => {
              if (isHighCardBet) return;
              onSelect({ ...getOption("Low Card"), otype: "back" }, data);
            }}
          >
            <span className="casino-odds">Low Card</span>
            {isSuspended("Low Card") && (
              <BetLock content={<div className="lock-img" />} />
            )}
          </div>
          <div className="casino-nation-book  text-center">
            <span
              className={`${
                getOption("Low Card")?.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
              } market-book `}
            >
              {getOption("Low Card")?.profitLoss}
            </span>
          </div>
        </div>

        <div className="lucky7">
          <img src={`/v91/static/front/img/cards/${7}.png`} alt="Card" />
        </div>

        <div className="lucky7high">
          <div className="casino-odds text-center">{getOdds("High Card")}</div>
          <div
            className={`casino-odds-box back casino-odds-box-theme position-relative ${
              isLowCardBet ? "cursor-not-allowed" : ""
            }`}
            onClick={() => {
              if (isLowCardBet) return;
              onSelect({ ...getOption("High Card"), otype: "back" }, data);
            }}
          >
            <span className="casino-odds">High Card</span>
            {isSuspended("High Card") && (
              <BetLock content={<div className="lock-img" />} />
            )}
          </div>
          <div className="casino-nation-book  text-center">
            <span
              className={`${
                getOption("High Card")?.profitLoss >= 0
                  ? "text-success"
                  : "text-danger"
              } market-book`}
            >
              {getOption("High Card")?.profitLoss}
            </span>
          </div>
        </div>
      </div>

      <div className="casino-table-box mt-3">
        <div className="casino-table-left-box-custom">
          {["Even", "Odd"].map((nat) => (
            <div className="lucky7odds" key={nat}>
              <div className="casino-odds text-center">{getOdds(nat)}</div>
              <div
                className="casino-odds-box back casino-odds-box-theme position-relative"
                onClick={() =>
                  onSelect({ ...getOption(nat), otype: "back" }, data)
                }
              >
                {isSuspended(nat) && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <span className="casino-odds">{nat}</span>
              </div>
              <div className="casino-nation-book  text-center">
                <span
                  className={`${
                    getOption(nat)?.profitLoss >= 0
                      ? "text-success"
                      : "text-danger"
                  } market-book `}
                >
                  {getOption(nat)?.profitLoss}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="casino-table-left-box-custom">
          {["Red", "Black"].map((nat, idx) => (
            <div className="lucky7odds" key={nat}>
              <div className="casino-odds text-center">{getOdds(nat)}</div>
              <div
                className="casino-odds-box back casino-odds-box-theme position-relative"
                onClick={() =>
                  onSelect({ ...getOption(nat), otype: "back" }, data)
                }
              >
                <span className="casino-odds">
                  <span className="card-icon ms-1">
                    <span className={idx === 0 ? "card-red" : "card-black"}>
                      {idx === 0 ? "{ [" : "} ]"}
                    </span>
                  </span>
                </span>
                {isSuspended(nat) && (
                  <BetLock content={<div className="lock-img" />} />
                )}
              </div>
              <div className="casino-nation-book  text-center">
                <span
                  className={`${
                    getOption(nat)?.profitLoss >= 0
                      ? "text-success"
                      : "text-danger"
                  } market-book `}
                >
                  {getOption(nat)?.profitLoss}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="casino-table-box mt-3">
        {[
          ["A", "2", "3"],
          ["4", "5", "6"],
          ["8", "9", "10"],
          ["J", "Q", "K"],
        ].map((group, index) => (
          <div className="lucky7cards" key={index}>
            <div className="casino-odds w-100 text-center">
              {getOdds(`Line ${index + 1}`) || 0}
            </div>
            <div className="d-flex justify-content-center gap-2">
              {group.map((card) => {
                const nat = `Line ${index + 1}`;
                return (
                  <div
                    className="card-odd-box cursor-pointer"
                    key={card}
                    onClick={() =>
                      onSelect({ ...getOption(nat), otype: "back" }, data)
                    }
                  >
                    <div className="position-relative">
                      {isSuspended(nat) && (
                        <BetLock content={<div className="lock-img" />} />
                      )}
                      <img
                        src={`/v91/static/front/img/cards/${card}.png`}
                        alt={`Card ${card}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="casino-nation-book  text-center w-100">
              <span
                className={`${
                  getOption(`Line ${index + 1}`)?.profitLoss >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book `}
              >
                {getOption(`Line ${index + 1}`)?.profitLoss}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="casino-table-full-box lucky7acards mt-3">
        <div className="casino-odds w-100 text-center">{getOdds("Card 1")}</div>
        <div className="casino-table-full-box p-0">
          {cardList.map((card) => {
            const nat = `Card ${card}`;
            return (
              <div
                className="card-odd-box-ab cursor-pointer"
                key={card}
                onClick={() =>
                  onSelect({ ...getOption(nat), otype: "back" }, data)
                }
              >
                <div className="position-relative">
                  {isSuspended(nat) && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <img
                    src={`/v91/static/front/img/cards/${
                      card == 1 ? "A" : card
                    }.png`}
                    alt={`Card ${card}`}
                  />
                </div>
                <div className="casino-nation-book  text-center">
                  <span
                    className={`${
                      getOption(nat)?.profitLoss >= 0
                        ? "text-success"
                        : "text-danger"
                    } market-book `}
                  >
                    {getOption(nat)?.profitLoss}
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

export default Lucky7;
