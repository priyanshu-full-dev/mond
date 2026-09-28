"use client";
import React from "react";
import "./casino-bottom-result.css";
// import Image from image";
const label = {
  trap: ["Main", "Seven", "Picture Card"],
  teen6: ["Winner", "Suit", "Odd/Even", "Cards", "Under/Over"],
  teen20: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  teen20v1: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  tteen20: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  pteen20: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  teen: ["Winner", "Suit", "Odd/Even", "Consecutive"],
  tteen: ["Winner", "Suit", "Odd/Even", "Consecutive"],
  pteen: ["Winner", "Suit", "Odd/Even", "Consecutive"],
  teen32: ["Winner"],
  teen33: ["Winner"],
  teen62: ["Winner", "Suit", "Odd/Even", "Consecutive"],
  teen20c: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  teen3: ["Winner"],
  teen20b: ["Winner", "3 Baccarat", "Total", "Pair Plus", "Red Black"],
  teenmuf: ["Winner", "Top 9", "M Baccarat"],
  teensin: ["Winner", "High Card", "Pair", "Color Plus", "Lucky 9"],
  patti2: ["Winner", "Mini Baccarat", "Total", "Color Plus"],
};
const Teen20c = ({ data, gameType }) => {
  if (!data) return null;

  const cards = data.card.split(",");
  const playerACards = [cards[0], cards[2], cards[4]];
  const playerBCards = [cards[1], cards[3], cards[5]];

  const cardBase = "/v91/static/front/img/cards/";

  const renderCard = (card, index) =>
    card && (
      <img
        key={index}
        src={`${cardBase}${card}.jpg`}
        alt={`Card ${card}`}
        width={60}
        height={90}
      />
    );

  // Parse rdesc
  const parts = data.rdesc.split("#");

  const winner = parts[0] || "";
  const baccarat = parts[1]?.split("~")[0] || "";
  const baccaratScore = parts[1]?.split("~")[1] || "";
  const total = parts[2] || "";
  const pairPlus = parts[3] || "";
  const redBlack = parts[4] || "";

  return (
    <>
      <div className="row mt-2">
        {/* Player A */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Player A</h4>
          <div className="casino-result-cards">
            {data.winnat === "Player A" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
            {playerACards.map((c, i) => renderCard(c, i))}
          </div>
        </div>

        {/* Player B */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Player B</h4>
          <div className="casino-result-cards">
            {data.winnat === "Player B" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
            {playerBCards.map((c, i) => renderCard(c, i))}
          </div>
        </div>
      </div>

      {/* Result description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            {label &&
              label?.[gameType]?.map((item, index) => {
                return (
                  <div className="casino-result-desc-item" key={index}>
                    <div>{item}:</div>
                    <div>{parts?.[index]?.replace("~", "\u00A0")}</div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Teen20c;
