import React from "react";
import "./casino-bottom-result.css";
const label = {
  baccarat: ["Winner", "Winner Pair", "Perfect", "Either", "Big/Small"],
  pbaccarat: ["Winner", "Winner Pair", "Perfect", "Either", "Big/Small"],
  tbaccarat: ["Winner", "Winner Pair", "Perfect", "Either", "Big/Small"],
  baccarat2: ["Winner", "Winner Pair", "Score"],
};
const Baccarat = ({ data, gameType }) => {
  // Split card string
  const cards = data.card.split(",").map((c) => c.trim());

  const playerCards = [cards[4], cards[2], cards[0]];
  const bankerCards = [cards[1], cards[3], cards[5]];
  // Helper for image path
  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;

  // Parse rdesc
  const result = data.rdesc.split("#");

  return (
    <div>
      {/* Header */}

      <div className="row mt-2">
        {/* Player Side */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Player</h4>
          <div className="casino-result-cards">
            {playerCards.map((c, i) => (
              <img
                key={i}
                src={getCardImg(c)}
                alt={c}
                className={i === 0 ? "l-rotate" : ""}
              />
            ))}
            {data.winnat === "Player" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
          </div>
        </div>

        {/* Banker Side */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Banker</h4>
          <div className="casino-result-cards">
            {bankerCards.map((c, i) => (
              <img
                key={i}
                src={getCardImg(c)}
                alt={c}
                className={i === 2 ? "r-rotate" : ""}
              />
            ))}
            {data.winnat === "Banker" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Winner Description */}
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
    </div>
  );
};

export default Baccarat;
