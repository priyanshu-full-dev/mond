import React from "react";
import "./Teen.css";
import BetLock from "./BetLock"; // Optional if you want to show lock

const Poker = ({ data, onSelect, bookBet }) => {
  if (!data || !data?.sub) return null;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);

  const getSub = (nat) => data?.sub?.find((s) => s.nat === nat);

  const playerA = getSub("Player A");
  const playerB = getSub("Player B");

  // const playerA2Card = getSub("Player A 2 card Bonus");
  // const playerA7Card = getSub("Player A 7 card bonus");
  // const playerB2Card = getSub("Player B 2 card Bonus");
  // const playerB7Card = getSub("Player B 7 card bonus");

  return (
    <div className="bg-table-row" style={{ marginTop: "5px" }}>
      <div className="com-casino-table-box ">
        {/* Player A Section */}
        <div className="com-casino-table-child-box">
          <table className="casino-table-poison w-100 common-table-padding ">
            <tbody>
              <tr>
                <td className="text-start responsive-w-60">
                  <div className="common-casino-nation-detail ">
                    <span className="white-space-nowrap">Player A</span>

                    {spotsData?.sdata?.find(
                      (data) => data?.sid === playerA?.sid
                    )?.amount && (
                      <span
                        className={`${
                          spotsData?.sdata?.find(
                            (data) => data?.sid === playerA?.sid
                          )?.amount >= 0
                            ? "text-success"
                            : "text-danger"
                        } market-book casino-nation-book   w-auto`}
                      >
                        {
                          spotsData?.sdata?.find(
                            (data) => data?.sid === playerA?.sid
                          )?.amount
                        }
                      </span>
                    )}
                  </div>
                </td>
                <td
                  className="back-cell position-relative responsive-w-20"
                  onClick={() => onSelect({ ...playerA, otype: "back" }, data)}
                >
                  {playerA?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  {playerA?.b ?? 0}
                </td>
                <td
                  className="lay-cell position-relative responsive-w-20"
                  onClick={() => onSelect({ ...playerA, otype: "lay" }, data)}
                >
                  {playerA?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  {playerA?.l ?? 0}
                </td>
              </tr>
            </tbody>
          </table>
          <div className="com-casino-table-box pe-0 d-none d-md-flex lock-top">
            {/* <div
              className="com-casino-table-child-box "
              style={{ width: "49%", paddingTop: "10px" }}
            >
              <div
                className="text-center blue position-relative"
                onClick={() =>
                  onSelect({ ...playerA2Card, otype: "back" }, data)
                }
              >
                {playerA2Card?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <b className="mx-auto">2 Cards Bonus</b>

                  {spotsData?.sdata?.find(
                    (data) => data?.sid === playerA2Card?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerA2Card?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book   mx-auto`}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerA2Card?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </div>
            </div> */}
            {/* <div
              className="com-casino-table-child-box "
              style={{ width: "49%", paddingTop: "10px" }}
            >
              <div
                className="text-center blue position-relative"
                onClick={() =>
                  onSelect({ ...playerA7Card, otype: "back" }, data)
                }
              >
                {playerA7Card?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <b className="mx-auto">7 Cards Bonus</b>

                  {spotsData?.sdata?.find(
                    (data) => data?.sid === playerA7Card?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerA7Card?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book  mx-auto`}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerA7Card?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </div>
            </div> */}
          </div>
        </div>

        {/* Player B Section */}
        <div className="com-casino-table-child-box ">
          <table className="casino-table-poison w-100 common-table-padding ">
            <tbody>
              <tr>
                <td className="text-start responsive-w-60">
                  <div className="common-casino-nation-detail ">
                    <span className="white-space-nowrap">Player B</span>
                    {spotsData?.sdata?.find(
                      (data) => data?.sid === playerB?.sid
                    )?.amount && (
                      <span
                        className={`${
                          spotsData?.sdata?.find(
                            (data) => data?.sid === playerB?.sid
                          )?.amount >= 0
                            ? "text-success"
                            : "text-danger"
                        } market-book casino-nation-book  w-auto`}
                      >
                        {
                          spotsData?.sdata?.find(
                            (data) => data?.sid === playerB?.sid
                          )?.amount
                        }
                      </span>
                    )}
                  </div>
                </td>
                <td
                  className="back-cell position-relative responsive-w-20"
                  onClick={() => onSelect({ ...playerB, otype: "back" }, data)}
                >
                  {playerB?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  {playerB?.b ?? 0}
                </td>
                <td
                  className="lay-cell position-relative responsive-w-20"
                  onClick={() => onSelect({ ...playerB, otype: "lay" }, data)}
                >
                  {playerB?.gstatus === "SUSPENDED" && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  {playerB?.l ?? 0}
                </td>
              </tr>
            </tbody>
          </table>
          {/* <div className="com-casino-table-box pe-0 d-none d-md-flex lock-top">
            <div
              className="com-casino-table-child-box "
              style={{ width: "49%", paddingTop: "10px" }}
            >
              <div
                className=" text-center blue position-relative"
                onClick={() =>
                  onSelect({ ...playerB2Card, otype: "back" }, data)
                }
              >
                {playerB2Card?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <b className="mx-auto">2 Cards Bonus</b>
                  {spotsData?.sdata?.find(
                    (data) => data?.sid === playerB2Card?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerB2Card?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book  mx-auto`}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerB2Card?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div
              className="com-casino-table-child-box "
              style={{ width: "49%", paddingTop: "10px" }}
            >
              <div
                className=" text-center blue position-relative"
                onClick={() =>
                  onSelect({ ...playerB7Card, otype: "back" }, data)
                }
              >
                {playerB7Card?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <b className="mx-auto">7 Cards Bonus</b>
                  {spotsData?.sdata?.find(
                    (data) => data?.sid === playerB7Card?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerB7Card?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book  mx-auto`}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerB7Card?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div> */}
        </div>
        {/* <div className="w-100">
          <div
            className="com-casino-table-box pe-0 d-flex d-md-none"
            style={{ paddingTop: "10px" }}
          >
            <div class="w-100  mobile-nation-name">Player A</div>
            <div
              className="com-casino-table-child-box "
              style={{ width: "49%" }}
            >
              <div
                className="text-center blue position-relative"
                onClick={() =>
                  onSelect({ ...playerA2Card, otype: "back" }, data)
                }
              >
                {playerA2Card?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <b className="mx-auto">2 Cards Bonus</b>

                  {spotsData?.sdata?.find(
                    (data) => data?.sid === playerA2Card?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerA2Card?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book   mx-auto`}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerA2Card?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div
              className="com-casino-table-child-box "
              style={{ width: "49%" }}
            >
              <div
                className="text-center blue position-relative"
                onClick={() =>
                  onSelect({ ...playerA7Card, otype: "back" }, data)
                }
              >
                {playerA7Card?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <b className="mx-auto">7 Cards Bonus</b>

                  {spotsData?.sdata?.find(
                    (data) => data?.sid === playerA7Card?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerA7Card?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book  mx-auto`}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerA7Card?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
          <div
            className="com-casino-table-box pe-0 d-flex d-md-none"
            style={{ paddingTop: "10px" }}
          >
            <div class="w-100 mobile-nation-name">Player B</div>
            <div
              className="com-casino-table-child-box "
              style={{ width: "49%" }}
            >
              <div
                className=" text-center blue position-relative"
                onClick={() =>
                  onSelect({ ...playerB2Card, otype: "back" }, data)
                }
              >
                {playerB2Card?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <b className="mx-auto">2 Cards Bonus</b>
                  {spotsData?.sdata?.find(
                    (data) => data?.sid === playerB2Card?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerB2Card?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book  mx-auto`}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerB2Card?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </div>
            </div>
            <div
              className="com-casino-table-child-box "
              style={{ width: "49%" }}
            >
              <div
                className=" text-center blue position-relative"
                onClick={() =>
                  onSelect({ ...playerB7Card, otype: "back" }, data)
                }
              >
                {playerB7Card?.gstatus === "SUSPENDED" && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div className="common-casino-nation-detail ">
                  <b className="mx-auto">7 Cards Bonus</b>
                  {spotsData?.sdata?.find(
                    (data) => data?.sid === playerB7Card?.sid
                  )?.amount && (
                    <span
                      className={`${
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerB7Card?.sid
                        )?.amount >= 0
                          ? "text-success"
                          : "text-danger"
                      } market-book casino-nation-book  mx-auto`}
                    >
                      {
                        spotsData?.sdata?.find(
                          (data) => data?.sid === playerB7Card?.sid
                        )?.amount
                      }
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default Poker;
