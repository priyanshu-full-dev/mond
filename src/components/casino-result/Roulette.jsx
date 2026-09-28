const Roulette = ({ resultScore }) => {
  return (
    <div className="roulette-container">
      <img
        height={150}
        width={150}
        src={`/v91/static/front/img/roulette/${resultScore}.png`}
        alt="roulette"
        className="img-fluid"
      />
      {/* <h1>{resultScore}</h1> */}
    </div>
  );
};

export default Roulette;
