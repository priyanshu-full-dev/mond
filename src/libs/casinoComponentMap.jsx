import { lazy } from "react";

const RunTable = lazy(() => import("@/components/RunTable"));
const Lucky5 = lazy(() => import("@/components/Lucky5"));
const Roulette = lazy(() => import("@/components/Roulette"));
const Poison = lazy(() => import("@/components/Poison"));
const Joker120 = lazy(() => import("@/components/Joker120"));
const Teen20C = lazy(() => import("@/components/Teen20C"));
const BollywoodTable = lazy(() => import("@/components/BollywoodTable"));
const SuperOver3 = lazy(() => import("@/components/SuperOver3"));
const Goal = lazy(() => import("@/components/Goal"));
const Goal2 = lazy(() => import("@/components/Goal2"));
const AndarBahar = lazy(() => import("@/components/AndarBahar"));
const Teen9 = lazy(() => import("@/components/Teen9"));
const Teen8 = lazy(() => import("@/components/Teen8"));
const Teen41 = lazy(() => import("@/components/Teen41"));
const Teen33 = lazy(() => import("@/components/Teen33"));
const Teen = lazy(() => import("@/components/Teen"));
const TeenUnique = lazy(() => import("@/components/TeenUnique"));
const Lucky7 = lazy(() => import("@/components/Lucky7"));
const Aaa = lazy(() => import("@/components/Aaa"));
const Card32eu = lazy(() => import("@/components/Card32eu"));
const Poker = lazy(() => import("@/components/Poker"));
const Poker20 = lazy(() => import("@/components/Poker20"));
const Poker6 = lazy(() => import("@/components/Poker6"));
const Dt6 = lazy(() => import("@/components/Dt6"));
const Dtl20 = lazy(() => import("@/components/Dtl20"));
const Baccarat = lazy(() => import("@/components/Baccarat"));
const Dt20 = lazy(() => import("@/components/Dt20"));
const Ab20 = lazy(() => import("@/components/Ab20"));
const War = lazy(() => import("@/components/War"));
const Worli = lazy(() => import("@/components/Worli"));
const Worli2 = lazy(() => import("@/components/Worli2"));
const ThreeCardJ = lazy(() => import("@/components/3CardJ"));
const Abj = lazy(() => import("@/components/Abj"));
const Lottcard = lazy(() => import("@/components/Lottcard"));
const CrickeTv3 = lazy(() => import("@/components/CrickeTv3"));
const CMatch20 = lazy(() => import("@/components/CMatch20"));
const CMeter = lazy(() => import("@/components/CMeter"));
const Teen6 = lazy(() => import("@/components/Teen6"));
const Queen = lazy(() => import("@/components/Queen"));
const Race20 = lazy(() => import("@/components/Race20"));
const Trap = lazy(() => import("@/components/Trap"));
const Patti2 = lazy(() => import("@/components/Patti2"));
const CMeter1 = lazy(() => import("@/components/CMeter1"));
const TeenSin = lazy(() => import("@/components/TeenSin"));
const TeenMuf = lazy(() => import("@/components/TeenMuf"));
const Race17 = lazy(() => import("@/components/Race17"));
const Trio = lazy(() => import("@/components/Trio"));
const NoteNum = lazy(() => import("@/components/NoteNum"));
const KBC = lazy(() => import("@/components/KBC"));
const Teen120 = lazy(() => import("@/components/Teen120"));
const Teen1 = lazy(() => import("@/components/Teen1"));
const Sicbo = lazy(() => import("@/components/Sicbo"));
const Dum10 = lazy(() => import("@/components/Dum10"));
const Dolidana = lazy(() => import("@/components/Dolidana"));
const Mogambo = lazy(() => import("@/components/Mogambo"));

