import React, { useState } from "react";
import { Tab, Nav } from "react-bootstrap";
import "./Worli.css";
const tabList = [
  { key: "single", label: "Single" },
  { key: "pana", label: "Pana" },
  { key: "sp", label: "SP" },
  { key: "dp", label: "DP" },
  { key: "trio", label: "Trio" },
  { key: "cycle", label: "Cycle" },
  { key: "motor", label: "Motor SP" },
  { key: "chart56", label: "56 Charts" },
  { key: "chart64", label: "64 Charts" },
  { key: "abr", label: "ABR" },
  { key: "commonsp", label: "Common SP" },
  { key: "commondp", label: "Common DP" },
  { key: "colordp", label: "Color DP" },
];

const Worli2 = () => {
  return (
    <div className="worli-table">
      <div className="worlibox ">
        <div className="worli-left">
          <div className="worli-box-title">
            <b>9.5</b>
          </div>
          <div className="worli-box-row">
            {[1, 2, 3, 4, 5].map((n) => (
              <div className="worli-odd-box back" key={n}>
                <span className="worli-odd">{n}</span>
              </div>
            ))}
          </div>
          <div className="worli-box-row">
            {[6, 7, 8, 9, 0].map((n) => (
              <div className="worli-odd-box back" key={n}>
                <span className="worli-odd">{n}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="worli-right">
          <div className="worli-box-title">
            <b>9.5</b>
          </div>
          <div className="worli-box-row">
            <div className="worli-odd-box back">
              <span className="worli-odd">Line 1</span>
              <span className="d-block">1|2|3|4|5</span>
            </div>
            <div className="worli-odd-box back">
              <span className="worli-odd">ODD</span>
              <span className="d-block">1|3|5|7|9</span>
            </div>
          </div>
          <div className="worli-box-row">
            <div className="worli-odd-box back">
              <span className="worli-odd">Line 2</span>
              <span className="d-block">6|7|8|9|0</span>
            </div>
            <div className="worli-odd-box back">
              <span className="worli-odd">EVEN</span>
              <span className="d-block">2|4|6|8|0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Worli2;
