import React, { useEffect, useState } from "react";
import Title from "./Title";
import "./SuperOver3.css";
import FancyBetsOneTable from "./FancyBetsOneTable";
import FancyBetsTable from "./FancyBetsTable";
import BookmakerTable from "./BookmakerTable";

// Helpers
const formatOdds = (odds, type, onSelect) => {
  const value = odds?.find((o) => o.otype === type);
  return (
    <div
      className={`${type} ${type === "lay" ? "border-radius-0" : ""}`}
      style={{ minWidth: "80px" }}
      onClick={() => {
        onSelect?.(value);
      }}
    >
      <p className="p-0 m-0">{value?.odds > 0 ? value?.odds : "-"}</p>
      <span>{value?.size > 0 ? value?.size : "-"}</span>
    </div>
  );
};

const formatMinMax = (min, max) => {
  // same UI as before — child components will call this (or receive it via prop)
  return (
    <div className="fancy-min-max text-end" style={{ maxWidth: "100px" }}>
      <span>Min: {typeof min === "number" ? min.toFixed(2) : "-"}</span>
      <br />
      <span>
        {typeof max === "number"
          ? max / 100000 >= 1
            ? `${max / 100000}L`
            : max
          : "-"}
      </span>
    </div>
  );
};

const SuperOver3 = ({ data, onSelect, selectedBet, stake, bookBet, bet_limit }) => {
  if (!data?.t2?.length) return null;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 767);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  return (
    <div className="superOver3">
      {data.t2.map((market, idx) => {
        const isBookmaker = market.mname === "Bookmaker";
        const isFancy = market.gtype === "fancy";

        const fancyOne = market?.section?.filter((item) => item?.nat !== "Tie");
        const fancyTie = market?.section?.filter((item) => item?.nat === "Tie");

        return (
          <div
            key={idx}
            className={fancyOne?.length > 0 ? "market-7 full-w-tbl" : ""}
          >
            {isBookmaker && (
              <>
                <Title label={market.mname} className="mt-1" />
                <BookmakerTable
                  data={market}
                  onSelect={onSelect}
                  selectedBet={selectedBet}
                  stake={stake}
                  spotsData={bookBet?.spotsData?.find(
                    (d) => d?.mid === market?.mid
                  )}
                  isCasino={true}
                  renderMinMax={(min, max) => formatMinMax(min, max)}
                  // bet_limit={bet_limit}
                />
              </>
            )}

            {isFancy && (
              <>
                <Title label={market.mname} className="mt-1" />
                <FancyBetsTable
                  data={{ ...market, section: fancyOne }}
                  isPart={false}
                  onSelect={onSelect}
                  spotsData={bookBet?.spotsData?.find(
                    (d) => d?.mid === market?.mid
                  )}
                  isCasino={false}
                  renderMinMax={(min, max) => formatMinMax(min, max)}
                  // bet_limit={bet_limit}
                />
              </>
            )}

            {fancyTie?.length > 0 && market?.gtype === "fancy1" && (
              <>
                <Title label={"Tie"} className="mt-1" />
                <FancyBetsOneTable
                  data={{ ...market, section: fancyTie }}
                  isPart={false}
                  onSelect={onSelect}
                  spotsData={bookBet?.spotsData?.find(
                    (d) => d?.mid === market?.mid
                  )}
                  isCasino={false}
                  renderMinMax={(min, max) => formatMinMax(min, max)}
                  // bet_limit={bet_limit}
                />
              </>
            )}

            {fancyOne?.length > 0 && market?.gtype === "fancy1" && (
              <>
                <Title label={market.mname} className="mt-1" />
                <FancyBetsOneTable
                  data={{ ...market, section: fancyOne }}
                  isPart={false}
                  onSelect={onSelect}
                  spotsData={bookBet?.spotsData?.find(
                    (d) => d?.mid === market?.mid
                  )}
                  isCasino={false}
                  renderMinMax={(min, max) => formatMinMax(min, max)}
                  // bet_limit={bet_limit}
                />
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default SuperOver3;
