import { filterBySkip8Push9, splitCards } from "@/libs/utils";

const Player = ({
  cards,
  title,
  initialFirst,
  labels,
  gameType,
  hideTitle = false,
  bookBet,
}) => {
  let updateCard = gameType === "teen8" ? filterBySkip8Push9(cards) : cards;
  const allOneCard = updateCard?.every(c => c === "1");
  const cardData = splitCards(updateCard, title, initialFirst, labels);
  if (gameType === "joker120" && allOneCard) {
    cardData["Player A"].pop();
  }
  const selectedJoker = bookBet?.bets?.find(
    (item) => item?.selected?.length > 0
  );

  return (
    <>
      {title === "Joker" && !initialFirst ? (
        <div className="joker-card">
          <h5 className="text-playerb">{title}</h5>
          <div className="flip-card-container">
            <div className="flip-card">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <img
                    src={
                      selectedJoker?.selected
                        ? `/v91/static/front/img/joker1/${selectedJoker?.selected}.png`
                        : `/v91/static/front/img/joker1/14.png`
                    }
                    alt={`card-${title}`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {cardData &&
        Object.keys(cardData)?.map((item, index) => (
          <div
            className={initialFirst && index === 0 ? "joker-card" : "mt-1"}
            key={index}
          >
            {!hideTitle && (
              <h5 className={initialFirst && index === 0 ? "text-playerb" : ""}>
                {item}
              </h5>
            )}
            <div className="flip-card-container">
              {cardData?.[item]?.map((nestedCard, i) => (
                <div className="flip-card" key={i}>
                  <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <img
                        src={`/v91/static/front/img/cards/${nestedCard}.jpg`}
                        alt={`card-${nestedCard}`}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
    </>
  );
};

export default Player;
