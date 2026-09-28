import React, { useRef, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ABSlider = ({ cards }) => {
  const singleCard = cards?.[0] ?? 1;
  const bCard = cards?.[2] ?? 1;
  const aCard = cards?.[1] ?? 1;
  const sliderData = cards?.slice(3);

  const sliderACards = sliderData?.filter((_, idx) => idx % 2 === 0);
  const sliderBCards = sliderData?.filter((_, idx) => idx % 2 === 1);

  const sliderARef = useRef(null);
  const sliderBRef = useRef(null);

  const sliderSettings = {
    dots: false,
    infinite: false,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 3,
    arrows: true,
  };

  useEffect(() => {
    if (sliderACards?.length > 0 && sliderARef.current) {
      sliderARef.current.slickGoTo(sliderACards.length - 1);
    }
    if (sliderBCards?.length > 0 && sliderBRef.current) {
      sliderBRef.current.slickGoTo(sliderBCards.length - 1);
    }
  }, [cards]);

  return cards?.filter((item) => item != 1)?.length > 0 ? (
    <div className="Cards-result ab2">
      <div className="casino-video-cards">
        <div className="ab-cards-container">
          <div className="row row5 align-items-center">
            {/* A and B Labels */}
            <div className="col-2">
              <div className="row row5">
                <div className="col-12">
                  <b>A</b>
                </div>
              </div>
              <div className="row row5">
                <div className="col-12">
                  <b>B</b>
                </div>
              </div>
            </div>

            {/* Single Card */}
            <div className="col-2 p-0 m-0">
              <div className="flip-card">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <img
                      src={`/v91/static/front/img/cards/${singleCard}.jpg`}
                      alt="Single Card"
                    />
                  </div>
                  <div className="flip-card-back">
                    <img
                      src={`/v91/static/front/img/cards/${singleCard}.jpg`}
                      alt="Single Card"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* A and B rows with separate sliders */}
            <div className="col-8 p-0 m-0">
              {/* Row B */}
              <div className="row row5 mb-1">
                <div className="col-3 p-0 m-0">
                  <div className="flip-card">
                    <div className="flip-card-inner">
                      <div className="flip-card-front">
                        <img
                          src={`/v91/static/front/img/cards/${bCard}.jpg`}
                          alt="Card B"
                        />
                      </div>
                      <div className="flip-card-back">
                        <img
                          src={`/v91/static/front/img/cards/${bCard}.jpg`}
                          alt="Card B"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-9 p-0 m-0">
                  <Slider ref={sliderBRef} {...sliderSettings}>
                    {sliderBCards
                      ?.filter((item) => item != 1)
                      ?.map((card, index) => (
                        <div key={`b-${index}`}>
                          <img
                            src={`/v91/static/front/img/cards/${card}.jpg`}
                            alt={`Slider B ${index}`}
                            style={{ width: "100%" }}
                          />
                        </div>
                      ))}
                  </Slider>
                </div>
              </div>

              {/* Row A */}
              <div className="row row5">
                <div className="col-3 p-0 m-0">
                  <div className="flip-card">
                    <div className="flip-card-inner">
                      <div className="flip-card-front">
                        <img
                          src={`/v91/static/front/img/cards/${aCard}.jpg`}
                          alt="Card A"
                        />
                      </div>
                      <div className="flip-card-back">
                        <img
                          src={`/v91/static/front/img/cards/${aCard}.jpg`}
                          alt="Card A"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-9 p-0 m-0">
                  <Slider ref={sliderARef} {...sliderSettings}>
                    {sliderACards
                      ?.filter((item) => item != 1)
                      ?.map((card, index) => (
                        <div key={`a-${index}`}>
                          <img
                            src={`/v91/static/front/img/cards/${card}.jpg`}
                            alt={`Slider A ${index}`}
                            style={{ width: "100%" }}
                          />
                        </div>
                      ))}
                  </Slider>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null;
};

export default ABSlider;
