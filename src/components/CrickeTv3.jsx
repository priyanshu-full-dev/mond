import React from "react";
import "./SuperOver3.css";
import CommonTable from "./CommonTable";
import Title from "./Title";
import BookmakerTable from "./BookmakerTable";
import FancyBetsTable from "./FancyBetsTable";

const CrickeTv3 = ({ data, onSelect, selectedBet, stake, bookBet, bet_limit }) => {
  const renderOdds = (oddsArr, type) => {
    const o = oddsArr?.find((x) => x.otype === type) || {};

    return (
      <div
        className={`${type === "back" ? "back" : "lay border-radius-0"}`}
        style={{ minWidth: "80px" }}
      >
        <p className="p-0 m-0">{o.odds ?? 0}</p>
        <span>{o.size ?? 0}</span>
      </div>
    );
  };

  const columnsFor = (market) =>
    market.mname === "Fancy" ? ["", "No", "Yes", " "] : ["", "Back", "Lay"];

  const rowsFor = (market) =>
    market.section?.map((sec) => {
      const common = { "": sec.nat };

      if (market.mname === "Fancy") {
        return {
          ...common,
          No: renderOdds(sec.odds, "lay"),
          Yes: renderOdds(sec.odds, "back"),
          " ": (
            <div className="fancy-min-max text-end" style={{ Width: "100px" }}>
              <span>Min: {sec.min}</span>
              <br />
              <span>Max: {sec.max >= 100000 ? "1L" : sec.max}</span>
            </div>
          ),
          isLock: sec?.gstatus === "SUSPENDED",
        };
      }

      return {
        ...common,
        Back: renderOdds(sec.odds, "back"),
        Lay: renderOdds(sec.odds, "lay"),
        isLock: sec?.gstatus === "SUSPENDED",
      };
    }) ?? [];

  return (
    <div className="Tie-table crickeTv3" style={{ marginTop: "5px" }}>
      <div className="detail-page-container-crickeTv3">
        {data?.t2?.map((market, idx) => (
          <div className="game-market market-2 mt-0" key={idx}>
            <Title label={market.mname} className="mt-1" />
            {market?.gtype === "match1" ? (
              <BookmakerTable
                data={market}
                onSelect={onSelect}
                selectedBet={selectedBet}
                stake={stake}
                spotsData={bookBet?.spotsData?.find(
                  (data) => data?.mid === market?.mid
                )}
                isCasino={true}
                // bet_limit={bet_limit}
              />
            ) : market?.gtype === "fancy" ? (
              <FancyBetsTable
                data={market}
                isPart={false}
                onSelect={onSelect}
                spotsData={bookBet?.spotsData?.find(
                  (data) => data?.mid === market?.mid
                )}
                isCasino={false}
                // bet_limit={bet_limit}
              />
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CrickeTv3;
