import React from "react";
import "./Sicbo.css";
import BetLock from "./BetLock";

const Sicbo = ({ data, onSelect, bookBet }) => {
  const sub = data?.sub;

  const getItem = (nat) =>
    sub?.find((s) => s?.nat?.toLowerCase() === nat?.toLowerCase());

  const getOdds = (nat) => {
    const item = getItem(nat);
    return item?.b ? `${item.b}:1` : "";
  };

  const isSuspended = (nat) => getItem(nat)?.gstatus === "SUSPENDED";

  const renderClassName = (nat, extra = "") =>
    `sicbo-square-box position-relative ${extra}`.trim();

  return (
    <div className="bg-table" style={{ marginTop: "5px" }}>
      {/* Desktop view */}
      <div className="d-none d-xl-block">
        <div className="sicbo-top">
          <div className="sicbo-top-box sicbo-title-box">
            1:1 Lose to Any Triple
          </div>
          <div className="sicbo-top-box sicbo-title-box">
            {getOdds("Any Triple")}
          </div>
          <div className="sicbo-top-box sicbo-title-box">
            1:1 Lose to Any Triple
          </div>
        </div>

        <div className="sicbo-middle">
          <div
            className={`sicbo-middle-small ${renderClassName("Small")}`}
            onClick={() =>
              onSelect({ ...getItem("Small"), otype: "back" }, data)
            }
          >
            {isSuspended("Small") && (
              <BetLock content={<div className="lock-img" />} />
            )}
            <div>Small</div>
            <div className="sicbo-box-value">4-10</div>
          </div>

          <div className="sicbo-middle-midle">
            <div className="sicbo-middle-top-row">
              {[
                "ODD",
                "Total 4",
                "Total 5",
                "Total 6",
                "Total 7",
                "Total 8",
                "Total 9",
                "Total 10",
                "Any Triple",
                "Total 11",
                "Total 12",
                "Total 13",
                "Total 14",
                "Total 15",
                "Total 16",
                "Total 17",
                "Even",
              ].map((nat, i) => (
                <div
                  key={i}
                  className={renderClassName(nat, "sicbo-middle-top-box")}
                  onClick={() =>
                    onSelect({ ...getItem(nat), otype: "back" }, data)
                  }
                >
                  {isSuspended(nat) && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <div>{nat?.replace("Total", "")}</div>
                  {getOdds(nat) && (
                    <div className="sicbo-box-value">{getOdds(nat)}</div>
                  )}
                </div>
              ))}
            </div>

            <div className="sicbo-middle-middle-row">
              {/* Single Dice Section */}
              <div className="sicbo-cube-box-container">
                <div className="sicbo-top-box sicbo-title-box">
                  <span>1:1 on Single</span>
                  <span>2:1 on Double</span>
                  <span>3:1 on Triple</span>
                </div>
                <div className="sicbo-cube-box-group">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className={renderClassName(
                        `Single ${i}`,
                        "sicbo-cube-box sicbo-cube-single"
                      )}
                      onClick={() =>
                        onSelect(
                          { ...getItem(`Single ${i}`), otype: "back" },
                          data
                        )
                      }
                    >
                      {isSuspended(`Single ${i}`) && (
                        <BetLock content={<div className="lock-img" />} />
                      )}
                      <img
                        src={`/v91/static/front/img/dice${i}.png`}
                        alt={`Dice ${i}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Double Dice Section */}
              <div className="sicbo-cube-box-container">
                <div className="sicbo-top-box sicbo-title-box">
                  {getItem(`Double 1`)?.b}:1 Double
                </div>
                <div className="sicbo-cube-box-group">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className={renderClassName(
                        `Double ${i}`,
                        "sicbo-cube-box sicbo-cube-double"
                      )}
                      onClick={() =>
                        onSelect(
                          { ...getItem(`Double ${i}`), otype: "back" },
                          data
                        )
                      }
                    >
                      {isSuspended(`Double ${i}`) && (
                        <BetLock content={<div className="lock-img" />} />
                      )}
                      <img
                        src={`/v91/static/front/img/dice${i}.png`}
                        alt={`Dice ${i}`}
                      />
                      <img
                        src={`/v91/static/front/img/dice${i}.png`}
                        alt={`Dice ${i}`}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Triple Dice Section */}
              <div className="sicbo-cube-box-container">
                <div className="sicbo-top-box sicbo-title-box">
                  {getItem(`Triple 1`)?.b}:1 Each Triple
                </div>
                <div className="sicbo-cube-box-group">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className={renderClassName(
                        `Triple ${i}`,
                        "sicbo-cube-box sicbo-cube-tripple"
                      )}
                      onClick={() =>
                        onSelect(
                          { ...getItem(`Triple ${i}`), otype: "back" },
                          data
                        )
                      }
                    >
                      {isSuspended(`Triple ${i}`) && (
                        <BetLock content={<div className="lock-img" />} />
                      )}
                      <img
                        src={`/v91/static/front/img/dice${i}.png`}
                        alt={`Dice ${i}`}
                      />
                      <img
                        src={`/v91/static/front/img/dice${i}.png`}
                        alt={`Dice ${i}`}
                      />
                      <img
                        src={`/v91/static/front/img/dice${i}.png`}
                        alt={`Dice ${i}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div
            className={`sicbo-middle-big ${renderClassName("Big")}`}
            onClick={() => onSelect({ ...getItem("Big"), otype: "back" }, data)}
          >
            {isSuspended("Big") && (
              <BetLock content={<div className="lock-img" />} />
            )}
            <div>Big</div>
            <div className="sicbo-box-value">11-17</div>
          </div>
        </div>

        <div className="sicbo-bottom">
          <div className="sicbo-cube-box-container">
            <div className="sicbo-top-box sicbo-title-box">
              {getItem(`Combination 1 and 2`)?.b}:1 Two Dice
            </div>
            <div className="sicbo-cube-box-group">
              {(() => {
                const combinations = [];
                for (let i = 1; i <= 5; i++) {
                  for (let j = i + 1; j <= 6; j++) {
                    combinations.push([i, j]);
                  }
                }
                return combinations.map(([i, j], index) => {
                  const nat = `Combination ${i} and ${j}`;
                  return (
                    <div
                      key={index}
                      className={renderClassName(
                        nat,
                        "sicbo-cube-box sicbo-cube-combination"
                      )}
                      onClick={() =>
                        onSelect({ ...getItem(nat), otype: "back" }, data)
                      }
                    >
                      {isSuspended(nat) && (
                        <BetLock content={<div className="lock-img" />} />
                      )}
                      <img
                        src={`/v91/static/front/img/dice${i}.png`}
                        alt={`Dice ${i}`}
                      />
                      <img
                        src={`/v91/static/front/img/dice${j}.png`}
                        alt={`Dice ${j}`}
                      />
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        </div>
      </div>
      {/* Mobile view */}
      <div className="d-xl-none w-100">
        <div className="sicbo-top">
          {/* First Container */}
          <div className="sicbo-cube-box-container">
            <div className="sicbo-top-box sicbo-title-box">
              1:1 Lose to Any Triple
            </div>
            <div className="sicbo-cube-box-group">
              <div
                className="sicbo-middle-top-box sicbo-square-box sicbo-middle-top-box-odd position-relative"
                onClick={() =>
                  onSelect({ ...getItem("Small"), otype: "back" }, data)
                }
              >
                {isSuspended("Small") && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div>Small</div>
                <div className="sicbo-box-value">4-10</div>
              </div>
              <div
                className="sicbo-middle-top-box sicbo-square-box sicbo-middle-top-box-odd position-relative"
                onClick={() =>
                  onSelect({ ...getItem("ODD"), otype: "back" }, data)
                }
              >
                {isSuspended("ODD") && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div>ODD</div>
                <div className="sicbo-box-value">1:1</div>
              </div>
            </div>
          </div>

          {/* Second Container */}
          <div className="sicbo-cube-box-container">
            <div className="sicbo-top-box sicbo-title-box">30:1</div>
            <div className="sicbo-cube-box-group">
              <div
                className="sicbo-middle-top-box sicbo-square-box sicbo-middle-top-box-odd position-relative"
                onClick={() =>
                  onSelect({ ...getItem("Any Triple"), otype: "back" }, data)
                }
              >
                {isSuspended("Any Triple") && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div>Any Triple</div>
              </div>
            </div>
          </div>

          {/* Third Container */}
          <div className="sicbo-cube-box-container">
            <div className="sicbo-top-box sicbo-title-box">
              1:1 Lose to Any Triple
            </div>
            <div className="sicbo-cube-box-group">
              <div
                className="sicbo-middle-top-box sicbo-square-box sicbo-middle-top-box-odd position-relative"
                onClick={() =>
                  onSelect({ ...getItem("Even"), otype: "back" }, data)
                }
              >
                {isSuspended("Even") && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div>Even</div>
                <div className="sicbo-box-value">1:1</div>
              </div>
              <div
                className="sicbo-middle-top-box sicbo-square-box sicbo-middle-top-box-odd position-relative"
                onClick={() =>
                  onSelect({ ...getItem("Big"), otype: "back" }, data)
                }
              >
                {isSuspended("Big") && (
                  <BetLock content={<div className="lock-img" />} />
                )}
                <div>Big</div>
                <div className="sicbo-box-value">11:17</div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section */}
        <div className="sicbo-middle">
          <div className="sicbo-middle-left">
            {/* Doubles */}
            <div className="sicbo-cube-box-container">
              <div className="sicbo-top-box sicbo-title-box">
                8:1 Each Double
              </div>
              <div className="sicbo-cube-box-group">
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <div
                    key={num}
                    className="sicbo-cube-box sicbo-square-box sicbo-cube-double position-relative"
                    onClick={() =>
                      onSelect(
                        { ...getItem(`Double ${num}`), otype: "back" },
                        data
                      )
                    }
                  >
                    {isSuspended(`Double ${num}`) && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    <img
                      src={`/v91/static/front/img/dice${num}.png`}
                      alt={`Dice ${num}`}
                      width={40}
                      height={40}
                    />
                    <img
                      src={`/v91/static/front/img/dice${num}.png`}
                      alt={`Dice ${num}`}
                      width={40}
                      height={40}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Triples */}
            <div className="sicbo-cube-box-container">
              <div className="sicbo-top-box sicbo-title-box">
                150:1 Each Tripple
              </div>
              <div className="sicbo-cube-box-group">
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <div
                    key={num}
                    className="sicbo-cube-box sicbo-square-box sicbo-cube-tripple position-relative"
                    onClick={() =>
                      onSelect(
                        { ...getItem(`Triple ${num}`), otype: "back" },
                        data
                      )
                    }
                  >
                    {isSuspended(`Triple ${num}`) && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    {[1, 2, 3].map((i) => (
                      <img
                        key={i}
                        src={`/v91/static/front/img/dice${num}.png`}
                        alt={`Dice ${num}`}
                        width={40}
                        height={40}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Numbers */}
          <div className="sicbo-middle-right">
            <div className="sicbo-middle-top-row">
              {[
                { num: 4, rate: "50:1" },
                { num: 5, rate: "20:1" },
                { num: 6, rate: "15:1" },
                { num: 7, rate: "12:1" },
                { num: 8, rate: "8:1" },
                { num: 9, rate: "6:1" },
                { num: 10, rate: "6:1" },
                { num: 11, rate: "6:1" },
                { num: 12, rate: "6:1" },
                { num: 13, rate: "8:1" },
                { num: 14, rate: "12:1" },
                { num: 15, rate: "15:1" },
                { num: 16, rate: "20:1" },
                { num: 17, rate: "50:1" },
              ].map((item) => (
                <div
                  key={item.num}
                  className="sicbo-middle-top-box sicbo-square-box position-relative"
                  onClick={() =>
                    onSelect(
                      { ...getItem(`Total ${item.num}`), otype: "back" },
                      data
                    )
                  }
                >
                  {isSuspended(`Total ${item.num}`) && (
                    <BetLock content={<div className="lock-img" />} />
                  )}
                  <div>{item.num}</div>
                  <div className="sicbo-box-value">{item.rate}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="sicbo-bottom w-100">
            <div className="sicbo-cube-box-container mx-auto">
              <div className="sicbo-top-box sicbo-title-box">5:1 Two Dice</div>
              <div className="sicbo-cube-box-group">
                {[
                  [1, 2],
                  [1, 3],
                  [1, 4],
                  [1, 5],
                  [1, 6],
                  [2, 3],
                  [2, 4],
                  [2, 5],
                  [2, 6],
                  [3, 4],
                  [3, 5],
                  [3, 6],
                  [4, 5],
                  [4, 6],
                  [5, 6],
                ].map(([a, b], idx) => (
                  <div
                    key={idx}
                    className="sicbo-cube-box sicbo-square-box sicbo-cube-combination position-relative"
                    onClick={() =>
                      onSelect(
                        {
                          ...getItem(`Combination ${a} and ${b}`),
                          otype: "back",
                        },
                        data
                      )
                    }
                  >
                    {isSuspended(`Combination ${a} and ${b}`) && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    <img
                      src={`/v91/static/front/img/dice${a}.png`}
                      alt={`Dice ${a}`}
                      width={40}
                      height={40}
                    />
                    <img
                      src={`/v91/static/front/img/dice${b}.png`}
                      alt={`Dice ${b}`}
                      width={40}
                      height={40}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Singles */}
          <div className="sicbo-middle-middle-row">
            <div className="sicbo-cube-box-container">
              <div className="sicbo-top-box sicbo-title-box">
                <span>1:1 on Single</span>
                <span>2:1 on Double</span>
                <span>3:1 on Triple</span>
              </div>
              <div className="sicbo-cube-box-group">
                {[1, 2, 3, 4, 5, 6].map((num) => (
                  <div
                    key={num}
                    className="sicbo-cube-box sicbo-square-box sicbo-cube-single position-relative"
                    onClick={() =>
                      onSelect(
                        { ...getItem(`Single ${num}`), otype: "back" },
                        data
                      )
                    }
                  >
                    {isSuspended(`Single ${num}`) && (
                      <BetLock content={<div className="lock-img" />} />
                    )}
                    <img
                      src={`/v91/static/front/img/dice${num}.png`}
                      alt={`Dice ${num}`}
                      width={40}
                      height={40}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section (Two Dice + Singles) */}
      </div>
    </div>
  );
};

export default Sicbo;
