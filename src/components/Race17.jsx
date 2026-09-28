import React from "react";
import BetLock from "./BetLock";

const Race17 = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  return (
    <div
      className="com-casino-table-box raceto17 bg-table"
      style={{ marginTop: "5px" }}
    >
      {data?.sub?.map((item) => {
        const isSuspended = item.gstatus === "SUSPENDED";
        const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
        return (
          <div
            key={item.sid}
            className="casino-odd-box-container-queen text-center"
          >
            <div className="team-name w-100">
              <b>{item.nat}</b>
            </div>

            <div
              className={`box blue position-relative text-black font-18 casino-odds-box`}
              style={{ padding: "5px 0px", flex: "unset" }}
              onClick={() => onSelect({ ...item, otype: "back" })}
            >
              {isSuspended && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <b>{item.b}</b>
            </div>
            <div
              className={`box pink position-relative text-black font-18 casino-odds-box`}
              style={{ padding: "5px 0px", flex: "unset" }}
              onClick={() => onSelect({ ...item, otype: "lay" })}
            >
              {isSuspended && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <b> {item.l}</b>
            </div>
            <div className="casino-nation-book text-center w-100">
              <span
                className={`${
                  profitLoss >= 0 ? "text-success" : "text-danger"
                } market-book `}
              >
                {profitLoss}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Race17;
