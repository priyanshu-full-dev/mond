"use client";
// import Image from image";
import React from "react";
import "./casino-bottom-result.css";

const Poison = ({ data, title }) => {
  if (!data) return null;

  // Split card string
  const cards = data.card.split(",");

  // Assign cards properly
  const poisonCard = cards[0];
  const playerACards = [cards[1], cards[3], cards[5]];
  const playerBCards = [cards[2], cards[4], cards[6]];

  // Description details (Winner, Odd/Even, Color, Suit)
  const [winner, oddEven, color, suit] = data.rdesc.split("#");

  // Card image base URL
  const imgBase =
    "/v91/static/front/img/cards/";

  const renderCard = (card, index) => {
    // if (!card || card === "1") return null; // Skip empty/invalid cards
    return (
      <img
        key={index}
        src={`${imgBase}${card}.jpg`}
        alt={`Card ${card}`}
        width={80}
        height={120}
      />
    );
  };

  return (
    <>
      <div className="row mt-2">
        {/* Poison Section */}
        <div className="col-md-12 text-center">
          <h4 className="result-title">{title}</h4>
          <div className="casino-result-cards">{renderCard(poisonCard, 0)}</div>
        </div>

        {/* Player A Section */}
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

        {/* Player B Section */}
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

      {/* Result Description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            {winner && (
              <div className="casino-result-desc-item">
                <div>Winner</div>
                <div>{winner}</div>
              </div>
            )}
            {oddEven && (
              <div className="casino-result-desc-item">
                <div>Odd/Even</div>
                <div>{oddEven}</div>
              </div>
            )}

            {color && (
              <div className="casino-result-desc-item">
                <div>Color</div>
                <div>{color}</div>
              </div>
            )}
            {suit && (
              <div className="casino-result-desc-item">
                <div>Suit</div>
                <div>{suit}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Poison;
