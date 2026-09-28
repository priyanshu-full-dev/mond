import { decryptPayload, encryptPayload, getEnv } from "./crypto";
export const LOCALSTORAGE_KEY = getEnv("VITE_LOCALSTORAGE_KEY");
export const sport = {
  4: "cricket",
  2: "tennis",
  1: "football",
};

export const kbcLabel = {
  1: "5 Cards",
  2: "4 Cards Quit",
  3: "50-50 Quit",
};

export const kbcQuestionText = {
  redblack: "Red-Black",
  oddeven: "Odd-Even",
  updown: "7 Up-7 Down",
  Cardj: "3 Card Judgement",
  color: "Suits",
};
export const groupColumnMajor = (arr, numCols = 3) => {
  const numRows = Math.ceil(arr?.length / numCols);
  const result = Array.from({ length: numCols }, () => []);

  for (let i = 0; i < arr?.length; i++) {
    const col = i % numCols;
    result[col].push(arr?.[i]);
  }

  return result;
};

export const getSuitSymbol = (suit) => {
  switch (suit) {
    case "Spade":
      return (
        <span className="card-icon">
          <span className="card-black ">{"}"}</span>
        </span>
      );
    case "Heart":
      return (
        <span className="card-icon">
          <span className="card-red ">{"{"}</span>
        </span>
      );
    case "Club":
      return (
        <span className="card-icon">
          <span className="card-black ">{"]"}</span>
        </span>
      );
    case "Diamond":
      return (
        <span className="card-icon">
          <span className="card-red ">{"["}</span>
        </span>
      );
    default:
      return suit;
  }
};

export const parseCards = (str) => {
  const values = str?.split(",") || [];

  const faceCardMap = {
    A: 1,
    J: 11,
    Q: 12,
    K: 13,
  };

  const cards = values.filter((c) => /^[0-9JQKA]+[CDHS]{1,2}$/i.test(c));
  return cards.map((c) => {
    const value = c.slice(0, c.length - 2);
    const suit = c.slice(-2);
    const rank = value.toUpperCase();
    const num = isNaN(rank) ? faceCardMap[rank] || 0 : parseInt(rank, 10);
    return {
      value: rank,
      suit,
      full: c,
      num,
    };
  });
};

export const convertLabelToCode = (label) => {
  if (!label?.toLowerCase().includes(" of ")) return "";

  const [rawRank, rawSuit] = label.split(" of ");

  const rank = rawRank.trim().toUpperCase();
  const suitName = rawSuit.trim().toLowerCase();

  const suitInitialMap = {
    diamond: "D",
    spade: "S",
    heart: "H",
    club: "C",
  };

  const suitInitial = suitInitialMap[suitName];

  if (!suitInitial) return "";

  return `${rank}${suitInitial}${suitInitial}`;
};

export const splitCards = (
  cardString = [],
  gameTypeKey,
  initialFirst = false,
  labels = ["Player A", "Player B"],
) => {
  if (
    !Array.isArray(cardString) ||
    cardString?.length === 0 ||
    labels?.length === 0
  ) {
    return {};
  }

  const result = {};
  let startIndex = 0;

  if (initialFirst && gameTypeKey) {
    result[gameTypeKey] = [cardString[0]];
    startIndex = 1;
  }

  labels.forEach((label) => {
    result[label] = [];
  });

  for (let i = startIndex; i < cardString.length; i++) {
    const labelIndex = (i - startIndex) % labels.length;
    const label = labels[labelIndex];
    result[label].push(cardString[i]);
  }

  return result;
};

export const filterBySkip8Push9 = (items = []) => {
  if (!Array.isArray(items)) return [];

  const result = [];

  for (let i = 0; i < items.length; i++) {
    // Every 9th item: keep it
    if ((i + 1) % 9 === 0) {
      result.push(items[i]);
    }
  }

  return result;
};

