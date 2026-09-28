import React from "react";
import CardSection from "./CardSection";
import { Col, Row } from "react-bootstrap";
import BetLock from "./BetLock";
// import './card-styles.css'

const Ab20 = ({ data, onSelect, bookBet }) => {
  const andarCards = data?.sub?.filter((item) => item.nat.includes("Andar"));

  const baharCards = data?.sub?.filter((item) => item.nat.includes("Bahar"));
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  // const result = {
  //   ander: [],
  //   bhar: [],
  // };

  // data?.card?.split(",")?.forEach((card, index) => {
  //   if (index % 2 === 0) {
  //     result.bhar.push(card);
  //   } else {
  //     result.ander.push(card);
  //   }
  // });
  return (
    <div className="andar-bahar-main">
      <div className="casino-table-box p-1 p-md-0">
        <div className="andar-box" style={{ backgroundColor: "#FFA07A" }}>
          <div className="ab-title">Andar</div>
          <div className="ab-cards">
            {andarCards?.map((card, index) => (
              <div
                className="position-relative cursor-pointer card-odd-box-ab "
                key={index}
                onClick={() => {
                  if (data?.ares === "" && card?.gstatus === "SUSPENDED") {
                    return;
                  }
                  onSelect({ ...card, otype: "andar" }, data);
                }}
              >
                {data?.ares === "" && card?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <img
                  src={`/v91/static/front/img/andar-bahar-cards/${
                    card?.gstatus === "OPEN"
                      ? index + 1
                      : data?.ares?.length > 0 &&
                        data?.ares?.split(",")?.includes((card?.sid).toString())
                      ? index + 1
                      : 0
                  }.jpg`}
                  alt={card.nat}
                  className=""
                />
                <div className="casino-nation-book">
                  <span
                    className={`${
                      spotsData?.sdata?.find((data) => data?.sid === card?.sid)
                        ?.amount >= 0
                        ? "text-success"
                        : "text-danger"
                    } market-book `}
                  >
                    {
                      spotsData?.sdata?.find((data) => data?.sid === card?.sid)
                        ?.amount
                    }
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="andar-box" style={{ backgroundColor: "#90EE90" }}>
          <div className="ab-title">Bahar</div>
          <div className="ab-cards">
            {baharCards?.map((card, index) => (
              <div
                className=" cursor-pointer card-odd-box-ab"
                key={index}
                onClick={() => {
                  if (data?.bres === "" && card?.gstatus === "SUSPENDED") {
                    return;
                  }
                  onSelect({ ...card, otype: "bahar" }, data);
                }}
              >
                <div className="position-relative">
                  {data?.bres === "" && card?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <img
                    src={`/v91/static/front/img/andar-bahar-cards/${
                      card?.gstatus === "OPEN"
                        ? index + 1
                        : data?.bres?.length > 0 &&
                          data?.bres
                            ?.split(",")
                            ?.includes((card?.sid).toString())
                        ? index + 1
                        : 0
                    }.jpg`}
                    alt={card.nat}
                    className=""
                  />
                </div>
                <div className="casino-nation-book">
                  {" "}
                  <span
                    className={`${
                      spotsData?.sdata?.find((data) => data?.sid === card?.sid)
                        ?.amount >= 0
                        ? "text-success"
                        : "text-danger"
                    } market-book `}
                  >
                    {
                      spotsData?.sdata?.find((data) => data?.sid === card?.sid)
                        ?.amount
                    }
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Ab20;
