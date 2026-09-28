import React from "react";
import "./NoteNum.css";
import BetLock from "./BetLock";

const NoteNum = ({ data, onSelect, bookBet }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const cardImages = {
    A: "A",
    2: "2",
    3: "3",
    4: "4",
    5: "5",
    6: "6",
    7: "7",
    8: "8",
    9: "9",
    10: "10",
  };

  const getCardImageUrl = (card) =>
    `/v91/static/front/img/cards/single/${card}.jpg`;

  const getMainCardImage = (card) => `/v91/static/front/img/cards/${card}.png`;

  const renderCardRow = (
    title,
    cards,
    back,
    lay,
    status,
    onSelect,
    profitLoss
  ) => (
    <div className="casino-odd-box-container-not-num">
      <div className="casino-nation-name">
        <span className="me-2">
          <b>{title}</b>
        </span>
        {cards.map((card, i) => (
          <img key={i} src={getCardImageUrl(card)} alt={card} />
        ))}
      </div>
      {/* <div className="d-flex gap-2"> */}
      <div
        className="casino-odds-box back rounded-0 position-relative"
        onClick={() => onSelect("back")}
      >
        {status === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        {back}
      </div>
      <div
        className="casino-odds-box lay rounded-0 position-relative"
        onClick={() => onSelect("lay")}
      >
        {status === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        {lay}
      </div>
      {/* </div> */}
      <div className="casino-nation-book  market-nation-book text-center">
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

  const renderSuitBox = (
    title,
    title2,
    back,
    lay,
    status,
    onSelect,
    profitLoss
  ) => (
    <div className="casino-odd-box-container-not-num">
      <div className="casino-nation-name">
        <img src={`/v91/static/front/img/icons/${title}.png`} />
        <img src={`/v91/static/front/img/icons/${title2}.png`} />
      </div>
      {/* <div className="d-flex gap-2"> */}
      <div
        className="casino-odds-box back rounded-0 position-relative"
        onClick={() => onSelect("back")}
      >
        {status === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        {back}
      </div>
      <div
        className="casino-odds-box lay rounded-0 position-relative"
        onClick={() => onSelect("lay")}
      >
        {status === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        {lay}
      </div>
      {/* </div> */}
      <div className="casino-nation-book  market-nation-book text-center">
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

  const getSub = (subtype) => {
    const item = data?.sub?.find(
      (s) => s.subtype === subtype && s.visible === 1
    );
    const bets = (bookBet?.bets || []).filter((bet) => bet.sectionId == item?.sid);
    const profitLoss = bets.length > 0 ? bets.reduce((sum, bet) => sum + (bet.betType === "lay" ? -Number(bet.amount) : Number(bet.amount) * (parseFloat(bet.odds || bet.uRate || 0) - 1)), 0) : undefined;
    return { ...item, profitLoss };
  };

  const card2 = data?.sub?.find((s) => s.subtype === "card");

  return (
    <div className="note-number">
      {/* Row 1 */}
      <div className="com-casino-table-box ">
        <div className="casino-odd-box-container-box-not-num">
          {renderCardRow(
            `${getSub("odd")?.nat}`,
            ["A", "3", "5", "7", "9"],
            getSub("odd")?.b,
            getSub("odd")?.l,
            getSub("odd")?.gstatus,
            (otype) => onSelect({ ...getSub("odd"), otype }, data),
            getSub("odd")?.profitLoss
          )}
          {renderCardRow(
            `${getSub("even")?.nat}`,
            ["2", "4", "6", "8", "10"],
            getSub("even")?.b,
            getSub("even")?.l,
            getSub("even")?.gstatus,
            (otype) => onSelect({ ...getSub("even"), otype }, data),
            getSub("even")?.profitLoss
          )}
        </div>
        <div className="casino-odd-box-container-box-not-num">
          {renderSuitBox(
            "spade",
            "club",
            getSub("black")?.b,
            getSub("black")?.l,
            getSub("black")?.gstatus,
            (otype) => onSelect({ ...getSub("black"), otype }, data),
            getSub("black")?.profitLoss
          )}
          {renderSuitBox(
            "heart",
            "diamond",
            getSub("red")?.b,
            getSub("red")?.l,
            getSub("red")?.gstatus,
            (otype) => onSelect({ ...getSub("red"), otype }, data),
            getSub("red")?.profitLoss
          )}
        </div>

        <div className="casino-odd-box-container-box-not-num">
          {renderCardRow(
            `${getSub("low")?.nat}`,
            ["A", "2", "3", "4", "5"],
            getSub("low")?.b,
            getSub("low")?.l,
            getSub("low")?.gstatus,
            (otype) => onSelect({ ...getSub("low"), otype }, data),
            getSub("low")?.profitLoss
          )}
          {renderCardRow(
            `${getSub("high")?.nat}`,
            ["6", "7", "8", "9", "10"],
            getSub("high")?.b,
            getSub("high")?.l,
            getSub("high")?.gstatus,
            (otype) => onSelect({ ...getSub("high"), otype }, data),
            getSub("high")?.profitLoss
          )}
        </div>
      </div>

      {/* Row 3 */}
      <div className="com-casino-table-box mt-3">
        <div className="casino-table-left-box lock-top">
          <div className="not-num-baccarat">
            <div className="text-center casino-nation-name">
              <b>Baccarat 1 (1st, 2nd, 3rd card)</b>
            </div>
            <div
              className="casino-odds-box back w-100 rounded-0 position-relative text-center p-0"
              onClick={() =>
                onSelect({ ...getSub("bacc"), otype: "back" }, data)
              }
            >
              {getSub("bacc")?.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <div className="common-casino-nation-detail ">
                <span className="text-center mx-auto">
                  {" "}
                  {getSub("bacc")?.b}
                </span>
                <div className="casino-nation-book  market-nation-book text-center">
                  <span
                    className={`${
                      getSub("bacc")?.profitLoss >= 0
                        ? "text-success"
                        : "text-danger"
                    } market-book mx-auto`}
                  >
                    {getSub("bacc")?.profitLoss}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <div className="not-num-baccarat">
            <div className="text-center casino-nation-name">
              <b>Baccarat 2 (4th, 5th, 6th card)</b>
            </div>
            <div
              className="casino-odds-box back w-100 rounded-0 position-relative p-0"
              onClick={() =>
                onSelect(
                  {
                    ...data?.sub?.find((s) => s.nat === "Baccarat 2"),
                    otype: "back",
                  },
                  data
                )
              }
            >
              {data?.sub?.find((s) => s.nat === "Baccarat 2")?.gstatus ===
                "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}
              <div className="common-casino-nation-detail">
                <span className="text-center mx-auto">
                  {data?.sub?.find((s) => s.nat === "Baccarat 2")?.b}
                </span>
                <div className="casino-nation-book  market-nation-book text-center">
                  <span
                    className={`${
                      spotsData?.sdata?.find(
                        (item) =>
                          item?.sid ===
                          data?.sub?.find((s) => s.nat === "Baccarat 2")?.sid
                      )?.amount >= 0
                        ? "text-success"
                        : "text-danger"
                    } market-book mx-auto`}
                  >
                    {
                      spotsData?.sdata?.find(
                        (item) =>
                          item?.sid ===
                          data?.sub?.find((s) => s.nat === "Baccarat 2")?.sid
                      )?.amount
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="casino-table-right-box">
          {card2?.odds?.map((od, i) => {
            const label = od.nat.replace("Card ", "");
            const profitLoss = spotsData?.sdata?.find(
              (data) => data?.subId === od?.ssid && card2?.sid === data?.sid
            )?.amount;
            return (
              <div key={i} className="card-odd-box-ab ">
                <div className="casino-odds-note-num text-center">{od.b}</div>
                <div
                  className="position-relative cursor-pointer"
                  onClick={() =>
                    onSelect(
                      {
                        ...card2,
                        otype: "back",
                        nat: `${od?.nat}/${card2?.nat}`,
                        subId: od?.ssid,
                        b: od?.b,
                      },
                      data
                    )
                  }
                >
                  {card2?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <img src={getMainCardImage(label)} alt={label} />
                </div>
                <div className="casino-nation-book  market-nation-book text-center">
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
          })}
        </div>
      </div>
    </div>
  );
};

export default NoteNum;
