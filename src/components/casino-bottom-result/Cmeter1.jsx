"use client";
import React from "react";
import "./casino-bottom-result.css";
// import Image from image";

const Cmeter1 = ({ data }) => {
  if (!data) return null;

  const { card, rdesc, win, winnat } = data;

  // split cards
  const cards = (card || "").split(",").map((s) => s.trim());

  // rdesc = "Fighter A#2" → ["Fighter A", "2"]
  const [winnerName, points] = (rdesc || "").split("#");

  // results (Fighter A → first card, Fighter B → second card)
  const results = [
    {
      name: "Fighter A",
      img: cards[0],
      winner: winnat === "Fighter A",
    },
    {
      name: "Fighter B",
      img: cards[1],
      winner: winnat === "Fighter B",
    },
  ];

  return (
    <div>
      <div className="row mt-2">
        {results.map((item, index) => (
          <div className="col-md-6 text-center" key={index}>
            <h4 className="result-title">{item.name}</h4>
            <div className="casino-result-cards position-relative">
              <img
                src={`/v91/static/front/img/cards/${item.img}.jpg`}
                alt={item.name}
                width={80}
                height={120}
                className="img-fluid"
              />
              {item.winner && (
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
              <div>{winnat}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Points</div>
              <div>{points}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cmeter1;
