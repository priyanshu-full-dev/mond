"use client";
import React from "react";
import "./casino-bottom-result.css";
// import Image from image";

const Teen9 = ({ data }) => {
  if (!data) return null;

  const { card, winnat, rdesc } = data;

  // Split into 9 cards
  const cards = card.split(",");
  const details = rdesc.split("#");
  const others = details[1];
  // Assign 3 cards each
  const tiger = [cards[0], cards[3], cards[6]];
  const lion = [cards[1], cards[4], cards[7]];
  const dragon = [cards[2], cards[5], cards[8]];

  // Player mapping
  const players = [
    { name: "Tiger", cards: tiger },
    { name: "Lion", cards: lion },
    { name: "Dragon", cards: dragon },
  ];

  return (
    <>
      <div className="row mt-2">
        {players.map((p, idx) => (
          <div className="col-md-4 text-center" key={idx}>
            <h4 className="result-title">{p.name}</h4>
            <div className="casino-result-cards">
              {p.cards.map((c, i) => (
                <img
                  key={i}
                  src={`/v91/static/front/img/cards/${c}.jpg`}
                  alt={`Card ${c}`}
                  width={60}
                  height={90}
                />
              ))}
              {winnat === p.name && (
                <div className="casino-winner-icon">
                  <i className="fas fa-trophy"></i>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Result description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{winnat}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Others</div>
              <div>{others}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Teen9;
