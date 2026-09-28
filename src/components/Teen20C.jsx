import React from "react";
import "./Teen20C.css";
import BetLock from "./BetLock";

const Teen20C = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getBet = (label) => {
    const item = data?.sub?.find((item) => item?.nat === label);
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };

  const totalA = getBet("Total A");
  const totalB = getBet("Total B");
  const pairPlusA = getBet("Pair Plus A");
  const pairPlusB = getBet("Pair Plus B");

  const isTotalABet = Math.abs(totalA?.profitLoss || 0) > 0;
  const isTotalBBet = Math.abs(totalB?.profitLoss || 0) > 0;
  const isPairPlusABet = Math.abs(pairPlusA?.profitLoss || 0) > 0;
  const isPairPlusBBet = Math.abs(pairPlusB?.profitLoss || 0) > 0;

  const renderCell = (label) => {
    const bet = getBet(label);
    return (
      <div className="common-casino-nation-detail ">
        {bet?.gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <div className="common-casino-nation-detail mx-auto">
          <span className="text-center mx-auto">
            <b>{bet?.b ?? "-"}</b>
          </span>

          {bet?.profitLoss !== null && bet?.profitLoss !== undefined && (
            <div className="casino-nation-book text-center mx-auto ">
              <span
                className={`${
                  bet?.profitLoss >= 0 ? "text-success" : "text-danger"
                } market-book casino-nation-book  mx-auto`}
              >
                {bet?.profitLoss}
              </span>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderSuitRow = (blackLabel, redLabel) => (
    <div className="d-flex gap-2 mt-2">
      <div
        className="cell blue w-100 d-flex justify-content-between position-relative align-items-center"
        onClick={() => onSelect(getBet(blackLabel), data)}
        style={{ padding: "5px 10px" }}
      >
        <div className="teenpatti20-other-oods">
          <img src="/v91/static/front/img/icons/spade.png" />
          <img src="/v91/static/front/img/icons/club.png" />
        </div>
        <span className="ms-auto">{renderCell(blackLabel)}</span>
      </div>
      <div
        className="cell blue w-100 d-flex justify-content-between position-relative align-items-center"
        onClick={() => onSelect(getBet(redLabel), data)}
        style={{ padding: "5px 10px" }}
      >
        <div className="teenpatti20-other-oods">
          <img src="/v91/static/front/img/icons/heart.png" />
          <img src="/v91/static/front/img/icons/diamond.png" />
        </div>
        <span className="ms-auto">{renderCell(redLabel)}</span>
      </div>
    </div>
  );

  const renderPlayerSection = (player) => {
    const suffix = player === "A" ? "A" : "B";
    return (
      <div className="baccarat-box com-casino-table-child-box  border-0 bg-table-row">
        <div className="player-header bg-transparent casino-table-header  ">
          Player {suffix}
        </div>
        <table className="baccarat-table casino-table-poison w-100 lock-top">
          <thead>
            <tr>
              <th className="p-0 border-top-0 border-start-0 ">
                <div className="common-casino-nation-detail align-items-center">{`Player ${suffix}`}</div>
              </th>
              <th className="p-0 border-top-0 border-start-0">
                <div className="common-casino-nation-detail align-items-center">{`3 Baccarat ${suffix}`}</div>
              </th>
              <th className="p-0 border-top-0 border-start-0">
                <div className="common-casino-nation-detail align-items-center">{`Total ${suffix}`}</div>
              </th>
              <th className="p-0 border-top-0 border-start-0  border-end-0">
                <div className="common-casino-nation-detail align-items-center">{`Pair Plus ${suffix}`}</div>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                className="cell blue position-relative p-0"
                onClick={() => onSelect(getBet(`Player ${suffix}`), data)}
              >
                {renderCell(`Player ${suffix}`)}
              </td>
              <td
                className="cell blue position-relative p-0"
                onClick={() => onSelect(getBet(`3 Baccarat ${suffix}`), data)}
              >
                {renderCell(`3 Baccarat ${suffix}`)}
              </td>
              <td
                className={`cell blue position-relative p-0 ${
                  (suffix === "A" && isTotalBBet) ||
                  (suffix === "B" && isTotalABet)
                    ? "teen-cursor-not-allowed"
                    : ""
                }`}
                onClick={() => {
                  if (
                    (suffix === "A" && isTotalBBet) ||
                    (suffix === "B" && isTotalABet)
                  )
                    return;
                  onSelect(getBet(`Total ${suffix}`), data);
                }}
              >
                {renderCell(`Total ${suffix}`)}
              </td>
              <td
                className={`cell blue position-relative p-0 ${
                  (suffix === "A" && isPairPlusBBet) ||
                  (suffix === "B" && isPairPlusABet)
                    ? "teen-cursor-not-allowed"
                    : ""
                }`}
                onClick={() => {
                  if (
                    (suffix === "A" && isPairPlusBBet) ||
                    (suffix === "B" && isPairPlusABet)
                  )
                    return;
                  onSelect(getBet(`Pair Plus ${suffix}`), data);
                }}
              >
                {renderCell(`Pair Plus ${suffix}`)}
              </td>
            </tr>
          </tbody>
        </table>
        {renderSuitRow(`Black ${suffix}`, `Red ${suffix}`)}
      </div>
    );
  };

  return (
    <div
      className="baccarat-wrapper com-casino-table-box bg-table"
      style={{ marginTop: "5px" }}
    >
      {renderPlayerSection("A")}
      {renderPlayerSection("B")}
    </div>
  );
};

export default Teen20C;
