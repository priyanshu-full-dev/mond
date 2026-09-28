import React, { useState } from "react";
import "./CMeter.css";
// import BetLock from "./BetLock";

const CMeter1 = ({ data, onSelect, bookBet }) => {
  const [activeBtn, setActiveBtn] = useState(null);
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  return (
    <div className="one-card-meter mt-1">
      <div className="meter-btns">
        {data?.sub?.map((item, i) => {
          const isSuspended = item.gstatus === "SUSPENDED";
          const isFighterA = item.nat.includes("A");
          const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
          return (
            <div key={"cmeter1" + item.sid} className="meter-btn">
              <div className="meter-btn-box">
                <button
                  onMouseEnter={() => setActiveBtn(item.sid)}
                  onMouseLeave={() => setActiveBtn(null)}
                  onClick={() => onSelect({ ...item, otype: "back" })}
                  className={`btn back ${
                    isFighterA ? "btn-fighter-1" : "btn-fighter-2"
                  } ${activeBtn === item.sid && !isSuspended ? "active" : ""}`}
                >
                  {isFighterA && (
                    <>
                      {item.nat}
                      <img src="/v91/static/front/img/fight.png" alt="Fight" />
                    </>
                  )}
                  {!isFighterA && (
                    <>
                      <img src="/v91/static/front/img/fight.png" alt="Fight" />
                      {item.nat}
                    </>
                  )}
                </button>
              </div>
              {profitLoss && (
                <div className=" casino-nation-book  text-center">
                  <span
                    className={`${
                      profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book `}
                  >
                    {profitLoss}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CMeter1;
