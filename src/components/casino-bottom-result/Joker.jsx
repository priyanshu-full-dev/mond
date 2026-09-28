"use client";
// import Image from image";
import React from "react";
import "./casino-bottom-result.css";

const Joker = ({ data, bets }) => {
  if (!data) return null;
  const selectedJoker = bets?.find((item) => item?.selected?.length > 0);

  const cards = data.card.split(",");

  // Mapping
  const playerACards = [cards[0], cards[2], cards[4]]; // A1, A2, A3
  const playerBCards = [cards[1], cards[3], cards[5]]; // B1, B2, B3

  // Base URLs
  const cardBase = "/v91/static/front/img/cards/";
  const jokerBase = "/v91/static/front/img/joker1/";

  const renderCard = (card, index) => {
    if (!card || card === "1") return null;
    return (
      <img
        key={index}
        src={`${cardBase}${card}.jpg`}
        alt={`Card ${card}`}
        width={80}
        height={120}
      />
    );
  };

  return (
    <div className="row mt-2">
      {/* Joker Section */}
      <div className="col-md-12 text-center">
        <h4 className="result-title">Joker</h4>
        <div className="casino-result-cards">
          <img
            src={
              selectedJoker?.selected
                ? `${jokerBase}${selectedJoker?.selected}.png`
                : `${jokerBase}14.png`
            }
            alt="Joker"
            width={80}
            height={120}
          />
        </div>
      </div>

      {/* Player A Section */}
      <div className="col-md-6 text-center">
        <h4 className="result-title">Player A</h4>
        <div className="casino-result-cards">
          {data.rdesc === "Player A" && (
            <div className="casino-winner-icon">
              <i className="fas fa-trophy"></i>
            </div>
          )}
          {playerACards.map((c, i) => renderCard(c, i))}
        </div>
      </div>

      {/* Player B Section */}
      <div className="col-md-6 text-center">
        <h4 className="result-title">Player B</h4>
        <div className="casino-result-cards">
          {data.rdesc === "Player B" && (
            <div className="casino-winner-icon">
              <i className="fas fa-trophy"></i>
            </div>
          )}
          {playerBCards.map((c, i) => renderCard(c, i))}
        </div>
      </div>
    </div>
  );
};

export default Joker;