export const casinoComponentMap = {
  ballbyball: {
    component: RunTable,
    displayValue: {
      all: { label: "R", color: "#ffff33" },
    },
  },
  lucky5: {
    component: Lucky5,
    displayValue: {
      1: { label: "L", color: "#ff4500" },
      2: { label: "H", color: "#ffff33" },
      0: { label: "T", color: "" },
    },
  },
  roulette12: {
    component: Roulette,
    extraProps: { isLayOrBack: true },
  },
  roulette13: {
    component: Roulette,
  },
  ourroullete: {
    component: Roulette,
  },
  poison: {
    component: Poison,
    extraProps: { type: "Poison" },
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
      0: { label: "T", color: "" },
    },
  },

  teenjoker: {
    component: Poison,
    extraProps: { type: "Joker" },
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
      0: { label: "T", color: "" },
    },
  },
  poison20: {
    component: Poison,
    extraProps: { type: "Poison" },
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  joker20: {
    component: Poison,
    extraProps: { type: "Joker" },
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  joker120: {
    component: Joker120,
    displayValue: {
      1: { label: "R", color: "#ffff33" },
      2: { label: "R", color: "#ffff33" },
    },
  },
  joker1: {
    component: Joker120,
    displayValue: {
      all: { label: "R", color: "#ffff33" },
    },
  },
  teen20c: {
    component: Teen20C,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  teen20: {
    component: Teen20C,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  teen20v1: {
    component: Teen20C,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  btable2: {
    component: BollywoodTable,
    displayValue: {
      1: { label: "A", color: "#ffff33" },
      2: { label: "B", color: "#ffff33" },
      3: { label: "C", color: "#ffff33" },
      4: { label: "D", color: "#ffff33" },
      5: { label: "E", color: "#ffff33" },
      6: { label: "F", color: "#ffff33" },
    },
  },
  superover3: {
    component: SuperOver3,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "I", color: "#ff4500" },
      2: { label: "A", color: "#ffff33" },
    },
  },
  superover2: {
    component: SuperOver3,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "I", color: "#ff4500" },
      2: { label: "E", color: "#ffff33" },
    },
  },
  goal: {
    component: Goal,
    displayValue: {
      all: { label: "R", color: "#ffff33" },
    },
  },
    goal2: {
    component: Goal2,
    displayValue: {
      all: { label: "R", color: "#ffff33" },
    },
  },
  lucky15: {
    component: RunTable,
    displayValue: {
      1: "0",
      2: "1",
      3: "2",
      4: "4",
      5: "6",
      6: "W",
    },
  },
  ab4: {
    component: AndarBahar,
    displayValue: {
      0: { label: "R", color: "#ffff33" },
    },
  },
  teen9: {
    component: Teen9,
    displayValue: {
      0: { label: "Tie", color: "" },
      1: { label: "T", color: "#ff4500" },
      2: { label: "L", color: "#ffff33" },
      3: { label: "D", color: "#33c6ff" },
    },
  },
  teen8: {
    component: Teen8,
    displayValue: {
      all: { label: "R", color: "#ffff33" },
    },
  },
  teen41: {
    component: Teen41,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  teen42: {
    component: Teen41,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  teen33: {
    component: Teen33,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  teen62: {
    component: Teen,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  teen32: {
    component: Teen33,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  card32: {
    component: Teen33,
    displayValue: {
      1: { label: "8", color: "#ffff33" },
      2: { label: "9", color: "#ffff33" },
      3: { label: "10", color: "#ffff33" },
      4: { label: "11", color: "#ffff33" },
    },
  },
  card32eu: {
    component: Card32eu,
    displayValue: {
      1: { label: "8", color: "#ffff33" },
      2: { label: "9", color: "#ffff33" },
      3: { label: "10", color: "#ffff33" },
      4: { label: "11", color: "#ffff33" },
    },
  },
  teen: {
    component: Teen,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  roulette11: {
    component: Roulette,
    extraProps: { isLayOrBack: true },
  },
  teenunique: {
    component: TeenUnique,
    extraProps: {
      title:
        "Select any 3 cards of your choice and experience TeenPatti in a unique way.",
    },
    displayValue: {
      0: { label: "R", color: "#ffff33" },
    },
  },
  lucky7: {
    component: Lucky7,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "L", color: "#ff4500" },
      2: { label: "H", color: "#ffff33" },
    },
  },
  lucky7eu: {
    component: Lucky7,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "L", color: "#ff4500" },
      2: { label: "H", color: "#ffff33" },
    },
  },
  aaa: {
    component: Aaa,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
      3: { label: "C", color: "#33c6ff" },
    },
  },
  btable: {
    component: BollywoodTable,
    displayValue: {
      1: { label: "A", color: "#ffff33" },
      2: { label: "B", color: "#ffff33" },
      3: { label: "C", color: "#ffff33" },
      4: { label: "D", color: "#ffff33" },
      5: { label: "E", color: "#ffff33" },
      6: { label: "F", color: "#ffff33" },
    },
  },
  poker: {
    component: Poker,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  poker20: {
    component: Poker20,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  poker6: {
    component: Poker6,
    displayValue: {
      0: { label: "T", color: "" },
      11: { label: "1", color: "#ffff33" },
      12: { label: "2", color: "#ffff33" },
      13: { label: "3", color: "#ffff33" },
      14: { label: "4", color: "#ffff33" },
      15: { label: "5", color: "#ffff33" },
      16: { label: "6", color: "#ffff33" },
    },
  },
  dt6: {
    component: Dt6,
    displayValue: {
      1: { label: "D", color: "#ff4500" },
      2: { label: "T", color: "#ffff33" },
    },
  },
  dtl20: {
    component: Dtl20,
    displayValue: {
      1: { label: "D", color: "#ff4500" },
      21: { label: "T", color: "#ffff33" },
      41: { label: "L", color: "#33c6ff" },
    },
  },
  baccarat: {
    component: Baccarat,
    displayValue: {
      1: { label: "P", bgColor: "#086cb8" },
      2: { label: "B", bgColor: "#ae2130" },
      3: { label: "T", bgColor: "#355e3b" },
    },
  },
  baccarat2: {
    component: Baccarat,
    displayValue: {
      1: { label: "P", bgColor: "#086cb8" },
      2: { label: "B", bgColor: "#ae2130" },
      3: { label: "T", bgColor: "#355e3b" },
    },
  },
  dt20: {
    component: Dt20,
    displayValue: {
      1: { label: "D", color: "#ff4500" },
      2: { label: "T", color: "#ffff33" },
    },
  },
  dt202: {
    component: Dt20,
    displayValue: {
      1: { label: "D", color: "#ff4500" },
      2: { label: "T", color: "#ffff33" },
    },
  },
  ab20: {
    component: Ab20,
    displayValue: { 0: { label: "R", color: "#ffff33" } },
  },
  war: {
    component: War,
    displayValue: { all: { label: "R", color: "#ffff33" } },
  },
  worli: {
    component: Worli,
    displayValue: { all: { label: "R", color: "#ffff33" } },
  },
  worli2: {
    component: Worli,
    displayValue: { all: { label: "R", color: "#ffff33" } },
  },
  worli3: {
    component: Worli,
    displayValue: { all: { label: "R", color: "#ffff33" } },
  },
  "3cardj": {
    component: ThreeCardJ,
    displayValue: { all: { label: "R", color: "#ffff33" } },
  },
  abj: {
    component: Abj,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  lottcard: {
    component: Lottcard,
    displayValue: {
      square: {},
    },
  },
  cricketv3: {
    component: CrickeTv3,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "I", color: "#ffff33" },
      0: { label: "T", color: "" },
    },
  },
  cmatch20: {
    component: CMatch20,
    displayValue: {
      icon: "/v91/static/front/img/balls/cricket20/ball{count}.png",
    },
  },
  cmeter: {
    component: CMeter,
    displayValue: {
      1: { label: "L", color: "#ff4500" },
      2: { label: "H", color: "#ffff33" },
      0: { label: "T" },
    },
  },
  teen6: {
    component: Teen6,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  queen: {
    component: Queen,
    displayValue: {
      1: { label: "0", color: "#ffff33" },
      2: { label: "1", color: "#ffff33" },
      3: { label: "2", color: "#ffff33" },
      4: { label: "3", color: "#ffff33" },
    },
  },
  race20: {
    component: Race20,
    displayValue: {
      1: {
        icon: "/v91/static/front/img/icons/spade.png",
        bgColor: "#d5d5d5",
      },
      2: {
        icon: "/v91/static/front/img/icons/heart.png",
        bgColor: "#d5d5d5",
      },
      3: {
        icon: "/v91/static/front/img/icons/club.png",
        bgColor: "#d5d5d5",
      },
      4: {
        icon: "/v91/static/front/img/icons/diamond.png",
        bgColor: "#d5d5d5",
      },
    },
  },
  lucky7eu2: {
    component: Lucky7,
    displayValue: {
      1: { label: "L", color: "#ff4500" },
      2: { label: "H", color: "#ffff33" },
      0: { label: "T", color: "" },
    },
  },
  superover: {
    component: SuperOver3,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "E", color: "#ff4500" },
      2: { label: "R", color: "#ffff33" },
    },
  },
  trap: {
    component: Trap,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  patti2: {
    component: Patti2,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
      0: { label: "T", color: "" },
    },
  },
  cmeter1: {
    component: CMeter1,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
      3: { label: "T", color: "" },
    },
  },
  teensin: {
    component: TeenSin,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  teenmuf: {
    component: TeenMuf,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
      0: { label: "T", color: "" },
    },
  },
  race17: {
    component: Race17,
    displayValue: {
      1: { label: "Y", color: "#ffff33" },
      0: { label: "N", color: "#ff4500" },
    },
  },
  race2: {
    component: Race17,
    displayValue: {
      1: { label: "A", color: "#ffff33" },
      2: { label: "B", color: "#ffff33" },
      3: { label: "C", color: "#ffff33" },
      4: { label: "D", color: "#ffff33" },
    },
  },
  trio: {
    component: Trio,
    displayValue: { all: { label: "R", color: "#ffff33" } },
  },
  notenum: {
    component: NoteNum,
    displayValue: { all: { label: "R", color: "#ffff33" } },
  },
  kbc: {
    component: KBC,
    displayValue: { all: { label: "R", color: "#ffff33" } },
  },
  teen120: {
    component: Teen120,
    displayValue: {
      1: { label: "P", color: "#ff4500" },
      2: { label: "D", color: "#ffff33" },
      3: { label: "T", color: "" },
    },
  },
  teen1: {
    component: Teen1,
    displayValue: {
      1: { label: "P", color: "#ff4500" },
      2: { label: "D", color: "#ffff33" },
      3: { label: "T", color: "" },
    },
  },
  ab3: {
    component: AndarBahar,
    displayValue: { 0: { label: "R", color: "#ffff33" } },
  },
  teen20b: {
    component: Teen20C,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  aaa2: {
    component: Aaa,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
      3: { label: "C", color: "#33c6ff" },
    },
  },
  sicbo: {
    component: Sicbo,
    displayValue: { 1: "L", 2: "H", 0: "T" },
  },
  sicbo2: {
    component: Sicbo,
    displayValue: { 1: "L", 2: "H", 0: "T" },
  },
  dum10: {
    component: Dum10,
    displayValue: {
      1: { label: "Y", color: "#ff4500" },
      2: { label: "N", color: "#ffff33" },
    },
  },
  teen3: {
    component: Teen41,
    displayValue: {
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  // Premium Casino
  plucky7: {
    component: Lucky7,
    displayValue: {
      1: { label: "L", color: "#ff4500" },
      2: { label: "H", color: "#ffff33" },
      0: { label: "T", color: "" },
    },
  },
  pcard32: {
    component: Teen33,
    displayValue: {
      1: { label: "8", color: "#ffff33" },
      2: { label: "9", color: "#ffff33" },
      3: { label: "10", color: "#ffff33" },
      4: { label: "11", color: "#ffff33" },
    },
  },
  pdt6: {
    component: Dt6,
    displayValue: {
      1: { label: "D", color: "#ff4500" },
      2: { label: "T", color: "#ffff33" },
    },
  },
  pdt20: {
    component: Dt20,
    displayValue: {
      1: { label: "D", color: "#ff4500" },
      2: { label: "T", color: "#ffff33" },
    },
  },
  pbaccarat: {
    component: Baccarat,
    displayValue: {
      1: { label: "P", bgColor: "#086cb8" },
      2: { label: "B", bgColor: "#ae2130" },
      3: { label: "T", bgColor: "#355e3b" },
    },
  },
  pteen20: {
    component: Teen20C,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  pteen: {
    component: Teen,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },

  // Tembo Casino
  tlucky7: {
    component: Lucky7,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "L", color: "#ff4500" },
      2: { label: "H", color: "#ffff33" },
    },
  },
  tcard32: {
    component: Teen33,
    displayValue: {
      1: { label: "8", color: "#ffff33" },
      2: { label: "9", color: "#ffff33" },
      3: { label: "10", color: "#ffff33" },
      4: { label: "11", color: "#ffff33" },
    },
  },
  tdt6: {
    component: Dt6,
    displayValue: {
      1: { label: "D", color: "#ff4500" },
      2: { label: "T", color: "#ffff33" },
    },
  },
  tdt20: {
    component: Dt20,
    displayValue: {
      1: { label: "D", color: "#ff4500" },
      2: { label: "T", color: "#ffff33" },
    },
  },

  tbaccarat: {
    component: Baccarat,
    displayValue: {
      1: { label: "P", bgColor: "#086cb8" },
      2: { label: "B", bgColor: "#ae2130" },
      3: { label: "T", bgColor: "#355e3b" },
    },
  },
  tteen20: {
    component: Teen20C,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  tteen: {
    component: Teen,
    displayValue: {
      0: { label: "T", color: "" },
      1: { label: "A", color: "#ff4500" },
      2: { label: "B", color: "#ffff33" },
    },
  },
  dolidana: {
    component: Dolidana,
    displayValue: {
      all: { label: "R", color: "#ffff33" },
    },
  },
  mogambo: {
    component: Mogambo,
    displayValue: {
      1: { label: "W", color: "#ffff33" },
      2: { label: "L", color: "#ff4500" },
    },
  },
};
