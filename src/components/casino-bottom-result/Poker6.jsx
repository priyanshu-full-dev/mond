import React from "react";
import "./casino-bottom-result.css";

const Poker6 = ({ data }) => {
  // split card string
  const cards = data.card.split(",").map((c) => c.trim());

  // Board = first 5 cards
  const board = cards.slice(12, 17);

  // Each player gets 2 cards
  const players = [
    { id: 1, cards: [cards[0], cards[6]] },
    { id: 2, cards: [cards[1], cards[7]] },
    { id: 3, cards: [cards[2], cards[8]] },
    { id: 4, cards: [cards[3], cards[9]] },
    { id: 5, cards: [cards[4], cards[10]] },
    { id: 6, cards: [cards[5], cards[11]] },
  ];

  // helper for image path
  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;

  // rdesc parsing
  const [winnerPlayer, winnerPattern] = data.rdesc.split("#");

  return (
    <div>
      {/* Board */}
      <div className="row mt-2">
        <div className="col-md-12 text-center">
          <h4 className="result-title">Board</h4>
          <div className="casino-result-cards">
            {board.map((c, i) => (
              <img key={i} src={getCardImg(c)} alt={c} />
            ))}
          </div>
        </div>
      </div>

      {/* Players */}
      <div className="row mt-2">
        {players.map((p) => (
          <div
            key={p.id}
            className="col-md-4 text-center mt-3 position-relative"
          >
            <h4 className="result-title">Player {p.id}</h4>
            <div className="casino-result-cards">
              {p.cards.map((c, i) => (
                <img key={i} src={getCardImg(c)} alt={c} />
              ))}
              {data.winnat === `Player ${p.id}` && (
                <div className="casino-winner-icon">
                  <i className="fas fa-trophy"></i>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Winner Description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{winnerPlayer}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Pattern</div>
              <div>{winnerPattern}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Poker6;
