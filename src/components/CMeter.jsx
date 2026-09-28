import React from "react";
import "./CMeter.css";
import BetLock from "./BetLock";
import { parseCards } from "@/libs/utils";

const cardImageUrl = (rank, ext) =>
  `/v91/static/front/img/cards/${rank}.${ext}`;
const record = {
  High: ["10", "J", "Q", "K"],
  Low: ["A", "2", "3", "4", "5", "6", "7", "8", "9"],
};

const StatusBlock = ({ label, value, cards }) => (
  <div className="card-status">
    <div className="" style={{ width: "10%" }}>
      <span className="text-fancy">{label}</span>
      <span className="ms-2 text-fancy">
        <b>{value}</b>
      </span>
    </div>
    <div className="d-flex flex-wrap gap-1">
      {cards.map((card, i) => (
        <div className="card-multi" key={i}>
          <img src={cardImageUrl(card.full, "jpg")} alt={card.full} />
        </div>
      ))}
    </div>
  </div>
);

const CMeter = ({ data, onSelect, bookBet }) => {
  const cards = parseCards(data?.card || "");
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const lowCards = cards.filter((c) => record.Low.includes(c.value));
  const highCards = cards.filter((c) => record.High.includes(c.value));

  const allAreOnes = cards.every((item) => item === 1);

  return (
    <div className="card-meter-board" style={{ marginTop: "5px" }}>
      {/* Top Low/High Status Section */}
      {!allAreOnes && (
        <div className="top-board">
          <StatusBlock
            label="Low"
            value={lowCards.reduce((sum, card) => sum + card.num, 0)}
            cards={lowCards}
          />
          <StatusBlock
            label="High"
            value={highCards.reduce((sum, card) => sum + card.num, 0)}
            cards={highCards}
          />
        </div>
      )}
      <div className="card-meter-grid mt-3">
        {/* Bottom Grid (sub cards) */}
        {data?.sub?.map((item, index) => (
          <div
            key={item?.nat + index}
            className="bottom-grid position-relative"
          >
            <div className="w-100">
              <div
                className=""
                key={index}
                onClick={() => onSelect({ ...item, otype: "back" }, data)}
              >
                {item?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div
                  className=" text-center d-flex justify-content-center align-items-center"
                  style={{ minHeight: "50px" }}
                >
                  <b style={{ color: "#097c93" }}>{item?.nat}</b>
                </div>
                <div className="cmeter-card-box mt-2">
                  {record?.[item?.nat]?.map((rank, i) => (
                    <div className="card-odd-box-ab cursor-pointer" key={i}>
                      <img src={cardImageUrl(rank, "png")} alt={rank} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="casino-nation-book  text-center">
              <span
                className={`${
                  spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                    ?.amount >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book `}
              >
                {
                  spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                    ?.amount
                }
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CMeter;
