import React from "react";
import PropTypes from "prop-types";

function getCardPoints(cardStr) {
  if (!cardStr) return { totalCards: 0, totalPoints: 0 };

  const tokens = cardStr
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  let totalCards = 0;
  let totalPoints = 0;

  tokens.forEach((token) => {
    // Extract the rank (remove suit letters if any)
    const rank = token.replace(/[^0-9AJQK]/gi, "").toUpperCase();

    if (rank === "1" || rank === "") return; // ignore invalid placeholders

    totalCards++;

    if (!isNaN(rank)) {
      // Numeric card (2–10)
      totalPoints += parseInt(rank, 10);
    } else {
      // Face cards
      switch (rank) {
        case "A":
          totalPoints += 1;
          break;
        case "J":
          totalPoints += 11;
           break;
        case "Q":
          totalPoints += 12;
           break;
        case "K":
          totalPoints += 13;
          break;
        default:
          break;
      }
    }
  });

  return { totalCards, totalPoints };
}

const FlipCard = ({ cardId, alt }) => {
  const src = `/v91/static/front/img/cards/${cardId}.jpg`;
  return (
    <div className="flip-card" aria-hidden>
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <img src={src} alt={alt} />
        </div>
        <div className="flip-card-back">
          <img src={src} alt={alt} />
        </div>
      </div>
    </div>
  );
};

const MogamboResult = ({ cards }) => {
  if (!Array.isArray(cards) || cards.length !== 3) return null;

  const [dagaCard, tejaCard, mogamboCard] = cards.map((c) =>
    typeof c === "number" ? String(c) : (c ?? "").toString()
  );

  const total = getCardPoints(cards.join(",")).totalPoints;

  return (
    <div className="mogambo">
      <h5 className="mogambo-total m-0">Total: {total ?? 0}</h5>

      <div className="mt-1">
        <h5 className="m-0">Daga / Teja</h5>

        <div
          className="flip-card-container"
          role="group"
          aria-label="Daga Teja cards"
        >
          <FlipCard cardId={dagaCard} alt={`card-${dagaCard}`} />
          <span className="card-devider" />
          <FlipCard cardId={tejaCard} alt={`card-${tejaCard}`} />
        </div>
      </div>

      <div className="">
        <h5 className="m-0">Mogambo</h5>

        <div
          className="flip-card-container"
          role="group"
          aria-label="Mogambo card"
        >
          <FlipCard cardId={mogamboCard} alt={`card-${mogamboCard}`} />
        </div>
      </div>
    </div>
  );
};

MogamboResult.propTypes = {
  cards: PropTypes.arrayOf(
    PropTypes.oneOfType([PropTypes.string, PropTypes.number])
  ),
};

export default React.memo(MogamboResult);
