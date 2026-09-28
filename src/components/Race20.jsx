import React from "react";
import "./Race20.css";
import { convertLabelToCode } from "@/libs/utils";
import BetLock from "./BetLock";

const Race20 = ({ data, onSelect, bookBet }) => {
  if (!data || !data.sub) return null;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const cards = data.sub.filter((item) => item.subtype === "race20");
  const fancyBets = data.sub.filter((item) => item.subtype === "race20fancy");

  const winWiths = fancyBets.filter((item) =>
    item.nat.toLowerCase().includes("win with")
  );

  const renderOddsBox = (b, l, gstatus, onSelect) => (
    <>
      <div
        className={`casino-odds-box back rounded-0 position-relative`}
        onClick={() => onSelect("back")}
      >
        {gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <span className="casino-odds"> {b}</span>
        <span className="casino-volume">10000</span>
      </div>
      <div
        className={`casino-odds-box lay rounded-0 position-relative`}
        onClick={() => onSelect("lay")}
      >
        {gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}

        <span className="casino-odds"> {l}</span>
        <span className="casino-volume">10000</span>
      </div>
    </>
  );

  return (
    <div className="race-20-main-container">
      <div className="com-casino-table-box ">
        {cards.map((card, i) => (
          <div key={i} className="casino-odd-box-container-race-20">
            <div className="text-center w-100">
              <img
                src={`/v91/static/front/img/cards/${convertLabelToCode(
                  card.nat
                )}.jpg`}
                className="cards-race"
                alt={convertLabelToCode(card.nat)}
              />
            </div>
            {card &&
              renderOddsBox(card.b, card.l, card.gstatus, (otype) =>
                onSelect({ ...card, otype: otype }, data)
              )}
            <div className="w-100 casino-nation-book text-center">
              <span
                className={`${
                  spotsData?.sdata?.find((data) => data?.sid === card?.sid)
                    ?.amount >= 0
                    ? "text-success"
                    : "text-danger"
                } market-book mx-auto`}
              >
                {
                  spotsData?.sdata?.find((data) => data?.sid === card?.sid)
                    ?.amount
                }
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="com-casino-table-box mt-3">
        <div className="casino-table-left-box">
          {fancyBets.slice(0, 2).map((item, index) => (
            <table
              key={index}
              className="casino-table-poison w-100 mb-2 border-0"
            >
              <thead>
                <tr>
                  <th className="text-start border-0 p-0 responsive-w-33"></th>
                  <th className="lay-header bg-transparent border-0 p-0 responsive-w-33">
                    <div style={{ marginBottom: "10px" }}>No</div>
                  </th>
                  <th className="back-header bg-transparent border-0 p-0 responsive-w-33">
                    <div style={{ marginBottom: "10px" }}>Yes</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-center p-0 border-0 responsive-w-33">
                    {item.nat}{" "}
                  </td>
                  <td className="lay-cell position-relative border-0 responsive-w-33 p-0">
                    <div
                      className="casino-odds-box-race-20"
                      onClick={() =>
                        onSelect(
                          {
                            ...item,
                            otype: "lay",
                            lbhav: item?.nat === "Total cards" ? 105 : 100,
                          },
                          data
                        )
                      }
                    >
                      {item?.gstatus === "SUSPENDED" && (
                        <BetLock content={<div className="lock-img" />} />
                      )}
                      <span className="casino-odds">{item.l}</span>
                      <span className="casino-volume text-center">
                        {item?.nat === "Total cards" ? "105" : "100"}
                      </span>
                    </div>
                  </td>
                  <td className="back-cell position-relative border-0 responsive-w-33 p-0">
                    <div
                      className="casino-odds-box-race-20"
                      onClick={() =>
                        onSelect(
                          {
                            ...item,
                            otype: "back",
                            bbhav: item?.nat === "Total cards" ? 90 : 100,
                          },
                          data
                        )
                      }
                    >
                      {item?.gstatus === "SUSPENDED" && (
                        <BetLock content={<div className="lock-img" />} />
                      )}
                      <span className="casino-odds">{item.b}</span>
                      <span className="casino-volume text-center">
                        {item?.nat === "Total cards" ? "90" : "100"}
                      </span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td className="border-0 responsive-w-33 p-0"></td>
                  <td colSpan={2} className="border-0 responsive-w-33 p-0">
                    <div className="casino-nation-book text-center">
                      <span
                        className={`${
                          spotsData?.sdata?.find(
                            (data) => data?.sid === item?.sid
                          )?.amount >= 0
                            ? "text-success"
                            : "text-danger"
                        } market-book mx-auto`}
                      >
                        {
                          spotsData?.sdata?.find(
                            (data) => data?.sid === item?.sid
                          )?.amount
                        }
                      </span>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          ))}
        </div>

        <div className="casino-table-right-box">
          {winWiths.map((item, index) => (
            <div className="casino-odd-box-container-win" key={index}>
              <div className="text-center">
                <b>{item.nat}</b>
              </div>
              <div className="d-flex gap-2">
                <div
                  className={`casino-odds-box back w-100 rounded-0 position-relative`}
                  onClick={() => onSelect({ ...item, otype: "back" }, data)}
                >
                  {item?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  {item.b}
                </div>
              </div>
              <div className="casino-nation-book ">
                <span
                  className={`${
                    spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                      ?.amount >= 0
                      ? "text-success"
                      : "text-danger"
                  } market-book `}
                >
                  {
                    spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                      ?.amount
                  }
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Race20;
