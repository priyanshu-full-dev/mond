import React from "react";
import "./Baccarat.css";
import { Chart } from "react-google-charts";
import BetLock from "./BetLock";

const Baccarat = ({ data, chartData, onSelect, bookBet, gameEtId }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const COLORS = ["blue-main", "blue-main", "green", "red", "red"];
  const PRIMARY_BETS = [
    "Player Pair",
    "Player",
    "Tie",
    "Banker",
    "Banker Pair",
  ];

  // ✅ Google Charts requires array format, not object
  const pieData = [
    ["Bet", "Count"],
    ["Player", Number(chartData?.p ?? 0)],
    ["Banker", Number(chartData?.b ?? 0)],
    ["Tie", Number(chartData?.t ?? 0)],
  ];

  const pieOptions = {
    is3D: true, // ✅ turn off 3D shading
    pieHole: 0, // ✅ full pie, no donut
    backgroundColor: "transparent", // ✅ transparent background
    colors: ["#005BAC", "#B5212A", "#2E9649"], // ✅ same muted colors as 2nd image
    legend: {
      position: "right",
      textStyle: {
        color: "#000", // text color for legend
        fontSize: 9,
      },
    },
    chartArea: {
      width: "100%",
      height: "80%",
    },
    pieSliceText: "percentage", // ✅ show % like 2nd image
    pieSliceTextStyle: {
      color: "#fff", // text color inside slices
      fontSize: 9,
    },
  };
  const cardList = data?.card?.split(",").filter(Boolean) ?? [];
  const hands = { Player: [], Banker: [] };

  cardList.forEach((card, index) => {
    const role = index % 2 === 0 ? "Player" : "Banker";
    if (hands[role].length === 2 && card === "1") return;
    hands[role].push(card);
  });
  hands.Player.reverse();

  const renderBox = (item, className = "dark") => {
    const isMainBet = ["Player", "Banker"].includes(item?.nat);
    const hand = hands?.[item?.nat] || [];
    const profitLoss = spotsData?.sdata?.find(
      (d) => d?.sid === item?.sid
    )?.amount;

    return (
      <div
        className="baccarat-other-odd-box-container"
        style={{ width: gameEtId === "baccarat2" ? "19%" : "" }}
        key={item?.nat}
      >
        <div
          className={`box box-baccarat ${className} position-relative cursor-pointer`}
          onClick={() => onSelect({ ...item, otype: "back" }, data)}
        >
          {item?.gstatus === "SUSPENDED" && (
            <BetLock
              content={<div className="lock-img" />}
              className="bet-lock"
            />
          )}
          {item?.nat}
          <br />
          <strong>{`${item?.b ?? "-"}:1`}</strong>

          {isMainBet && hand.length > 0 && (
            <div>
              {hand.map((card, idx) => {
                const shouldRotate =
                  hand.length > 2 && idx === (item?.nat === "Player" ? 0 : 2);
                return (
                  <img
                    key={idx}
                    src={`/v91/static/front/img/cards/${card}.jpg`}
                    className={
                      shouldRotate ? `rotate-${item?.nat.toLowerCase()}` : ""
                    }
                    alt={card}
                  />
                );
              })}
            </div>
          )}
        </div>
        <div className="casino-nation-book text-center">
          <span
            className={`${
              profitLoss >= 0 ? "text-success" : "text-danger"
            } market-book mx-auto`}
          >
            {profitLoss}
          </span>
        </div>
      </div>
    );
  };

  const primaryOdds = PRIMARY_BETS.map(
    (name) => data?.sub?.find((item) => item?.nat === name) || {}
  );

  const additionalOdds =
    data?.sub?.filter((item) => !PRIMARY_BETS.includes(item?.nat)) || [];

  return (
    <div className="stats-container">
      <div className="baccarat-graph text-center">
        <div className="pie-chart-section">
          <h4 style={{ fontSize: "20px" }}>Statistics</h4>
          <Chart
            chartType="PieChart"
            width="100%"
            height="160px"
            data={pieData}
            options={pieOptions}
          />
        </div>
      </div>

      <div className="baccarat-odds-container">
        <div className="odds-grid">
          {additionalOdds.map((item) => renderBox(item))}
        </div>
        <div className="baccarat-main-odds mt-3">
          {primaryOdds.map((item, idx) =>
            renderBox(item, COLORS[idx] || "dark")
          )}
        </div>
      </div>
    </div>
  );
};

export default Baccarat;
