import React from "react";
import BetLock from "./BetLock";

const TeenMuf = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const playerAItems = data?.sub?.filter((item) =>
    ["Player A", "Top 9 A", "M Baccarat A"].includes(item.nat)
  );

  const playerBItems = data?.sub?.filter((item) =>
    ["Player B", "Top 9 B", "M Baccarat B"].includes(item.nat)
  );

  const renderPlayerTable = (title, items) => (
    <div
      className="com-casino-table-child-box"
      style={{ background: "#f2f2f2" }}
    >
      <div className="casino-table-header">
        <div className="">
          <b>{title}</b>
        </div>
      </div>
      <table className="casino-table-poison w-100">
        <tbody>
          <tr>
            {items?.map((item) => (
              <td key={item.sid} className="p-0 responsive-w-33">
                <div className="casino-odds-box">
                  {item.nat === title
                    ? "Winner"
                    : item?.nat.includes("Top 9")
                    ? "Top 9"
                    : item?.nat}
                </div>
              </td>
            ))}
          </tr>
          <tr>
            {items?.map((item) => (
              <td
                key={item.sid}
                className="back-cell position-relative text-center responsive-w-33 p-0"
                onClick={() => onSelect({ ...item, otype: "back" })}
              >
                {item?.gstatus === "SUSPENDED" ? (
                  <BetLock content={<div className="lock-img" />} />
                ) : null}
                <div className="common-casino-nation-detail text-center">
                  <span className="mx-auto">
                    {item?.nat.includes("Top 9")
                      ? item?.nat?.replace("Top 9", "")
                      : item.b}
                  </span>
                  {spotsData?.sdata?.find(
                    (data) => data?.sid === item?.sid
                  ) && (
                    <div className="casino-nation-book text-center mx-auto">
                      <span
                        className={`${
                          spotsData?.sdata?.find(
                            (data) => data?.sid === item?.sid
                          )?.amount >= 0
                            ? "text-success"
                            : "text-danger"
                        } market-book mx-auto`}
                      >
                        {
                          spotsData?.sdata?.find(
                            (data) => data?.sid === item?.sid
                          )?.amount
                        }
                      </span>
                    </div>
                  )}
                </div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );

  return (
    <div className="teenMuf bg-table" style={{ marginTop: "5px" }}>
      <div className="com-casino-table-box lock-top">
        {renderPlayerTable("Player A", playerAItems)}
        {renderPlayerTable("Player B", playerBItems)}
      </div>
    </div>
  );
};

export default TeenMuf;
