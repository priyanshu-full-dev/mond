import React from "react";
import "./GameIcon.css";
// import GameIconSvg from "../../public/game-icon.svg";
const GameIcon = ({
  active = false,
  tv = false,
  f = false,
  bm = false,
  game = false,
  poker = false,
  e = false,
}) => {
  return (
    <div className="game-icons">
      <div className="game-icon">
        {active && <span className="active"></span>}
      </div>
      <div className="game-icon">
        {tv && (
          <i className="fas fa-tv icon-tv" style={{ fontWeight: 400 }}></i>
        )}
      </div>
      <div className="game-icon">
        {f && <img src="/ic_fancy.png" alt="bm" width={40} height={40} />}
      </div>
      <div className="game-icon">
        {bm && (
          <img
            src="/ic_bm.png"
            alt="bm"
            width={40}
            height={40}
          />
        )}
      </div>
      <div className="game-icon">
        {game && (
          <img src="/game-icon.svg" alt="game icon" width={40} height={40} />
        )}
        {poker && (
          <img
            src="/ic_vir.png"
            alt="bm"
            width={40}
            height={40}
          />
        )}
        {e && <span className="badge-e">e</span>}
      </div>
    </div>
  );
};

export default GameIcon;
