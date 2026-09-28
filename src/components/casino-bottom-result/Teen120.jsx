"use client";
import React from "react";
import "./casino-bottom-result.css";
const label = {
  teen1: [
    "Winner",
    "7 Up - 7 Down",
  ],
  teen120: ["Winner", "Pair"],
};
const Teen120 = ({ data, gameType }) => {
  if (!data) return null;

  const { card = "", ename = "", rdesc = "", winnat = "" } = data;

  // card string like "3CC,9DD"
  const cards = card
    .split(",")
    .map((c) => (c || "").trim().toUpperCase())
    .filter((c) => c && c !== "1");

  // split cards → first = player, second = dealer
  const playerCards = cards.length > 0 ? [cards[0]] : [];
  const dealerCards = cards.length > 1 ? [cards[1]] : [];

  // rdesc like "Dealer#No"
  const [winnerName = "", pair = ""] = (rdesc || "")
    .split("#")
    .map((s) => s?.trim() || "");

  const getCardImage = (code) =>
    `/v91/static/front/img/cards/${code}.jpg`;

  const handleImgError = (e) => {
    e.currentTarget.style.visibility = "hidden";
    e.currentTarget.style.width = "0";
    e.currentTarget.style.margin = "0";
  };
  const parts = data.rdesc.split("#");
  return (
    <div>
      <div className="row mt-2">
        {/* Player Section */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Player</h4>
          <div className="casino-result-cards">
            {winnerName.toLowerCase() === "player" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
            {playerCards.map((card, index) => (
              <img
                key={index}
                src={getCardImage(card)}
                alt={`Player Card ${index + 1}`}
                onError={handleImgError}
              />
            ))}
          </div>
        </div>

        {/* Dealer Section */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Dealer</h4>
          <div className="casino-result-cards">
            {winnerName.toLowerCase() === "dealer" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
            {dealerCards.map((card, index) => (
              <img
                key={index}
                src={getCardImage(card)}
                alt={`Dealer Card ${index + 1}`}
                onError={handleImgError}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Result Description */}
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
    </div>
  );
};

export default Teen120;
