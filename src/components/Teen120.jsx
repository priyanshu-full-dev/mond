import React from "react";
import BetLock from "./BetLock";
import "./Lucky5.css";
const Teen120 = ({ data, onSelect, bookBet }) => {
  if (!data || !data?.sub) return null;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  return (
    <div
      className="com-casino-table-box  p-1 bg-table-row"
      style={{ marginTop: "5px" }}
    >
      {Array.isArray(data?.sub) &&
        (() => {
          const reordered = [
            data.sub[0],
            data.sub.find((item) => item?.nat === "Tie"),
            ...data.sub.filter((item, idx) => idx !== 0 && item?.nat !== "Tie"),
          ].filter(Boolean);

          return reordered.map((item) => (
            <div className="onecard20oddbox" key={item.sid}>
              <div className="casino-odds text-center">{item.b}</div>
              <div
                className="casino-odds-box back casino-odds-box-theme position-relative"
                onClick={() => onSelect({ ...item, otype: "back" })}
              >
                {item.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <span className="casino-odds">{item.nat}</span>
              </div>
              <div className="text-center casino-nation-book">
                <span
                  className={`${
                    spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                      ?.amount >= 0
                      ? "text-success"
                      : "text-danger"
                  } market-book`}
                >
                  {
                    spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                      ?.amount
                  }
                </span>
              </div>
            </div>
          ));
        })()}
    </div>
  );
};

export default Teen120;
