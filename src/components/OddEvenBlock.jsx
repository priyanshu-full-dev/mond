import React from "react";
import "./OddEvenBlock.css";
const OddEvenBlock = ({ oddValue, evenValue, lock = false }) => {
  return (
    <div className={`odd-even`}>
      {lock && (
        <div className="locked">
          <div className="lock-img" />
        </div>
      )}
      <div className="odd">
        <b>{oddValue}</b>
      </div>
      <div className="even">
        <b>{evenValue}</b>
      </div>
    </div>
  );
};

export default OddEvenBlock;
