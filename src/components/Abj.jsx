import React from "react";
import { Col, Row } from "react-bootstrap";
import BetLock from "./BetLock";

const Abj = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const ranks = [
    "A",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "J",
    "Q",
    "K",
  ];

  // Helper to get bet value by name
  const getBet = (nat) => {
    const item = data?.sub?.find((item) => item.nat === nat);
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };
  const getLastBet = (nat) => {
    const item = data?.sub?.findLast((item) => item.nat === nat);
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };
  const sa = getBet("SA");
  const sb = getBet("SB");
  const firstA = getBet("1st Bet");
  const secondA = getBet("2nd Bet");
  const firstB = getLastBet("1st Bet");
  const secondB = getLastBet("2nd Bet");
  const odd = getBet("Joker Odd");
  const even = getBet("Joker Even");

  const spade = getBet("Joker Spade");
  const club = getBet("Joker Club");
  const heart = getBet("Joker Heart");
  const diamond = getBet("Joker Diamond");

  const renderBetBox = (label, item, type) => (
    <>
      <div
        className={` cursor-pointer abj-custom-odd-even`}
        onClick={() =>
          onSelect(
            {
              ...item,
              nat: `${item?.nat}${!!type ? ` ${type}` : ``}`,
              otype: "back",
            },
            data
          )
        }
      >
        {item?.gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <b className="casino-odds">{label}</b>
        {label && <br />}
        <div className="casino-volume ">{item?.b ?? 0}</div>
      </div>
    </>
  );

  return (
    <div
      className="andar-bahar-main abj abj-custom bg-table"
      style={{ marginTop: "5px" }}
    >
      <div>
        <div className="com-casino-table-box abj-custom-bg-box">
          <div className="playera-bets">
            <div className="playera-title">
              <b>A</b>
            </div>
            <div className="player-sa">
              <div className="player-sa-box position-relative">
                {renderBetBox(sa?.nat, sa)}
              </div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    sa?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book mx-auto`}
                >
                  {sa?.profitLoss}
                </div>
              </div>
            </div>
            <div className="player-bet">
              <div className="player-bet-box position-relative">
                {renderBetBox("First Bet", firstA, "A")}
              </div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    firstA?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {firstA?.profitLoss}
                </div>
              </div>
            </div>
            <div className="player-bet ">
              <div className="player-bet-box position-relative">
                {renderBetBox("Second Bet", secondA, "A")}
              </div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    secondA?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {secondA?.profitLoss}
                </div>
              </div>
            </div>
            <div className="playera-title">
              <b>A</b>
            </div>
          </div>

          <div className="playera-bets">
            <div className="playera-title">
              <b>B</b>
            </div>
            <div className="player-sa">
              <div className="player-sa-box position-relative">
                {renderBetBox(sb?.nat, sb)}
              </div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    sb?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {sb?.profitLoss}
                </div>
              </div>
            </div>
            <div className="player-bet">
              <div className="player-bet-box position-relative">
                {renderBetBox("First Bet", firstB, "B")}
              </div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    firstB?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {firstB?.profitLoss}
                </div>
              </div>
            </div>
            <div className="player-bet">
              <div className="player-bet-box position-relative">
                {renderBetBox("Second Bet", secondB, "B")}
              </div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    secondB?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {secondB?.profitLoss}
                </div>
              </div>
            </div>
            <div className="playera-title ">
              <b>B</b>
            </div>
          </div>
        </div>
        <div className="com-casino-table-box  mt-3">
          <div className="com-casino-table-child-box  abj-custom-bg-box">
            <div className="ab2-box">
              <div className="casino-odds text-center casino-odds-top">
                <b>ODD</b>
              </div>
              <div className="position-relative">{renderBetBox("", odd)}</div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    odd?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {odd?.profitLoss}
                </div>
              </div>
            </div>
            <div className="ab2-box">
              <div className="casino-odds text-center casino-odds-top">
                <b>EVEN</b>
              </div>
              <div className="position-relative">{renderBetBox("", even)}</div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    even?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {even?.profitLoss}
                </div>
              </div>
            </div>
          </div>

          <div className="com-casino-table-child-box abj-custom-bg-box casino-table-right-box">
            <div className="ab2-box">
              <div className="casino-odds">
                <img
                  src="/v91/static/front/img/icons/spade.png"
                  className="mx-auto d-block"
                />
              </div>
              <div className="position-relative">{renderBetBox("", spade)}</div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    spade?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {spade?.profitLoss}
                </div>
              </div>
            </div>
            <div className="ab2-box">
              <div className="casino-odds">
                <img
                  src="/v91/static/front/img/icons/club.png"
                  className="mx-auto d-block"
                />
              </div>
              <div className="position-relative">{renderBetBox("", club)}</div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    club?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {club?.profitLoss}
                </div>
              </div>
            </div>
            <div className="ab2-box">
              <div className="casino-odds">
                <img
                  src="/v91/static/front/img/icons/heart.png"
                  className="mx-auto d-block"
                />
              </div>
              <div className="position-relative">{renderBetBox("", heart)}</div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    heart?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {heart?.profitLoss}
                </div>
              </div>
            </div>
            <div className="ab2-box">
              <div className="casino-odds">
                <img
                  src="/v91/static/front/img/icons/diamond.png"
                  className="mx-auto d-block"
                />
              </div>
              <div className="position-relative">
                {renderBetBox("", diamond)}
              </div>
              <div className="casino-nation-book text-center">
                <div
                  className={`${
                    diamond?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book market-book mx-auto`}
                >
                  {diamond?.profitLoss}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ab2cards mt-3">
          {ranks?.map((card, index) => {
            const bet = getBet(`Joker ${card}`);
            return (
              <div key={index}>
                <div
                  className="card-odd-box-ab position-relative cursor-pointer"
                  onClick={() => onSelect({ ...bet, otype: "back" }, data)}
                >
                  {bet?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <img
                    src={`/v91/static/front/img/cards/${
                      card == 1 ? "A" : card
                    }.png`}
                    alt={card.nat}
                    className="main-card-face"
                  />
                </div>
                <div className="casino-nation-book text-center">
                  <span
                    className={`${
                      bet?.profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book `}
                  >
                    {bet?.profitLoss}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default Abj;
