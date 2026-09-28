import React, { useRef, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { parseCards } from "@/libs/utils";

// Function to convert card codes to image URLs
const getCardImageUrl = (code) => {
  return `/v91/static/front/img/cards/${code}.jpg`;
};

const TrapResult = ({ cards }) => {
  const sliderRefs = {
    A: useRef(null),
    B: useRef(null),
  };

  const groupA = [];
  const groupB = [];

  cards
    ?.filter((item) => item != 1)
    ?.forEach((card, index) => {
      if (index % 2 === 0) {
        groupA.push(card);
      } else {
        groupB.push(card);
      }
    });

  const cardData = {
    A: {
      value: parseCards(groupA?.join())?.reduce(
        (sum, card) => sum + card.num,
        0
      ),
      cards: groupA,
    },
    B: {
      value: parseCards(groupB?.join())?.reduce(
        (sum, card) => sum + card.num,
        0
      ),
      cards: groupB,
    },
  };

  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 300,
    slidesToShow: 2,
    slidesToScroll: 1,
    vertical: true,
  };

  useEffect(() => {
    Object.entries(cardData).forEach(([label, { cards }]) => {
      if (cards?.length > 0 && sliderRefs[label]?.current) {
        sliderRefs[label].current.slickGoTo(cards.length - 1);
      }
    });
  }, [cards]);

  return cards?.filter((item) => item != 1)?.length > 0 ? (
    <div className="trap Cards-result">
      <div className="casino-video-cards">
        <div className="row row5">
          {Object.entries(cardData).map(([label, { value, cards }]) => (
            <div className="col-6" key={label}>
              <div>
                <div>
                  <b>{label}</b>
                </div>
                <div className="text-fancy">{value}</div>
              </div>
              <div className="v-slider">
                <Slider ref={sliderRefs[label]} {...sliderSettings}>
                  {cards.map((src, index) => (
                    <div key={index}>
                      <img
                        src={getCardImageUrl(src)}
                        alt={`card-${index}`}
                        className="img-fluid"
                      />
                    </div>
                  ))}
                </Slider>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ) : null;
};

export default TrapResult;
