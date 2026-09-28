import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./casino-bottom-result.css";

const label = {
  ab3: ["Winner"],
};

const AB20 = ({ data, gameType }) => {
  const allCards = data.card.split(",").map((c) => c.trim());
  const parts = data.rdesc.split("#");

  const andarCards = [];
  const baharCards = [];
  allCards.forEach((card, idx) => {
    const originalIndex = idx + 1;
    if (originalIndex % 2 === 0) {
      andarCards.push({ card, index: originalIndex });
    } else {
      baharCards.push({ card, index: originalIndex });
    }
  });

  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 12,
    slidesToScroll: 12,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 6, slidesToScroll: 6 } },
      { breakpoint: 768, settings: { slidesToShow: 5, slidesToScroll: 5 } },
      { breakpoint: 480, settings: { slidesToShow: 4, slidesToScroll: 4 } },
    ],
  };

  const renderCards = (cards) => (
    <Slider {...sliderSettings} className="casino-result-cards">
      {cards.map(({ card, index }) => (
        <div key={index} className="card-img-wrapper text-center p-1">
          <div className="mt-1 small text-muted">{index}</div>
          <img
            src={`/v91/static/front/img/cards/${card}.jpg`}
            alt={card}
            width={40}
            height={50}
            className="rounded"
          />
        </div>
      ))}
    </Slider>
  );

  return (
    <div className="mt-2 ab-result-container ">
      {/* Andar Section */}
      <div className="text-center ab-result-slider-bottom-result">
        {/* <h4 className="result-title">Andar</h4> */}
        {renderCards(andarCards)}
      </div>

      {/* Bahar Section */}
      <div className="text-center mt-3 ab-result-slider-bottom-result">
        {/* <h4 className="result-title">Bahar</h4> */}
        {renderCards(baharCards)}
      </div>
      <div className="row gy-3 ">
        {label?.[gameType]?.length > 0 && (
          <div className="row mt-2 justify-content-center">
            <div className="col-md-6">
              <div className="casino-result-desc">
                {label?.[gameType]?.map((item, index) => (
                  <div className="casino-result-desc-item" key={index}>
                    <div>{item}:</div>
                    <div>{parts?.[index]?.replace("~", "\u00A0")}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AB20;
