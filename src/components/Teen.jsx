import React from "react";
import "./Teen.css";
import BetLock from "./BetLock";

const Teen = ({ data, onSelect, bookBet }) => {
  const subData = data?.sub;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getPlayerData = (name, subtype) =>
    subData?.find((s) => s.nat === name && s.subtype === subtype);

  const getCardOdds = () =>
    subData?.filter((s) => s.subtype === "oddeven").sort((a, b) => a.sr - b.sr);

  const renderCardRow = (natType) => {
    return (
      <tr>
        <td className="text-start responsive-w-22">{natType}</td>
        {getCardOdds()?.map((card, i) => {
          const oddsObj = card.odds?.find((o) => o.nat === natType);
          const isSuspended = card.gstatus === "SUSPENDED";
          const display = isSuspended ? 0 : oddsObj?.b || 0;
          return (
            <td
              key={i}
              className={`back-cell text-center position-relative responsive-w-13 p-0`}
              onClick={() =>
                onSelect(
                  {
                    ...card,
                    nat: `${card?.nat} - ${oddsObj?.nat}`,
                    subId: oddsObj?.sid,
                    b: oddsObj?.b,
                    otype: "back",
                  },
                  data
                )
              }
            >
              {isSuspended && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <div className="common-casino-nation-detail text-center">
                <span className="mx-auto">{display}</span>

                {spotsData?.sdata?.find(
                  (data) =>
                    data?.subId === oddsObj?.sid && card?.sid === data?.sid
                ) && (
                  <span
                    className={`${
                      spotsData?.sdata?.find(
                        (data) =>
                          data?.subId === oddsObj?.sid &&
                          card?.sid === data?.sid
                      )?.amount >= 0
                        ? "text-success"
                        : "text-danger"
                    } market-book casino-nation-book mx-auto`}
                  >
                    {
                      spotsData?.sdata?.find(
                        (data) =>
                          data?.subId === oddsObj?.sid &&
                          card?.sid === data?.sid
                      )?.amount
                    }
                  </span>
                )}
              </div>
            </td>
          );
        })}
      </tr>
    );
  };

  const playerA = getPlayerData("Player A", "teen");
  const playerB = getPlayerData("Player B", "teen");
  const playerACon = getPlayerData("Player A", "con");
  const playerBCon = getPlayerData("Player B", "con");

  return (
    <div className="bg-table" style={{ marginTop: "5px" }}>
      <div className="com-casino-table-box ">
        {[
          { name: "Player A", player: playerA, con: playerACon },
          { name: "Player B", player: playerB, con: playerBCon },
        ]?.map(({ name, player, con }, idx) => (
          <div className="com-casino-table-child-box " key={idx}>
            <table className="casino-table-poison common-table-padding  w-100 bg-table-row">
              <thead>
                <tr>
                  <th className="text-start responsive-w-60">{name}</th>
                  <th className="back-header responsive-w-20">Back</th>
                  <th className="lay-header responsive-w-20">Lay</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-start responsive-w-60">
                    <div className="common-casino-nation-detail">
                      <span className="white-space-nowrap">Main </span>

                      {spotsData?.sdata?.find(
                        (data) => data?.sid === player?.sid
                      ) && (
                        <span
                          className={`${
                            spotsData?.sdata?.find(
                              (data) => data?.sid === player?.sid
                            )?.amount >= 0
                              ? "text-success"
                              : "text-danger"
                          } market-book  casino-nation-book`}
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
                      <td
                        className="back-cell responsive-w-20"
                        onClick={() =>
                          onSelect(
                            {
                              ...player,
                              otype: "back",
                              nat: `${player?.nat} Main`,
                            },
                            data
                          )
                        }
                      >
                        {player?.b || 0}
                      </td>
                      <td
                        className="lay-cell responsive-w-20"
                        onClick={() =>
                          onSelect(
                            {
                              ...player,
                              otype: "lay",
                              nat: `${player?.nat} Main`,
                            },
                            data
                          )
                        }
                      >
                        {player?.l || 0}
                      </td>
                    </>
                  )}
                </tr>
                <tr>
                  <td className="text-start">
                    <div className="common-casino-nation-detail ">
                      <span className="white-space-nowrap">Consecutive </span>
                      {spotsData?.sdata?.find(
                        (data) => data?.sid === con?.sid
                      ) && (
                        <span
                          className={`${
                            spotsData?.sdata?.find(
                              (data) => data?.sid === con?.sid
                            )?.amount >= 0
                              ? "text-success"
                              : "text-danger"
                          } market-book casino-nation-book `}
                        >
                          {
                            spotsData?.sdata?.find(
                              (data) => data?.sid === con?.sid
                            )?.amount
                          }
                        </span>
                      )}
                    </div>
                  </td>
                  {con?.gstatus === "SUSPENDED" ? (
                    <td colSpan={2} className="position-relative">
                      <BetLock content={<div className="lock-img" />} />
                    </td>
                  ) : (
                    <>
                      <td
                        className="back-cell"
                        onClick={() =>
                          onSelect(
                            {
                              ...con,
                              otype: "back",
                              nat: `${con?.nat} Consecutive`,
                            },
                            data
                          )
                        }
                      >
                        {con?.b || 0}
                      </td>
                      <td
                        className="lay-cell"
                        onClick={() =>
                          onSelect(
                            {
                              ...con,
                              otype: "lay",

                              nat: `${con?.nat} Consecutive`,
                            },
                            data
                          )
                        }
                      >
                        {con?.l || 0}
                      </td>
                    </>
                  )}
                </tr>
              </tbody>
            </table>
          </div>
        ))}

        <div className="w-100 mt-3 lock-top">
          <table className="casino-table-poison w-100 common-table-padding bg-table-row">
            <thead>
              <tr>
                <th className="responsive-w-22"></th>
                {getCardOdds()?.map((c, i) => (
                  <th
                    key={i}
                    className="back-header bg-transparent text-center p-0 responsive-w-13"
                  >
                    {c.nat}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {renderCardRow("Odd")}
              {renderCardRow("Even")}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Teen;
