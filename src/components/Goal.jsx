import React from "react";
import Title from "./Title";
import CommonTable from "./CommonTable";
import BetLock from "./BetLock";
import "./Goal.css";

// Helper to format odds and size
const formatBack = (entry, onSelect) => (
  <div
    className="back position-relative cursor-pointer common-casino-nation-detail "
    style={{ minWidth: "80px" }}
    onClick={onSelect}
  >
    {entry?.gstatus === "SUSPENDED" && (
      <BetLock content={<div className="lock-img" />} />
    )}
    <p className="p-0 m-0 text-center mx-auto">{entry?.b ?? "-"}</p>
    <span className="text-center mx-auto">{entry?.bs ?? "-"}</span>
  </div>
);

// Helper to format Min/Max
const formatMinMax = (entry) => (
  <div className="fancy-min-max text-end ps-1" style={{ maxWidth: "100px" }}>
    <span>Min: {entry?.min?.toFixed(2) ?? "-"}</span>
    <br />
    <span>
      Max:{" "}
      {entry?.max / 100000 >= 1 ? entry.max / 100000 + "L" : entry.max ?? "-"}
    </span>
  </div>
);

const Goal = ({ data = [], onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const playerRows = data?.sub
    .filter((d) => d.subtype === "player")
    .map((entry) => ({
      "": (
        <div className="common-casino-nation-detail ">
          <span> {entry.nat} </span>
          <div className="casino-nation-book  market-nation-book text-center w-auto">
            <span
              className={`${
                spotsData?.sdata?.find((data) => data?.sid === entry?.sid)
                  ?.amount >= 0
                  ? "text-success"
                  : "text-danger"
              } market-book w-auto`}
            >
              {
                spotsData?.sdata?.find((data) => data?.sid === entry?.sid)
                  ?.amount
              }
            </span>
          </div>
        </div>
      ),
      Back: formatBack(entry, () => onSelect(entry, data)),
      " ": formatMinMax(entry),
    }));

  const goalTypeRows = data?.sub
    .filter((d) => d.subtype === "goal")
    .map((entry) => ({
      "": (
        <div className="common-casino-nation-detail ">
          <span> {entry.nat} </span>
          <div className="casino-nation-book  market-nation-book w-auto">
            <span
              className={`${
                spotsData?.sdata?.find((data) => data?.sid === entry?.sid)
                  ?.amount >= 0
                  ? "text-success"
                  : "text-danger"
              } market-book `}
            >
              {
                spotsData?.sdata?.find((data) => data?.sid === entry?.sid)
                  ?.amount
              }
            </span>
          </div>
        </div>
      ),
      Back: formatBack(entry, () => onSelect(entry, data)),
      " ": formatMinMax(entry),
    }));

  return (
    <div className="Tie-table goal-main">
      <div className="d-flex flex-wrap justify-content-between">
        <div className="goal-table">
          <Title label="Who Will Goal Next?" className="mt-1" />
          <CommonTable columns={["", "Back", " "]} rows={playerRows} />
        </div>
        <div className="goal-table">
          <Title label="Method Of Next Goal" className="mt-1" />
          <CommonTable columns={["", "Back", " "]} rows={goalTypeRows} />
        </div>
      </div>
    </div>
  );
};

export default Goal;
