import React from "react";
import "./StatisticsBox.css";
import Title from "./Title";

const StatisticsBox = ({ stats, hideHeader }) => {
  if (!stats) return null;

  return (
    <div className="statistics-box">
      {!hideHeader && <Title label="Statistics" className="mt-0" />}
      <div className="roulette11-table">
        <div className="roulette11-table-row">
          <div className="roulette11-table-cell">
            1st12: <strong>{stats.C1st12}%</strong>
          </div>
          <div className="roulette11-table-cell">
            2nd12: <strong>{stats.C2nd12}%</strong>
          </div>
          <div className="roulette11-table-cell">
            3rd12: <strong>{stats.C3rd12}%</strong>
          </div>
        </div>
        <div className="roulette11-table-row">
          <div className="roulette11-table-cell">
            1-34: <strong>{stats.R1st}%</strong>
          </div>
          <div className="roulette11-table-cell">
            2-35: <strong>{stats.R2nd}%</strong>
          </div>
          <div className="roulette11-table-cell">
            3-36: <strong>{stats.R3rd}%</strong>
          </div>
        </div>
        <div className="roulette11-table-row">
          <div className="roulette11-table-cell">
            Red: <strong>{stats.Red}%</strong>
          </div>
          <div className="roulette11-table-cell">
            Black: <strong>{stats.Blk}%</strong>
          </div>
        </div>
        <div className="roulette11-table-row">
          <div className="roulette11-table-cell">
            Odd: <strong>{stats.Odd}%</strong>
          </div>
          <div className="roulette11-table-cell">
            Even: <strong>{stats.Evn}%</strong>
          </div>
        </div>
        <div className="roulette11-table-row">
          <div className="roulette11-table-cell">
            1to18: <strong>{stats.T01to18}%</strong>
          </div>
          <div className="roulette11-table-cell">
            19to36: <strong>{stats.T19to36}%</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsBox;
