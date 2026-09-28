"use client";
import React from "react";
import "./casino-bottom-result.css";
// import Image from image";

const ABJ = ({ data }) => {
  if (!data) return null;

  // Destructure API response
  const { card, rdesc } = data;

  // Split rdesc → Example: "Bahar#Club#Even#4"
  const [Winner, Suit, OddEven, JokerValue] = rdesc.split("#");

  // Split cards array
  const cards = card.split(",").map((c) => c.trim());

  // Joker is always the first card
  const jokerCard = cards[0];

  const getRank = (c) => c.replace(/[^0-9JQKA]/g, ""); // strip suit

  const jokerRank = getRank(jokerCard);

  // Dealt cards after the Joker
  const dealtCards = cards.slice(1);

  // Stop dealing when a card with same rank as Joker appears
  let firstRowCards = [];
  let secondRowCards = [];
  let gameEnded = false;

  dealtCards.forEach((c, idx) => {
    if (gameEnded) return;

    if (idx % 2 === 0) {
      firstRowCards.push(c); // Andar row
    } else {
      secondRowCards.push(c); // Bahar row
    }

    if (getRank(c) === jokerRank) {
      gameEnded = true; // stop after first match
    }
  });

  const leftLabels = ["A", "B"];

  const renderCards = (cards) => (
    <div className="d-flex flex-wrap gap-2">
      {cards.map((card, i) => (
        <img
          key={i}
          src={`/v91/static/front/img/cards/${card}.jpg`}
          alt={card}
          width={55}
          height={80}
          className="rounded"
        />
      ))}
    </div>
  );

  return (
    <>
      <div className="row row5 ab2-result-container">
        {/* Left A/B column */}
        <div className="col-1 text-center">
          {leftLabels.map((label, idx) => (
            <div key={idx} className="row row5">
              <div className="col-12">
                <b>{label}</b>
              </div>
            </div>
          ))}
        </div>

        {/* Joker Card */}
        <div className="col-2 d-flex flex-column align-items-center justify-content-center">
          <img
            src={`/v91/static/front/img/cards/${jokerCard}.jpg`}
            alt={jokerCard}
            width={70}
            height={100}
          />
        </div>

        {/* Right section */}
        <div className="col-9">
          <div className="row row5">{renderCards(secondRowCards)}</div>
          <div className="row row5 mb-2">{renderCards(firstRowCards)}</div>
        </div>
      </div>

      {/* Result Description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{Winner}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Suit</div>
              <div>{Suit}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Odd/Even</div>
              <div>{OddEven}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Joker</div>
              <div>{JokerValue}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ABJ;
