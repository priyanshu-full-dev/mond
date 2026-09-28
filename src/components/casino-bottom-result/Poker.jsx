import React from "react";
import "./casino-bottom-result.css";
const label = {
  poker20: ["Winner", "Other"],
  poker: ["Winner", "2 Card", "7 Card"],
};
const Poker = ({ data, gameType }) => {
  // --- split card string ---
  const cards = data.card.split(",").map((c) => c.trim());

  // Example card distribution (Poker style)
  const playerA = cards.slice(0, 2); // first 2 cards
  const playerB = cards.slice(2, 4); // next 2 cards
  const board = cards.slice(4); // remaining cards
  const result = data.rdesc.split("#");
  // --- helper function for card image path ---
  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;
  return (
    <>
      <div className="row mt-2">
        {/* Player A */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Player A</h4>
          <div className="casino-result-cards">
            {playerA.map((c, i) => (
              <img key={i} src={getCardImg(c)} alt={c} />
            ))}
            {data.winnat === "Player A" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
          </div>
        </div>

        {/* Player B */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Player B</h4>
          <div className="casino-result-cards position-relative">
            {playerB.map((c, i) => (
              <img key={i} src={getCardImg(c)} alt={c} />
            ))}
            {data.winnat === "Player B" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
          </div>
        </div>

        {/* Board */}
        <div className="col-md-12 text-center">
          <h4 className="result-title">Board</h4>
          <div className="casino-result-cards">
            {board.map((c, i) => (
              <img key={i} src={getCardImg(c)} alt={c} />
            ))}
          </div>
        </div>
      </div>

      {/* Result Details */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            {label &&
              label?.[gameType]?.map((item, index) => {
                return (
                  <div className="casino-result-desc-item" key={index}>
                    <div>{item}</div>
                    <div>{result?.[index]}</div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Poker;
