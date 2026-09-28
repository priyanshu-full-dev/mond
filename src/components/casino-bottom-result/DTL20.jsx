import React from "react";
import "./casino-bottom-result.css";

const DTL20 = ({ data }) => {
  // Split card string
  const cards = data.card.split(",").map((c) => c.trim());

  // Assign cards
  const dragonCard = cards[0];
  const tigerCard = cards[1];
  const lionCard = cards[2];

  // Helper for image path
  const getCardImg = (card) =>
    `/v91/static/front/img/cards/${card}.jpg`;

  // Parse rdesc → Winner | Color | Odd/Even | Card values
  const [winner, color, oddEven, cardValues] = data.rdesc.split("#");

  return (
    <div>
      {/* Header */}
      <div className="row mt-2">
        {/* Dragon Section */}
        <div className="col-md-4 text-center">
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
        <div className="col-md-4 text-center">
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

        {/* Lion Section */}
        <div className="col-md-4 text-center">
          <h4 className="result-title">Lion</h4>
          <div className="casino-result-cards position-relative">
            <img
              src={getCardImg(lionCard)}
              alt="Lion Card"
              className="img-fluid"
            />
            {data.winnat === "Lion" && (
              <div className="casino-winner-icon">
                <i className="fas fa-trophy"></i>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Result Description */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-8">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{winner}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Red/Black</div>
              <div>{color}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Odd/Even</div>
              <div>{oddEven}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Card</div>
              <div>{cardValues}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DTL20;
