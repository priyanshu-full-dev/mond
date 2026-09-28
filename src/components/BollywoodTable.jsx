import React from "react";
import "./BollywoodTable.css";
import BetLock from "./BetLock";

const blackAndRedSymbols = { Black: "} ]", Red: "{ [" };
const cardRanks = ["J", "Q", "K", "A"];

const BollywoodTable = ({ data, onSelect, bookBet }) => {
  const teams = data?.sub?.filter((item) => item?.etype === "match") || [];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getBet = (label) => {
    const item = data?.sub?.find(
      (item) => item?.nat?.toLowerCase() === label?.toLowerCase()
    );
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };

  const renderLock = (bet) =>
    bet?.gstatus === "SUSPENDED" && (
      <BetLock content={ <div className="lock-img" />} />
    );

  const renderOddsRow = (row, i) => (
    <div key={i} className="d-md-flex btable-top-section">
      {row.map((team, idx) => (
        <div
          key={idx}
          className="casino-odd-cell d-flex d-md-block w-100 align-items-center responsive-border-bottom py-0 mb-0 mb-md-1 p-0"
        >
          <div className="team-name">
            <div className=" w-100 text-start text-md-center m-0">{`${String.fromCharCode(
              65 + i * 3 + idx
            )}. ${team.nat}`}</div>
            <div className="casino-nation-book d-block d-md-none text-start">
              <span
                className={`${
                  spotsData?.sdata?.find((data) => data?.sid === team?.sid)
                    ?.amount >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book  text-start`}
              >
                {
                  spotsData?.sdata?.find((data) => data?.sid === team?.sid)
                    ?.amount
                }
              </span>
            </div>
          </div>
          <div className="casino-odd-row-main">
            <div className="casino-odd-row gap-0 gap-md-1">
              <div
                className="box blue position-relative text-black rounded-0"
                onClick={() => onSelect({ ...team, otype: "back" }, data)}
              >
                {renderLock(team)}
                {team.b}
              </div>
              <div
                className="box pink position-relative text-black rounded-0"
                onClick={() => onSelect({ ...team, otype: "lay" }, data)}
              >
                {renderLock(team)}
                {team.l}
              </div>
            </div>
            <div className="casino-nation-book d-none d-md-block">
              <span
                className={`${
                  spotsData?.sdata?.find((data) => data?.sid === team?.sid)
                    ?.amount >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book `}
              >
                {
                  spotsData?.sdata?.find((data) => data?.sid === team?.sid)
                    ?.amount
                }
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderMiddleBox = (label, isOdds) => {
    const bet = getBet(label);
    return (
      <div className="w-100 text-center d-flex flex-column position-relative">
        <div className="team-name m-0">{isOdds ? label : bet?.b ?? 0}</div>
        <div
          className={`middle-cell cursor-pointer position-relative rounded-0 ${
            isOdds ? "flex-row" : "dark"
          }`}
        >
          {renderLock(bet)}
          {isOdds ? (
            <>
              <div
                className="box blue text-black rounded-0"
                onClick={() => onSelect({ ...bet, otype: "back" }, data)}
              >
                {bet?.b}
              </div>
              <div
                className="box pink text-black rounded-0"
                onClick={() => onSelect({ ...bet, otype: "lay" }, data)}
              >
                {bet?.l}
              </div>
            </>
          ) : (
            <div
              className="label"
              onClick={() => onSelect({ ...bet, otype: "back" }, data)}
            >
              <span className="card-icon">
                <span
                  className={
                    label === "Red"
                      ? "card-red"
                      : label === "Black"
                      ? "card-black"
                      : "card-white"
                  }
                >
                  {blackAndRedSymbols[label] ?? label}
                </span>
              </span>
            </div>
          )}
        </div>
        <div className="casino-nation-book casino-nation-book  text-center">
          <span
            className={`${
              bet?.profitLoss >= 0 ? "text-success" : "text-danger"
            } market-book mx-auto`}
          >
            {bet?.profitLoss}
          </span>
        </div>
      </div>
    );
  };
  const renderOddBox = (label, isOdds) => {
    const bet = getBet(label);
    return (
      <div className="casino-odd-cell d-flex d-md-block w-100 align-items-center responsive-border-bottom py-0 mb-0 mb-md-1 p-0">
        <div className="team-name">
          <div className=" text-start text-md-center m-0">
            {isOdds ? label : bet?.b ?? 0}
          </div>
          <div className="casino-nation-book d-block d-md-none text-start">
            <span
              className={`${
                bet?.profitLoss >= 0 ? "text-success" : "text-danger"
              } market-book mx-auto`}
            >
              {bet?.profitLoss}
            </span>
          </div>
        </div>
        <div className="casino-odd-row-main">
          <div
            className={`middle-cell  cursor-pointer position-relative rounded-0 ${
              isOdds ? "flex-row" : "dark"
            }`}
          >
            {renderLock(bet)}
            {isOdds ? (
              <>
                <div
                  className="box blue text-black rounded-0"
                  onClick={() => onSelect({ ...bet, otype: "back" }, data)}
                >
                  {bet?.b}
                </div>
                <div
                  className="box pink text-black rounded-0"
                  onClick={() => onSelect({ ...bet, otype: "lay" }, data)}
                >
                  {bet?.l}
                </div>
              </>
            ) : (
              <div
                className="label"
                onClick={() => onSelect({ ...bet, otype: "back" }, data)}
              >
                <span className="card-icon">
                  <span
                    className={
                      label === "Red"
                        ? "card-red"
                        : label === "Black"
                        ? "card-black"
                        : "card-white"
                    }
                  >
                    {blackAndRedSymbols[label] ?? label}
                  </span>
                </span>
              </div>
            )}
          </div>
          <div className="casino-nation-book d-none d-md-block">
            <span
              className={`${
                bet?.profitLoss >= 0 ? "text-success" : "text-danger"
              } market-book mx-auto`}
            >
              {bet?.profitLoss}
            </span>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div className="casino-container btable2-container-main bollywood">
      {/* Match Odds */}
      <table className="casino-odds-table m-0 btable2-container-table">
        <tbody>
          {teams
            .reduce((acc, curr, i) => {
              if (i % 3 === 0) acc.push([]);
              acc[acc.length - 1].push(curr);
              return acc;
            }, [])
            .map(renderOddsRow)}
        </tbody>
      </table>

      {/* Middle Section */}
      <div className="casino-table-box mt-3">
        <div className="casino-table-left-box left-odd-box btable-top-section p-1">
          {renderOddBox("Odd", true)}
        </div>
        <div className="casino-table-right-box right-odd-box">
          <div className="aaa-odd-box">
            {renderMiddleBox("Dulha Dulhan K-Q", false)}
          </div>
          <div className="aaa-odd-box">
            {renderMiddleBox("Barati J-A", false)}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="casino-bottom-section flex-column flex-md-row mt-3">
        <div className="casino-table-left-box d-flex gap-3 p-1">
          <div className="aaa-odd-box">{renderMiddleBox("Red", false)}</div>
          <div className="aaa-odd-box">{renderMiddleBox("Black", false)}</div>
        </div>
        {/* Cards */}
        <div className="casino-table-right-box right-cards">
          <div className="casino-card-section text-center w-100">
            <div className="team-name mb-2">{getBet("card J")?.b ?? 0}</div>
            <div className="card-list justify-content-center gap-0">
              {cardRanks.map((card, idx) => {
                const bet = getBet(`card ${card}`);
                return (
                  <div key={idx} className="position-relative card-odd-box-ab">
                    <div
                      className="card-box position-relative cursor-pointer"
                      onClick={() => onSelect({ ...bet, otype: "back" }, data)}
                    >
                      {renderLock(bet)}
                      <img
                        src={`/v91/static/front/img/cards/${card}.png`}
                        alt={card}
                      />
                    </div>
                    <div className="casino-nation-book text-center">
                      <span
                        className={`${
                          bet?.profitLoss >= 0 ? "text-success" : "text-danger"
                        } market-book mx-auto`}
                      >
                        {bet?.profitLoss}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BollywoodTable;
