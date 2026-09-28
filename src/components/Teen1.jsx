import React from "react";
import "./Trap.css";
import BetLock from "./BetLock";

const Teen1 = ({ data, onSelect, bookBet }) => {
  if (!data || !data.sub) return null;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getBet = (name) => data.sub.find((item) => item.nat === name);

  const player = getBet("Player");
  const dealer = getBet("Dealer");

  const upDownPlayerUp = getBet("7 Up Player");
  const upDownPlayerDown = getBet("7 Down Player");
  const upDownDealerUp = getBet("7 Up Dealer");
  const upDownDealerDown = getBet("7 Down Dealer");

  const isPlayerUpBet =
    Math.abs(
      spotsData?.sdata?.find((d) => d?.sid === upDownPlayerUp?.sid)?.amount || 0
    ) > 0;
  const isPlayerDownBet =
    Math.abs(
      spotsData?.sdata?.find((d) => d?.sid === upDownPlayerDown?.sid)?.amount ||
        0
    ) > 0;
  const isDealerUpBet =
    Math.abs(
      spotsData?.sdata?.find((d) => d?.sid === upDownDealerUp?.sid)?.amount || 0
    ) > 0;
  const isDealerDownBet =
    Math.abs(
      spotsData?.sdata?.find((d) => d?.sid === upDownDealerDown?.sid)?.amount ||
        0
    ) > 0;

  const renderTable = (title, back, lay, status, item, profitLoss) => (
    <table className="casino-table-poison w-100 common-table-padding ">
      <tbody>
        <tr>
          <td className="text-start responsive-w-60">
            <div className="common-casino-nation-detail ">
              <span> {title} </span>
              <div className="casino-nation-book ">
                <span
                  className={`${
                    profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book `}
                >
                  {profitLoss}
                </span>
              </div>
            </div>
          </td>
          <td
            className="back-cell position-relative responsive-w-20"
            onClick={() => onSelect({ ...item, otype: "back" })}
          >
            {status === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}
            {back}
          </td>
          <td
            className="lay-cell position-relative responsive-w-20"
            onClick={() => onSelect({ ...item, otype: "lay" })}
          >
            {status === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}
            {lay}
          </td>
        </tr>
      </tbody>
    </table>
  );

  const renderUpDownBox = (up, down, isUpDisabled, isDownDisabled) => (
    <div className="seven-up-down-box">
      <div
        className={`up-box position-relative ${
          isDownDisabled ? "cursor-not-allowed" : "cursor-pointer"
        }`}
        onClick={() => {
          if (isDownDisabled) return;
          onSelect({ ...down, otype: "back" });
        }}
      >
        {down?.gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <div className="me-auto">
          <span
            className={`${
              spotsData?.sdata?.find((data) => data?.sid === down?.sid)
                ?.amount >= 0
                ? "text-success"
                : "text-danger"
            } market-book `}
          >
            {spotsData?.sdata?.find((data) => data?.sid === down?.sid)?.amount}
          </span>
        </div>
        <div className="text-end ">
          <div className="up-down-odds">{down?.b || "-"}</div>
          <span>DOWN</span>
        </div>
      </div>

      <div
        className={`down-box position-relative ${
          isUpDisabled ? "cursor-not-allowed" : "cursor-pointer"
        }`}
        onClick={() => {
          if (isUpDisabled) return;
          onSelect({ ...up, otype: "back" });
        }}
      >
        {up?.gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}

        <div className="text-start ">
          <div className="up-down-odds">{up?.b || "-"}</div>
          <span>UP</span>
        </div>
        <div className="ms-auto">
          <span
            className={`${
              spotsData?.sdata?.find((data) => data?.sid === up?.sid)?.amount >=
              0
                ? "text-success"
                : "text-danger"
            } market-book `}
          >
            {spotsData?.sdata?.find((data) => data?.sid === up?.sid)?.amount}
          </span>
        </div>
      </div>

      <div className="seven-box">
        <img src="/v91/static/front/img/trape-seven.png" alt="Seven" />
      </div>
    </div>
  );

  return (
    <div className="bg-table" style={{ marginTop: "5px" }}>
      <div className="com-casino-table-box ">
        <div className="com-casino-table-child-box bg-table-row">
          {renderTable(
            "Player",
            player?.b,
            player?.l,
            player?.gstatus,
            player,
            spotsData?.sdata?.find((data) => data?.sid === player?.sid)?.amount
          )}
        </div>
        <div className="com-casino-table-child-box bg-table-row">
          {renderTable(
            "Dealer",
            dealer?.b,
            dealer?.l,
            dealer?.gstatus,
            dealer,
            spotsData?.sdata?.find((data) => data?.sid === dealer?.sid)?.amount
          )}
        </div>
      </div>
      <div className="com-casino-table-box mt-3">
        <div className="com-casino-table-child-box bg-table-row">
          <h4 class="d-md-none mb-2">Player</h4>
          {renderUpDownBox(
            upDownPlayerUp,
            upDownPlayerDown,
            isPlayerDownBet,
            isPlayerUpBet
          )}
        </div>
        <div className="com-casino-table-child-box bg-table-row">
          <h4 class="d-md-none mb-2">Dealer</h4>
          {renderUpDownBox(
            upDownDealerUp,
            upDownDealerDown,
            isDealerDownBet,
            isDealerUpBet
          )}
        </div>
      </div>
    </div>
  );
};

export default Teen1;
