"use client";
import React from "react";
import "./casino-bottom-result.css";
// import Image from image";

const Dum10 = ({ data }) => {
  if (!data) return null;

  const { card = "", ename = "", rdesc = "" } = data;

  // Split cards into slider and right card
  const cards = card
    .split(",")
    .map((c) => (c || "").trim().toUpperCase())
    .filter((c) => c && c !== "1");

  const sliderCards = cards.slice(0, -1);
  const rightCard = cards[cards.length - 1] || null;

  // Parse description (split by #)
  const descParts = rdesc.split("#");

  const descItems = [
    { label: "Card", value: descParts[0] || "" },
    { label: "Curr. Total", value: descParts[1] || "" },
    { label: "Total", value: descParts[2] || "" },
    { label: "Odd/Even", value: descParts[3] || "" },
    { label: "Red/Black", value: descParts[4] || "" },
  ];

  const getCardImage = (code) =>
    `/v91/static/front/img/cards/${code}.jpg`;

  return (
    <div>
      {/* Cards Row */}
      <div className="row mt-2 ab-result-container">
        {/* Slider Section */}
        <div className="col-md-10 text-center">
          <div className="casino-result-cards ab-result-slider d-flex justify-content-center">
            {sliderCards.map((card, index) => (
              <div key={index} className="mx-1">
                <img
                  src={getCardImage(card)}
                  alt={`Card ${index + 1}`}
                  width={53}
                  height={80}
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right Side Card */}
        <div className="col-md-2 text-center">
          <div className="casino-result-cards">
            {rightCard && (
              <img
                src={getCardImage(rightCard)}
                alt="Right Card"
                width={80}
                height={100}
                style={{ width: "100%", height: "auto" }}
              />
            )}
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            {descItems.map((item, idx) => (
              <div key={idx} className="casino-result-desc-item">
                <div>{item.label}</div>
                <div>{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dum10;
