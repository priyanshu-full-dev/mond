import React from "react";
import "./Teen33.css";
import BetLock from "./BetLock";

const Teen33 = ({ data, onSelect, bookBet }) => {
  if (!data || !data?.sub) return null;

  const matchBets = data?.sub?.filter(
    (item) => item.etype?.toLowerCase() === "match"
  );
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getOddsCell = (item, type, onClick) => {
    const value = type === "back" ? item.b || 0 : item.l || 0;
    return (
      <td onClick={onClick} className={`${type}-cell responsive-w-20`}>
        {value}
      </td>
    );
  };

  return (
    <div className="bg-table" style={{ marginTop: "5px" }}>
      <div className="com-casino-table-box">
        {matchBets.map((player, index) => (
          <div className="com-casino-table-child-box" key={"game-" +data?.gtype + player.sid}>
            <table className="casino-table-poison common-table-padding w-100 bg-table-row">
              {(index === 0 || index === 1) &&<thead>
                <tr>
                  <th className="text-start responsive-w-60"> </th>
                  <th className="back-header responsive-w-20">Back</th>
                  <th className="lay-header responsive-w-20">Lay</th>
                </tr>
              </thead>}
              <tbody>
                <tr>
                  <td className="text-start responsive-w-60">
                    <div className="common-casino-nation-detail">
                      <span>{player.nat}</span>
                      {spotsData?.sdata?.find(
                        (data) => data?.sid === player?.sid
                      ) && (
                        <span
                          className={` casino-nation-book ${
                            spotsData?.sdata?.find(
                              (data) => data?.sid === player?.sid
                            )?.amount >= 0
                              ? "text-success"
                              : "text-danger"
                          } market-book `}
                        >
                          {
                            spotsData?.sdata?.find(
                              (data) => data?.sid === player?.sid
                            )?.amount
                          }
                        </span>
                      )}
                    </div>
                  </td>
                  {player?.gstatus === "SUSPENDED" ? (
                    <td colSpan={2} className="position-relative">
                      <BetLock content={<div className="lock-img" />} />
                    </td>
                  ) : (
                    <>
                      {getOddsCell(player, "back", () =>
                        onSelect({ ...player, otype: "back" }, data)
                      )}
                      {getOddsCell(player, "lay", () =>
                        onSelect({ ...player, otype: "lay" }, data)
                      )}
                    </>
                  )}
                </tr>
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Teen33;
