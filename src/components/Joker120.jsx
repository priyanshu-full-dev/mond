import React, { useEffect, useState } from "react";
import "./Joker120.css";
import BetLock from "./BetLock";

const Joker120 = ({ data, onSelect, bookBet, gameEtId }) => {
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const cardImages = Array.from({ length: 13 }, (_, i) => {
    return `/v91/static/front/img/joker1/${i + 1}.png`;
  });

  const selectedCards = data?.card?.split(",")?.every((item) => item === "1");
  const [selected, setSelected] = useState(null);
  useEffect(() => {
    if (!selectedCards) {
      setSelected(null);
    }
  }, [data?.card]);

  const selectedJoker = bookBet?.bets?.find(
    (item) => item?.selected?.length > 0
  );
  return (
    <div className="casino-table" style={{ marginTop: "5px" }}>
      <div className="casino-table-box">
        {/* Joker selection box */}
        {selectedJoker?.selected
          ? false
          : selectedCards && (
              <div className="joker1-box w-100 mb-2">
                <div className="joker1-other-cards">
                  <h4>Select your Joker</h4>
                  <div>
                    {cardImages.map((src, index) => (
                      <img
                        key={index}
                        src={src}
                        className={
                          selected?.value === index + 1 ? "select" : ""
                        }
                        alt={`card-${index + 1}`}
                        onClick={() =>
                          setSelected({
                            value: index + 1,
                            image: src,
                            clear: () => setSelected(null),
                          })
                        }
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
        <div className="d-md-flex  gap-2 ">
          {data?.sub?.map((player, index) => (
            <table
              className="casino-table-poison w-100 common-table-padding "
              key={index}
            >
              <tbody>
                <tr>
                  <td className=" responsive-w-60">
                    <div className="common-casino-nation-detail ">
                      <span className="white-space-nowrap">{player.nat}</span>
                      {spotsData?.sdata?.find((data, i) =>
                        gameEtId === "joker1"
                          ? i === index
                          : data?.sid === player?.sid
                      ) && (
                        <div className="casino-nation-book  market-nation-book w-auto">
                          <span
                            className={`${
                              spotsData?.sdata?.find((data, i) =>
                                gameEtId === "joker1"
                                  ? i === index
                                  : data?.sid === player?.sid
                              )?.amount >= 0
                                ? "text-success"
                                : "text-danger"
                            } market-book `}
                          >
                            {
                              spotsData?.sdata?.find((data, i) =>
                                gameEtId === "joker1"
                                  ? i === index
                                  : data?.sid === player?.sid
                              )?.amount
                            }
                          </span>
                        </div>
                      )}
                    </div>
                  </td>

                  <td
                    className="back-cell position-relative responsive-w-20"
                    onClick={async () => {
                      let select = selected;
                      if (selectedJoker?.selected) {
                        select = {
                          value: Number(selectedJoker?.selected),
                          image: `/v91/static/front/img/joker1/${selectedJoker?.selected}.png`,
                          clear: () => setSelected(null),
                        };
                        setSelected(select);
                      }
                      await onSelect(player, data, null, select);
                    }}
                  >
                    {player.gstatus === "SUSPENDED" && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    {player.b || "0"}
                  </td>
                  <td
                    className="lay-cell position-relative responsive-w-20"
                    onClick={async () => {
                      let select = selected;
                      if (selectedJoker?.selected) {
                        select = {
                          value: Number(selectedJoker?.selected),
                          image: `/v91/static/front/img/joker1/${selectedJoker?.selected}.png`,
                          clear: () => setSelected(null),
                        };
                        setSelected(select);
                      }
                      await onSelect(
                        { ...player, otype: "lay" },
                        data,
                        null,
                        select
                      );
                    }}
                  >
                    {player.gstatus === "SUSPENDED" && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    {player.l || "0"}
                  </td>
                </tr>
              </tbody>
            </table>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Joker120;
