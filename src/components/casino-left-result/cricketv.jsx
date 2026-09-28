const CricketTv = ({ cards, layout, gameType }) => {
  const updateCard =
    gameType === "btable2" || gameType === "btable"
      ? cards?.slice(0, 1)
      : gameType === "war"
      ? cards?.slice(6)
      : gameType === "poker6"
      ? cards?.slice(12)
      : cards;
  return (
    <div className={layout ? layout : ""}>
      {updateCard?.length > 0 &&
        updateCard?.map((item, index) => (
          <div className="mt-1" key={index}>
            <div className="flip-card-container">
              {typeof item === "string" ? (
                <div className="flip-card">
                  <div className="flip-card-inner">
                    <div className="flip-card-front">
                      <img
                        src={`/v91/static/front/img/cards/${item}.jpg`}
                        alt={`card-${item}`}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                item?.map((nestedCard, i) => (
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
                ))
              )}
            </div>
          </div>
        ))}
    </div>
  );
};

export default CricketTv;
