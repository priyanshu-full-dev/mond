const Goal = ({ resultScore }) => {
  return (
    <div className="goal-container">
      <img
        height={200}
        width={200}
        src={`/v91/static/front/img/balls/soccer-ball.png`}
        alt="soccer-ball"
        className="img-fluid"
      />
      <h1>{resultScore}</h1>
    </div>
  );
};

export default Goal;
