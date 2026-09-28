import React, { useState } from "react";
import { Tab, Nav } from "react-bootstrap";
import "./Worli.css";
import BetLock from "./BetLock";
import { useWindowWidth } from "@/hook/useWindowWidth";

const cardImages = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10"];

const imageUrl = (card) => `/v91/static/front/img/cards/${card}.png`;

const Lottcard = ({ data, onSelect, bookBet }) => {
  const [activeKey, setActiveKey] = useState("1");
  const width = useWindowWidth();
  const [selected, setSelected] = useState(null);
  const getGameData = (sid) => data?.sub?.find((item) => item.sid === sid);

  const renderCardGrid = (item) => (
    <div className="lottery-box">
      {item?.gstatus === "SUSPENDED" && (
        <BetLock content={<div className="lock-img" />} />
      )}
      {cardImages.map((card, i) => (
        <div
          key={i}
          className="lottery-card cursor-pointer "
          onClick={() => {
            if (selected?.value?.length == item?.sid) {
              return;
            }
            let selectedValue = selected?.value ?? [];
            const count = i + 1 === 10 ? 0 : i + 1;
            selectedValue.push(count);
            const selectedData = {
              value: selectedValue,
              clear: () => setSelected(null),
              submitButtonEnable: selectedValue?.length == activeKey,
            };
            setSelected(selectedData);

            if (width < 1199) {
              if (selectedValue.length == activeKey) {
                onSelect(
                  {
                    ...item,
                    nat: `${item?.nat} ${selectedData?.value
                      ?.join()
                      ?.replaceAll(",", "")}`,
                    otype: "back",
                  },
                  data,
                  null,
                  selectedData
                );
              }
            } else {
              onSelect(
                {
                  ...item,
                  nat: `${item?.nat} ${selectedData?.value
                    ?.join()
                    ?.replaceAll(",", "")}`,
                  otype: "back",
                },
                data,
                null,
                selectedData
              );
            }
          }}
        >
          <div className="position-relative">
            <img src={imageUrl(card)} alt={`Card ${card}`} />
          </div>
        </div>
      ))}
    </div>
  );

  const renderContent = (sid) => {
    const item = getGameData(sid);
    if (!item) return <div className="p-3">No data available</div>;

    return (
      <div className="position-relative p-1">
        {renderCardGrid(item)}

        {(sid == "2" || sid == "3") && (
          <div className="random-bets">
            <h4 className="w-100 text-center mb-2">Random Bets</h4>
            {[5, 10, 15, 20, 25, 50, 75].map((num) => (
              <button
                key={num}
                className="lottery-btn active"
                onClick={() => {
                  setSelected(null);
                  let selectedValue = [];

                  if (sid == "2") {
                    while (selectedValue.length < num) {
                      let pair = [];
                      while (pair.length < 2) {
                        const rand = Math.floor(Math.random() * 10);
                        pair.push(rand);
                      }

                      const exists = selectedValue.some(
                        (p) => p.join(",") === pair.join(",")
                      );

                      if (!exists) {
                        selectedValue.push(pair);
                      }
                    }
                  } else if (sid == "3") {
                    while (selectedValue.length < num) {
                      let triplet = [];
                      while (triplet.length < 3) {
                        const rand = Math.floor(Math.random() * 10);
                        triplet.push(rand);
                      }

                      const exists = selectedValue.some(
                        (t) => t.join(",") === triplet.join(",")
                      );

                      if (!exists) {
                        selectedValue.push(triplet);
                      }
                    }
                  }
                  onSelect(
                    {
                      ...item,
                      nat: `${item?.nat} Random ${num}`,
                      otype: "back",
                      ucard: selectedValue,
                      type: "random",
                    },
                    data
                  );
                }}
              >
                {num}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="worli-table p-0">
      <div className="lottcard-main">
        <Tab.Container
          activeKey={activeKey}
          onSelect={(key) => {
            setSelected(null);
            setActiveKey(key);
          }}
        >
          <Nav variant="pills" className="flex-wrap" role="tablist">
            {data?.sub?.map((tab) => {
              const count = bookBet?.bets?.filter(
                (bet) => bet?.sectionId == tab.sid
              );
              return (
                <Nav.Item key={tab.sid} className="nav-item">
                  <Nav.Link eventKey={tab.sid} className="nav-link">
                    {tab.nat} ({count?.length ?? 0})
                  </Nav.Link>
                </Nav.Item>
              );
            })}
          </Nav>
          <Tab.Content className="tab-content">
            {data?.sub.map((tab) => (
              <Tab.Pane
                key={tab.sid}
                eventKey={tab.sid}
                className={`fade tab-pane ${tab.sid}`}
              >
                {renderContent(tab.sid)}
              </Tab.Pane>
            ))}
          </Tab.Content>
        </Tab.Container>
        <div className="lottery-buttons w-100 mx-2 mt-2 d-xl-none">
          <button className="btn btn-lottery">Repeat</button>
          <button className="btn btn-lottery">Clear</button>
          <button className="btn btn-lottery">Remove</button>
        </div>
      </div>
    </div>
  );
};

export default Lottcard;
