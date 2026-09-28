"use client";
import React from "react";
import "./casino-bottom-result.css";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const AB4 = ({ data }) => {
  const cards = data.card.split(",").map((c) => c.trim());

  // slider settings
  const settings = {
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

  return (
    <>
      <div className="mt-2 ab-result-container px-0 mx-0">
        <div className="text-center ab-result-slider-bottom-result">
          <Slider
            {...settings}
            className="casino-result-cards  ab-result-slider"
          >
            {cards
              .map((c, i) => ({ card: c, index: i + 1 }))
              .filter((_, i) => i % 2 !== 0) // Andar = odd index
              .map((c, i) => (
                <div key={i} className="text-center p-2">
                  <div>{c.index}</div>
                  <img
                    src={`/v91/static/front/img/cards/${c.card}.jpg`}
                    alt={`Card ${c.card}`}
                    width={63}
                    height={90}
                    className="mx-auto"
                  />
                </div>
              ))}
          </Slider>
        </div>
        <div className="text-center mt-3 ab-result-slider-bottom-result">
          <Slider
            {...settings}
            className="casino-result-cards  ab-result-slider"
          >
            {cards
              .map((c, i) => ({ card: c, index: i + 1 }))
              .filter((_, i) => i % 2 === 0) // Bahar = even index
              .map((c, i) => (
                <div key={i} className="text-center p-2">
                  <div>{c.index}</div>
                  <img
                    src={`/v91/static/front/img/cards/${c.card}.jpg`}
                    alt={`Card ${c.card}`}
                    width={63}
                    height={90}
                    className="mx-auto"
                  />
                </div>
              ))}
          </Slider>
        </div>
      </div>

      {/* Winner Section */}
      <div className="row mt-2 justify-content-center">
        <div className="col-md-6">
          <div className="casino-result-desc">
            <div className="casino-result-desc-item">
              <div>Winner</div>
              <div>{data.rdesc}</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AB4;
