import React from "react";
import BetLock from "./BetLock";

const Queen = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  return (
    <div
      className="com-casino-table-box queen-com-casino-table-box bg-table"
      style={{ marginTop: "5px" }}
    >
      {data?.sub?.map((item) => (
        <div key={item.sid} className="casino-odd-box-container-queen">
          <div className="text-center w-100">
            <b>{item.nat}</b>
          </div>
          {/* <div className="d-flex w-100"> */}
          <div
            className={`casino-odds-box back rounded-0 position-relative`}
            onClick={() => onSelect({ ...item, otype: "back" }, data)}
          >
            {item?.gstatus === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}{" "}
            {item.b}
          </div>
          <div
            className={`casino-odds-box lay  rounded-0 position-relative`}
            onClick={() => onSelect({ ...item, otype: "lay" }, data)}
          >
            {" "}
            {item?.gstatus === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}
            {item.l}
          </div>
          {/* </div> */}
          <div className="casino-nation-book  text-center w-100">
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
  );
};

export default Queen;
