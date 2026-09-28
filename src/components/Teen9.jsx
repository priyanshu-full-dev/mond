import React from "react";
import "./Teen9.css";
import BetLock from "./BetLock";

const categories = [
  "Winner",
  "Pair",
  "Flush",
  "Straight",
  "Trio",
  "Straight Flush",
];

const labels = ["Tiger", "Lion", "Dragon"];

const Teen9 = ({ data, onSelect, bookBet }) => {
  const sub = data?.sub || [];
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  // Returns the odd object by name match
  const getOdd = (label, cat) =>
    sub?.find((item) => item.nat == `${label} ${cat}`);

  const renderRow = (cat) => (
    <tr key={cat}>
      <td className="text-start responsive-w-40">{cat}</td>
      {labels.map((label) => {
        const odd = getOdd(label, cat);
        const isSuspended = odd?.gstatus === "SUSPENDED";
        return (
          <td
            key={label}
            className="back-cell text-center position-relative responsive-w-20  p-0"
            onClick={() => onSelect({ ...odd, otype: "back" }, data)}
          >
            {isSuspended && <BetLock content={<div className="lock-img" />} />}
            <div className="common-casino-nation-detail ">
              <span className="text-center mx-auto">{odd?.b || 0}</span>

              {spotsData?.sdata?.find((data) => data?.sid === odd?.sid)
                ?.profit && (
                <span
                  className={`${
                    spotsData?.sdata?.find((data) => data?.sid === odd?.sid)
                      ?.profit >= 0
                      ? "text-success"
                      : "text-danger"
                  } market-book casino-nation-book  mx-auto`}
                >
                  {
                    spotsData?.sdata?.find((data) => data?.sid === odd?.sid)
                      ?.profit
                  }
                </span>
              )}
            </div>
          </td>
        );
      })}
    </tr>
  );

  return (
    <div className="casino-wrapper p-0" style={{ marginTop: "5px" }}>
      <table className="casino-table-poison w-100 common-table-padding bg-table-row">
        <thead>
          <tr>
            <th className="responsive-w-40"></th>
            {labels.map((label) => (
              <th key={label} className="back-header responsive-w-20">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{categories.map(renderRow)}</tbody>
      </table>
    </div>
  );
};

export default Teen9;