export const anderBaharResult = (cards = []) => {
  const result = {
    ANDAR: [],
    BAHAR: [],
  };
  if (!Array.isArray(cards) || cards?.length === 0) {
    return result;
  }
  cards
    ?.filter((item) => item != 1)
    ?.forEach((card, index) => {
      if (index % 2 === 0) {
        result.BAHAR.push(card);
      } else {
        result.ANDAR.push(card);
      }
    });

  return result;
};
export const getSuit = (card = "") => {
  if (card.endsWith("SS")) return "spade";
  if (card.endsWith("HH")) return "heart";
  if (card.endsWith("CC")) return "club";
  if (card.endsWith("DD")) return "diamond";
  return "unknown";
};

// Split cards into suits
export const splitSuitWise = (cardArray = []) => {
  if (!Array.isArray(cardArray) || cardArray.length === 0) {
    return [];
  }

  const suitsMap = {
    spade: [],
    heart: [],
    club: [],
    diamond: [],
    unknown: [],
  };

  cardArray.forEach((card) => {
    const suit = getSuit(card);
    suitsMap[suit].push(card);
  });

  const suitKings = {
    spade: "KSS",
    heart: "KHH",
    club: "KCC",
    diamond: "KDD",
  };

  const mainSuits = ["spade", "heart", "club", "diamond"];

  return mainSuits.map((suit) => {
    const cards = [...suitsMap[suit]];

    const kingCard = suitKings[suit];
    if (cards.length > 0 && cards[cards.length - 1] !== kingCard) {
      cards.push(kingCard);
    }

    return {
      icon: suit,
      cards,
    };
  });
};

export const formatAmount = (num) => {
  num = Number(num);
  if (num >= 100000) {
    return (num / 100000) % 1 === 0
      ? `${num / 100000}L`
      : `${(num / 100000).toFixed(1)}L`;
  } else if (num >= 1000) {
    return (num / 1000) % 1 === 0
      ? `${num / 1000}k`
      : `${(num / 1000).toFixed(1)}k`;
  }
  return num?.toFixed(2);
};

export function formatNumber(value) {
  return Number.isInteger(value) ? value : Number(value.toFixed(2));
}

export const renderMinMaxBox = (min, max, isFlex) => (
  <div className="fancy-min-max-box">
    <div className={`${isFlex ? "d-flex gap-1" : ""} fancy-min-max`}>
      {min > 0 && <div>Min: {formatAmount(min)}</div>}
      {max > 0 && <div>Max: {formatAmount(max)}</div>}
    </div>
  </div>
);

export function calculateCashout(sdata, oddsMap, betType, selectionId) {
  const profitSide = sdata.find((s) => s.amount > 0);
  const lossSide = sdata.find((s) => s.amount < 0);

  if (!profitSide || !lossSide) return null;

  const odds =
    betType === "lay"
      ? oddsMap[profitSide.sid]?.back
      : oddsMap[profitSide.sid]?.lay;

  if (!odds) return null;

  const hedgeStake = profitSide.amount / (odds - 1);

  const newSdata = sdata.map((sel) => {
    if (sel.sid === profitSide.sid) {
      return { sid: sel.sid, amount: sel.amount - profitSide.amount };
    } else {
      return { sid: sel.sid, amount: lossSide.amount - hedgeStake };
    }
  });

  return {
    hedgeStake,
    newSdata,
  };
}
export function getLocalStorage() {
  try {
    const encryptToken = localStorage.getItem(LOCALSTORAGE_KEY);
    const decryptToken = encryptToken ? decryptPayload(encryptToken) : null;
    return decryptToken;
  } catch {
    return null;
  }
}

export function getAccessToken() {
  try {
    const decryptToken = getLocalStorage();
    return decryptToken ? decryptToken?.accessToken : null;
  } catch {
    return null;
  }
}

export function getRefreshToken() {
  try {
    const decryptToken = getLocalStorage();
    return decryptToken ? decryptToken?.refreshToken : null;
  } catch {
    return null;
  }
}

