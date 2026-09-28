import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Roulette.css";
import BetLock from "./BetLock";
import CommonModal from "./CommonModal";
import StatisticsBox from "./StatisticsBox";
import CommonTable from "./CommonTable";

const redNumbers = [
  1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36,
];
const rows = {
  138: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30, 33, 36],
  137: [2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35],
  136: [1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34],
};
const getColor = (num) => {
  if (num === 0) return "green";
  return redNumbers.includes(num) ? "red" : "black";
};

const RouletteChip = ({ stake = 0, setStake, amount, isSelect = false }) => {
  const colors = {
    25: "#00ddff",
    50: "#00ddff",
    100: "#00ddff",
    200: "#99cc00",
    500: "#99cc00",
    1000: "#aa66cc",
  };
  return (
    <div
      className={`${stake === amount ? "active" : ""} casino-coin`}
      onClick={() => isSelect && setStake(amount)}
    >
      <div
        className="bet-chip-holder"
        style={{ "--g-chip-inner-color": colors?.[amount] ?? "#00ddff" }}
      >
        <div className="bet-chip">
          <div className="bet-chip-front"></div>
          <div className="bet-chip-top"></div>
          <div className="bet-chip-amount">
            <svg
              className="bet-chip-amount-in"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 108 108"
            >
              <text
                className="bet-chip-amount-label"
                x="50%"
                y="53.5%"
                dominantBaseline="middle"
                textAnchor="middle"
                fill="#fff"
                fontSize={32}
                fontWeight={700}
              >
                {amount}
              </text>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

const Roulette = ({
  data,
  isLayOrBack = false,
  onSelect,
  bookBet,
  setStake,
  stake,
  lastResultData,
  gameEtId,
}) => {
  if (!data?.sub) return;
  const [action, setAction] = useState("back");
  const [showStatistics, setShowStatistics] = useState(false);
  const [activeBet, setActiveBet] = useState([]);

  const bets = data?.sub || [];
  const findBetById = (id) => bets.find((b) => b.i == id.toString());
  const [isLoading, setIsLoading] = useState(false);
  const findPlaceBet = (id) =>
    bookBet?.bets?.find((b) => b.sectionId == id.toString());

  const totalPlaceBetAmount = (id) => {
    return (
      bookBet?.bets
        ?.filter((b) => b.sectionId == id)
        ?.reduce((sum, b) => sum + parseFloat(b.amount || 0), 0) || 0
    );
  };

  const getBetAreaMappings = (number, colIndex, rowOffset) => {
    const mappings = {
      vertical: null, // Split with number below
      horizontal: null, // Split with number to the right
      corner: null, // Corner with 3 other numbers
      street: null, // Street (3 numbers in a row)
      horizontalStreet: null, // Street (3 numbers in a row)
      zeroCorner: null, // zero Corner with 3 other numbers
    };

    // Find vertical split (with number below)
    if (rowOffset <= 1) {
      const belowNumber = number + 1;
      const verticalSplit = bets.find((bet) => {
        const nums = bet.n.split(",").map((n) => parseInt(n.trim()));
        return (
          nums.length === 2 && nums.includes(number) && nums?.[1] == belowNumber
        );
      });
      mappings.vertical = verticalSplit;
    }

    // Find horizontal split (with number to the right)
    if (colIndex < 12) {
      const rightNumber = number;
      const horizontalSplit = bets.find((bet) => {
        const nums = bet.n.split(",").map((n) => parseInt(n.trim()));
        return (
          nums.length === 2 && nums.includes(number) && nums?.[1] == rightNumber
        );
      });
      mappings.horizontal = horizontalSplit;
    }

    // Find corner bet (4 numbers)
    if (colIndex > 0 && rowOffset > 0) {
      const cornerBet = bets.find((bet) => {
        const nums = bet.n.split(",").map((n) => parseInt(n.trim()));
        return (
          nums.length === 4 && nums.includes(number) && nums?.[3] == number
        );
      });
      mappings.corner = cornerBet;
    }

    // Find zero corner bet (4 numbers)
    if (colIndex === 0 && rowOffset === 0) {
      const cornerBet = bets.find((bet) => {
        const nums = bet.n.split(",").map((n) => parseInt(n.trim()));
        return (
          nums.length === 4 &&
          nums.includes(number) &&
          nums?.[0] == colIndex &&
          nums?.[1] == number
        );
      });
      mappings.zeroCorner = cornerBet;
    }

    // Find vertical street (with number below)
    if (rowOffset === 2) {
      const streetBet = bets.find((bet) => {
        const nums = bet.n.split(",").map((n) => parseInt(n.trim()));
        return (
          nums.length === 3 && nums.includes(number) && nums?.[2] == number
        );
      });
      mappings.street = streetBet;
    }

    // Find horizontal street (with number below)
    if (rowOffset > 0 && colIndex === 0) {
      const streetBet = bets.find((bet) => {
        const nums = bet.n
          .split(",")
          .map((n) => parseInt(n.trim()))
          .sort();
        return (
          nums.length === 3 &&
          nums.includes(number) &&
          nums?.[0] == colIndex &&
          nums?.[1] == rowOffset
        );
      });
      mappings.horizontalStreet = streetBet;
    }

    return mappings;
  };

  // Handle bet placement
  const handleBetClick = async (bet, betType, event) => {
    if (event) {
      event.stopPropagation();
    }

    if (isLoading || !bet || bet.s === 0) {
      return;
    }

    setIsLoading(true);
    try {
      await onSelect(
        {
          ...bet,
          otype: isLayOrBack ? action : "back",
          n: `${bet.n}/${betType}`,
        },
        data
      );
    } catch (error) {
      console.error("Bet placement error:", error);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    setStake(25);
  }, []);

  return (
    <div className="roulette casino-table">
      {findBetById(1)?.s !== 0 && (
        <div className="casino-coins-container">
          <div className="casino-coin-box">
            <RouletteChip
              stake={stake}
              amount={25}
              setStake={setStake}
              isSelect={true}
            />
            <RouletteChip
              stake={stake}
              amount={50}
              setStake={setStake}
              isSelect={true}
            />
            <RouletteChip
              stake={stake}
              amount={100}
              setStake={setStake}
              isSelect={true}
            />
            <RouletteChip
              stake={stake}
              amount={200}
              setStake={setStake}
              isSelect={true}
            />
            <RouletteChip
              stake={stake}
              amount={500}
              setStake={setStake}
              isSelect={true}
            />
            <RouletteChip
              stake={stake}
              amount={1000}
              setStake={setStake}
              isSelect={true}
            />
          </div>

          <div className="coin-btns text-center">
            <div>
              <button className="btn btn-danger">
                <i className="fas fa-undo"></i>
                <span className="">Undo Bet</span>
              </button>
              <div className="d-md-none btn-text">Undo Bet</div>
            </div>
            <div>
              <button className="btn btn-info">
                <i className="fas fa-redo"></i>
                <span className="">Repeat</span>
              </button>
              <div className="d-md-none btn-text">Repeat</div>
            </div>
            <div>
              <button className="btn btn-warning">
                <i className="fas fa-trash"></i>
                <span className="">Clear</span>
              </button>
              <div className="d-md-none btn-text">Clear</div>
            </div>
          </div>
        </div>
      )}

      {isLayOrBack && (
        <div className="transfer-board">
          <div className="switch-board-icon">
            <div
              className={`${action === "back" ? "active" : ""} back`}
              onClick={() => setAction("back")}
            >
              Back
            </div>
            <div
              className={`${action === "lay" ? "active" : ""} lay`}
              onClick={() => setAction("lay")}
            >
              Lay
            </div>
          </div>
        </div>
      )}

      <div className="casino-table-box roulette-container-responsive">
        <div
          className="d-block d-md-none statistics"
          onClick={() => setShowStatistics(true)}
        >
          Statistics
        </div>
        <div className="roulette-box-container">
          <div className="board-in">
            {/* Right side 2to1 column */}
            <div
              className="d-flex flex-row flex-md-column board-right"
              style={{ gap: ".132813rem" }}
            >
              {[138, 137, 136].map((id) => (
                <div
                  className="board-cell h-100 yellow position-relative align-items-center d-flex cursor-pointer"
                  onMouseEnter={() => setActiveBet(rows?.[id])}
                  onMouseLeave={() => setActiveBet([])}
                  onClick={() => handleBetClick(findBetById(id), "Column")}
                  key={id}
                >
                  {findBetById(id)?.s === 0 && (
                    <BetLock
                      backgroundColor="#d6dedbd6"
                      content={
                        <div className="lock-img black-lock" />
                      }
                    />
                  )}
                  {findPlaceBet(id)?.sectionId && (
                    <BetLock
                      backgroundColor="#d6dedbd6"
                      content={
                        <RouletteChip amount={totalPlaceBetAmount(id)} />
                      }
                    />
                  )}

                  <div className="board-cell-in">
                    <span className="board-text">2to1</span>
                    <div
                      className="bet-chip-area center-center coin-place"
                      id={id.toString()}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom rows */}
            <div className="board-bottom">
              {[
                {
                  text: "1st 12",
                  id: 133,
                  nat: "Dozen",
                  numbers: Array.from({ length: 12 }, (_, i) => i + 1),
                },
                {
                  text: "2nd 12",
                  id: 134,
                  nat: "Dozen",
                  numbers: Array.from({ length: 12 }, (_, i) => i + 13),
                },
                {
                  text: "3rd 12",
                  id: 135,
                  nat: "Dozen",
                  numbers: Array.from({ length: 12 }, (_, i) => i + 25),
                },
                {
                  text: "1 - 18",
                  id: 139,
                  nat: "Half",
                  numbers: Array.from({ length: 18 }, (_, i) => i + 1),
                },
                {
                  text: "Even",
                  id: 144,
                  nat: "Half",
                  numbers: Array.from({ length: 36 }, (_, i) => i + 1).filter(
                    (n) => n % 2 === 0
                  ),
                },
                {
                  text: "Red",
                  id: 141,
                  nat: "Half",
                  numbers: [
                    1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32,
                    34, 36,
                  ],
                },

                {
                  text: "Black",
                  id: 142,
                  nat: "Half",
                  numbers: [
                    2, 4, 6, 8, 10, 11, 13, 15, 17, 20, 22, 24, 26, 28, 29, 31,
                    33, 35,
                  ],
                },
                {
                  text: "Odd",
                  id: 143,
                  nat: "Half",
                  numbers: Array.from({ length: 36 }, (_, i) => i + 1).filter(
                    (n) => n % 2 !== 0
                  ),
                },
                {
                  text: "19 - 36",
                  id: 140,
                  nat: "Half",
                  numbers: Array.from({ length: 18 }, (_, i) => i + 19),
                },
              ].map(({ text, id, nat, numbers }) => (
                <div
                  className="board-cell yellow position-relative align-items-center d-flex cursor-pointer"
                  key={id}
                  onMouseEnter={() => setActiveBet(numbers)}
                  onMouseLeave={() => setActiveBet([])}
                  onClick={() => handleBetClick(findBetById(id), nat)}
                >
                  {findBetById(id)?.s === 0 && (
                    <BetLock
                      backgroundColor="#d6dedbd6"
                      content={
                        <div className="lock-img black-lock" />
                      }
                    />
                  )}
                  {findPlaceBet(id)?.sectionId && (
                    <BetLock
                      backgroundColor="#d6dedbd6"
                      content={
                        <RouletteChip amount={totalPlaceBetAmount(id)} />
                      }
                    />
                  )}

                  <div className="board-cell-in">
                    <span className="board-text">{text}</span>
                    <div
                      className="bet-chip-area center-center coin-place"
                      id={id.toString()}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Main number board */}
            <div className="board-center">
              {/* Zero cell with special splits */}
              <div
                className={`board-cell green position-relative align-items-center d-flex cursor-pointer ${
                  findBetById(1)?.n == data?.card ? "winner" : ""
                } ${
                  findBetById(1)?.s !== 0 && activeBet?.includes(0)
                    ? "active"
                    : ""
                }`}
                onClick={() => handleBetClick(findBetById(1), "Single")}
                onMouseEnter={() => setActiveBet([0])}
                onMouseLeave={() => setActiveBet([])}
              >
                {findPlaceBet(1)?.sectionId && (
                  <BetLock
                    backgroundColor="#d6dedbd6"
                    content={<RouletteChip amount={totalPlaceBetAmount(1)} />}
                  />
                )}
                {findBetById(1)?.s === 0 && (
                  <BetLock
                    backgroundColor="#d6dedbd6"
                    content={
                      <div className="lock-img black-lock" />
                    }
                  />
                )}
                <div className="board-cell-in">
                  <span className="board-number">0</span>

                  {/* Single 0 bet */}
                  <div className="bet-chip-area center-center coin-place">
                    {findPlaceBet(1) && (
                      <RouletteChip amount={totalPlaceBetAmount(1)} />
                    )}
                  </div>
                </div>
              </div>

              {/* Number grid 1-36 */}
              {[...Array(12)].map((_, colIndex) => (
                <div
                  className="d-flex flex-column responsive-row-rev"
                  style={{ gap: ".132813rem" }}
                  key={colIndex}
                >
                  {[2, 1, 0].map((rowOffset) => {
                    const number = 3 * colIndex + rowOffset + 1;
                    const id = number + 1; // Bet ID for this number
                    const color = getColor(number);
                    const mappings = getBetAreaMappings(
                      number,
                      colIndex,
                      rowOffset
                    );
                    return (
                      <div
                        className={`board-cell h-100 ${color} position-relative align-items-center d-flex cursor-pointer ${
                          findBetById(id)?.n == data?.card ? "winner" : ""
                        } ${
                          findBetById(id)?.s !== 0 &&
                          activeBet?.includes(number)
                            ? "active"
                            : ""
                        }`}
                        key={id}
                        onMouseEnter={() => setActiveBet([number])}
                        onMouseLeave={() => setActiveBet([])}
                        onClick={() =>
                          handleBetClick(findBetById(id), "Single")
                        }
                      >
                        {findBetById(id)?.n != data?.card &&
                          findBetById(id)?.s === 0 && (
                            <BetLock
                              backgroundColor="#d6dedbd6"
                              content={
                                <div className="lock-img black-lock" />
                              }
                            />
                          )}
                        {findPlaceBet(id)?.sectionId && (
                          <BetLock
                            backgroundColor="#d6dedbd6"
                            content={
                              <RouletteChip amount={totalPlaceBetAmount(id)} />
                            }
                          />
                        )}
                        <div className="board-cell-in">
                          <span className="board-number">{number}</span>

                          {/* Horizontal split (right edge) */}
                          {mappings.horizontal && (
                            <div
                              className="bet-chip-area center-left coin-place"
                              onClick={(e) =>
                                handleBetClick(mappings.horizontal, "Split", e)
                              }
                              onMouseEnter={() =>
                                setActiveBet(
                                  mappings?.horizontal?.n
                                    ?.split(",")
                                    ?.map((n) => Number(n))
                                )
                              }
                              onMouseLeave={() => setActiveBet([])}
                              style={{
                                cursor: "pointer",
                                backgroundColor: "transparent",
                                border: "none",
                              }}
                            >
                              {findPlaceBet(mappings.horizontal.i) && (
                                <RouletteChip
                                  amount={totalPlaceBetAmount(
                                    mappings.horizontal.i
                                  )}
                                />
                              )}
                            </div>
                          )}
                          {/* Vertical split (top edge) */}
                          {mappings.street && (
                            <div
                              className="bet-chip-area top-center coin-place"
                              onClick={(e) =>
                                handleBetClick(mappings.street, "Street", e)
                              }
                              onMouseEnter={() =>
                                setActiveBet(
                                  mappings.street?.n
                                    ?.split(",")
                                    ?.map((n) => Number(n))
                                )
                              }
                              onMouseLeave={() => setActiveBet([])}
                              style={{
                                cursor: "pointer",
                                backgroundColor: "transparent",
                                border: "none",
                              }}
                            >
                              {findPlaceBet(mappings.street.i) && (
                                <RouletteChip
                                  amount={totalPlaceBetAmount(
                                    mappings.street.i
                                  )}
                                />
                              )}
                            </div>
                          )}
                          {/* Vertical split (top edge) */}
                          {mappings.vertical && (
                            <div
                              className="bet-chip-area top-center coin-place"
                              onClick={(e) =>
                                handleBetClick(mappings.vertical, "Split", e)
                              }
                              onMouseEnter={() =>
                                setActiveBet(
                                  mappings.vertical?.n
                                    ?.split(",")
                                    ?.map((n) => Number(n))
                                )
                              }
                              onMouseLeave={() => setActiveBet([])}
                              style={{
                                cursor: "pointer",
                                backgroundColor: "transparent",
                                border: "none",
                              }}
                            >
                              {findPlaceBet(mappings.vertical.i) && (
                                <RouletteChip
                                  amount={totalPlaceBetAmount(
                                    mappings.vertical.i
                                  )}
                                />
                              )}
                            </div>
                          )}

                          {/* Street bet (bottom-left Street) */}
                          {mappings.horizontalStreet && (
                            <div
                              className="bet-chip-area bottom-left coin-place"
                              onClick={(e) =>
                                handleBetClick(
                                  mappings.horizontalStreet,
                                  "Street",
                                  e
                                )
                              }
                              onMouseEnter={() =>
                                setActiveBet(
                                  mappings.horizontalStreet?.n
                                    ?.split(",")
                                    ?.map((n) => Number(n))
                                )
                              }
                              onMouseLeave={() => setActiveBet([])}
                              style={{
                                cursor: "pointer",
                                backgroundColor: "transparent",
                                border: "none",
                              }}
                            >
                              {findPlaceBet(mappings.horizontalStreet.i) && (
                                <RouletteChip
                                  amount={totalPlaceBetAmount(
                                    mappings.horizontalStreet.i
                                  )}
                                />
                              )}
                            </div>
                          )}

                          {/* Corner bet (bottom-left corner) */}
                          {mappings.zeroCorner && (
                            <div
                              className="bet-chip-area bottom-left coin-place"
                              onClick={(e) =>
                                handleBetClick(mappings.zeroCorner, "Corner", e)
                              }
                              onMouseEnter={() =>
                                setActiveBet(
                                  mappings.zeroCorner?.n
                                    ?.split(",")
                                    ?.map((n) => Number(n))
                                )
                              }
                              onMouseLeave={() => setActiveBet([])}
                              style={{
                                cursor: "pointer",
                                backgroundColor: "transparent",
                                border: "none",
                              }}
                            >
                              {findPlaceBet(mappings.zeroCorner.i) && (
                                <RouletteChip
                                  amount={totalPlaceBetAmount(
                                    mappings.zeroCorner.i
                                  )}
                                />
                              )}
                            </div>
                          )}
                          {/* Corner bet (bottom-left corner) */}
                          {mappings.corner && (
                            <div
                              className="bet-chip-area bottom-left coin-place"
                              onClick={(e) =>
                                handleBetClick(mappings.corner, "Corner", e)
                              }
                              onMouseEnter={() =>
                                setActiveBet(
                                  mappings.corner?.n
                                    ?.split(",")
                                    ?.map((n) => Number(n))
                                )
                              }
                              onMouseLeave={() => setActiveBet([])}
                              style={{
                                cursor: "pointer",
                                backgroundColor: "transparent",
                                border: "none",
                              }}
                            >
                              {findPlaceBet(mappings.corner.i) && (
                                <RouletteChip
                                  amount={totalPlaceBetAmount(
                                    mappings.corner.i
                                  )}
                                />
                              )}
                            </div>
                          )}

                          {/* Single number bet */}
                          {/* <div className="bet-chip-area center-center coin-place">
                            {findPlaceBet(id) && (
                              <RouletteChip amount={totalPlaceBetAmount(id)} />
                            )}
                          </div> */}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <CommonModal
        show={showStatistics}
        className="market-modal"
        onHide={() => setShowStatistics(false)}
        title="Statistics"
        size="lg"
        defaultPadding="p-0"
      >
        <StatisticsBox stats={lastResultData?.g} hideHeader={true} />
      </CommonModal>

      {/* {["ourroullete"].includes(gameEtId) && data?.sub2 && (
        <div className="sidebar-box my-bet-container roulette-rules mt-2 w-50 d-xl-none">
          <CommonTable
            className="border-some roulette-rules"
            columns={["Single", "Split", "Street", "Corner"]}
            rows={[data?.sub2]}
          />
        </div>
      )} */}
    </div>
  );
};

export default Roulette;
