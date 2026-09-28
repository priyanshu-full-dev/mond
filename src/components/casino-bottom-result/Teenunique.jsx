"use client";
import React from "react";
import "./casino-bottom-result.css";
// import Image from image";

const Teenunique = ({ data }) => {
  if (!data) return null;

  // Split card string from API
  const cards = data.card.split(",");

  // Base URLs
  const imgBase =
    "/v91/static/front/img/cards/";
  const seqBase =
    "/v91/static/front/img/sequence/";

  // Render card with sequence icon
  const renderCard = (card, index) => {
    return (
      <div className="unique-teen20-card" key={index}>
        <img
          src={`${seqBase}s${index + 1}-icon.png`}
          alt={`Sequence ${index + 1}`}
          width={30}
          height={30}
        />
        <img
          src={`${imgBase}${card}.jpg`}
          alt={`Card ${card}`}
          width={80}
          height={120}
        />
      </div>
    );
  };

  return (
    <div className="row mt-2">
      <div className="col-md-12 text-center">
        <div className="casino-result-cards unique-teen20-box">
          {cards.map((c, i) => renderCard(c, i))}
        </div>
      </div>
    </div>
  );
};

export default Teenunique;
