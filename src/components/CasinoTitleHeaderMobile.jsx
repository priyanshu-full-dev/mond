"use client";
import React from "react";

export default function CasinoTitleHeaderMobile({
  activeTab = "",
  gameTabLabel = "Game",
  placedBetCount = 0,
  roundId = "",
  onTabChange = () => {},
}) {
  return (
    <div className="casino-title-header-mobile d-xl-none">
      <ul className="nav nav-tabs menu-tabs">
        <li className="nav-item p-0">
          <div
            className={`nav-link position-relative ${
              activeTab === gameTabLabel ? "active" : ""
            }`}
            onClick={() => onTabChange(gameTabLabel)}
            style={{ cursor: "pointer" }}
          >
            {gameTabLabel}
          </div>
        </li>
        <li className="nav-item p-0">
          <div
            className={`nav-link position-relative ${
              activeTab === "Placed Bet" ? "active" : ""
            }`}
            onClick={() => onTabChange("Placed Bet")}
            style={{ cursor: "pointer" }}
          >
            Placed Bet ({placedBetCount})
          </div>
        </li>
      </ul>

      {roundId && (
        <div className="pe-2">
          <span className="casino-rid">
            <span>{roundId}</span>
          </span>
        </div>
      )}
    </div>
  );
}
