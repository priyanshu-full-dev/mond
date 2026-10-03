"use client";
import React from "react";

export default function CasinoTitleHeaderMobile({
  activeTab = "",
  gameTabLabel = "Game",
  placedBetCount = 0,
  roundId = "",
  cricketDesign = false,
  onTabChange = () => {},
}) {
  return (
    <div className="casino-title-header-mobile d-xl-none">
      {cricketDesign ? (
      <>
  <div
    style={{
      width: "100%",
      height: "40px",
      display: "flex",
      alignItems: "stretch",
      paddingTop: "10px",
      paddingBottom: "10px",
    }}
  >
    {/* ODDS */}
    <div
      onClick={() => onTabChange(gameTabLabel)}
      style={{
        width: "30%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        position: "relative",
        borderRight: "1px solid #fff",
        fontSize: "12px",
        fontWeight: "700",
        textTransform: "uppercase",
      }}
    >
      {activeTab === gameTabLabel && (
        <span
          style={{
            position: "absolute",
            top: "-10px",
            left: 0,
            right: 0,
            height: "2px",
            background: "#cccccc",
          }}
        />
      )}

      {gameTabLabel || "ODDS"}
    </div>

    {/* MATCHED BET */}
    <div
      onClick={() => onTabChange("Placed Bet")}
      style={{
        width: "45%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        position: "relative",
        borderRight: "1px solid #fff",
        fontSize: "12px",
        fontWeight: "700",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      {activeTab === "Placed Bet" && (
        <span
          style={{
            position: "absolute",
            top: "-9px",
            left: 0,
            right: 0,
            height: "2px",
            background: "#cccccc",
          }}
        />
      )}

      MATCHED BET ({placedBetCount})
    </div>

    {/* TV */}
    <div
      style={{
        width: "25%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        position: "relative",
        borderRight: "1px solid #fff",
        fontSize: "12px",
        fontWeight: "700",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
      }}
    >
      <i
        className="fas fa-tv"
        style={{
          fontSize: "12px",
          color: "#fff",
        }}
      />
    </div>
  </div>

  {roundId && (
    <div className="pe-2">
      <span className="casino-rid">
        <span>{roundId}</span>
      </span>
    </div>
  )}
</>
      ) : (
        <>
          <ul className="nav nav-tabs menu-tabs">
            <li className="nav-item p-0">
              <div
                className={`nav-link position-relative ${
                  activeTab === gameTabLabel ? "active" : ""
                }`}
                onClick={() => onTabChange(gameTabLabel)}
                style={{
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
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
                style={{
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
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
        </>
      )}
    </div>
  );
}
