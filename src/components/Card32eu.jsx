import React from "react";
import "./Teen33.css";
import BetLock from "./BetLock";

const Card32eu = ({ data, onSelect, bookBet }) => {
  const sub = data?.sub || [];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getByName = (name) => {
    const item = sub.find((item) => item.nat === name);
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };

  const renderStatus = (item, value) => (
    <>
      {item?.gstatus === "SUSPENDED" && (
        <BetLock content={<div className="lock-img" />} />
      )}
      {value}
    </>
  );

  return (
    <div className="bg-table" style={{ marginTop: "5px" }}>
      <div className="com-casino-table-box ">
        <div className="com-casino-table-child-box bg-table-row">
          <table className="casino-table-poison w-100 common-table-padding ">
            <thead>
              <tr>
                <th className="text-start responsive-w-60"></th>
                <th className="back-header responsive-w-20">Back</th>
                <th className="lay-header responsive-w-20">Lay</th>
              </tr>
            </thead>
            <tbody>
              {[8, 9, 10, 11].map((p) => {
                const item = getByName(`Player ${p}`);
                return (
                  <tr key={p}>
                    <td className="text-start responsive-w-60">
                      <div className="common-casino-nation-detail ">
                        <span>Player {p}</span>
                        {item?.profitLoss && (
                          <span
                            className={`${
                              item?.profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            } market-book casino-nation-book `}
                          >
                            {item?.profitLoss}
                          </span>
                        )}
                      </div>
                    </td>
                    <td
                      className="back-cell position-relative responsive-w-20"
                      onClick={() => onSelect({ ...item, otype: "back" }, data)}
                    >
                      {renderStatus(item, item?.b || 0)}
                    </td>
                    <td
                      className="lay-cell position-relative responsive-w-20"
                      onClick={() => onSelect({ ...item, otype: "lay" }, data)}
                    >
                      {renderStatus(item, item?.l || 0)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="com-casino-table-child-box bg-table-row">
          <table className="casino-table-poison w-100 common-table-padding ">
            <thead>
              <tr>
                <th className="text-start responsive-w-60"></th>
                <th className="back-header responsive-w-20">Odd</th>
                <th className="back-header responsive-w-20">Even</th>
              </tr>
            </thead>
            <tbody>
              {[8, 9, 10, 11].map((p) => {
                const oddItem = getByName(`Player ${p} Odd`);
                const evenItem = getByName(`Player ${p} Even`);
                return (
                  <tr key={p}>
                    <td className="text-start responsive-w-60">Player {p}</td>
                    <td
                      className="back-cell position-relative responsive-w-20 p-0"
                      onClick={() =>
                        onSelect({ ...oddItem, otype: "back" }, data)
                      }
                    >
                      <div className="common-casino-nation-detail text-center">
                        <span className="mx-auto">
                          {renderStatus(oddItem, oddItem?.b || 0)}
                        </span>
                        {oddItem?.profitLoss && (
                          <span
                            className={`${
                              oddItem?.profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            } market-book casino-nation-book mx-auto`}
                          >
                            {oddItem?.profitLoss}
                          </span>
                        )}
                      </div>
                    </td>
                    <td
                      className="back-cell position-relative responsive-w-20 p-0"
                      onClick={() =>
                        onSelect({ ...evenItem, otype: "back" }, data)
                      }
                    >
                      <div className="common-casino-nation-detail ">
                        <span className="mx-auto">
                          {renderStatus(evenItem, evenItem?.b || 0)}
                        </span>

                        {evenItem?.profitLoss && (
                          <span
                            className={`${
                              evenItem?.profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            } market-book casino-nation-book mx-auto`}
                          >
                            {evenItem?.profitLoss}
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="com-casino-table-box mt-3">
        <div className="com-casino-table-child-box bg-table-row">
          <table className="casino-table-poison w-100 common-table-padding ">
            <thead>
              <tr>
                <th className="text-start responsive-w-60"></th>
                <th className="back-header responsive-w-20">Back</th>
                <th className="lay-header responsive-w-20">Lay</th>
              </tr>
            </thead>
            <tbody>
              {[
                "Any Three Card Black",
                "Any Three Card Red",
                "Two Black Two Red",
              ].map((label) => {
                const item = getByName(label);
                return (
                  <tr key={label}>
                    <td className="text-start responsive-w-60">
                      <div className="common-casino-nation-detail ">
                        <span>{label}</span>

                        {item?.profitLoss && (
                          <span
                            className={`${
                              item?.profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            } market-book casino-nation-book `}
                          >
                            {item?.profitLoss}
                          </span>
                        )}
                      </div>
                    </td>
                    <td
                      className="back-cell position-relative responsive-w-20"
                      onClick={() => onSelect({ ...item, otype: "back" }, data)}
                    >
                      {renderStatus(item, item?.b || 0)}
                    </td>
                    <td
                      className="lay-cell position-relative responsive-w-20"
                      onClick={() => onSelect({ ...item, otype: "lay" }, data)}
                    >
                      {renderStatus(item, item?.l || 0)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="com-casino-table-child-box bg-table-row">
          <table className="casino-table-poison w-100 common-table-padding ">
            <thead>
              <tr>
                <th className="text-start responsive-w-60"></th>
                <th className="back-header responsive-w-40">Back</th>
              </tr>
            </thead>
            <tbody>
              {["8 & 9 Total", "10 & 11 Total"].map((label) => {
                const item = getByName(label);
                return (
                  <tr key={label}>
                    <td className="text-start responsive-w-60">{label}</td>
                    <td
                      className="back-cell position-relative responsive-w-40 p-0"
                      onClick={() => onSelect({ ...item, otype: "back" }, data)}
                    >
                      <div className="common-casino-nation-detail ">
                        <span className="mx-auto">
                          {renderStatus(item, item?.b || 0)}
                        </span>

                        {item?.profitLoss && (
                          <span
                            className={`${
                              item?.profitLoss >= 0
                                ? "text-success"
                                : "text-danger"
                            } market-book casino-nation-book  mx-auto`}
                          >
                            {item?.profitLoss}
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="com-casino-table-box mt-3 bg-table-row">
        <table className="casino-table-poison w-100 lock-top">
          <thead>
            <tr>
              <th colSpan={5} className="p-0 mb-2">
                {sub.filter((item) => item.nat.includes("Single"))?.[0]?.b}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              {sub
                .filter((item) => item.nat.includes("Single"))
                .slice(0, 5)
                .map((item, idx) => (
                  <td
                    className="back-cell position-relative responsive-w-20     "
                    style={{ padding: "5px 0px" }}
                    key={`row1-${idx}`}
                    onClick={() => onSelect({ ...item, otype: "back" }, data)}
                  >
                    <span className="casino-font">
                      {" "}
                      {renderStatus(
                        item,
                        item?.nat?.replace("Single", "").trim()
                      )}
                    </span>
                    <div>
                      {" "}
                      <span
                        className={`${
                          item?.profitLoss >= 0 ? "text-success" : "text-danger"
                        } market-book `}
                      >
                        {item?.profitLoss}
                      </span>
                    </div>
                  </td>
                ))}
            </tr>
            <tr>
              {sub
                .filter((item) => item.nat.includes("Single"))
                .slice(5, 10)
                .map((item, idx) => (
                  <td
                    className="back-cell position-relative responsive-w-20"
                    style={{ padding: "5px 0px" }}
                    key={`row2-${idx}`}
                    onClick={() => onSelect({ ...item, otype: "back" }, data)}
                  >
                    <span className="casino-font">
                      {renderStatus(
                        item,
                        item?.nat?.replace("Single", "").trim()
                      )}
                    </span>
                    <div>
                      {" "}
                      <span
                        className={`${
                          spotsData?.sdata?.find(
                            (data) => data?.sid === item?.sid
                          )?.amount >= 0
                            ? "text-success"
                            : "text-danger"
                        } market-book `}
                      >
                        {
                          spotsData?.sdata?.find(
                            (data) => data?.sid === item?.sid
                          )?.amount
                        }
                      </span>
                    </div>
                  </td>
                ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Card32eu;
