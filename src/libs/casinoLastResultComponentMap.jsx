import { lazy } from "react";

const AB4 = lazy(() => import("@/components/casino-bottom-result/AB4"));
const FiveCricketResult = lazy(() =>
  import("@/components/casino-bottom-result/FiveCricketResult")
);
const Cricketv3 = lazy(() =>
  import("@/components/casino-bottom-result/Cricketv3")
);
const Goal = lazy(() => import("@/components/casino-bottom-result/Goal"));
const Teen20c = lazy(() => import("@/components/casino-bottom-result/Teen20c"));
const Joker = lazy(() => import("@/components/casino-bottom-result/Joker"));
const Poison = lazy(() => import("@/components/casino-bottom-result/Poison"));
const Roulette = lazy(() =>
  import("@/components/casino-bottom-result/Roulette")
);
const Teenunique = lazy(() =>
  import("@/components/casino-bottom-result/Teenunique")
);
const Lucky15 = lazy(() => import("@/components/casino-bottom-result/Lucky15"));
const Teen41 = lazy(() => import("@/components/casino-bottom-result/Teen41"));
const Sicbo = lazy(() => import("@/components/casino-bottom-result/Sicbo"));
const Teen9 = lazy(() => import("@/components/casino-bottom-result/Teen9"));
const Teen8 = lazy(() => import("@/components/casino-bottom-result/Teen8"));
const Poker = lazy(() => import("@/components/casino-bottom-result/Poker"));
const DT20 = lazy(() => import("@/components/casino-bottom-result/DT20"));
const DTL20 = lazy(() => import("@/components/casino-bottom-result/DTL20"));
const War = lazy(() => import("@/components/casino-bottom-result/War"));
const Cmeter = lazy(() => import("@/components/casino-bottom-result/Cmeter"));
const Queen = lazy(() => import("@/components/casino-bottom-result/Queen"));
const Race20 = lazy(() => import("@/components/casino-bottom-result/Race20"));
const Race17 = lazy(() => import("@/components/casino-bottom-result/Race17"));
const Teen120 = lazy(() => import("@/components/casino-bottom-result/Teen120"));
const Mogambo = lazy(() => import("@/components/casino-bottom-result/Mogambo"));
const Race2 = lazy(() => import("@/components/casino-bottom-result/Race2"));
const Dum10 = lazy(() => import("@/components/casino-bottom-result/Dum10"));
const Cmeter1 = lazy(() => import("@/components/casino-bottom-result/Cmeter1"));
const SuperOver = lazy(() =>
  import("@/components/casino-bottom-result/SuperOver")
);
const ThreeCards = lazy(() =>
  import("@/components/casino-bottom-result/ThreeCards")
);
const ABJ = lazy(() => import("@/components/casino-bottom-result/ABJ"));
const Lucky7 = lazy(() => import("@/components/casino-bottom-result/Lucky7"));
const Card32 = lazy(() => import("@/components/casino-bottom-result/Card32"));
const AB20 = lazy(() => import("@/components/casino-bottom-result/AB20"));
const Poker6 = lazy(() => import("@/components/casino-bottom-result/Poker6"));
const Baccarat = lazy(() =>
  import("@/components/casino-bottom-result/Baccarat")
);
const Lucky5 = lazy(() => import("@/components/casino-bottom-result/lucky5"));
const DoliDana = lazy(() => import("@/components/casino-bottom-result/DoliDana"));
export const casinoLastResultComponentMap = {
  lucky5: { component: Lucky5 },
  joker120: { component: Joker },
  // joker120: { component: Joker },
  joker1: { component: Joker },
  teenunique: { component: Teenunique },
  poison: { component: Poison, extraProps: { title: "Poison" } },
  teenjoker: { component: Poison, extraProps: { title: "Joker" } },
  poison20: { component: Poison, extraProps: { title: "Poison" } },
  joker20: { component: Poison, extraProps: { title: "Joker" } },
  roulette12: { component: Roulette },
  roulette13: { component: Roulette },
  roulette11: { component: Roulette },
  ourroullete: { component: Roulette },
  teen20c: { component: Teen20c },
  superover3: { component: FiveCricketResult },
  goal: { component: Goal },
  goal2: { component: Goal },
  ab4: { component: AB4 },
  lucky15: { component: Lucky15 },
  ballbyball: { component: Lucky15 },
  superover2: { component: SuperOver },
  teen41: { component: Teen41 },
  teen42: { component: Teen41 },
  sicbo2: { component: Sicbo },
  sicbo: { component: Sicbo },
  teen33: { component: Teen20c },
  teen62: { component: Teen20c },
  teen32: { component: Teen20c },
  teen: { component: Teen20c },
  teen20: { component: Teen20c },
  teen20v1: { component: Teen20c },
  teen9: { component: Teen9 },
  teen8: { component: Teen8 },
  poker: { component: Poker },
  poker20: { component: Poker },
  poker6: { component: Poker6 },
  baccarat: { component: Baccarat },
  baccarat2: { component: Baccarat },
  dt20: { component: DT20 },
  dt6: { component: DT20 },
  dt202: { component: DT20 },
  dtl20: { component: DTL20 },
  card32: { component: Card32 },
  card32eu: { component: Card32 },
  ab20: { component: AB20 },
  ab3: { component: AB20 },
  abj: { component: ABJ },
  lucky7: { component: Lucky7 },
  lucky7eu: { component: Lucky7 },
  aaa: { component: Lucky7 },
  btable: { component: Lucky7 },
  btable2: { component: Lucky7 },
  aaa2: { component: Lucky7 },
  cmatch20: { component: Lucky7 },
  lucky7eu2: { component: Lucky7 },
  "3cardj": { component: ThreeCards },
  worli: { component: ThreeCards },
  worli2: { component: ThreeCards },
  worli3: { component: ThreeCards },
  lottcard: { component: ThreeCards },
  war: { component: War },
  cricketv3: { component: Cricketv3 },
  superover: { component: SuperOver },
  teen6: { component: Teen20c },
  trap: { component: Teen20c },
  patti2: { component: Teen20c },
  teensin: { component: Teen20c },
  teenmuf: { component: Teen20c },
  teen20b: { component: Teen20c },
  teen3: { component: Teen20c },
  cmeter: { component: Cmeter },
  queen: { component: Queen },
  race20: { component: Race20 },
  race17: { component: Race17 },
  trio: { component: Race17 },
  notenum: { component: Race17 },
  kbc: { component: Race17 },
  teen120: { component: Teen120 },
  teen1: { component: Teen120 },
  race2: { component: Race2 },
  dum10: { component: Dum10 },
  cmeter1: { component: Cmeter1 },
  //Premium Casino
  plucky7: { component: Lucky7 },
  pcard32: { component: Card32 },
  pdt6: { component: DT20 },
  pdt20: { component: DT20 },
  pbaccarat: { component: Baccarat },
  pteen20: { component: Teen20c },
  pteen: { component: Teen20c },
  // Tembo Casino
  tlucky7: { component: Lucky7 },
  tcard32: { component: Card32 },
  tdt6: { component: DT20 },
  tdt20: { component: DT20 },
  tbaccarat: { component: Baccarat },
  tteen20: { component: Teen20c },
  tteen: { component: Teen20c },
  mogambo: { component: Mogambo },
  dolidana: { component: DoliDana },
};
