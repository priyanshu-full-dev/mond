import { parseCards, splitSuitWise } from "@/libs/utils";
import React from "react";

const FlipCard = ({ img }) => (
  <div className="flip-card">
    <div className="flip-card-inner">
      <div className="flip-card-front">
        <img src={img} alt="card front" />
      </div>
      <div className="flip-card-back">
        <img src={img} alt="card back" />
      </div>
    </div>
  </div>
);

const Race = ({ cards }) => {
  const updateCard = splitSuitWise(cards);

  return (
    <div className="Cards-result race">
      <div className="casino-video-cards">
        {cards?.filter((card) => card != 1)?.length > 0 && (
          <div className="race-total-point">
            <div className="text-white">
              <div>Cards</div>
              <div>{cards?.filter((card) => card != 1)?.length}</div>
            </div>
            <div className="text-white">
              <div>Points</div>
              <div>
                {parseCards(cards?.join())?.reduce(
                  (sum, card) => sum + card.num,
                  0
                )}
              </div>
            </div>
          </div>
        )}

        {cards?.filter((card) => card != 1)?.length > 0 &&
          updateCard?.map((suit, idx) => (
            <div className={`mt-${idx > 0 ? 1 : 0}`} key={suit?.icon}>
              <div className="flip-card-container">
                <div className="flip-card">
                  <img
                    src={`/v91/static/front/img/icons/${suit?.icon}.png`}
                    alt={`${suit?.icon} icon`}
                  />
                </div>
                {suit?.cards?.map((card, i) => (
                  <FlipCard
                    key={i}
                    img={`/v91/static/front/img/cards/${card}.jpg`}
                  />
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Race;
