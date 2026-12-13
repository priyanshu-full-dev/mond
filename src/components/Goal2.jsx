
import React from "react";
import "./Goal2.css";
import BetLock from "./BetLock";

const getValue = (obj, keys, fallback = "-") => {
  for (const key of keys) {
    if (
      obj?.[key] !== undefined &&
      obj?.[key] !== null &&
      obj?.[key] !== ""
    ) {
      return obj[key];
    }
  }

  return fallback;
};

const getName = (item) =>
  String(
    getValue(item, ["nat", "name", "title", "selectionName"], "-")
  );

const getSelections = (market) => {
  if (Array.isArray(market?.sub)) return market.sub;
  if (Array.isArray(market?.section)) return market.section;
  if (Array.isArray(market?.selections)) return market.selections;
  return [];
};

const getOdds = (item, type) => {
  const oddsArray = Array.isArray(item?.odds) ? item.odds : [];

  const found = oddsArray.find((odd) => {
    const otype = String(odd?.otype || "").toLowerCase();
    const oname = String(odd?.oname || "").toLowerCase();

    return (
      otype === type ||
      oname === type ||
      oname.startsWith(type)
    );
  });

  if (found) {
    return {
      odds: getValue(found, ["odds", "price", "rate"]),
      size: getValue(found, ["size", "amount", "volume"]),
    };
  }

  if (type === "back") {
    return {
      odds: getValue(item, ["b", "b1", "back", "backOdds"]),
      size: getValue(item, ["bs", "bs1", "backSize", "back_volume"]),
    };
  }

  return {
    odds: getValue(item, ["l", "l1", "lay", "layOdds"]),
    size: getValue(item, ["ls", "ls1", "laySize", "lay_volume"]),
  };
};

const isSuspended = (item, market) => {
  const status =
    item?.gstatus ??
    item?.status ??
    market?.gstatus ??
    market?.status ??
    "";

  return String(status).trim().toUpperCase() === "SUSPENDED";
};

const formatMax = (value) => {
  if (value === undefined || value === null || value === "-") {
    return "-";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) return value;
  if (number >= 100000) return `${number / 1000}K`;
  if (number >= 1000) return `${number / 1000}K`;

  return value;
};

// Category API fields se identify hogi.
const getCategory = (item, market) => {
  const explicit = String(
    getValue(
      item,
      ["subtype", "marketType", "category", "type", "mtype"],
      getValue(
        market,
        ["subtype", "marketType", "category", "type"],
        ""
      )
    )
  ).toLowerCase();

  if (/combo|combination/.test(explicit)) return "combo";
  if (/method|next.?goal|goal_method/.test(explicit)) return "method";
  if (/player|scorer/.test(explicit)) return "player";

  const name = getName(item).toLowerCase();

  if (/\band\b/.test(name) && /goal/.test(name)) {
    return "combo";
  }

  if (/shot goal|header goal|penalty goal|free kick goal/.test(name)) {
    return "method";
  }

  if (name === "no goal") return "both";

  return "player";
};

// Mogambo pattern: bet data se selection P/L calculate karna.
const getSingleProfitAndLoss = (item, bookBet) => {
  if (!item) return undefined;

  const bets = (bookBet?.bets || []).filter(
    (bet) => String(bet?.sectionId) === String(item?.sid)
  );

  if (!bets.length) return undefined;

  const pl = bets.reduce((sum, bet) => {
    const amount = Number(bet?.amount) || 0;
    const odds = Number(bet?.odds || bet?.uRate || 0);
    const multiplier = odds > 10 ? odds / 100 : odds - 1;

    const profit =
      String(bet?.betType).toLowerCase() === "lay"
        ? -amount * multiplier
        : amount * multiplier;

    return sum + profit;
  }, 0);

  return Math.round(pl);
};

// Whole market exposure across the available selections.
const getProfitAndLoss = (targetItem, allItems, bookBet) => {
  if (!targetItem) return undefined;

  const sectionIds = allItems.map((item) => String(item?.sid));

  const bets = (bookBet?.bets || []).filter((bet) =>
    sectionIds.includes(String(bet?.sectionId))
  );

  if (!bets.length) return undefined;

  const exposure = bets.reduce((sum, bet) => {
    const amount = Number(bet?.amount) || 0;
    const odds = Number(bet?.odds || bet?.uRate || 0);
    const multiplier = odds > 10 ? odds / 100 : odds - 1;
    const isTarget =
      String(bet?.sectionId) === String(targetItem?.sid);

    if (String(bet?.betType).toLowerCase() === "back") {
      return sum + (isTarget ? amount * multiplier : -amount);
    }

    return sum + (isTarget ? -amount * multiplier : amount);
  }, 0);

  return Math.round(exposure);
};

