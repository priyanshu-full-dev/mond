import React, { useEffect, useState } from "react";
import "./TeenUnique.css";
import BetLock from "./BetLock";
import { useWindowWidth } from "@/hook/useWindowWidth";
const TeenUnique = ({ title, data, onSelect, bookBet }) => {
  const [selected, setSelected] = useState(null);
  const width = useWindowWidth();
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const selectedCards = data?.card?.split(",")?.every((item) => item === "1");
  useEffect(() => {
    if (!selectedCards) {
      setSelected(null);
    }
  }, [data?.card]);
  return (
    <div className="unique-teen20 casino-table">
      <h4 className="unique-teen-title mx-auto w-fit">
        {title}
        <i className="fas fa-hand-point-down ms-1"></i>
      </h4>

      <div className="unique-teen20-box suspended">
        {data?.card?.split(",")?.map((card, index) => (
          <div className="unique-teen20-card" key={index}>
            <img
              className="count-icon unique-teen20-image"
              src={`/v91/static/front/img/sequence/s${index + 1}-icon.png`}
              alt={`sequence-${index + 1}`}
            />
            <div
              className={`${
                selected?.value?.includes(index + 1) ? "selected-card" : ""
              } position-relative`}
              onClick={() => {
                let selectedValue = selected?.value ?? [];
                const findIndex = selectedValue?.findIndex(
                  (item) => item === index + 1
                );

                if (findIndex > -1) {
                  selectedValue.splice(findIndex, 1);
                } else if (selectedValue?.length !== 3) {
                  selectedValue.push(index + 1);
                }

                const selectedData = {
                  value: selectedValue,
                  submitButtonEnable: selectedValue?.length === 3,
                  clear: () => setSelected(null),
                };

                setSelected(selectedData);

                const selectedCard = data?.sub?.[0];
                const payload = {
                  ...selectedCard,
                  nat: `${selectedData?.value?.join()?.replaceAll(",", "")}`,
                  otype: "back",
                };

                if (width < 1199) {
                  if (selectedValue.length === 3) {
                    onSelect(payload, data, null, selectedData);
                  }
                } else {
                  onSelect(payload, data, null, selectedData);
                }
              }}
            >
              {data?.sub?.[0]?.gstatus === "SUSPENDED" && card === "1" && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <img
                className="unique-teen20-image"
                src={`/v91/static/front/img/cards/${card}.jpg`}
                alt={`card-${index + 1}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeenUnique;
