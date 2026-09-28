"use client";
import React from "react";
import "./casino-bottom-result.css";
// import Image from image";

const Sicbo = ({ data }) => {
  if (!data) return null;

  const { card, winnat, rdesc, win } = data;

  // Split dice values
  const dice = card.split(",");

  return (
    <>
      <div className="row mt-2">
        <div className="col-md-12 text-center">
          <div className="casino-result-cards">
            {dice.map((d, idx) => (
              <img
                key={idx}
                src={`/v91/static/front/img/dice${d}.png`}
                alt={`Dice ${d}`}
                width={60}
                height={60}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Desc</div>
              <div>{rdesc}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Win</div>
              <div>{win}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sicbo;
