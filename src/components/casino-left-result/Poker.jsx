const Poker = ({ cards }) => {
  const cardData = cards;
  return (
    <>
      <div className="d-flex flex-wrap justify-content-between">
        <div>
          <h5>Player A</h5>
          <div className="flip-card-container">
            {cardData?.slice(0, 2)?.map((nestedCard, i) => (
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
        <div>
          <h5>Player B</h5>
          <div className="flip-card-container">
            {cardData?.slice(2, 4)?.map((nestedCard, i) => (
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
      </div>
      <div className="mt-1">
        <h5>Board</h5>
        <div className="flip-card-container">
          {cardData?.slice(4)?.map((nestedCard, i) => (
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
    </>
  );
};

export default Poker;
