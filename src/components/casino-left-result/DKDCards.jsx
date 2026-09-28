import React, { useEffect, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { parseCards } from "@/libs/utils";

const DKDCards = ({ leftCard, cards }) => {
  const sliderRef = useRef(null);

  const settings = {
    dots: false,
    infinite: false,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 3,
    arrows: true,
  };

  const updatedCard = leftCard?.filter((card) => card != 1);
  const total = parseCards(updatedCard?.join())?.reduce(
    (sum, card) => sum + card.num,
    0
  );

  const roundedTotal = Math.ceil(total / 10) * 10;

  useEffect(() => {
    if (updatedCard?.length > 0 && sliderRef.current) {
      sliderRef.current.slickGoTo(updatedCard.length - 1);
    }
  }, [updatedCard]);

  return updatedCard?.length > 0 ? (
    <div className="Cards-result duskadum">
      <div className="casino-video-cards">
        <div className="dkd-total mb-1 mt-1">
          <div>
            <div className="d-flex">
              <div>Curr. Total:</div>
              <div className="numeric text-playerb">{total}</div>
            </div>
            <div>Card #: {updatedCard?.length}</div>
          </div>
          <div>Next Total {roundedTotal} or More</div>
        </div>
        <div className="d-flex align-items-end gap-5">
          <div className="ab-cards-container">
            <div className="ms-4">
              <div className="slick-slider slick-initialized" dir="ltr">
                <button type="button" className="slick-arrow slick-prev">
                  Previous
                </button>
                <Slider ref={sliderRef} {...settings}>
                  {updatedCard?.map((src, index) => (
                    <div key={index} style={{ width: 44 }}>
                      <div>
                        <img
                          src={`/v91/static/front/img/cards/${src}.jpg`}
                          alt={`Card ${index}`}
                          style={{ width: "100%", display: "inline-block" }}
                        />
                      </div>
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
          </div>
          <div className="casino-video-current-card">
            <div className="flip-card">
              <div className="flip-card-inner ">
                <div className="flip-card-front">
                  <img
                    src={`/v91/static/front/img/cards/${cards}.jpg`}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  ) : null;
};

export default DKDCards;
