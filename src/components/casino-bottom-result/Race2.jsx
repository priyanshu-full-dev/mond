"use client";
import React from "react";
import "./casino-bottom-result.css";

const Race2 = ({ data }) => {
  if (!data) return null;

  const { card = "", ename = "", rdesc = "", winnat = "" } = data;

  // card string like "3CC,2DD,4DD,KCC"
  const cards = card
    .split(",")
    .map((c) => (c || "").trim().toUpperCase())
    .filter((c) => c && c !== "1");

  // Players A-D
  const players = ["Player A", "Player B", "Player C", "Player D"].map(
    (name, idx) => ({
      name,
      img: cards[idx] || null,
      winner: winnat.toLowerCase().includes(name.toLowerCase()),
    })
  );

  const getCardImage = (code) =>
    `/v91/static/front/img/cards/${code}.jpg`;

  const handleImgError = (e) => {
    e.currentTarget.style.visibility = "hidden";
    e.currentTarget.style.width = "0";
    e.currentTarget.style.margin = "0";
  };

  return (
    <div>
      {/* Player Cards */}
      <div className="row mt-2">
        {players.map((player, index) => (
          <div key={index} className="col-md-3 text-center">
            <h4 className="result-title">{player.name}</h4>
            <div className="casino-result-cards">
              {player.img && (
                <img
                  src={getCardImage(player.img)}
                  alt={player.name}
                  onError={handleImgError}
                />
              )}
              {player.winner && (
                <div className="casino-winner-icon">
                  <i className="fas fa-trophy"></i>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Winner Info */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{rdesc}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Race2;
