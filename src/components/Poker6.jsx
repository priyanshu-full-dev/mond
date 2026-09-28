import React from "react";
import "./Poker6.css";
import { Tab, Tabs } from "react-bootstrap";
import BetLock from "./BetLock";

const Poker6 = ({ onSelect, data, bookBet }) => {
  if (!data || !data.sub) return null;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const getCardColor = (card) => {
    return card.includes("♥") || card.includes("♦") ? "red" : "black";
  };
  const suitMap = { D: "♦", H: "♥", C: "♣", S: "♠" };
  const formatCard = (raw) => {
    const rank = raw.slice(0, -2);
    const suitCode = raw.slice(-2, -1);
    return `${rank}${suitMap[suitCode] || ""}`;
  };

  const getPlayerValue = (name) => {
    const item = data.sub.find((s) => s.nat === name) ?? "-";
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };

  const cardsRaw = data.card?.split(",").filter(Boolean) || [];
  const playerCount = 6;
  const maxCardsPerPlayer = 2;

  const players = Array.from({ length: playerCount }, (_, i) => ({
    name: `Player ${i + 1}`,
    cards: [],
    ...getPlayerValue(`Player ${i + 1}`),
  }));

  cardsRaw.forEach((card, index) => {
    const playerIndex = index % playerCount;
    if (players[playerIndex].cards.length < maxCardsPerPlayer) {
      players[playerIndex].cards.push(formatCard(card));
    }
  });

  const leftPlayers = players.filter((_, i) => i % 2 === 0);
  const rightPlayers = players.filter((_, i) => i % 2 !== 0);

  const patternNames = [
    "High Card",
    "Three of a Kind",
    "Full House",
    "Pair",
    "Straight",
    "Four of a Kind",
    "Two Pair",
    "Flush",
    "Straight Flush",
  ];

  const pattern = patternNames.map((name) => ({
    name,
    ...getPlayerValue(name),
  }));

  const itemsPerCol = Math.ceil(pattern.length / 3);
  const patternCols = [
    pattern.slice(0, itemsPerCol),
    pattern.slice(itemsPerCol, itemsPerCol * 2),
    pattern.slice(itemsPerCol * 2),
  ];

  const renderPlayerColumn = (playerList) => (
    <div className="column">
      {playerList.map((player, i) => (
        <div key={i}>
          <div
            className="player-row position-relative cursor-pointer"
            style={{ padding: "0px 10px" }}
            onClick={() => onSelect({ ...player, otype: "back" }, data)}
          >
            {player?.gstatus === "SUSPENDED" && (
              <BetLock content={<div className="lock-img" />} />
            )}
            <div className="player-info">
              <div className="player-name">{player.name}</div>
              <div className="cards">
                {player?.cards
                  ?.filter((item) => item?.length > 0)
                  .map((card, idx) => (
                    <span
                      className="card"
                      key={idx}
                      style={{
                        color: getCardColor(card),
                      }}
                    >
                      {card}
                    </span>
                  ))}
              </div>
            </div>
            <div className="common-casino-nation-detail">
              <div className="player-value">{player?.b ?? "-"}</div>
              {player?.profitLoss && (
                <span
                  className={`${
                    player?.profitLoss >= 0 ? "text-success" : "text-danger"
                  } market-book casino-nation-book `}
                >
                  {player?.profitLoss}
                </span>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderPatternColumn = (patternList) => (
    <div className="col-md-4 col-6">
      <div className="column">
        {patternList.map((pat, i) => (
          <React.Fragment key={i}>
            <div
              className="player-row position-relative cursor-pointer"
              style={{ padding: "0px 10px" }}
              onClick={() => onSelect({ ...pat, otype: "back" }, data)}
            >
              {pat?.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <div className="player-info">
                <div className="player-name">{pat.name}</div>
              </div>
              <div className="common-casino-nation-detail ">
                <div className="player-value">{pat.b ?? "-"}</div>
                {pat?.profitLoss && (
                  <span
                    className={`${
                      pat?.profitLoss >= 0 ? "text-success" : "text-danger"
                    } market-book casino-nation-book `}
                  >
                    {pat?.profitLoss}
                  </span>
                )}
              </div>
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  return (
    <div className="table-wrapper bg-table" style={{ marginTop: "5px" }}>
      <Tabs
        defaultActiveKey="hands"
        id="poker6-tabs"
        className="mb-1 nav nav-pills custom-nav-pills"
      >
        <Tab eventKey="hands" title="Hands">
          <div className="row row5">
            <div className="col-md-6">{renderPlayerColumn(leftPlayers)}</div>
            <div className="col-md-6">{renderPlayerColumn(rightPlayers)}</div>
          </div>
        </Tab>
        <Tab eventKey="pattern" title="Pattern">
          <div className="row row5">
            {patternCols.map((col, i) => renderPatternColumn(col))}
          </div>
        </Tab>
      </Tabs>
    </div>
  );
};

export default Poker6;
