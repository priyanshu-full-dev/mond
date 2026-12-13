import React, { useState, useEffect } from "react";
import { Tab, Nav } from "react-bootstrap";
import "./Worli.css";
import "./Roulette.css";
import { getWorliMatkaData } from "@/services/dashboard";
import BetLock from "./BetLock";
import { checkPannaType } from "@/libs/utils";

const MatkaCoinChip = ({ label, color = "#127185", isSelected = false, onClick }) => (
  <div
    className={`casino-coin ${isSelected ? "active" : ""}`}
    onClick={onClick}
  >
    <div
      className="bet-chip-holder"
      style={{ "--g-chip-inner-color": color }}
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
              fontWeight={700}
            >
              {label}
            </text>
          </svg>
        </div>
      </div>
    </div>
  </div>
);
const tabList = [
  { key: "1", label: "Single", data: ["single", "multi"] },
  { key: "2", label: "Pana", data: ["dp", "sp", "tp"] },
  { key: "3", label: "SP", data: ["sp"] },
  { key: "4", label: "DP", data: ["dp"] },
  { key: "5", label: "Trio", data: ["tp"] },
  // { key: "6", label: "Cycle", data: ["sp"] },
  // { key: "7", label: "Motor SP", data: ["sp"] },
  { key: "8", label: "56 Charts", data: ["sp"] },
  { key: "9", label: "64 Charts", data: ["sp"] },
  { key: "10", label: "ABR", data: ["sp"] },
  { key: "11", label: "Common SP", data: ["sp"] },
  { key: "12", label: "Common DP", data: ["sp"] },
  { key: "13", label: "Color DP", data: ["sp"] },
];

