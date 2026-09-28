"use client";
import React, { useState } from "react";
import "./casino-bottom-result.css";
const label = {
  kbc: [
    "[Q1] Red-Black",
    "[Q2] Odd-Even",
    "[Q3] 7 Up-7 Down",
    "[Q4] 3 Card Judgement",
    "[Q5] Suits",
  ],
  notenum: ["Odd/Even", "Red/Black", "Low/High", "Cards", "Baccarat"],
  trio: ["Session (21)", "1 2 4 / J Q K", "Red/Black", "Odd/Even", "Pattern"],
  race17: ["Race to 17", "Big Card", "Zero Card", "One Zero Card"],
};
const Race17 = ({ data, gameType }) => {
  const [details, showDetails] = useState(false);
  if (!data) return null;

  const { card = "" } = data;

  const cards = card
    .split(",")
    .map((c) => (c || "").trim().toUpperCase())
    .filter((c) => c && c !== "1");

  const getCardImage = (code) =>
    `/v91/static/front/img/cards/${code}.jpg`;

  const handleImgError = (e) => {
    e.currentTarget.style.visibility = "hidden";
    e.currentTarget.style.width = "0";
    e.currentTarget.style.margin = "0";
  };
  const parts = data.rdesc.split("#");
  return (
    <div>
      {/* Cards */}
      <div className="casino-result-cards">
        {cards.map((c, i) => (
          <img
            key={`${c}-${i}`}
            src={getCardImage(c)}
            alt={c}
            onError={handleImgError}
          />
        ))}
      </div>

      {/* Description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            {label &&
              label?.[gameType]?.map((item, index) => {
                return (
                  <div className="casino-result-desc-item" key={index}>
                    <div>{item}:</div>
                    <div>{parts?.[index]?.replace("~", "\u00A0")}</div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Race17;
