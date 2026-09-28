import React from "react";
import BetLock from "./BetLock";
import "./Trio.css";
const BetBox = ({ back, lay, gstatus, onSelect }) => {
  const isSuspended = gstatus === "SUSPENDED";
  return (
    <>
      <div
        className={`box blue position-relative rounded-0 casino-odds-box-trio p-0`}
        style={{ minWidth: "unset" }}
        onClick={() => onSelect("back")}
      >
        {isSuspended && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <div className="common-casino-nation-detail text-center">
          {" "}
          <span className="text-black mx-auto casino-odds">{back}</span>
        </div>
      </div>
      {lay !== undefined && (
        <div
          className={`box pink position-relative rounded-0 casino-odds-box-trio p-0`}
          onClick={() => onSelect("lay")}
          style={{ minWidth: "unset" }}
        >
          {isSuspended && (
            <BetLock content={<div className="lock-img" />} />
          )}
          <div className="common-casino-nation-detail text-center">
            <span className="text-black casino-odds mx-auto ">{lay}</span>
          </div>
        </div>
      )}
    </>
  );
};

const Trio = ({ data, onSelect, bookBet }) => {
  const items = data?.sub || [];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const topRow = items.slice(0, 3);
  const midRow = items.slice(3, 7);
  const bottomRow = items.slice(7, 12); // 5 items

  return (
    <div className="casino-table-trio">
      {/* Top Row - 3 items */}
      <div className="com-casino-table-box ">
        {topRow.map((item) => (
          <div className="casino-odd-box-container text-center" key={item.sid}>
            <div className="team-name w-100">
              <b>{item.nat} </b>
            </div>
            <BetBox
              back={item.b}
              lay={item.l}
              gstatus={item.gstatus}
              onSelect={(otype) => onSelect({ ...item, otype })}
            />
            <div className="casino-nation-book w-100 text-center mx-auto">
              <span
                className={`${
                  spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                    ?.amount >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book text-center mx-auto`}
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

      {/* Middle Row - 4 items */}
      <div className="com-casino-table-box triocards   mt-3">
        {midRow.map((item) => (
          <div className="casino-odd-box-container " key={item.sid}>
            <div className="team-name text-center w-100">
              <b> {item.nat}</b>
            </div>
            <BetBox
              back={item.b}
              lay={item.l}
              gstatus={item.gstatus}
              onSelect={(otype) => onSelect({ ...item, otype })}
            />
            <div className="casino-nation-book w-100 text-center mx-auto">
              <span
                className={`${
                  spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                    ?.amount >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book  text-center mx-auto`}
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

      {/* Bottom Row - 5 items (back only) */}
      <div className="com-casino-table-box trioodds   mt-3">
        {bottomRow.map((item) => (
          <div className="casino-odd-box-container text-center" key={item.sid}>
            <div className="team-name w-100">
              <b>{item.nat}</b>
            </div>
            <div className="middle-cell position-relative flex-row ">
              <div
                className={`box blue position-relative rounded-0 p-0`}
                onClick={() => onSelect({ ...item, otype: "back" })}
              >
                {item.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail text-center">
                  <span className="text-black mx-auto casino-odds">{item.b}</span>
                </div>
              </div>
            </div>
            <div className="casino-nation-book w-100 text-center mx-auto">
              <span
                className={`${
                  spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                    ?.amount >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book text-center mx-auto`}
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

export default Trio;
