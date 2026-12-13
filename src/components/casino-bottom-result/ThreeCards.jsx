import React from "react";
import "./casino-bottom-result.css";
// import Image from image";
const label = {
  lottcard: ["Result"],
  worli2: ["Pana", "Ocada"],
  worli3: ["Market", "Result"],
  worli: ["Pana", "Ocada"],
  "3cardj": ["Result"],
};
const ThreeCards = ({ data, gameType }) => {
  if (!data) return null;
  const cards = (data?.card || "").split(",").map((c) => c.trim()).filter((c) => c && c !== "1");

  // Result description (already "3  4  6")
  const result = (data?.rdesc || "").split("#");

  return (
    <div>
      {cards.length > 0 && (
        <div className="row mt-2">
          <div className="col-md-12 text-center">
            <div className="casino-result-cards d-flex justify-center gap-3">
              {cards.map((card, index) => (
                <img
                  key={index}
                  src={`/v91/static/front/img/cards/${card}.jpg`}
                  alt={card}
                  width={90}
                  height={120}
                  className="rounded"
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Result Section */}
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

export default ThreeCards;
