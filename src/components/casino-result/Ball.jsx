// import Image from image";

const Ball = ({ resultScore }) => {
  return (
    <div className="ball-container">
      <img
        height={300}
        width={300}
        src="/ball.png"
        alt="ball"
        className="img-fluid"
      />
      <h1>{resultScore}</h1>
    </div>
  );
};  

export default Ball