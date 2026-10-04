import React from "react";
import "./CrashGames.css";
import { showToast } from "@/libs/toast-utilis";

const casinoGames = [
  "https://sitethemedata.com/casino_icons/other/aviator/1.jpg",
  "https://sitethemedata.com/casino_icons/other/betcore/140511.jpg",
  "https://sitethemedata.com/casino_icons/other/betcore/154912.jpg",
  "https://sitethemedata.com/casino_icons/other/betcore/170114.jpg",
  "https://sitethemedata.com/casino_icons/other/betcore/168613.jpg",
  "https://sitethemedata.com/casino_icons/other/bcslot/creedroomz/500000674.jpg",
  "https://sitethemedata.com/casino_icons/other/bcslot/creedroomz/33060327.jpg",
  "https://sitethemedata.com/casino_icons/other/bcslot/creedroomz/500000203.jpg",
  "https://sitethemedata.com/casino_icons/other/ssg/xgames/jetx.jpg",
  "https://sitethemedata.com/casino_icons/other/ssg/xgames/cricketx.jpg",
  "https://sitethemedata.com/casino_icons/other/ssg/xgames/balloon.jpg",
  "https://sitethemedata.com/casino_icons/other/bcslot/creedroomz/500000397.gif",
  "https://sitethemedata.com/casino_icons/other/bcslot/creedroomz/141422.jpg",
  "https://sitethemedata.com/casino_icons/other/darwin/darwin/AVIATSR.jpg",
  "https://sitethemedata.com/casino_icons/other/darwin/darwin/CRAE.jpg",
  "https://sitethemedata.com/casino_icons/other/darwin/darwin/CRAESP.jpg",
  "https://sitethemedata.com/casino_icons/other/gemini1/gemini/MultiPlayerAviator.jpg",
  "https://sitethemedata.com/casino_icons/slot/Jili/261.jpg",
  "https://sitethemedata.com/casino_icons/slot/Jili/224.jpg",
  "https://sitethemedata.com/casino_icons/slot/Jili/235.jpg",
  "https://sitethemedata.com/casino_icons/slot/TurboGames/TRB-crashx.jpg",
  "https://sitethemedata.com/casino_icons/slot/TurboGames/TRB-aero.jpg",
  "https://sitethemedata.com/casino_icons/other/ssg/aviator/aviator.jpg",
];

export default function Page() {
  const handleGameClick = () => {
    showToast.error("Locked by admin");
  };

  return (
    <div className="crash-games-wrapper">
      <div className="crash-games-grid">
        {casinoGames.map((image, index) => (
          <button
            type="button"
            className="crash-games-card"
            key={`${image}-${index}`}
            onClick={handleGameClick}
            aria-label={`Open crash game ${index + 1}`}
          >
            <img
              src={image}
              alt={`Crash game ${index + 1}`}
              loading={index < 7 ? "eager" : "lazy"}
            />

            <span
              className="crash-games-hover"
              aria-hidden="true"
            >
              <span className="crash-games-play">▶</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}