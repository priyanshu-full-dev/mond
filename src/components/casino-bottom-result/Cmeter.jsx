import React from "react";
import "./casino-bottom-result.css";
// import Image from image";
import { parseCards } from "@/libs/utils";
const record = {
  High: ["10", "J", "Q", "K"],
  Low: ["A", "2", "3", "4", "5", "6", "7", "8", "9"],
};
const Cmeter = ({ data }) => {
  const cards = parseCards(data.card ?? '');
  const lowCards = cards.filter((c) => record.Low.includes(c.value));
  const highCards = cards.filter((c) => record.High.includes(c.value));
  return (
    <div>
      <div className="row mt-2 align-items-center">
        <div className="col-10 text-center">
          <div className="row align-items-center mb-2">
            <div className="col-2">Low Cards</div>
            <div className="col-10">
              <div className="casino-result-cards">
                {lowCards.map((card, i) => (
                  <img
                    key={i}
                    src={`/v91/static/front/img/cards/${card?.full}.jpg`}
                    alt={card?.full}
                    width={60}
                    height={90}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* High cards row */}
          <div className="row align-items-center mb-2">
            <div className="col-2">High Cards</div>
            <div className="col-10">
              <div className="casino-result-cards">
                {highCards.map((card, i) => (
                  <img
                    key={i}
                    src={`/v91/static/front/img/cards/${card?.full}.jpg`}
                    alt={card?.full}
                    width={60}
                    height={90}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Winner card */}
        {/* <div className="col-2 text-center">
          <div className="casino-result-cards">
            {winnerCard && (
              <img
                src={`/v91/static/front/img/cards/${winnerCard}.jpg`}
                alt="Winner"
                width={60}
                height={90}
              />
            )}
          </div>
        </div> */}
      </div>

      {/* Winner text */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{data.winnat}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cmeter;
