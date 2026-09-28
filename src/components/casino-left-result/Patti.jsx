import React from "react";

// Utility to get image URL from card code
const getImageUrl = (code) =>
  `/v91/static/front/img/cards/${code}.jpg`;

// FlipCard component
const FlipCard = ({ image }) => (
  <div className="flip-card">
    <div className="flip-card-inner">
      <div className="flip-card-front">
        <img src={image} alt="card front" />
      </div>
      <div className="flip-card-back">
        <img src={image} alt="card back" />
      </div>
    </div>
  </div>
);

// Patti component
const Patti = ({ cards }) => {
  const cardSets = [[], []];

  cards?.forEach((code, index) => {
    const imgUrl = getImageUrl(code);
    cardSets[index % 2].push(imgUrl);
  });
  return (
    <div className="Cards-result">
      <div className="casino-video-cards">
        {cardSets.map((set, index) => (
          <div className={index === 1 ? "mt-1" : ""} key={index}>
            <div className="flip-card-container">
              {set.map((imgSrc, i) => (
                <FlipCard key={i} image={imgSrc} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Patti;
