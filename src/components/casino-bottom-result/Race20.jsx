"use client";
import React from "react";
import "./casino-bottom-result.css";

const Race20 = ({ data }) => {
  if (!data) return null;

  const { card = "", rdesc = "", winnat = "" } = data;

  // split cards, keep original format (2HH, JDD, QHH etc.)
  const cards = card
    .split(",")
    .map((c) => (c || "").trim().toUpperCase())
    .filter((c) => c && c !== "1"); // remove blanks & fillers

  // parse rdesc "K Club#85#14"
  const [winnerName = "", points = "", cardCount = ""] = (rdesc || "")
    .split("#")
    .map((s) => s?.trim() || "");

  // suit map
  const suitMap = {
    S: {
      name: "Spade",
      icon: "/v91/static/front/img/icons/spade.png",
      cards: [],
    },
    H: {
      name: "Heart",
      icon: "/v91/static/front/img/icons/heart.png",
      cards: [],
    },
    C: {
      name: "Club",
      icon: "/v91/static/front/img/icons/club.png",
      cards: [],
    },
    D: {
      name: "Diamond",
      icon: "/v91/static/front/img/icons/diamond.png",
      cards: [],
    },
  };

  // detect suit (last letter is S/H/C/D even if duplicated like HH, CC)
  const suitRegex = /(S|H|C|D)$/;

  cards.forEach((code) => {
    const m = code.match(suitRegex);
    if (!m) return;
    const key = m[0]; // S, H, C, D
    if (suitMap[key]) suitMap[key].cards.push(code);
  });

  // Force last card in each suit to King of that suit (preserve format: KHH, KDD etc.)
  Object.keys(suitMap).forEach((k) => {
    const arr = suitMap[k].cards;
    if (arr.length > 0) {
      const last = arr[arr.length - 1];
      const m = last.match(/(S|H|C|D)+$/);
      const suffix = m ? m[0] : k;
      const kingCode = `K${suffix}`;
      if (!arr.includes(kingCode)) {
        arr.push(kingCode); // append instead of replacing
      }
    }
  });

  // Build suitResults and detect winning suit
  const suitResults = Object.values(suitMap).map((s) => ({
    ...s,
    isWinner:
      Boolean(winnat) && winnat.toLowerCase().includes(s.name.toLowerCase()),
  }));

  const getCardImage = (code) =>
    `/v91/static/front/img/cards/${code}.jpg`;

  const handleImgError = (e) => {
    e.currentTarget.style.visibility = "hidden";
    e.currentTarget.style.width = "0";
    e.currentTarget.style.margin = "0";
  };

  return (
    <div>
      <div className="race-result-box">
        {suitResults.map((suit, sIndex) => (
          <div className="casino-result-cards" key={`suit-${sIndex}`}>
            <img src={suit.icon} alt={suit.name} />
            {suit.cards.map((c, i) => {
              const key = `${suit.name}-${c}-${i}`;
              const isLast = i === suit.cards.length - 1;
              return (
                <span
                  key={key}
                  style={{ display: "inline-flex", alignItems: "center" }}
                >
                  <img
                    src={getCardImage(c)}
                    alt={c}
                    onError={handleImgError}
                    style={{ marginRight: 6 }}
                  />
                  {isLast && suit.isWinner && (
                    <div className="casino-winner-icon">
                      <i className="fas fa-trophy"></i>
                    </div>
                  )}
                </span>
              );
            })}
          </div>
        ))}

        <div className="video-winner-text">
          {"WINNER".split("").map((letter, i) => (
            <div key={i}>{letter}</div>
          ))}
        </div>
      </div>

      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{winnerName}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Points</div>
              <div>{points}</div>
            </div>
            <div className="casino-result-desc-item">
              <div>Cards</div>
              <div>{cardCount}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Race20;
