import React from "react";
import "./card-style.css";
import BetLock from "./BetLock";

const rankToImageMap = {
  A: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  J: 11,
  Q: 12,
  K: 13,
};

const CardSection = ({
  data,
  title,
  cards,
  bgColor,
  borderColor,
  isSuspend,
  odd,
  isAD = false,
  onSelect,
  spotsData,
  selected,
}) => {
  return (
    <div
      className="andar-box position-relative"
      style={{ backgroundColor: bgColor, borderColor }}
    >
      {isSuspend && <BetLock content={<div className="lock-img" />} />}
      <div className="ab-title">{title}</div>

      <div className="ab-cards">
        {odd > 0 && (
          <h4 className="text-center w-100 mb-2" style={{ fontSize: "20px" }}>
            <b>{odd}</b>
          </h4>
        )}
        {cards?.map((card, index) => {
          const selectedCard = data?.sub?.find(
            (item) => item?.subtype === card?.subtype
          );
          const profitLoss = spotsData?.sdata?.find(
            (data) =>
              data?.subId === card?.sid && selectedCard?.sid === data?.sid
          )?.amount;

          // map rank/nat to image number
          const rank = card.nat?.replace(/^(Andar|Bahar)\s*/, "") ?? card?.rank;
          const imageNumber = rankToImageMap[rank] ?? card.rank; // fallback
          const cardImageUrl = `/v91/static/front/img/andar-bahar-cards/${imageNumber}.jpg`;

          return (
            <div className="card-odd-box" key={index}>
              <div className="card-value">{card.l}</div>
              <div
                className={` ${
                  selected?.includes(card?.rank) ? "selected-card" : ""
                } ${isAD && !card.b ? "back" : "cursor-pointer"}`}
                onClick={() => {
                  if ((!isSuspend && !(isAD && !card.b)) || odd > 0) {
                    onSelect(card);
                  }
                }}
              >
                {card.b || !isAD ? (
                  <img src={cardImageUrl} alt={rank} className="card-img" />
                ) : (
                  <img
                    src="/v91/static/front/img/andar-bahar-cards/0.jpg"
                    alt="Card back"
                    className="card-img"
                  />
                )}
              </div>

              <div className="casino-nation-book">
                <span
                  className={`${
                    profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book mx-auto`}
                >
                  {profitLoss}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CardSection;
