import React from "react";
import "./Lucky5.css";
import BetLock from "./BetLock";

const Dum10 = ({ data, onSelect, bookBet }) => {
  if (!data || !data.sub) return null;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const matchBets = data.sub.find((item) => item.etype === "match");
  const fancyBets = data.sub.filter((item) => item.etype === "fancy");

  const getFancyByLabel = (label) =>
    fancyBets.find((item) => item.nat === label);

  const renderOddsBox = (bet) => (
    <div>
      <div
        className="casino-odds-box back casino-odds-box-theme position-relative"
        onClick={() => onSelect({ ...bet, otype: "back" })}
      >
        {bet?.gstatus === "SUSPENDED" && (
          <BetLock content={<div className="lock-img" />} />
        )}
        <span className="casino-odds">{bet?.nat}</span>
      </div>
      <div className="casino-nation-book  text-center">
        <span
          className={`${
            spotsData?.sdata?.find((data) => data?.sid === bet?.sid)?.amount >=
            0
              ? "text-success"
              : "text-danger"
          } market-book `}
        >
          {spotsData?.sdata?.find((data) => data?.sid === bet?.sid)?.amount}
        </span>
      </div>
    </div>
  );

  return (
    <div
      className="casino-table-box-dum-10-main bg-table"
      style={{ marginTop: "5px" }}
    >
      {/* Match Table */}
      <div className="casino-table-box-dum-10">
        <table className="casino-table-poison w-100 common-table-padding ">
          <tbody>
            <tr>
              <td className="text-start responsive-w-60"></td>
              <td className="back-cell responsive-w-20 cus-td">Back</td>
              <td className="lay-cell responsive-w-20 cus-td">Lay</td>
            </tr>
            {/* {matchBets.map((item, index) => ( */}
            <tr>
              <td className="text-start responsive-w-60">
                {" "}
                <div className="common-casino-nation-detail ">
                  <span> {matchBets?.nat}</span>

                  {spotsData?.sdata?.find(
                    (data) => data?.sid === matchBets?.sid
                  ) && (
                    <div className="casino-nation-book ">
                      <span
                        className={`${
                          spotsData?.sdata?.find(
                            (data) => data?.sid === matchBets?.sid
                          )?.amount >= 0
                            ? "text-success"
                            : "text-danger"
                        } market-book `}
                      >
                        {
                          spotsData?.sdata?.find(
                            (data) => data?.sid === matchBets?.sid
                          )?.amount
                        }
                      </span>
                    </div>
                  )}
                </div>
              </td>
              <td
                className="back-cell position-relative responsive-w-20 cus-td"
                onClick={() => onSelect({ ...matchBets, otype: "back" })}
              >
                {matchBets?.b}

                {matchBets?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
              </td>
              <td
                className="lay-cell position-relative responsive-w-20 cus-td"
                onClick={() => onSelect({ ...matchBets, otype: "lay" })}
              >
                {matchBets?.l}
                {matchBets?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
              </td>
            </tr>
            {/* ))} */}
          </tbody>
        </table>
      </div>

      {/* Fancy Odds Section */}
      <div className="casino-table-box mt-3">
        {/* Even / Odd */}
        <div className="casino-table-left-box p-1 pb-0">
          {["Even", "Odd"].map((label, index) => {
            const bet = getFancyByLabel(label);
            return (
              <div key={index} className="lucky7odds w-100 me-0">
                <div className="casino-odds text-center">{bet?.b}</div>
                {renderOddsBox(bet)}
              </div>
            );
          })}
        </div>

        {/* Red / Black */}
        <div className="casino-table-left-box p-1 pb-0">
          {[
            { label: "Red", symbol: "{ [" },
            { label: "Black", symbol: "} ]" },
          ].map((item, index) => {
            const bet = getFancyByLabel(item.label);
            return (
              <>
                <div key={index} className="lucky7odds w-100 me-0">
                  <div className="casino-odds text-center">{bet?.b}</div>
                  <div
                    className="casino-odds-box back casino-odds-box-theme position-relative"
                    onClick={() => onSelect({ ...bet, otype: "back" })}
                  >
                    {bet?.gstatus === "SUSPENDED" && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    <span className="casino-odds">
                      <span className="card-icon">
                        <span
                          className={
                            item.label === "Red" ? "card-red" : "card-black"
                          }
                        >
                          {item.symbol}
                        </span>
                      </span>
                    </span>
                  </div>
                  <div className="casino-nation-book  text-center">
                    <span
                      className={`${
                        spotsData?.sdata?.find((data) => data?.sid === bet?.sid)
                          ?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book `}
                    >
                      {
                        spotsData?.sdata?.find((data) => data?.sid === bet?.sid)
                          ?.amount
                      }
                    </span>
                  </div>
                </div>
              </>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Dum10;
