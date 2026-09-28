import React from "react";
import "./CasinoLastResults.css";
import { useWindowWidth } from "@/hook/useWindowWidth";
import { useNavigate } from "react-router-dom";

const redNumbers = [
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
];
const getColor = (num) => {
  if (num === 0) return "green";
  return redNumbers.includes(num) ? "red" : "black";
};
const CasinoLastResults = ({
  results = [],
  displayValue,
  onClick,
  gameEtId,
}) => {
  const width = useWindowWidth();
  const navigation = useNavigate();
  return (
    <div className="casino-last-results">
      {["roulette12", "roulette13", "roulette11", "ourroullete"].includes(
        gameEtId
      )
        ? results.map((item, index) => (
            <span
              key={index}
              className={`result result-${index} ${
                displayValue?.square ? "square-design" : ""
              }`}
              style={{
                color: "#fff",
                background:
                  width < 768 && results?.length - 1 === index
                    ? "#355e3b"
                    : getColor(Number(item?.win)) ?? "",
              }}
              onClick={() => {
                if (width < 768 && results?.length - 1 === index) {
                  navigation(`/casino-results?type=${gameEtId}`);
                } else {
                  onClick(item?.mid);
                }
              }}
            >
              {width < 768 && results?.length - 1 === index ? "..." : item?.win}
            </span>
          ))
        : results.map((item, index) => (
            <span
              key={index}
              className={`result result-${index} ${
                displayValue?.square ? "square-design" : ""
              }`}
              style={{
                color:
                  (displayValue?.all
                    ? displayValue?.all?.color
                    : displayValue?.[item?.win]?.color) ?? "#fff",
                background: displayValue?.[item?.win]?.bgColor ?? "",
              }}
              onClick={() => onClick(item?.mid)}
            >
              {displayValue?.icon ? (
                <img
                  src={displayValue?.icon?.replace("{count}", item?.win)}
                  alt={item?.win}
                  style={{ height: "30px" }}
                />
              ) : displayValue?.[item?.win]?.icon ? (
                <img
                  src={displayValue?.[item?.win]?.icon}
                  alt={item?.win}
                  style={{ height: "30px" }}
                />
              ) : displayValue?.all ? (
                displayValue?.all?.label
              ) : (
                displayValue?.[item?.win]?.label ??
                displayValue?.[item?.win] ??
                item?.win
              )}
            </span>
          ))}
    </div>
  );
};

export default CasinoLastResults;
