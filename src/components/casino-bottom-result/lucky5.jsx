import React from "react";
import "./casino-bottom-result.css";
// import Image from image";
const detail = ["Winner", "Odd/Even", "Color", "Card"];
const Lucky5 = ({ data }) => {
  return (
    <div>
      <div className="row mt-2">
        <div className="text-center">
          <div className="casino-result-cards">
            <img
              src={`/v91/static/front/img/cards/${data?.card}.jpg`}
              alt="Soccer Ball"
              width={250}
              height={250}
            />
          </div>
        </div>
      </div>
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            {detail?.map((item, index) => {
              return (
                <div className="casino-result-desc-item" key={index}>
                  <div>{item}</div>
                  <div>{data?.rdesc?.split("#")?.[index]}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Lucky5;
