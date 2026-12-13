import { lazy } from "react";
const Ball = lazy(() => import("@/components/casino-result/Ball"));
const Goal = lazy(() => import("@/components/casino-result/Goal"));
const Roulette = lazy(() => import("@/components/casino-result/Roulette"));
const CricketTv = lazy(() =>
  import("@/components/casino-left-result/cricketv")
);
const Poker = lazy(() => import("@/components/casino-left-result/Poker"));
const Player = lazy(() => import("@/components/casino-left-result/Player"));
const ABSlider = lazy(() => import("@/components/casino-left-result/ABSlider"));
const Cards32Result = lazy(() =>
  import("@/components/casino-left-result/Cards32Result")
);
const DKDCards = lazy(() => import("@/components/casino-left-result/DKDCards"));
const Race = lazy(() => import("@/components/casino-left-result/Race"));
const SliderResult = lazy(() =>
  import("@/components/casino-left-result/SliderResult")
);
const Patti = lazy(() => import("@/components/casino-left-result/Patti"));
const TrapResult = lazy(() =>
  import("@/components/casino-left-result/TrapResult")
);
const Balls = lazy(() => import("@/components/casino-left-result/Ball"));
const DolidanaResult = lazy(() =>
  import("@/components/casino-left-result/DolidanaResult")
);
const MogamboResult = lazy(() =>
  import("@/components/casino-left-result/MogamboResult")
);
export const casinoLeftResultComponentMap = {
  cricketv: {
    component: CricketTv,
  },
  lucky5: {
    component: CricketTv,
  },
  poison: {
    component: Player,
    extraProps: { title: "Poison", initialFirst: true },
  },
  teenjoker: {
    component: Player,
    extraProps: { title: "Joker", initialFirst: true },
  },
  poison20: {
    component: Player,
    extraProps: { title: "Poison", initialFirst: true },
  },
  joker120: {
    component: Player,
    extraProps: { title: "Joker", initialFirst: false },
  },
  joker20: {
    component: Player,
    extraProps: { title: "Joker", initialFirst: true },
  },
  joker1: {
    component: Player,
    extraProps: { title: "Joker", initialFirst: false },
  },
  teen20c: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  btable2: {
    component: CricketTv,
  },
  superover3: {
    component: Balls,
  },
  teen41: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  teen42: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  teen33: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  teen62: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  teen32: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  teen: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  teen20: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  teen20v1: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  teen9: {
    component: Player,
    extraProps: {
      title: "",
      initialFirst: false,
      labels: ["Tiger", "Lion", "Dragon"],
    },
  },
  dt20: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  dt6: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  dtl20: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  dt202: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  lucky7: {
    component: CricketTv,
  },
  lucky7eu: {
    component: CricketTv,
  },
  "3cardj": {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  aaa: {
    component: CricketTv,
  },
  btable: {
    component: CricketTv,
  },
  worli: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  worli2: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  worli3: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  teen8: {
    component: Player,
    extraProps: {
      title: "",
      initialFirst: false,
      labels: ["Dealer"],
    },
  },
  poker6: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  war: {
    component: CricketTv,
  },
  poker: {
    component: Poker,
  },
  poker20: {
    component: Poker,
  },
  lottcard: {
    component: CricketTv,
  },
  cricketv3: {
    component: CricketTv,
  },
  cmatch20: {
    component: CricketTv,
  },
  teen6: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  lucky7eu2: {
    component: CricketTv,
  },
  superover: {
    component: Balls,
  },
  teensin: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  teenmuf: {
    component: Player,
    extraProps: { title: "", initialFirst: false, hideTitle: true },
  },
  race17: {
    component: CricketTv, // total
  },
  teen20b: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  trio: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  notenum: {
    component: CricketTv,
  },
  kbc: {
    component: CricketTv,
  },
  teen120: {
    component: Player,
    extraProps: {
      title: "",
      initialFirst: false,
      labels: ["Player", "Dealer"],
    },
  },
  teen1: {
    component: Player,
    extraProps: {
      title: "",
      initialFirst: false,
      labels: ["Player", "Dealer"],
    },
  },
  aaa2: {
    component: CricketTv,
  },
  race2: {
    component: Player,
    extraProps: {
      title: "",
      initialFirst: false,
      labels: ["Player A", "Player B", "Player C", "Player D"],
    },
  },
  teen3: {
    component: Player,
    extraProps: {
      title: "",
      initialFirst: false,
    },
  },
  cmeter1: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  ab3: {
    component: SliderResult,
  },
  ab4: {
    component: SliderResult,
  },
  ab20: {
    component: SliderResult,
    extraProps: {
      hideCount: true,
    },
  },
  card32: {
    component: Cards32Result,
  },
  card32eu: {
    component: Cards32Result,
  },
  abj: {
    component: ABSlider,
  },
  queen: {
    component: Cards32Result,
  },
  race20: {
    component: Race,
  },
  trap: {
    component: TrapResult,
  },
  patti2: {
    component: Patti,
  },
  dum10: {
    component: DKDCards,
  },
  //Premium Casino
  plucky7: {
    component: CricketTv,
  },
  pcard32: {
    component: Cards32Result,
  },
  pdt6: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  pdt20: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  pteen20: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  pteen: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  // Tembo Casino
  tlucky7: {
    component: CricketTv,
  },
  tcard32: {
    component: Cards32Result,
  },
  tdt6: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  tdt20: {
    component: CricketTv, // flex
    extraProps: {
      layout: "d-flex gap-1",
    },
  },
  tteen20: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  tteen: {
    component: Player,
    extraProps: { title: "", initialFirst: false },
  },
  dolidana: {
    component: DolidanaResult,
  },
  mogambo: {
    component: MogamboResult,
  },
};
export const casinoResultComponentMap = {
  ballbyball: {
    component: Ball,
  },
  roulette12: {
    component: Roulette,
  },
  roulette13: {
    component: Roulette,
  },
  roulette11: {
    component: Roulette,
  },
  ourroullete: {
    component: Roulette,
  },
  goal: {
    component: Goal,
  },
  goal2: {
    component: Goal,
  },
  lucky15: {
    component: Ball,
  },
};
