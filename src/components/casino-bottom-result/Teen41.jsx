"use client";
import React from "react";
import "./casino-bottom-result.css";
// import Image from image";

const Teen41 = ({ data }) => {
  if (!data) return null;

  const { card, winnat, rdesc } = data;
  const parts = data.rdesc.split("#");
  const under = parts[1] || "";
  // Split cards
  const cards = card.split(",");
  // First 3 for Player A, next 3 for Player B
  const playerA = [cards[0], cards[2], cards[4]];
  const playerB = [cards[1], cards[3], cards[5]];

  return (
    <>
      <div className="row mt-2">
        {/* Player A */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Player A</h4>
          <div className="casino-result-cards">
            {winnat === "Player A" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
            {playerA.map((c, idx) => (
              <img
                key={idx}
                src={`/v91/static/front/img/cards/${c}.jpg`}
                alt={`Card ${c}`}
                width={60}
                height={90}
              />
            ))}
          </div>
        </div>

        {/* Player B */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Player B</h4>
          <div className="casino-result-cards">
            {winnat === "Player B" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
            {playerB.map((c, idx) => (
              <img
                key={idx}
                src={`/v91/static/front/img/cards/${c}.jpg`}
                alt={`Card ${c}`}
                width={60}
                height={90}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Match description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            {winnat && (
              <div className="casino-result-desc-item">
                <div>Winner:</div>
                <div>{winnat}</div>
              </div>
            )}
          </div>
          {under && (
            <div className="casino-result-desc">
              <div className="casino-result-desc-item">
                <div>Under/Over:</div>
                <div>{under}</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Teen41;
