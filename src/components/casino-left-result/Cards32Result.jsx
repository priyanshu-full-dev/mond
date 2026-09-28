import React from "react";

// Face card mapping
const faceCardMap = {
  A: 1,
  J: 11,
  Q: 12,
  K: 13,
};

const getCardValue = (card) => {
  if (card == 1) return 0; // skip numeric 1 placeholders

  const value = card.slice(0, card.length - 2);
  const rank = value.toUpperCase();
  const num = isNaN(rank) ? faceCardMap[rank] || 0 : parseInt(rank, 10);
  return num;
};

const Cards32Result = ({ cards, gameType }) => {
  let playerSlots = {
    "Player 8": { cards: [], count: 0 },
    "Player 9": { cards: [], count: 0 },
    "Player 10": { cards: [], count: 0 },
    "Player 11": { cards: [], count: 0 },
  };
  if ((gameType === "queen")) {
    playerSlots = {
      "Total 0": { cards: [], count: 0 },
      "Total 1": { cards: [], count: 0 },
      "Total 2": { cards: [], count: 0 },
      "Total 3": { cards: [], count: 0 },
    };
  }
  const players = Object.keys(playerSlots);

  cards?.forEach((item, index) => {
    const player = players[index % players.length];
    playerSlots[player].cards.push(item);
  });

  players.forEach((player, i) => {
    const base = (gameType === "queen" ? 0 : 8) + i;
    const sumOfCardValues = playerSlots[player].cards
      .filter((c) => c != 1)
      .reduce((acc, c) => acc + getCardValue(c), 0);

    playerSlots[player].count = base + sumOfCardValues;
  });

  const maxCount = Math.max(
    ...players.map((player) => playerSlots[player].count)
  );

  players.forEach((player) => {
    playerSlots[player].isMax = playerSlots[player].count === maxCount;
  });
  const maxPlayers = players.filter((player) => playerSlots[player].isMax);
  return (
    <div className="Cards-result">
      <div className="casino-video-cards">
        {players.map((player, index) => {
          const slot = playerSlots[player];
          const visibleCards = slot.cards.filter((card) => card != 1);
          const maxPlayers = playerSlots[player].isMax;
          return (
            <div key={index} className={index === 0 ? "" : "mt-1"}>
              {visibleCards.length > 0 && (
                <h5 className={`${maxPlayers ? "text-success" : ""} p-0 m-0`}>
                  {player}: <span className="text-warning">{slot.count}</span>
                </h5>
              )}
              <div className="flip-card-container">
                {visibleCards.map((card, i) => (
                  <div className="flip-card" key={i}>
                    <div className="flip-card-inner">
                      <div className="flip-card-front">
                        <img
                          src={`/v91/static/front/img/cards/${card}.jpg`}
                          alt={`${player} Card Front`}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Cards32Result;
