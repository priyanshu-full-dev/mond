"use client";
import React from "react";
import "./casino-bottom-result.css";

const Cricketv3 = ({ data }) => {
  if (!data) return null;

  const { rdesc, winnat, score } = data;

  // Group scores by team
  const teamScores = score.reduce((acc, s) => {
    if (!acc[s.nat]) acc[s.nat] = [];
    acc[s.nat].push(s);
    return acc;
  }, {});

  // Helper: Split into overs (6 balls each)
  const chunkOvers = (balls) => {
    const overs = [];
    for (let i = 0; i < balls.length; i += 6) {
      overs.push(balls.slice(i, i + 6));
    }
    return overs;
  };

  const renderInning = (team) => {
    const overs = chunkOvers(teamScores[team] || []);
    let totalRuns = 0;
    let totalWkts = 0;

    return (
      <table className="table">
        <thead>
          <tr>
            <th>{team}</th>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <th key={i} className="text-center">
                {i}
              </th>
            ))}
            <th className="text-center">Run/Over</th>
            <th className="text-center">Score</th>
          </tr>
        </thead>
        <tbody>
          {overs.map((over, idx) => {
            let overRuns = 0;
            let overWkts = 0;

            return (
              <tr key={idx}>
                <td>Over {idx + 1}</td>
                {over.map((ball, bIdx) => {
                  const run = ball.run;
                  const isWicket = ball?.wkt;
                  if (isWicket) overWkts++;
                  else overRuns += run;

                  return (
                    <td key={bIdx} className="text-center">
                      {isWicket ? <span className="text-danger">ww</span> : run}
                    </td>
                  );
                })}

                {/* Fill empty cells if less than 6 balls */}
                {Array.from({ length: 6 - over.length }).map((_, i) => (
                  <td key={`empty-${i} text-center`}>-</td>
                ))}

                <td className="text-center">{overRuns}</td>
                <td className="text-center">
                  {(totalRuns += overRuns)}/{(totalWkts += overWkts)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );
  };

  return (
    <div className="five-cricket-result">
      {/* Match Winner */}
      <div className="mt-2 text-end score-head">
        Winner: <span className="text-fancy">{winnat}</span> | {rdesc}
      </div>

      {/* Innings */}
      <div className="mt-3">
        <h4>First Inning</h4>
        <div className="table-responsive">{renderInning("Australia")}</div>
      </div>

      <div className="mt-3">
        <h4>Second Inning</h4>
        <div className="table-responsive">{renderInning("India")}</div>
      </div>
    </div>
  );
};

export default Cricketv3;
