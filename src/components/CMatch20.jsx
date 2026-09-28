import React from "react";
import "./CMatch20.css";
import BetLock from "./BetLock";

const ScoreBox = ({ ballImg, back, lay, gstatus, score, handelSelect }) => (
  <div className="score-box">
    <div className="team-score">
      <div>
        <div className="text-center">
          <b>Team A</b>
        </div>
        <div className="text-center">
          <span className="ml-1">
            {score?.[1]}/{score?.[2]}
          </span>{" "}
          <span className="ml-2">{score?.[3]} Over</span>
        </div>
      </div>
      <div>
        <div className="text-center">
          <b>Team B</b>
        </div>
        <div className="text-center">
          <span className="ml-1">
            {score?.[4]}/{score?.[5]}
          </span>{" "}
          <span className="ml-1">{score?.[3]} Overs</span>
        </div>
      </div>
    </div>
    <div className="ball-icon">
      <img
        src={`/v91/static/front/img/balls/cricket20/${ballImg}`}
        alt="ball"
      />
    </div>
    <div className="blbox">
      <div
        className="casino-odds-box-c-match back position-relative"
        onClick={() => handelSelect("back")}
      >
        {gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <span className="casino-odds">{back}</span>
      </div>
      <div
        className="casino-odds-box-c-match lay position-relative"
        onClick={() => handelSelect("lay")}
      >
        {gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <span className="casino-odds">{lay}</span>
      </div>
    </div>
  </div>
);

const CMatch20 = ({ data, onSelect }) => {
  const sub = data?.sub || [];
  const leftSide = sub.slice(0, 5);
  const rightSide = sub.slice(5);

  const getBallImg = (nat) => {
    const runNumber = nat?.match(/\d+/)?.[0];
    return runNumber ? `ball${runNumber}.png` : "ball2.png";
  };

  return (
    <div className="cricket20" style={{ marginTop: "5px" }}>
      <div className="cricket20-container flex-column flex-md-row">
        <div className="cricket20-left">
          {leftSide.map((item, idx) => (
            <ScoreBox
              key={idx}
              ballImg={getBallImg(item.nat)}
              back={item.b || 0}
              lay={item.l || 0}
              gstatus={item?.gstatus}
              score={data?.score?.split(",")}
              handelSelect={(otype) => onSelect({ ...item, otype }, data)}
            />
          ))}
        </div>
        <div className="cricket20-right">
          {rightSide.map((item, idx) => (
            <ScoreBox
              key={idx}
              ballImg={getBallImg(item.nat)}
              back={item.b || 0}
              lay={item.l || 0}
              gstatus={item?.gstatus}
              score={data?.score?.split(",")}
              handelSelect={(otype) => onSelect({ ...item, otype }, data)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CMatch20;
