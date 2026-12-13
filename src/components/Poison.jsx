import React from "react";
import "./Poison.css";
import BetLock from "./BetLock";
const Poison = ({ onSelect, data, type, bookBet }) => {
  const bets = data?.sub || [];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getBet = (nat) => {
    const item = bets?.find((b) => b?.nat === nat);
    const matchedBets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = matchedBets.length > 0 ? matchedBets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };
  return (
    <div
      className="casino-wrapper d-flex flex-column flex-md-row justify-content-between lock-top bg-table"
      style={{ marginTop: "5px" }}
    >
      <div className="casino-table-left-box">
        <table className="casino-table-poison w-100 casino-table-common common-table-padding ">
          <thead>
            <tr>
              <th className="responsive-w-60"></th>
              <th className="back-header responsive-w-20">Back</th>
              <th className="lay-header responsive-w-20">Lay</th>
            </tr>
          </thead>
          <tbody>
            {["Player A", "Player B"].map((name) => {
              const bet = getBet(name);
              return (
                <tr key={name}>
                  <td className="text-start responsive-w-60">
                    <div className="common-casino-nation-detail ">
                      <span className="white-space-nowrap">{name}</span>
                      {bet?.profitLoss && (
                        <div className="casino-nation-book  market-nation-book w-auto">
                          <span
                            className={`${
                              bet?.profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            } market-book w-auto`}
                          >
                            {bet?.profitLoss}
                          </span>
                        </div>
                      )}
                    </div>
                  </td>
                  <td
                    className="back-cell position-relative responsive-w-20"
                    onClick={() => onSelect({ ...bet, otype: "back" }, data)}
                  >
                    {bet?.gstatus === "SUSPENDED" && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    {bet?.b || "0"}
                  </td>
                  <td
                    className="lay-cell position-relative responsive-w-20"
                    onClick={() => onSelect({ ...bet, otype: "lay" }, data)}
                  >
                    {bet?.gstatus === "SUSPENDED" && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    {bet?.l || "0"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="casino-table-right-box joker-other-odds ">
        <table className="casino-table-poison w-100 casino-table-common common-table-padding ">
          <thead>
            <tr>
              <th className="responsive-w-20"></th>
              <th className="responsive-w-20">Even</th>
              <th className="responsive-w-20">Odd</th>
              <th className="responsive-w-20">
                <span className="w-100">Red</span>
                <span className="card-icon ms-1 w-100">
                  <span className="card-red ">{"{"}</span>
                  <span className="card-red ">{"["}</span>
                </span>
              </th>
              <th className="responsive-w-20">
                <span className="w-100">Black</span>
                <span className="card-icon ms-1 w-100">
                  <span className="card-black ">{"}"}</span>
                  <span className="card-black ">{"]"}</span>
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="text-start responsive-w-20">{type}</td>
              {["Even", "Odd", "Red", "Black"].map((nat) => {
                const bet = getBet(`${type} ${nat}`);
                return (
                  <td
                    className="back-cell position-relative responsive-w-20 p-0"
                    key={nat}
                    onClick={() => onSelect({ ...bet, otype: "back" }, data)}
                  >
                    {bet?.gstatus === "SUSPENDED" && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    <div className="common-casino-nation-detail ">
                      <span className="text-center mx-auto">
                        {" "}
                        {bet?.b || "0"}
                      </span>
                      {bet?.profitLoss && (
                        <div className="casino-nation-book  market-nation-book text-center">
                          <span
                            className={`${
                              bet?.profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            } market-book mx-auto`}
                          >
                            {bet?.profitLoss}
                          </span>
                        </div>
                      )}
                    </div>
                  </td>
                );
              })}
            </tr>
            <tr>
              <td className="responsive-w-20"></td>
              <td className="back-cell bg-transparent responsive-w-20 padding-2">
                <span className="card-icon ms-1">
                  <span className="card-black ">{"}"}</span>
                </span>
              </td>
              <td className="back-cell bg-transparent responsive-w-20 padding-2">
                <span className="card-icon ms-1 responsive-w-20">
                  <span className="card-red ">{"{"}</span>
                </span>
              </td>
              <td className="back-cell bg-transparent responsive-w-20 padding-2">
                <span className="card-icon ms-1">
                  <span className="card-red ">{"["}</span>
                </span>
              </td>
              <td className="back-cell bg-transparent responsive-w-20 padding-2">
                <span className=" card-icon ms-1">
                  <span className="card-black ">{"]"}</span>
                </span>
              </td>
            </tr>
            <tr>
              <td className="text-start responsive-w-20">{type}</td>
              {["Spade", "Heart", "Diamond", "Club"].map((nat) => {
                const bet = getBet(`${type} ${nat}`);
                return (
                  <td
                    className="back-cell position-relative responsive-w-20 p-0"
                    key={nat}
                    onClick={() => onSelect({ ...bet, otype: "back" }, data)}
                  >
                    {bet?.gstatus === "SUSPENDED" && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    <div className="common-casino-nation-detail ">
                      <span className="text-center mx-auto">
                        {bet?.b || "0"}
                      </span>
                      {bet?.profitLoss && (
                        <div className="casino-nation-book  market-nation-book text-center">
                          <span
                            className={`${
                              bet?.profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            } market-book mx-auto`}
                          >
                            {bet?.profitLoss}
                          </span>
                        </div>
                      )}
                    </div>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Poison;