const Goal2 = ({ data, onSelect, bookBet, bet_limit }) => {
  // Direct API object, array aur nested t2 support.
  const apiMarkets = Array.isArray(data)
    ? data
    : Array.isArray(data?.t2) && data.t2.length > 0
      ? data.t2
      : data
        ? [data]
        : [];

  const allSelections = apiMarkets.flatMap((market) =>
    getSelections(market).map((item) => ({
      ...item,
      __market: market,
    }))
  );

  const players = [];
  const methods = [];
  const combinations = [];

  allSelections.forEach((item) => {
    const category = getCategory(item, item.__market);

    if (category === "player" || category === "both") {
      players.push(item);
    }

    if (category === "method" || category === "both") {
      methods.push(item);
    }

    if (category === "combo") {
      combinations.push(item);
    }
  });

  const handleSelect = (item, odds, type) => {
    if (isSuspended(item, item.__market)) return;

    if (
      odds.odds === "-" ||
      odds.odds === "" ||
      Number(odds.odds) <= 0
    ) {
      return;
    }

    onSelect?.(
      {
        ...item,
        otype: type,
        odds: odds.odds,
        size: odds.size,
      },
      {
        ...odds,
        otype: type,
        oname: type === "back" ? "back1" : "lay1",
      },
      item.__market
    );
  };

  const renderMarket = (title, items, combination = false) => {
    if (!items.length) return null;

    const columns = combination
      ? [
          items.filter((_, index) => index % 2 === 0),
          items.filter((_, index) => index % 2 === 1),
        ]
      : [items];

    const renderTable = (list) => (
      <table
        className={`goal2-table ${
          combination ? "goal2-combo-table" : ""
        }`}
      >
        <thead>
          <tr>
            <th className="goal2-name-head"></th>
            <th className="goal2-back-head">Back</th>

            {!combination && (
              <th className="goal2-lay-head">Lay</th>
            )}

            <th className="goal2-limits-head"></th>
          </tr>
        </thead>

        <tbody>
          {list.map((item, index) => {
            const back = getOdds(item, "back");
            const lay = getOdds(item, "lay");
            const suspended = isSuspended(item, item.__market);

            const min = getValue(
              item,
              ["min", "minBet"],
              getValue(
                item.__market,
                ["min", "minBet"],
                bet_limit?.min ?? 100
              )
            );

            const max = getValue(
              item,
              ["max", "maxBet"],
              getValue(
                item.__market,
                ["max", "maxBet"],
                bet_limit?.max ?? 50000
              )
            );

            const selectionPL = getSingleProfitAndLoss(item, bookBet);
            const marketPL = getProfitAndLoss(
              item,
              list,
              bookBet
            );

            return (
              <tr key={item.sid ?? `${getName(item)}-${index}`}>
                <td className="goal2-name" title={getName(item)}>
                  <div className="goal2-nation-detail">
                    <span className="goal2-nation-name">
                      {getName(item)}
                    </span>

                    {selectionPL !== undefined && (
                      <span
                        className={`goal2-profit-loss ${
                          selectionPL >= 0
                            ? "text-success"
                            : "text-danger"
                        }`}
                      >
                        {selectionPL}
                      </span>
                    )}

                    {selectionPL === undefined &&
                      marketPL !== undefined && (
                        <span
                          className={`goal2-profit-loss ${
                            marketPL >= 0
                              ? "text-success"
                              : "text-danger"
                          }`}
                        >
                          {marketPL}
                        </span>
                      )}
                  </div>
                </td>

                <td className="goal2-odds-wrap">
                  <div
                    className={`goal2-odds goal2-back ${
                      suspended ? "is-suspended" : ""
                    }`}
                    onClick={() => handleSelect(item, back, "back")}
                  >
                    <strong>
                      {suspended ? "-" : back.odds}
                    </strong>

                    <small>
                      {suspended ? "" : back.size}
                    </small>

                    {suspended && (
                      <BetLock
                        content={<div className="lock-img" />}
  
                      />
                    )}
                  </div>
                </td>

                {!combination && (
                  <td className="goal2-odds-wrap">
                    <div
                      className={`goal2-odds goal2-lay ${
                        suspended ? "is-suspended" : ""
                      }`}
                      onClick={() => handleSelect(item, lay, "lay")}
                    >
                      <strong>
                        {suspended ? "-" : lay.odds}
                      </strong>

                      <small>
                        {suspended ? "" : lay.size}
                      </small>

                      {suspended && (
                        <BetLock
                          content={<div className="lock-img" />}
                   
                        />
                      )}
                    </div>
                  </td>
                )}

                <td className="goal2-limits">
                  <strong>Min: {min}</strong>
                  <strong>Max: {formatMax(max)}</strong>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    );

    return (
      <section className="goal2-panel" key={title}>
        <div className="goal2-heading">{title}</div>

        {combination ? (
          <div className="goal2-combination-grid">
            {columns.map((column, index) => (
              <div key={index}>{renderTable(column)}</div>
            ))}
          </div>
        ) : (
          renderTable(items)
        )}
      </section>
    );
  };

  return (
    <div className="goal2-main">
      <div className="goal2-top-grid">
        {renderMarket("Who Will Goal Next?", players)}
        {renderMarket("Method Of Next Goal", methods)}
      </div>

      {renderMarket(
        "Method Of Combination Goal",
        combinations,
        true
      )}
    </div>
  );
};

export default Goal2;
