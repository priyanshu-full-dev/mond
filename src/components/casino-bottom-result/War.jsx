import React from "react";
import "./casino-bottom-result.css";
const War = ({ data }) => {
  const cards = data.card.split(",");
  const winners = data.win.split(",");

  const [winnerDesc, colorDesc, oddEvenDesc, suitDesc] = data.rdesc.split("#");
  const parseDesc = (desc) =>
    desc.split("~").map((part) => part.split("|").map((p) => p.trim()));

  const colors = parseDesc(colorDesc);
  const oddEven = parseDesc(oddEvenDesc);
  const suits = parseDesc(suitDesc);

  const players = cards.map((c, index) => ({
    id: index === cards.length - 1 ? "Dealer" : index + 1, // Last card is Dealer
    img: c,
    winner: winners.includes((index + 1).toString()),
    color: colors.flat()[index] || "",
    oddEven: oddEven.flat()[index] || "",
    suit: suits.flat()[index] || "",
  }));
  return (
   <div>
      <div className="row mt-2">
        {players.map((player) => (
          <div
            key={player.id}
            className={`${
              player.id === "Dealer" ? "col-md-12" : "col-md-2"
            } text-center`}
          >
            <h4 className="result-title">{player.id}</h4>
            <div className="casino-result-cards">
              <img
                src={`/v91/static/front/img/cards/${player.img}.jpg`}
                alt={`card-${player.id}`}
              />
              {player.winner && (
                <div className="casino-winner-icon">
                  <i className="fas fa-trophy"></i>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{data.win.replace(/,/g, " ")}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Color</div>
              <div>{players.map(p => `${p.color}`).join(" | ")}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Odd/Even</div>
              <div>{players.map(p => `${p.oddEven}`).join(" | ")}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Suit</div>
              <div>{players.map(p => `${p.suit}`).join(" | ")}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default War;
