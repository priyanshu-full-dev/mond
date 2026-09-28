"use client";
import React from "react";
import "./casino-bottom-result.css";

const Queen = ({ data }) => {
  if (!data) return null;

  const { card, winnat, rdesc } = data;

  // Split cards
  const cards = (card || "").split(",").map((c) => c.trim());

  const groups = 4; // Total 0-3

  // Helper: get numeric value of card
  const getCardValue = (code) => {
    if (!code || code === "1") return 0; // skip placeholders
    const rank = code.slice(0, -2); // remove suit (last 2 chars, e.g. CC, DD, SS, HH)
    switch (rank) {
      case "A":
        return 1;
      case "J":
        return 11;
      case "Q":
        return 12;
      case "K":
        return 13;
      default:
        return parseInt(rank, 10) || 0;
    }
  };

  // Distribute cards into totals
  const totals = Array.from({ length: groups }, (_, i) => ({
    title: `Total ${i}`,
    images: [],
    score: 0,
  }));

  cards.forEach((c, index) => {
    const groupIndex = index % groups;
    if (c !== "1") {
      totals[groupIndex].images.push(c);
      totals[groupIndex].score += getCardValue(c);
    }
  });

  // Always add total index to score
  totals.forEach((item, idx) => {
    item.score += idx;
  });

  // Mark winner
  const results = totals.map((item) => ({
    ...item,
    isWinner: item.title === winnat,
  }));

  // Convert card code into image URL
  const getCardImage = (code) => {
    return `/v91/static/front/img/cards/${code}.jpg`;
  };

  return (
    <div>
      <div className="row mt-2">
        {results.map((item, index) => (
          <div className="col-md-3 text-center" key={index}>
            <h4 className="result-title">
              {item.title} - {" "}
              <span className="badge bg-success">{item.score}</span>
            </h4>
            <div className="casino-result-cards">
              {item.images.map((c, i) => (
                <img src={getCardImage(c)} key={i} alt="card" />
              ))}
              {item.isWinner && (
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
              <div>{rdesc}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Queen;
