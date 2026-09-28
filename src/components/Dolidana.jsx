/* eslint-disable no-unused-vars */
import React from "react";

const OddsBox = ({ label, odds, volume, item, onSelect, spotsData }) => (
  <div className="doli-odds-box">
    {label && <div className="odd-name">{label}</div>}
    <div
      className={`casino-odds-box back ${
        item?.gstatus === "SUSPENDED" ? "bt-suspended-box" : ""
      } `}
      onClick={() => {
        onSelect({ ...item });
      }}
    >
      <span className="casino-odds">{odds ?? "0"}</span>
      {label && (
        <div className="casino-nation-book  text-center">
          <span
            className={`${
              spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                ?.amount >= 0
                ? "text-success"
                : "text-danger"
            } market-book `}
          >
            {spotsData?.sdata?.find((data) => data?.sid === item?.sid)?.amount}
          </span>
        </div>
      )}
      {volume !== undefined && <span className="casino-volume">{volume}</span>}
    </div>
  </div>
);

const PlayerRow = ({ name, odds, volume, item, onSelect, spotsData }) => (
  <div className="casino-table-row">
    <div className="casino-nation-detail">
      <div className="casino-nation-name">
        {name}{" "}
        <div className="casino-nation-book  text-center">
          <span
            className={`${
              spotsData?.sdata?.find((data) => data?.sid === item?.sid)
                ?.amount >= 0
                ? "text-success"
                : "text-danger"
            } market-book `}
          >
            {spotsData?.sdata?.find((data) => data?.sid === item?.sid)?.amount}
          </span>
        </div>
      </div>
      <div className="casino-nation-book text-success" />
    </div>
    <OddsBox
      label={null}
      odds={odds}
      volume={volume}
      item={item}
      onSelect={onSelect}
    />
  </div>
);

const Dolidana = ({ data, onSelect, bookBet }) => {
  if (!data || !Array.isArray(data.sub)) return null;
  const spotsData = bookBet?.spotsData?.find((item) => item?.mid == data?.mid);
  const bySubtype = (subtype) => data.sub.filter((s) => s.subtype === subtype);
  const bySubtypeNat = (subtype, nat) =>
    data.sub.filter((s) => s.subtype === subtype && s.nat === nat);
  const players = data.sub.filter(
    (s) => s.subtype === "main" || s.etype === "Match"
  );
  const anyPair = data.sub.find(
    (s) => s.subtype === "anypair" || /any pair/i.test(s.nat)
  );
  const particularPairs = bySubtype("sumpair");
  const sumTotals = bySubtype("sumtotal").sort((a, b) => a.sr - b.sr);
  const oddEven = bySubtype("oddeven");

  const greterLucky7 = bySubtypeNat("lucky7", "Greater than 7");
  const lessLucky7 = bySubtypeNat("lucky7", "Less than 7");

  return (
    <div className="doli-main" style={{ marginTop: 5, background: "#f7f7f7" }}>
      <div className="w-100">
        {/* Players Section */}
        <div className="doli-main">
          <div className="players-bet">
            {players.map((p) => (
              <PlayerRow
                key={p.sid}
                name={p.nat}
                odds={p.b}
                volume={p.bs}
                item={p}
                onSelect={onSelect}
                spotsData={spotsData}
              />
            ))}
          </div>

          <div className="side-bets">
            {/* Any Pair */}
            <div className="any-pair">
              {anyPair ? (
                <OddsBox
                  label={anyPair.nat || "Any Pair"}
                  odds={anyPair.b}
                  // volume={anyPair.bs}
                  item={anyPair}
                  onSelect={onSelect}
                  spotsData={spotsData}
                />
              ) : (
                <OddsBox label="Any Pair" odds="-" />
              )}
            </div>

            {/* Odd / Even */}
            <div className="odd-even-pair">
              <div className="bets-box">
                {oddEven.length ? (
                  oddEven.map((oe) => (
                    <OddsBox
                      key={oe.sid}
                      label={oe.nat}
                      odds={oe.b}
                      // volume={oe.bs}
                      item={oe}
                      onSelect={onSelect}
                      spotsData={spotsData}
                    />
                  ))
                ) : (
                  <>
                    <OddsBox label="Odd" odds="-" />
                    <OddsBox label="Even" odds="-" />
                  </>
                )}
              </div>
            </div>

            {/* Lucky 7 Section */}
            <div className="lucky7-pair">
              <div className="bets-box">
                {lessLucky7.map((l) => (
                  <OddsBox
                    key={l?.sid}
                    label={"<7"}
                    odds={l?.b}
                    item={l}
                    onSelect={onSelect}
                    spotsData={spotsData}
                  />
                ))}
                <div className="doli-odds-box">
                  <div className="seven-box">
                    <img src="/v91/static/front/img/trape-seven.png" alt="7" />
                  </div>
                </div>
                {greterLucky7.map((l) => (
                  <OddsBox
                    key={l?.sid}
                    label={"<7"}
                    odds={l?.b}
                    item={l}
                    onSelect={onSelect}
                    spotsData={spotsData}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="doli-other-bets">
          {/* Particular Pair */}
          <div className="particular-pair">
            <h4>Particular Pair</h4>
            <div className="bets-box">
              {particularPairs.length ? (
                particularPairs.map((item) => (
                  <OddsBox
                    key={item.sid}
                    label={item.nat}
                    odds={item.b}
                    // volume={item.bs}
                    item={item}
                    onSelect={onSelect}
                    spotsData={spotsData}
                  />
                ))
              ) : (
                <div>No particular pairs available</div>
              )}
            </div>
          </div>

          {/* Sum Odds */}
          <div className="sum-odds">
            <h4>Odds of Sum Total</h4>
            <div className="bets-box">
              {sumTotals.length ? (
                sumTotals.map((item) => (
                  <OddsBox
                    key={item.sid}
                    label={item.nat}
                    odds={item.b}
                    // volume={item.bs}
                    item={item}
                    onSelect={onSelect}
                    spotsData={spotsData}
                  />
                ))
              ) : (
                <div>No sum totals available</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dolidana;
