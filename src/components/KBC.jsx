import React, { useEffect, useState } from "react";
import "./KBC.css";
import BetLock from "./BetLock";
import { useWindowWidth } from "@/hook/useWindowWidth";

const KBC = ({ data, onSelect, bookBet }) => {
  const [selected, setSelected] = useState(null);
  const iconMap = {
    Heart: "heart",
    Diamond: "diamond",
    Spade: "spade",
    Club: "club",
  };
  const width = useWindowWidth();
  const selectedCards = data?.card?.split(",")?.every((item) => item === "1");
  useEffect(() => {
    if (!selectedCards) {
      setSelected(null);
    }
  }, [data?.card]);
  const getSuitIcon = (name) =>
    `/v91/static/front/img/icons/${iconMap[name] || name.toLowerCase()}.png`;

  return (
    <div className="kbc">
      <div className="row row5 ">
        {data?.sub?.map((q, i) => (
          <div key={q.sid} className="col-12 col-md-4 mb-3 kbc-btns">
            <div className="casinoBoxWrapper">
              <div className="casinoBox">
                <div className="casinoTitle">{`[Q${i + 1}] ${q.nat}`}</div>
              </div>
              <div
                className={`btnGroup ${q.odds.length > 2 ? "flex-wrap" : ""}`}
              >
                {q.odds.map((opt, j) => (
                  <React.Fragment key={opt.ssid}>
                    {/* <input
                    type="radio"
                    className="btn-check"
                    id={`q${i}-opt${j}`}
                    name={`q${i}`}
                    disabled={q.gstatus === "SUSPENDED"}
                  /> */}
                    <label
                      className={`${
                        selected?.value?.[q?.subtype]?.sid == q?.sid &&
                        selected?.value?.[q?.subtype]?.ssid == opt?.ssid
                          ? "btn-check-checked"
                          : ""
                      } casinoBtn position-relative`}
                      onClick={() => {
                        if (q.gstatus === "SUSPENDED") {
                          return;
                        }
                        const updateVal = {
                          ...(selected?.value ?? { bt: 1 }),
                          [q?.subtype]: {
                            sid: q?.sid,
                            ssid: opt?.ssid,
                            nat: opt?.nat,
                          },
                        };
                        const selectedData = {
                          value: updateVal,
                          clear: () => setSelected(null),
                          setVal: (updateData) => {
                            const newSelectedData = {
                              ...selected,
                              value: updateData,
                              submitButtonEnable: false,
                            };
                            onSelect(
                              {
                                ...q,
                                b: 2,
                                otype: "back",
                                nat: "KBC",
                              },
                              data,
                              null,
                              newSelectedData
                            );
                            setSelected(newSelectedData);
                          },
                          submitButtonEnable:
                            Object.keys(updateVal)?.length >= 6,
                        };

                        setSelected(selectedData);

                        if (width < 1199) {
                          if (Object.keys(updateVal).length >= 6) {
                            onSelect(
                              {
                                ...q,
                                b: 2,
                                otype: "back",
                                nat: "KBC",
                              },
                              data,
                              null,
                              selectedData
                            );
                          }
                        } else {
                          onSelect(
                            {
                              ...q,
                              b: 2,
                              otype: "back",
                              nat: "KBC",
                            },
                            data,
                            null,
                            selectedData
                          );
                        }
                      }}
                      htmlFor={`q${i}-opt${j}`}
                    >
                      {q?.gstatus === "SUSPENDED" && (
                        <BetLock content={<div className="lock-img" />} />
                      )}
                      {q.subtype === "redblack" ? (
                        opt.nat === "Red" ? (
                          <>
                            <img src={getSuitIcon("Heart")} alt="Heart" />
                            <img src={getSuitIcon("Diamond")} alt="Diamond" />
                          </>
                        ) : (
                          <>
                            <img src={getSuitIcon("Spade")} alt="Spade" />
                            <img src={getSuitIcon("Club")} alt="Club" />
                          </>
                        )
                      ) : q.subtype === "color" ? (
                        <img src={getSuitIcon(opt.nat)} alt={opt.nat} />
                      ) : (
                        opt.nat
                      )}
                    </label>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        ))}
        {!!selected?.value && Object?.keys(selected?.value)?.length >= 6 && (
          <div className="col-12 col-md-4">
            <div className="hfquitbtns">
              <button
                className={`btn hbtn ${
                  selected?.value?.bt === 2 ? "selected" : ""
                }`}
                onClick={() => {
                  const selectedData = {
                    ...selected,
                    value: { ...selected?.value, bt: 2 },
                  };
                  setSelected(selectedData);
                  onSelect(
                    {
                      ...data?.sub?.[0],
                      b: 2,
                      otype: "back",
                      nat: "KBC",
                    },
                    data,
                    null,
                    selectedData
                  );
                }}
              >
                4 Cards Quit
              </button>
              <button
                className={`btn fbtn ${
                  selected?.value?.bt === 3 ? "selected" : ""
                }`}
                onClick={() => {
                  const selectedData = {
                    ...selected,
                    value: { ...selected?.value, bt: 3 },
                  };
                  setSelected(selectedData);
                  onSelect(
                    {
                      ...data?.sub?.[0],
                      b: 2,
                      otype: "back",
                      nat: "KBC",
                    },
                    data,
                    null,
                    selectedData
                  );
                }}
              >
                50-50 Quit
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KBC;
