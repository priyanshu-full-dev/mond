import React from "react";
import "./casino-bottom-result.css";
const Roulette = ({ data }) => {
  return (
    <div className="row mt-2">
      <div className="col-md-12 text-center">
        <div className="casino-result-cards">
          <img
            src={`/v91/static/front/img/roulette/${data.win}.png`}
          />
        </div>
      </div>
    </div>
  );
};

export default Roulette;
