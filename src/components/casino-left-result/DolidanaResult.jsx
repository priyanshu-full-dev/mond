const DolidanaResult = ({
  cards,
  // title,
  // initialFirst,
  // labels,
  // gameType,
  // hideTitle = false,
  // bookBet,
}) => {
  return (
    <div className="flip-card-container">
      {cards?.map((card) => (
        <div key={"dolidana-" + card} className="me-1 doli-flip-card">
          <div className="flip-card-inner">
            <div className="flip-card-front">
              <img
                src={`/v91/static/front/img/dolidana/dice${card}.png`}
                className="doli-flip-card-img"
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DolidanaResult;
