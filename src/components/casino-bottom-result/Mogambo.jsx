"use client";
import React from "react";
import "./casino-bottom-result.css";

const Mogambo = ({ data }) => {
  if (!data) return null;
  const { card = "", rdesc = "", winnat = "" } = data;

  const cards = card
    .split(",")
    .map((c) => (c || "").trim().toUpperCase())
    .filter((c) => c && c !== "1");

  const [dagaCard, tejaCard, mogamboCard] = cards.map((c) =>
    typeof c === "number" ? String(c) : (c ?? "1").toString()
  );

  const [winnerName = "", total = ""] = (rdesc || "")
    .split("#")
    .map((s) => s?.trim() || "");

  const getCardImage = (code) => `/v91/static/front/img/cards/${code}.jpg`;

  const handleImgError = (e) => {
    e.currentTarget.style.visibility = "hidden";
    e.currentTarget.style.width = "0";
    e.currentTarget.style.margin = "0";
  };

  return (
    <div>
      <div className="row mt-2">
        <div className="col-md-6 text-center">
          <h4 className="result-title">Daga / Teja</h4>
          <div className="casino-result-cards">
            <img src={getCardImage(dagaCard)} onError={handleImgError} />
            <img src={getCardImage(tejaCard)} onError={handleImgError} />
            {winnat === "Daga/Teja" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
          </div>
        </div>

        <div className="col-md-6 text-center">
          <h4 className="result-title">Mogambo</h4>
          <div className="casino-result-cards">
            {winnat === "Mogambo" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
            <img src={getCardImage(mogamboCard)} onError={handleImgError} />
          </div>
        </div>
      </div>

      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner:</div>
              <div>{winnerName?.replace("~", "\u00A0")}</div>
            </div>

            <div className="casino-result-desc-item">
              <div>Total:</div>
              <div>{total?.replace("~", "\u00A0")}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Mogambo;
