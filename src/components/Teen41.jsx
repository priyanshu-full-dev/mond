import React from "react";
import "./Teen41.css";
import BetLock from "./BetLock";

const Teen41 = ({ data, onSelect, bookBet }) => {
  if (!data || !data.sub) return null;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getOddsCell = (item, type) => {
    const value = type === "back" ? item.b : item.l;
    return (
      <td
        className={`${type}-cell position-relative w-80`}
        onClick={() => onSelect({ ...item, otype: type }, data)}
      >
        {item?.gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        {value}
      </td>
    );
  };

  const matchBets = data?.sub?.filter(
    (s) => s.etype?.toLowerCase() === "match"
  );
  const fancyBets = data?.sub?.filter((s) => s.etype === "Fancy");

  const getFancyForPlayer = (playerNat) => {
    const keyword = playerNat.split(" ")[1];
    const relatedFancy = fancyBets.filter((f) =>
      f.nat.includes(`Player ${keyword}`)
    );

    return relatedFancy.length > 0 ? (
      <div className="under-over-row">
        {relatedFancy.map((item) => (
          <table
            className="casino-table-poison uo-box common-table-padding"
            key={item.sid}
          >
            <tbody>
              <tr>
                <td className="text-start responsive-w-70">
                  <div className="common-casino-nation-detail">
                    <span className="white-space-nowrap"> {item.nat}</span>

                    {/* <div className=" w-auto"> */}
                    {!!spotsData?.sdata?.find(
                      (data) => data?.sid === item?.sid
                    ) && (
                      <span
                        className={`casino-nation-book ${
                          spotsData?.sdata?.find(
                            (data) => data?.sid === item?.sid
                          )?.amount >= 0
                            ? "text-success"
                            : "text-danger"
                        } market-book`}
                      >
                        {
                          spotsData?.sdata?.find(
                            (data) => data?.sid === item?.sid
                          )?.amount
                        }
                      </span>
                    )}
                    {/* </div> */}
                  </div>
                </td>
                <td
                  className="back-cell position-relative responsive-w-30"
                  onClick={() => onSelect({ ...item, otype: "back" }, data)}
                >
                  {item?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  {item.b}
                </td>
              </tr>
            </tbody>
          </table>
        ))}
      </div>
    ) : null;
  };

  return (
    <div className="teen41-casino-table-box" style={{ marginTop: "5px" }}>
      {matchBets.map((player) => (
        <div className="teen41-casino-table-child-box" key={player.sid}>
          <table className="casino-table-poison w-100 common-table-padding">
            <thead>
              <tr>
                <th className="text-start responsive-w-60">{player.nat}</th>
                <th className="back-header responsive-w-20">Back</th>
                <th className="lay-header responsive-w-20">Lay</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="text-start responsive-w-60">
                  <div className="common-casino-nation-detail">
                    <span className="white-space-nowrap">{"Main"}</span>
                    {/* <div className="  w-auto"> */}
                    {!!spotsData?.sdata?.find(
                      (data) => data?.sid === player?.sid
                    ) && (
                      <span
                        className={`casino-nation-book ${
                          spotsData?.sdata?.find(
                            (data) => data?.sid === player?.sid
                          )?.amount >= 0
                            ? "text-success"
                            : "text-danger"
                        }`}
                      >
                        {
                          spotsData?.sdata?.find(
                            (data) => data?.sid === player?.sid
                          )?.amount
                        }
                      </span>
                    )}
                  </div>
                  {/* </div> */}
                </td>
                {getOddsCell(player, "back")}
                {getOddsCell(player, "lay")}
              </tr>
            </tbody>
          </table>
          {getFancyForPlayer(player.nat)}
        </div>
      ))}
    </div>
  );
};

export default Teen41;
