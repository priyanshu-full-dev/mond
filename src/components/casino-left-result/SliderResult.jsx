import React, { useRef, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { anderBaharResult } from "@/libs/utils";

const SliderResult = ({ cards, hideCount = false }) => {
  const updatedCard = anderBaharResult(cards);

  const sliderRefs = useRef({});

  const settings = {
    dots: false,
    infinite: false,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 3,
    arrows: true,
  };

  useEffect(() => {
    if (!updatedCard) return;
    Object.keys(updatedCard).forEach((section) => {
      const ref = sliderRefs.current[section];
      if (ref && updatedCard[section]?.length > 0) {
        ref.slickGoTo(updatedCard[section].length - 1);
      }
    });
  }, [cards]);

  return cards?.filter((item) => item != 1)?.length > 0 ? (
    <div className="casino-video-slider-cards">
      {!hideCount && (
        <p className="text-white m-0 p-0">
          Next Card Count:{" "}
          <span className="text-warning">
            {updatedCard?.ANDAR?.length + updatedCard?.BAHAR?.length + 1} /
            {updatedCard?.ANDAR?.length === updatedCard?.BAHAR?.length
              ? "Andar"
              : "Bahar"}
          </span>
        </p>
      )}
      <div className="ab-cards-slider-container">
        {updatedCard &&
          Object.keys(updatedCard)?.map((section, index) => (
            <React.Fragment key={index}>
              <h4 className="m-0 p-0">{section}</h4>
              <div className="ms-4">
                <Slider
                  ref={(el) => (sliderRefs.current[section] = el)}
                  {...settings}
                >
                  {updatedCard?.[section]?.map((card, idx) => (
                    <div key={idx} className="card-item">
                      <img
                        src={`/v91/static/front/img/cards/${card}.jpg`}
                        alt={`card-${idx}`}
                        className="img-fluid"
                      />
                    </div>
                  ))}
                </Slider>
              </div>
            </React.Fragment>
          ))}
      </div>
    </div>
  ) : null;
};

export default SliderResult;