export function updateLocalStorage(key, value) {
  try {
    const data = getLocalStorage();
    const updateData = { ...data, [key]: value };
    const encryptToken = encryptPayload(updateData);
    localStorage.setItem(LOCALSTORAGE_KEY, encryptToken);
  } catch {
    return null;
  }
}
export function getWhatsAppNumber(input) {
  if (!input) return "";
  const link = input.split("/");
  let cleaned = link?.[link?.length - 1];

  if (!cleaned.startsWith("+")) {
    cleaned = "+" + cleaned;
  }

  cleaned = cleaned.replace(/^\++/, "+");

  return cleaned;
}

// export function formatBalance(amount) {
//   return new Intl.NumberFormat("en-US", {
//     minimumFractionDigits: 2,
//     maximumFractionDigits: 2,
//   }).format(amount ?? 0);
// }

export function formatBalance(amount) {
  if (amount == null || isNaN(amount)) return "0";

  const number = parseFloat(amount);

  // If it's an integer, show without decimals
  if (Number.isInteger(number)) {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(number);
  }

  // Otherwise, show up to 2 decimal places
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(number);
}

/**
 * computeCashoutTwoRunnerBest
 * - spots: array of user's exposures, e.g.
 *   [{ sid: 67761, amount: 2310 }, { sid: 67762, amount: -1000 }]
 * - sections: market snapshot array, each section contains sid and odds array:
 *   [{ sid: 67761, odds: [{ otype: 'back', odds: 3.31 }, { otype:'lay', odds:3.65 }] }, ...]
 *
 * Returns an object:
 * {
 *   success: true,
 *   chosen: { strategy: 'backLower'|'layHigher', stake, odds, targetSid, targetName, newPLs, beforePLs },
 *   candidates: [ { strategy, stake, odds, newPLs, beforePLs }, ... ],
 *   message
 * }
 */
