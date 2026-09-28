import React from "react";
import "./Teen9.css";
import BetLock from "./BetLock";

const getCardColor = (card) => {
  return card.includes("♥") || card.includes("♦") ? "red" : "black";
};

const suitMap = {
  D: "♦",
  H: "♥",
  C: "♣",
  S: "♠",
};

// Convert raw card like "4D" => "4♦"
const formatCard = (raw) => {
  const rank = raw.slice(0, -2);
  const suitCode = raw.slice(-2, -1);
  return `${rank}${suitMap[suitCode] || ""}`;
};

const Teen8 = ({ data, onSelect, bookBet }) => {
  if (!data || !data?.sub) return null;

  const cardsRaw = data?.card?.split(",");
  const playerCount = 8;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);

  const players = Array.from({ length: playerCount }, (_, i) => {
    const cards = [
      cardsRaw[i],
      cardsRaw[i + playerCount + 1],
      cardsRaw[i + 2 + playerCount * 2],
    ]
      .map(formatCard)
      ?.filter((item) => item?.length > 0);

    return {
      name: `Player ${i + 1}`,
      cards,
      odds: data?.sub?.find((s) => s.nat === `Player ${i + 1}`),
      pairPlus: data?.sub?.find((s) => s.nat === `Pair Plus ${i + 1}`),
      total: data?.sub?.find((s) => s.nat === `Total ${i + 1}`),
    };
  });

  return (
    <div className="casino-wrapper p-0" style={{ marginTop: "5px" }}>
      <table className="casino-table-poison w-100 common-table-padding bg-table-row">
        <thead>
          <tr>
            <th className="responsive-w-40"></th>
            <th className="back-header responsive-w-20">Odds</th>
            <th className="back-header responsive-w-20">Pair Plus</th>
            <th className="back-header responsive-w-20">Total</th>
          </tr>
        </thead>
        <tbody>
          {players.map((player, index) => (
            <tr key={index}>
              <td className="text-start responsive-w-40">
                {player.name}
                <div
                  style={{ display: "inline-block", marginLeft: "10px" }}
                  className="res-w-100"
                >
                  {player.cards.map((card, i) => (
                    <span
                      key={i}
                      style={{
                        color: getCardColor(card),
                        background: "#ccc",
                        padding: "2px 5px",
                        borderRadius: "0",
                        marginRight: "0",
                        display: "inline-block",
                      }}
                    >
                      {card}
                    </span>
                  ))}
                </div>
              </td>
              <td
                className="back-cell position-relative responsive-w-20 p-0"
                onClick={() =>
                  onSelect({ ...player.odds, otype: "back" }, data)
                }
              >
                {player.odds?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <span className="mx-auto">{player.odds?.b ?? "-"}</span>

                  {spotsData?.sdata?.find(
                    (data) => data?.sid === player.odds?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === player.odds?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book  mx-auto`}
                      style={{ fontSize: "10px" }}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === player.odds?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </td>
              <td
                className="back-cell position-relative responsive-w-20 p-0"
                onClick={() =>
                  onSelect({ ...player.pairPlus, otype: "back" }, data)
                }
              >
                {player.pairPlus?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <span className="mx-auto">{player.pairPlus?.nat ?? "-"}</span>
                  {spotsData?.sdata?.find(
                    (data) => data?.sid === player.pairPlus?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === player.pairPlus?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book  mx-auto`}
                      style={{ fontSize: "10px" }}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === player.pairPlus?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </td>
              <td
                className="back-cell position-relative responsive-w-20 p-0"
                onClick={() =>
                  onSelect({ ...player.total, otype: "back" }, data)
                }
              >
                {player.total?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <span className="mx-auto">{player.total?.b ?? "-"}</span>
                  {spotsData?.sdata?.find(
                    (data) => data?.sid === player.total?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === player.total?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book  mx-auto`}
                      style={{ fontSize: "10px" }}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === player.total?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Teen8;
