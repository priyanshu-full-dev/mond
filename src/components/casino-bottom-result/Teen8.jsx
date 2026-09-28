"use client";
import React from "react";
import "./casino-bottom-result.css";

const Teen8 = ({ data }) => {
  if (!data) return null;

  const { card, winnat, rdesc } = data;
  const cards = (card || "").split(",").map((s) => s.trim());

  // --- Correct mapping (27 cards) -----------------------------
  const getHand = (n) => {
    const idx = Number(n) - 1;
    return [
      cards[idx], // first round of cards
      cards[9 + idx], // second round
      cards[18 + idx], // third round
    ];
  };

  const getDealer = () => [
    cards[8], // dealer first card
    cards[17], // dealer second card
    cards[26], // dealer third card
  ];

  // --- winners parsing ----------------------------------------
  const winners = new Set(
    (winnat || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
  );

  const renderCards = (hand) =>
    hand.map((c, i) => (
      <img
        key={i}
        src={`/v91/static/front/img/cards/${c}.jpg`}
        alt={c}
        width={60}
        height={90}
      />
    ));

  const Player = ({ n }) => {
    const hand = getHand(n);
    const isWinner = winners.has(String(n));
    return (
      <div className="text-center mb-3">
        <h4 className="result-title">{n}</h4>
        <div className="casino-result-cards">
          {renderCards(hand)}
          {isWinner && (
            <div className="casino-winner-icon">
              <i className="fas fa-trophy"></i>
            </div>
          )}
        </div>
      </div>
    );
  };

  const Dealer = () => {
    const hand = getDealer();
    return (
      <div className="text-center mb-3">
        <h4 className="result-title">Dealer</h4>
        <div className="casino-result-cards">{renderCards(hand)}</div>
      </div>
    );
  };

  // --- rdesc parsing (same as yours) --------------------------
  const parts = (rdesc || "").split("#").filter(Boolean);
  const winnersText = parts[0]?.trim();
  const pairPlusText = parts[1]?.trim();
  const totalLines = (parts[2] || "")
    .split("~")
    .map((s) => s.trim())
    .filter(Boolean);
  const dealerLine = parts[3]?.trim();

  // --- layout (matches screenshot) ----------------------------
  return (
    <>
      {/* Row 1: 1 | Dealer | 8 */}
      <div className="row mt-2">
        <div className="col-xl-3">
          <Player n={1} />
        </div>
        <div className="col-xl-6">
          <Dealer />
        </div>
        <div className="col-xl-3">
          <Player n={8} />
        </div>
      </div>

      {/* Row 2: 2 | 4 | 5 | 7 */}
      <div className="row mt-2">
        <div className="col-xl-3">
          <Player n={2} />
        </div>
        <div className="col-xl-3">{/* <Player n={4} /> */}</div>
        <div className="col-xl-3">{/* <Player n={5} /> */}</div>
        <div className="col-xl-3">
          <Player n={7} />
        </div>
      </div>

      {/* Row 3: 3 | 6 */}
      <div className="row mt-2">
        <div className="col-xl-3">
          <Player n={3} />
        </div>
        <div className="col-xl-3">
          <Player n={4} />
        </div>
        <div className="col-xl-3">
          <Player n={5} />
        </div>
        {/* <div className="col-xl-6"></div> */}
        <div className="col-xl-3">
          <Player n={6} />
        </div>
      </div>

      {/* Result box */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-8">
          <div className="casino-result-desc">
            {winnersText && (
              <div className="casino-result-desc-item">
                <div>Winner</div>
                <div>{winnersText.replace(/\s+/g, " ")}</div>
              </div>
            )}
            {pairPlusText && (
              <div className="casino-result-desc-item">
                <div>Pair Plus</div>
                <div>{pairPlusText}</div>
              </div>
            )}
            {totalLines.length > 0 && (
              <>
                <div className="casino-result-desc-item">
                  <div>Total</div>
                  <div>{totalLines[0]}</div>
                </div>
                {totalLines.slice(1).map((line, i) => (
                  <div className="casino-result-desc-item" key={i}>
                    <div>&nbsp;</div>
                    <div>{line}</div>
                  </div>
                ))}
              </>
            )}
            {dealerLine && (
              <div className="casino-result-desc-item">
                <div>Dealer</div>
                <div>{dealerLine.replace(/^\s*Dealer\s*:\s*/i, "")}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Teen8;
