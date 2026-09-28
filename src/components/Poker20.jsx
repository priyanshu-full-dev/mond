import React from "react";
import BetLock from "./BetLock";

const Poker20 = ({ onSelect, data, bookBet }) => {
  const filtered =
    data?.sub?.filter((item) => item.subtype === "poker20") || [];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  // Split into left (sr: 1,3,5,...17) and right (sr: 2,4,...18)
  const leftItems = filtered
    .filter((item) => item.sr % 2 === 1)
    .sort((a, b) => a.sr - b.sr);
  const rightItems = filtered
    .filter((item) => item.sr % 2 === 0)
    .sort((a, b) => a.sr - b.sr);

  // Break each side into 3 rows of 3
  const chunk = (arr) => [arr.slice(0, 3), arr.slice(3, 6), arr.slice(6, 9)];

  const leftChunks = chunk(leftItems);
  const rightChunks = chunk(rightItems);

  const renderColumn = (chunkedItems, player) =>
    chunkedItems.map((row, rowIndex) => (
      <div className="com-casino-table-box " key={rowIndex}>
        {row.map((item, idx) => (
          <div key={idx} className="text-center res-w-32">
            <div className="font-16">
              <b>{item.nat}</b>
            </div>
            <div
              className="blue position-relative"
              onClick={() =>
                onSelect(
                  { ...item, nat: `${item?.nat} ${player}`, otype: "back" },
                  data
                )
              }
            >
              {item.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <div className="common-casino-nation-detail  ">
                <span
                  className="mx-auto"
                  style={{
                    fontSize: "18px",
                    fontWeight: "bold",
                    lineHeight: 1,
                  }}
                >
                  {item.b}
                </span>
                {spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                  ?.amount && (
                  <span
                    className={`${
                      spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                        ?.amount >= 0
                        ? "text-success"
                        : "text-danger"
                    } market-book casino-nation-book  mx-auto`}
                  >
                    {
                      spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                        ?.amount
                    }
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    ));

  return (
    <div
      className="main-wrapper lock-top bg-table-row"
      style={{ marginTop: "5px" }}
    >
      <div className="d-flex flex-column flex-md-row gap-2">
        <div className="w-100" style={{ paddingTop: "10px" }}>
          <div className="w-100 d-xl-none mobile-nation-name">Player A</div>
          {renderColumn(leftChunks, "A")}
        </div>
        <div className="w-100" style={{ paddingTop: "10px" }}>
          <div className="w-100 d-xl-none mobile-nation-name">Player B</div>
          {renderColumn(rightChunks, "B")}
        </div>
      </div>
    </div>
  );
};

export default Poker20;
