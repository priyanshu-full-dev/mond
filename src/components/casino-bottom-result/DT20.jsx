import React from "react";
import "./casino-bottom-result.css";
const label = {
  dt202: ["Winner", "Pair", "Odd/Even", "Color", "Card"],
  dt6: ["Winner", "Pair", "Odd/Even", "Color", "Suit"],
  pdt6: ["Winner", "Pair", "Odd/Even", "Color", "Suit"],
  tdt6: ["Winner", "Pair", "Odd/Even", "Color", "Suit"],
  dt20: ["Winner", "Pair", "Odd/Even", "Color", "Card"],
  pdt20: ["Winner", "Pair", "Odd/Even", "Color", "Card"],
  tdt20: ["Winner", "Pair", "Odd/Even", "Color", "Card"],
};
const DT20 = ({ data, gameType }) => {
  // Split card string
  const cards = data.card.split(",").map((c) => c.trim());

  // Dragon = first card, Tiger = second card
  const dragonCard = cards[0];
  const tigerCard = cards[1];

  // Helper for image path
  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;

  // Parse rdesc
  const result = data.rdesc.split("#");

  return (
    <div>
      {/* Header */}

      <div className="row mt-2">
        {/* Dragon Section */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Dragon</h4>
          <div className="casino-result-cards position-relative">
            <img
              src={getCardImg(dragonCard)}
              alt="Dragon Card"
              className="img-fluid"
            />
            {data.winnat === "Dragon" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
          </div>
        </div>

        {/* Tiger Section */}
        <div className="col-md-6 text-center">
          <h4 className="result-title">Tiger</h4>
          <div className="casino-result-cards position-relative">
            <img
              src={getCardImg(tigerCard)}
              alt="Tiger Card"
              className="img-fluid"
            />
            {data.winnat === "Tiger" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Result Description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            {label &&
              label?.[gameType]?.map((item, index) => {
                return (
                  <div className="casino-result-desc-item" key={index}>
                    <div>{item}</div>
                    <div>{result?.[index]}</div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DT20;
