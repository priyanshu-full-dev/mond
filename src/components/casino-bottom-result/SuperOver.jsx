"use client";
import React from "react";
import "./casino-bottom-result.css";

const SuperOver = ({ data }) => {
  if (!data) return null;

  const { rdesc, winnat, score } = data;

  // Group scores by team
  const teamScores = score.reduce((acc, s) => {
    if (!acc[s.nat]) acc[s.nat] = [];
    acc[s.nat].push(s);
    return acc;
  }, {});

  // Calculate total per team
  const totals = Object.fromEntries(
    Object.entries(teamScores).map(([team, overs]) => [
      team,
      overs.reduce((sum, o) => sum + o.run, 0),
    ])
  );

  // Build innings table rows
  const renderInning = (team) => {
    const overs = teamScores[team] || [];
    let total = 0;
    let wktCount = 0;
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
          <tr>
            <td>Over 1</td>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const run = overs[i]?.run ?? "-";
              const wkt = overs[i]?.wkt;
              total += overs[i]?.run ?? 0;
              if (wkt) {
                wktCount += 1;
              }
              return (
                <td key={i} className="text-center">
                  <span>{wkt ? "ww" : run}</span>
                </td>
              );
            })}
            <td className="text-center">{total}</td>
            <td className="text-center">
              {total}/{wktCount}
            </td>
          </tr>
        </tbody>
      </table>
    );
  };
  const teams = Object.keys(teamScores);
  return (
    <div className="five-cricket-result">
      {/* Match Winner & Summary */}
      <div className="mt-2">
        <div className="text-end score-head">
          Winner:<span className="text-fancy"> {winnat}</span> | {rdesc}
        </div>
      </div>

      {/* First Inning (Team A = first team in array) */}
      <div className="mt-2">
        <h4>First Inning</h4>
        <div className="table-responsive">{renderInning(teams[0])}</div>
      </div>

      {/* Second Inning (Team B = second team in array) */}
      <div className="mt-2">
        <h4>Second Inning</h4>
        <div className="table-responsive">{renderInning(teams[1])}</div>
      </div>
    </div>
  );
};

export default SuperOver;