export function computeCashoutTwoRunnerBest(spots = [], sections = [], gtype) {
  // Basic validation
  if (!Array.isArray(spots) || !Array.isArray(sections)) {
    return { success: false, message: "Invalid inputs" };
  }

  // build exposures map
  const exposures = {};
  for (const s of spots) exposures[s.sid] = Number(s.amount || 0);

  const sids = Object.keys(exposures).map((k) => Number(k));
  if (sids.length < 2) {
    return { success: false, message: "Need exposures for two selections" };
  }

  // pick two exposures (if more than two, pick first two found in spots)
  const sidA = sids[0],
    sidB = sids[1];
  const EA = exposures[sidA],
    EB = exposures[sidB];

  // identify higher and lower exposures (higherVal is numerically larger)
  let higherSid = sidA,
    lowerSid = sidB,
    higherVal = EA,
    lowerVal = EB;
  if (EB > EA) {
    higherSid = sidB;
    lowerSid = sidA;
    higherVal = EB;
    lowerVal = EA;
  }

  // lookup sections
  const higherSection = sections.find(
    (sec) => Number(sec.sid) === Number(higherSid),
  );
  const lowerSection = sections.find(
    (sec) => Number(sec.sid) === Number(lowerSid),
  );

  if (!higherSection || !lowerSection) {
    return {
      success: false,
      message: "Market sections missing for one or both sids",
    };
  }

  // helper to find best back/lay odds
  // Back: Highest Odds is Best
  const findBack = (sec) => {
    if (!Array.isArray(sec.odds)) return null;
    const backOdds = sec.odds.filter(
      (o) => o.otype === "back" && Number(o.odds) > 0,
    );
    if (!backOdds.length) return null;
    // Sort Descending (Max first)
    return backOdds.sort((a, b) => Number(b.odds) - Number(a.odds))[0];
  };

  // Lay: Lowest Odds is Best (Lowest Liability)
  const findLay = (sec) => {
    if (!Array.isArray(sec.odds)) return null;
    const layOdds = sec.odds.filter(
      (o) => o.otype === "lay" && Number(o.odds) > 0,
    );
    if (!layOdds.length) return null;
    // Sort Ascending (Min first)
    return layOdds.sort((a, b) => Number(a.odds) - Number(b.odds))[0];
  };

  const lowerBackEntry = findBack(lowerSection);
  const higherLayEntry = findLay(higherSection);

  // diff we need to neutralize
  const diff = Number(higherVal) - Number(lowerVal); // >=0

  if (!(diff > 0)) {
    return { success: false, message: "No imbalance to cashout (diff <= 0)" };
  }

  const candidates = [];

  // Helper to convert to decimal odds if needed
  const isBookmaker = gtype === "match1";
  const toDecimal = (raw) => (isBookmaker ? 1 + raw / 100 : raw);

  // Strategy A: Back the lower selection at its back odds
  if (lowerBackEntry) {
    const o_back = Number(lowerBackEntry.odds);
    const o_dec = toDecimal(o_back);

    // stake formula: stake = diff / o_dec
    const rawStake = diff / o_dec;
    const stake = Number(rawStake.toFixed(2));

    // resulting P/L:
    // If higher selection wins: newHigher = higherVal - stake
    // If lower selection wins:  newLower  = lowerVal + stake * (o_dec - 1)
    const newHigher = Number((higherVal - rawStake).toFixed(2));
    const newLower = Number((lowerVal + rawStake * (o_dec - 1)).toFixed(2));
    candidates.push({
      strategy: "backLower",
      targetSid: lowerSid,
      targetName: lowerSection.nat,
      odds: o_back, // Keep raw odds for display/betting
      rawStake,
      stake,
      before: { [higherSid]: higherVal, [lowerSid]: lowerVal },
      after: { [higherSid]: newHigher, [lowerSid]: newLower },
      equalDiff: Math.abs(newHigher - newLower),
      avgPL: Number(((newHigher + newLower) / 2).toFixed(2)),
    });
  }

  // Strategy B: Lay the higher selection at its lay odds
  if (higherLayEntry) {
    const o_lay = Number(higherLayEntry.odds);
    const o_dec = toDecimal(o_lay);

    // derived formula (equalize): stake = diff / o_dec
    const rawStake = diff / o_dec;
    const stake = Number(rawStake.toFixed(2));

    // resulting P/L:
    // If higher selection wins: newHigher = higherVal - constant * rawStake
    // For normal: liability = stake * (o_dec - 1). newHigher = higherVal - liability.
    // For bookmaker: liability = stake * (o_dec - 1).
    const liability = rawStake * (o_dec - 1);

    const newHigher = Number((higherVal - liability).toFixed(2));
    const newLower = Number((lowerVal + rawStake).toFixed(2));
    candidates.push({
      strategy: "layHigher",
      targetSid: higherSid,
      targetName: higherSection.nat,
      odds: o_lay, // Keep raw odds
      rawStake,
      stake,
      before: { [higherSid]: higherVal, [lowerSid]: lowerVal },
      after: { [higherSid]: newHigher, [lowerSid]: newLower },
      equalDiff: Math.abs(newHigher - newLower),
      avgPL: Number(((newHigher + newLower) / 2).toFixed(2)),
    });
  }

  if (!candidates.length) {
    return {
      success: false,
      message:
        "No available odds to hedge (no back on lower or no lay on higher)",
    };
  }

  // choose best candidate
  // "Standard" Cashout Logic Observation:
  // Third-party sites consistently choose the option with the LOWEST odds.
  // - This usually means Backing the Favorite (Low Odds) rather than Laying the Outsider (High Odds).
  // - This applies to both Match Odds (Decimal) and Bookmaker (Raw).
  candidates.sort((a, b) => {
    return a.odds - b.odds;
  });

  const chosen = candidates[0];

  // console logs similar to live site
  // console.log("=== Cashout preview ===");
  // console.log("Spots before:", exposures);
  // console.log("Diff to neutralize:", diff);
  // console.log("Candidates:", candidates);
  // console.log("Chosen:", chosen);

  return {
    success: true,
    message: "Cashout candidates computed",
    chosen,
    candidates,
  };
}

export const checkPannaType = (num) => {
  if (Array.isArray(num)) {
    num = num.join("");
  }

  if (!/^\d{3}$/.test(num)) return "INVALID";

  const [a, b, c] = num.split("");

  if (a === b && b === c) {
    return "tp";
  }

  if (a === b || b === c || a === c) {
    return "dp";
  }

  return "sp";
};
