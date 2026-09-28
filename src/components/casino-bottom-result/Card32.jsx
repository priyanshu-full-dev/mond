import React from "react";
import "./casino-bottom-result.css";
const label = {
  card32eu: ["Winner", 'Odd/Even', 'Black/Red', 'Total', 'Single'],
  card32: ["Winner"],
  pcard32: ["Winner"],
  tcard32: ["Winner"],
  
};
const faceCardMap = {
  A: 1,
  J: 11,
  Q: 12,
  K: 13,
};
const Card32 = ({ data, gameType }) => {
  const rawCards = data.card.split(",").map((c) => c.trim());
  const getCardValue = (card) => {
    if (card == 1) return 0; // skip numeric 1 placeholders

    const value = card.slice(0, card.length - 2);
    const rank = value.toUpperCase();
    const num = isNaN(rank) ? faceCardMap[rank] || 0 : parseInt(rank, 10);
    return num;
  };
  // Build player cards dynamically
  const players = [8, 9, 10, 11].map((id, idx) => {
    const cards = [];
    if (rawCards[idx] && rawCards[idx] !== "1") cards.push(rawCards[idx]);
    if (rawCards[idx + 4] && rawCards[idx + 4] !== "1")
      cards.push(rawCards[idx + 4]);
    const sumOfCardValues = cards
      .filter((c) => c != 1)
      .reduce((acc, c) => acc + getCardValue(c), 0);
    return {
      id,
      name: `Player ${id}`,
      cards,
      score: id + sumOfCardValues, 
      winner: data.winnat === `Player ${id}`,
    };
  });
  const result = data.rdesc.split("#");
  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;

  return (
    <div>
      {/* Players */}
      <div className="row mt-2">
        {players.map((player) => (
          <div className="col-md-3 text-center" key={player.id}>
            <h4 className="result-title">
              {player.name}
              {player.score && (
                <>
                  {" "}
                  - <span className="text-warning">{player.score}</span>
                </>
              )}
            </h4>
            <div className="casino-result-cards position-relative d-flex justify-content-center">
              {player.cards.map((card, idx) => (
                <img
                  key={idx}
                  src={getCardImg(card)}
                  alt={card}
                  className="mx-1"
                />
              ))}
              {player.winner && (
                <div className="casino-winner-icon">
                  <i className="fas fa-trophy"></i>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Winner */}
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

export default Card32;