const Worli = ({ data, gameEtId, onSelect, selectedMarketMid: externalMarketMid }) => {
  const [selected, setSelected] = useState(null);
  const [activeKey, setActiveKey] = useState(1);
  const [gameData, setGameData] = useState({ single: 9.5, multi: 9.5, sp: 140, dp: 240, tp: 700, jodi: 95 });
  const [matkaTab, setMatkaTab] = useState("jodi");
  const [selectedCoin, setSelectedCoin] = useState(0);
  const selectedCards = data?.card?.split(",")?.every((item) => item === "1");

  const isMatkaMarket =
    gameEtId === "worli3" ||
    data?.gtype === "worli3" ||
    (Array.isArray(data?.sub) && data.sub.length > 0 && data.sub[0]?.mname !== undefined && data.sub[0]?.sid === undefined);

  useEffect(() => {
    if (!selectedCards) {
      setSelected(null);
    }
  }, [data?.card]);
  const fetchApi = async (sid) => {
    try {
      const res = await getWorliMatkaData({ sid: sid, gType: gameEtId });
      if (res?.Table?.[0]) {
        setGameData((prev) => ({ ...prev, ...res.Table[0] }));
      }
      setSelected(null);
    } catch (error) {}
  };
  useEffect(() => {
    fetchApi(1);
  }, []);

  const renderContent = (key, item) => {
    switch (key) {
      case 1:
        return (
          <div className="worlibox single ">
            <div className="worli-left">
              <div className="worli-box-title">
                <b>{gameData?.single}</b>
              </div>
              <div className="worli-box-row">
                {[1, 2, 3, 4, 5].map((n) => (
                  <div
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    key={n}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `${n} Single `,
                          b: gameData?.single,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
              <div className="worli-box-row">
                {[6, 7, 8, 9, 0].map((n) => (
                  <div
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    key={n}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `${n} Single `,
                          b: gameData?.single,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="worli-right">
              <div className="worli-box-title">
                <b>{gameData?.multi}</b>
              </div>
              <div className="worli-box-row">
                <div
                  className={`${
                    selected?.value?.includes("Line 1") ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: ["Line 1"],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `Line 1 Single `,
                        b: gameData?.multi,
                        stakeMultiple: 5,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">Line 1</span>
                  <span className="d-block">1|2|3|4|5</span>
                </div>
                <div
                  className={`${
                    selected?.value?.includes("ODD") ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: ["ODD"],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `ODD Single `,
                        b: gameData?.multi,
                        stakeMultiple: 5,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">ODD</span>
                  <span className="d-block">1|3|5|7|9</span>
                </div>
              </div>
              <div className="worli-box-row">
                <div
                  className={`${
                    selected?.value?.includes("Line 2") ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: ["Line 2"],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `Line 2 Single `,
                        b: gameData?.multi,
                        stakeMultiple: 5,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">Line 2</span>
                  <span className="d-block">6|7|8|9|0</span>
                </div>
                <div
                  className={`${
                    selected?.value?.includes("EVEN") ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: ["EVEN"],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `EVEN Single `,
                        b: gameData?.multi,
                        stakeMultiple: 5,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">EVEN</span>
                  <span className="d-block">2|4|6|8|0</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="worli-full cycle  ">
            <div className="worli-box-title">
              <b>{gameData?.sp}</b>
            </div>
            <div className="worli-box-row">
              {[1, 2, 3, 4, 5]?.map((n, index) => (
                <div
                  key={index}
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    if (selected?.value?.length === 2) {
                      return;
                    }
                    const updateVal = selected?.value ?? [];
                    updateVal?.push(n);
                    const selectedData = {
                      value: updateVal,
                      submitButtonEnable: updateVal?.length === 2,
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${updateVal
                          ?.join(",")
                          ?.replaceAll(",", "")} Cycle `,
                        b: gameData?.sp,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
            <div className="worli-box-row">
              {[6, 7, 8, 9, 0]?.map((n, index) => (
                <div
                  key={index}
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    if (selected?.value?.length === 2) {
                      return;
                    }
                    const updateVal = selected?.value ?? [];
                    updateVal?.push(n);
                    const selectedData = {
                      value: updateVal,
                      submitButtonEnable: updateVal?.length === 2,
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${updateVal
                          ?.join(",")
                          ?.replaceAll(",", "")} Cycle `,
                        b: gameData?.sp,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 7:
        return (
          <div className="worli-full motorsp ">
            <div className="worli-box-title">
              <b>{gameData?.sp}</b>
            </div>
            <div className="worli-box-row">
              {[1, 2, 3, 4, 5]?.map((n, index) => (
                <div
                  key={index}
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    if (selected?.value?.length === 9) {
                      return;
                    }
                    const updateVal = selected?.value ?? [];
                    updateVal?.push(n);
                    const selectedData = {
                      value: updateVal,
                      submitButtonEnable: updateVal?.length >= 4,
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${updateVal
                          ?.join(",")
                          ?.replaceAll(",", "")} Motor `,
                        b: gameData?.sp,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
            <div className="worli-box-row">
              {[6, 7, 8, 9, 0]?.map((n, index) => (
                <div
                  key={index}
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    if (selected?.value?.length === 9) {
                      return;
                    }
                    const updateVal = selected?.value ?? [];
                    updateVal?.push(n);
                    const selectedData = {
                      value: updateVal,
                      submitButtonEnable: updateVal?.length >= 4,
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${updateVal
                          ?.join(",")
                          ?.replaceAll(",", "")} Motor `,
                        b: gameData?.sp,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="worli-full pana ">
            <div className="worli-box-title">
              <b>
                SP:{gameData?.sp} | DP:{gameData?.dp} | TP:{gameData?.tp}
              </b>
            </div>
            <div className="worli-box-row">
              {[1, 2, 3, 4, 5].map((n) => (
                <div
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  key={n}
                  onClick={() => {
                    if (selected?.value?.length === 3) {
                      return;
                    }
                    const updateVal = selected?.value ?? [];
                    updateVal?.push(n);
                    const selectedData = {
                      value: updateVal,
                      submitButtonEnable: updateVal?.length === 3,
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    const panna = checkPannaType(selectedData?.value);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${selectedData?.value
                          ?.join(",")
                          ?.replaceAll(",", "")} Pana `,
                        b: gameData?.[panna],
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
            <div className="worli-box-row">
              {[6, 7, 8, 9, 0].map((n) => (
                <div
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  key={n}
                  onClick={() => {
                    if (selected?.value?.length === 3) {
                      return;
                    }

                    const updateVal = selected?.value ?? [];
                    updateVal?.push(n);
                    const selectedData = {
                      value: updateVal,
                      submitButtonEnable: updateVal?.length === 3,
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${selectedData?.value
                          ?.join(",")
                          ?.replaceAll(",", "")} Pana `,
                        b: gameData?.sp,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 11:
        return (
          <div className="worli-full commonsp ">
            <div className="worli-box-title">
              <b>{gameData?.sp}</b>
            </div>
            <div className="worli-box-row">
              {[1, 2, 3, 4, 5]?.map((n, index) => (
                <div
                  key={index}
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: [n],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${n} Common SP `,
                        b: gameData?.sp,
                        stakeMultiple: 36,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
            <div className="worli-box-row">
              {[6, 7, 8, 9, 0]?.map((n, index) => (
                <div
                  key={index}
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: [n],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${n} Common SP `,
                        b: gameData?.sp,
                        stakeMultiple: 36,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 12:
        return (
          <div className="worli-full commondp ">
            <div className="worli-box-title">
              <b>{gameData?.sp}</b>
            </div>
            <div className="worli-box-row">
              {[1, 2, 3, 4, 5]?.map((n, index) => (
                <div
                  key={index}
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: [n],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${n} Common DP `,
                        b: gameData?.sp,
                        stakeMultiple: 18,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
            <div className="worli-box-row">
              {[6, 7, 8, 9, 0]?.map((n, index) => (
                <div
                  key={index}
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: [n],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${n} Common DP `,
                        b: gameData?.sp,
                        stakeMultiple: 18,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="worlibox sp ">
            <div className="worli-box-title">
              <b>{gameData?.sp}</b>
            </div>
            <div className="worli-left">
              <div className="worli-box-row">
                {[1, 2, 3, 4, 5]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `${n} SP `,
                          b: gameData?.sp,
                          stakeMultiple: 12,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
              <div className="worli-box-row">
                {[6, 7, 8, 9, 0]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `${n} SP `,
                          b: gameData?.sp,
                          stakeMultiple: 12,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="worli-right">
              <div className="worli-box-row">
                <div
                  className={`${
                    selected?.value?.includes("All") ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: ["All"],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `All SP `,
                        b: gameData?.sp,
                        stakeMultiple: 120,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">SP ALL</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 13:
        return (
          <div className="worlibox colordp ">
            <div className="worli-box-title">
              <b>{gameData?.sp}</b>
            </div>
            <div className="worli-left">
              <div className="worli-box-row">
                {[1, 2, 3, 4, 5]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `${n} Color DP `,
                          b: gameData?.sp,
                          stakeMultiple: 4,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
              <div className="worli-box-row">
                {[6, 7, 8, 9, 0]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `${n} Color DP `,
                          b: gameData?.sp,
                          stakeMultiple: 4,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="worli-right">
              <div className="worli-box-row">
                <div
                  className={`${
                    selected?.value?.includes("All") ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: ["All"],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `All Color DP `,
                        b: gameData?.sp,
                        stakeMultiple: 40,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">COLOR DP ALL</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 8:
        return (
          <div className="worlibox chart56 ">
            <div className="worli-box-title">
              <b>{gameData?.sp}</b>
            </div>
            <div className="worli-left">
              <div className="worli-box-row">
                {[1, 2, 3, 4, 5]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `56 ${n}`,
                          b: gameData?.sp,
                          stakeMultiple: 6,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
              <div className="worli-box-row">
                {[6, 7, 8, 9, 0]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `56 ${n}`,
                          b: gameData?.sp,
                          stakeMultiple: 6,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="worli-right">
              <div className="worli-box-row">
                <div
                  className={`${
                    selected?.value?.includes("56CHART") ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: ["56CHART"],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `56 CHART`,
                        b: gameData?.sp,
                        stakeMultiple: 56,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">56 ALL</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 9:
        return (
          <div className="worlibox chart64 ">
            <div className="worli-box-title">
              <b>{gameData?.sp ?? 140}</b>
            </div>
            <div className="worli-left">
              <div className="worli-box-row">
                {[1, 2, 3, 4, 5]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `64 ${n}`,
                          b: gameData?.sp ?? 140,
                          stakeMultiple: 6,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
              <div className="worli-box-row">
                {[6, 7, 8, 9, 0]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `64 ${n}`,
                          b: gameData?.sp ?? 140,
                          stakeMultiple: 6,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="worli-right">
              <div className="worli-box-row">
                <div
                  className={`${
                    selected?.value?.includes("64CHART") ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: ["64CHART"],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `64 CHART`,
                        b: gameData?.sp ?? 140,
                        stakeMultiple: 64,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">64 ALL</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="worlibox dp ">
            <div className="worli-box-title">
              <b>{gameData?.dp}</b>
            </div>
            <div className="worli-left">
              <div className="worli-box-row">
                {[1, 2, 3, 4, 5]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `${n} DP `,
                          b: gameData?.dp,
                          stakeMultiple: 9,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
              <div className="worli-box-row">
                {[6, 7, 8, 9, 0]?.map((n, index) => (
                  <div
                    key={index}
                    className={`${
                      selected?.value?.includes(n) ? "selected" : ""
                    } worli-odd-box back`}
                    onClick={() => {
                      const selectedData = {
                        value: [n],
                        clear: () => setSelected(null),
                      };
                      setSelected(selectedData);
                      onSelect(
                        {
                          ...item,
                          otype: "back",
                          nat: `${n} DP `,
                          b: gameData?.dp,
                          stakeMultiple: 9,
                        },
                        data,
                        null,
                        selectedData
                      );
                    }}
                  >
                    <span className="worli-odd">{n}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="worli-right">
              <div className="worli-box-row">
                <div
                  className={`${
                    selected?.value?.includes("All") ? "selected" : ""
                  } worli-odd-box back`}
                  onClick={() => {
                    const selectedData = {
                      value: ["All"],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `All DP`,
                        b: gameData?.dp,
                        stakeMultiple: 90,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">DP ALL</span>
                </div>
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="worli-full trio ">
            <div className="worli-box-title">
              <b>{gameData?.tp}</b>
            </div>
            <div className="worli-box-row">
              <div
                className="worli-odd-box back"
                onClick={() => {
                  const selectedData = {
                    value: ["All Trio"],
                    clear: () => setSelected(null),
                  };
                  setSelected(selectedData);
                  onSelect(
                    {
                      ...item,
                      otype: "back",
                      nat: `All Trio`,
                      b: gameData?.tp,
                    },
                    data,
                    null,
                    selectedData
                  );
                }}
              >
                <span className="worli-odd">ALL TRIO</span>
              </div>
            </div>
          </div>
        );
      case 10:
        return (
          <div className="worli-full abr ">
            <div className="worli-box-title">
              <b>{gameData?.sp}</b>
            </div>
            <div className="worli-box-row">
              {["A", "B", "R", "ABR"]?.map((n, index) => (
                <div
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  key={index}
                  onClick={() => {
                    const selectedData = {
                      value: [n],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${n} ABR`,
                        b: gameData?.sp,
                        stakeMultiple: n === "ABR" ? 30 : 10,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
            <div className="worli-box-row">
              {["AB", "AR", "BR", "ABRCUT"]?.map((n, index) => (
                <div
                  className={`${
                    selected?.value?.includes(n) ? "selected" : ""
                  } worli-odd-box back`}
                  key={index}
                  onClick={() => {
                    const selectedData = {
                      value: [n],
                      clear: () => setSelected(null),
                    };
                    setSelected(selectedData);
                    onSelect(
                      {
                        ...item,
                        otype: "back",
                        nat: `${n} ABR`,
                        b: gameData?.sp,
                        stakeMultiple: n === "ABRCUT" ? 90 : 20,
                      },
                      data,
                      null,
                      selectedData
                    );
                  }}
                >
                  <span className="worli-odd">{n}</span>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return (
          <div className="worlibox ">
            {/* <div className="worli-box-title">
              <b>{key?.toUpperCase()}</b>
            </div>
            <div className="worli-box-row">
              <div className="worli-odd-box back">
                <span className="worli-odd">{key?.toUpperCase()} CONTENT</span>
              </div>
            </div> */}
          </div>
        );
    }
  };
  if (isMatkaMarket) {
    const matkaMarkets = Array.isArray(data?.sub) ? data.sub : [];
    const activeMarket =
      matkaMarkets.find((m) => String(m.mid) === String(externalMarketMid)) ||
      matkaMarkets[0] ||
      null;
    const matkaTabs = [
      { key: "jodi", label: "Jodi", sid: 0 },
      { key: "1", label: "Single", sid: 1 },
      { key: "2", label: "Pana", sid: 2 },
      { key: "3", label: "SP", sid: 3 },
      { key: "4", label: "DP", sid: 4 },
      { key: "5", label: "Trio", sid: 5 },
    ];
    const activeTabObj = matkaTabs.find((t) => t.key === matkaTab) || matkaTabs[0];
    const marketItem = {
      sid: activeTabObj.sid,
      gstatus: "OPEN",
      min: 25,
      max: 50000,
      subtype: "worli3",
      mid: activeMarket?.mid ?? data?.mid,
      mname: activeMarket?.mname || "Matka",
    };
    const marketDataCtx = { ...data, mid: activeMarket?.mid ?? data?.mid };
    const coinValues = [25, 50, 100, 200, 500, 1000];

    return (
      <div className="worli-table matka-table">
        <div className="matka-coin-bar">
          <div className="matka-coin-label">
            SET YOUR COIN AMOUNT<br />AND START 1-CLICK BET!
          </div>
          <button
            type="button"
            className="btn btn-danger btn-sm matka-reset-btn"
            onClick={() => {
              setSelectedCoin(0);
              setSelected(null);
            }}
          >
            Reset
          </button>
          <MatkaCoinChip
            label={selectedCoin === 1000 ? "1K" : selectedCoin || 0}
            color="#6f3b8c"
            isSelected={false}
            onClick={() => {}}
          />
          <span className="matka-chip-sep">=</span>
          {coinValues.map((coin, idx) => (
            <React.Fragment key={coin}>
              {idx > 0 && <span className="matka-chip-sep">+</span>}
              <MatkaCoinChip
                label={coin === 1000 ? "1K" : coin}
                color="#127185"
                isSelected={selectedCoin === coin}
                onClick={() => setSelectedCoin(coin)}
              />
            </React.Fragment>
          ))}
        </div>

        <div className="matka-board">
          <div className="matka-sidebar">
            <Nav variant="pills" className="flex-column">
              {matkaTabs.map((t) => (
                <Nav.Item key={t.key} className="w-100">
                  <Nav.Link
                    as="button"
                    type="button"
                    className={matkaTab === t.key ? "active" : ""}
                    onClick={async () => {
                      setMatkaTab(t.key);
                      if (t.sid > 0) await fetchApi(t.sid);
                      setSelected(null);
                    }}
                  >
                    {t.label}
                  </Nav.Link>
                </Nav.Item>
              ))}
            </Nav>
          </div>

          <div className="matka-content">
            {matkaTab === "jodi" ? (
              <div className="matka-jodi-grid">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => (
                  <div className="matka-jodi-row" key={row}>
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((col) => {
                      const code = `${row}-${col}`;
                      const isSel = selected?.value?.includes(code);
                      return (
                        <div
                          key={code}
                          className={`matka-jodi-cell back ${isSel ? "selected" : ""}`}
                          onClick={() => {
                            const selectedData = {
                              value: [code],
                              clear: () => setSelected(null),
                            };
                            setSelected(selectedData);
                            onSelect(
                              {
                                ...marketItem,
                                otype: "back",
                                nat: `${activeMarket?.mname ? `${activeMarket.mname} ` : ""}${code} Jodi`,
                                b: gameData?.jodi ?? 95,
                                ...(selectedCoin > 0 ? { stake: selectedCoin } : {}),
                              },
                              marketDataCtx,
                              null,
                              selectedData
                            );
                          }}
                        >
                          {code}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            ) : (
              renderContent(activeTabObj.sid, marketItem)
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="worli-table">
      <Tab.Container
        activeKey={activeKey}
        onSelect={async (value) => {
          await fetchApi(value);
          setActiveKey(value);
        }}
      >
        {data?.gtype !== "worli2" && (
          <Nav variant="pills" className="flex-wrap" role="tablist">
            {data?.sub
              ?.filter((t) => tabList?.find((item) => item?.key == t.sid))
              .map((tab) => (
                <Nav.Item key={tab.sid} className="nav-item">
                  <Nav.Link eventKey={tab.sid} className="nav-link">
                    {tabList?.find((item) => item?.key == tab.sid)?.label}
                  </Nav.Link>
                </Nav.Item>
              ))}
          </Nav>
        )}
        <Tab.Content className="tab-content">
          {data?.sub.map((tab) => (
            <Tab.Pane
              key={tab.sid}
              eventKey={tab.sid}
              className={`fade tab-pane position-relative ${tab.sid} `}
            >
              {tab?.gstatus === "SUSPENDED" && (
                <BetLock content={<div className="lock-img" />} />
              )}
              {renderContent(tab.sid, tab)}
            </Tab.Pane>
          ))}
        </Tab.Content>
      </Tab.Container>
    </div>
  );
};

export default Worli;
