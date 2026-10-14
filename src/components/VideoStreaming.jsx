import React, { useEffect, useMemo, useState } from "react";
import "./VideoStreaming.css";
import Flip from "./CountdownTimer";
import {
  casinoLeftResultComponentMap,
  casinoResultComponentMap,
} from "@/libs/casinoResultComponentMap";
const VideoStreaming = ({
  url,
  count,
  isTimer,
  resultScore = null,
  cards = [],
  hideLeftSection = false,
  gameEtId,
  leftCard = [],
  bookBet,
  roundId = false,
  isInactive = false,
}) => {
  const GameResultConfig = casinoResultComponentMap?.[gameEtId];
  const GameLeftResultConfig = casinoLeftResultComponentMap?.[gameEtId];
  const findSportExp = bookBet?.spotsData?.find(
    (item) => item?.mid === roundId,
  );


  

  return (
    <div
      className={`casino-video ${
        ["roulette12", "roulette13", "roulette11", "ourroullete"].includes(
          gameEtId,
        )
          ? "roulette-responsive-full"
          : ""
      }`}
    >
      {resultScore && GameResultConfig ? (
        <GameResultConfig.component resultScore={resultScore} />
      ) : null}
      {!hideLeftSection && (
        <div className="casino-video-cards">
          {GameLeftResultConfig ? (
            <GameLeftResultConfig.component
              cards={cards}
              gameType={gameEtId}
              leftCard={leftCard}
              bookBet={bookBet}
              {...GameLeftResultConfig?.extraProps}
            />
          ) : null}
        </div>
      )}
      <div className={hideLeftSection ? "" : "video-box-container"}>
        {/* <div className="casino-video-box">
          {!isInactive && url ? (
            <iframe
              src={`https://casino.diamondcricketid.com/swiftdizire/?id=${gameEtId}`}
              allowFullScreen
              style={{ width: "100%", height: "100%" }}
            ></iframe>
          ) : null}
        </div> */}

           <div className="casino-video-box">

            <iframe
              src={`https://casino.diamondcricketid.com/swiftdizire/?id=${gameEtId}`}
              allowFullScreen
              style={{ width: "100%", height: "100%" }}
            ></iframe>

        </div>
      </div>

      {isTimer && (
        <h1 className="timer" style={{ fontWeight: 700 }}>
          <Flip value={count} countdownSeconds={count} />
        </h1>
      )}

      {gameEtId === "cmatch20" &&
        bookBet?.bets?.length > 0 &&
        findSportExp?.sdata?.length > 0 && (
          <div className="cricket20books">
            {findSportExp?.sdata?.map((item, index) => (
              <div key={index}>
                {item?.sid} -&gt;
                <span
                  className={`${
                    item?.amount > 0 ? "text-success" : "text-danger"
                  }`}
                >
                  {item?.amount}
                </span>
              </div>
            ))}
          </div>
        )}
    </div>
  );
};

export default VideoStreaming;
