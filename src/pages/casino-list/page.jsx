import CasinoListItem from "@/components/CasinoListItem";
import { MenuTabs } from "@/components/LatestEvents";
import casinoData from "../../../data/casinoData.json";
import { Link, useParams } from "react-router-dom";
import { useMemo } from "react";
import { useUser } from "@/Context/UserProvider";

const MAIN_TABS = [
  {
    id: "4",
    name: "Our Casino",
    path: "/casino-list/LC/4/35",
  },
  {
    id: "45",
    name: "Our VIP Casino",
    path: "/casino-list/LC/45/148",
  },
  {
    id: "52",
    name: "Our Premium Casino",
    path: "/casino-list/LC/52",
  },
  {
    id: "19",
    name: "Our Virtual",
    path: "/casino-list/LC/19",
  },
];

const SUB_TABS = {
  4: [
    { id: "35", name: "All Casino" },
    { id: "31", name: "Roulette" },
    { id: "20", name: "Teenpatti" },
    { id: "21", name: "Poker" },
    { id: "22", name: "Baccarat" },
    { id: "23", name: "Dragon Tiger" },
    { id: "24", name: "32 Cards" },
    { id: "26", name: "Andar Bahar" },
    { id: "27", name: "Lucky 7" },
    { id: "28", name: "3 Card Judgement" },
    { id: "29", name: "Casino War" },
    { id: "30", name: "Worli" },
    { id: "34", name: "Sports" },
    { id: "32", name: "Bollywood" },
    { id: "33", name: "Lottery" },
    { id: "40", name: "Queen" },
    { id: "41", name: "Race" },
    { id: "73", name: "Others" },
  ],

  45: [
    { id: "148", name: "All Casino" },
    { id: "20", name: "Teenpatti" },

  ],

  52: [
    { id: "52", name: "All Casino" },
    { id: "20", name: "Teenpatti" },
    { id: "22", name: "Baccarat" },
    { id: "23", name: "Dragon Tiger" },
    { id: "27", name: "Lucky 7" },
    { id: "24", name: "32 Cards" },
  ],

  19: [
    { id: "19", name: "All Casino" },
    { id: "20", name: "Teenpatti" },
    { id: "23", name: "Dragon Tiger" },
    { id: "27", name: "Lucky 7" },
    { id: "32", name: "Bollywood" },
    { id: "73", name: "Others" },
  ],
};

/*
 * Category-wise game mapping.
 *
 * OUR CASINO (4):
 *   All Casino = complete casinoData.json
 *
 * VIP (45), PREMIUM (52), VIRTUAL (19):
 *   All Casino = only games assigned to that main category.
 *   Sub tabs = only games assigned to that main category + sub category.
 *
 * IMPORTANT:
 * The local casinoData JSON contains game-level information such as
 * key/gtype/img, but it does not contain a main-category field.
 * Therefore the category membership is defined here.
 */

const CATEGORY_GAMES = {
  // =====================================================
  // OUR CASINO
  // =====================================================
  4: {
    // null means ALL games from casinoData.json
    all: null,

    31: ["roulette", "roulette11", "roulette12", "roulette13", "ourroullete"],

    20: [
      "teen",
      "teen20",
      "teen8",
      "teen9",
      "teen20c",
      "teen32",
      "teen33",
      "teen41",
      "teen42",
      "teenunique",
      "poison",
      "poison20",
      "joker1",
      "joker20",
      "joker120",
      "teenmuf",
    ],

    21: ["poker", "poker20", "poker6"],

    22: ["baccarat", "baccarat2", "29card"],

    23: ["dt20", "dt6", "dtl20", "dt202", "dt2"],

    24: ["card32", "card32eu"],

    26: ["ab4", "ab20", "abj"],

    27: ["lucky7", "lucky7eu"],

    28: ["3cardj"],

    29: ["war"],

    30: ["worli", "worli3"],

    32: ["aaa", "aaa2"],

    33: ["lottcard"],

    34: [
      "cricketv3",
      "cmatch20",
      "superover",
      "superover2",
      "superover3",
      "ballbyball",
    ],

    40: ["queen"],

    41: ["race20", "race17", "race2"],
  },

  // =====================================================
  // OUR VIP CASINO
  // =====================================================
  45: {
    all: ["teen20v1"],

    20: [

      "teen20v1",
 
    ],

    21: ["poker", "poker20", "poker6"],

    22: ["baccarat", "baccarat2", "29card"],

    23: ["dt20", "dt6", "dt202", "dtl20", "dt2"],

    24: ["card32", "card32eu"],
  },

  // =====================================================
  // OUR PREMIUM CASINO
  // =====================================================
  52: {
    all: [
      "teen20",
      "teen20v1",
      "baccarat",
      "baccarat2",
      "dt20",
      "dt202",
      "card32",
      "card32eu",
      "lucky7",
      "lucky7eu",
    ],

    20: [
      "teen20",
      "teen20v1",
      "teen20c",
      "teenunique",
      "poison",
      "poison20",
      "joker1",
      "joker20",
      "joker120",
    ],

    22: ["baccarat", "baccarat2", "29card"],

    23: ["dt20", "dt202", "dt6", "dtl20", "dt2"],

    27: ["lucky7", "lucky7eu"],

    24: ["card32", "card32eu"],
  },

  // =====================================================
  // OUR VIRTUAL
  // =====================================================
  19: {
    all: [
      "lucky7",
      "lucky7eu",
      "aaa",
      "aaa2",
      "teen20v1",
      "teen20",
      "dt20",
      "dt202",
      "dt6",
      "worli",
      "worli3",
    ],

    20: ["teen20v1", "teen20", "teen20c", "teenunique"],

    23: ["dt20", "dt202", "dt6"],

    27: ["lucky7", "lucky7eu"],

    32: ["aaa", "aaa2"],

    73: [
      "goal2",
      "worli3",
      "dolidana",
      "mogambo",
      "lucky5",
      "teenmuf",
      "trio",
      "notenum",
      "dum10",
      "cmeter1",
    ],
  },
};

export default function CasinoListPage() {
  const { typeId, casinoId } = useParams();
  const { user } = useUser();

  const currentTypeId = typeId || "4";

  const subTabs = SUB_TABS[currentTypeId] || SUB_TABS["4"];

  const activeSubTab = subTabs.find((tab) => tab.id === casinoId) || subTabs[0];

  const activeMainTab =
    MAIN_TABS.find((tab) => tab.id === currentTypeId) || MAIN_TABS[0];

  const games = useMemo(() => {
    if (!Array.isArray(casinoData)) {
      return [];
    }

    const typeGames = CATEGORY_GAMES[currentTypeId];

    if (!typeGames) {
      return [];
    }

    const activeSubId = activeSubTab?.id;

    // ===================================================
    // OUR CASINO -> ALL CASINO
    // Show the complete local casino JSON.
    // ===================================================
    if (currentTypeId === "4" && activeSubId === "35") {
      return casinoData.filter((game) => game?.gtype || game?.key);
    }

    // ===================================================
    // VIP / PREMIUM / VIRTUAL -> ALL CASINO
    // Show ONLY games assigned to that main category.
    // ===================================================
    const isCategoryAll =
      (currentTypeId === "45" && activeSubId === "148") ||
      (currentTypeId === "52" && activeSubId === "52") ||
      (currentTypeId === "19" && activeSubId === "19");

    if (isCategoryAll) {
      const allowedGames = typeGames.all || [];

      return casinoData.filter((game) => {
        const gameId = game?.gtype || game?.key;

        return allowedGames.includes(gameId);
      });
    }

    // ===================================================
    // CATEGORY SUB TAB
    // ===================================================
    const allowedGames = typeGames[activeSubId];

    if (!Array.isArray(allowedGames)) {
      return [];
    }

    return casinoData.filter((game) => {
      const gameId = game?.gtype || game?.key;

      return allowedGames.includes(gameId);
    });
  }, [casinoData, currentTypeId, activeSubTab]);

  return (
    <div className="home-page">
      <MenuTabs />

      <div className="center-container">
        {/* ================================================
            MAIN TABS
        ================================================= */}
        <div
          className="casino-tab-list d-xl-none casino-tab-list-with-type"
          style={{ marginBottom: "1px" }}
        >
          <ul className="nav nav-pills casino-tab" id="casino-tab">
            {MAIN_TABS.map((tab) => (
              <li className="nav-item" key={tab.id}>
                <Link
                  to={tab.path}
                  className={`nav-link ${
                    tab.id === activeMainTab.id ? "active" : ""
                  }`}
                >
                  <span>{tab.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="container-fluid container-fluid-5 px-1">
          <div className="row row5">
            {/* ============================================
                SUB TABS
            ============================================= */}
            <div className="col-12 px-0">
              <ul className="nav nav-pills casino-sub-tab" id="casino-sub-tab">
                {subTabs.map((tab) => {
                  const isActive = tab.id === activeSubTab.id;

                  return (
                    <li className="nav-item our-casino-nav" key={tab.id}>
                      <Link
                
                        to={`/casino-list/LC/${currentTypeId}/${tab.id}`}
                        className={`nav-link ${isActive ? "active" : ""}`}
                      >
                        <span style={{ fontSize: "12px", fontWeight: "bold", textTransform: "uppercase" }}>{tab.name}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* ============================================
                GAME LIST
            ============================================= */}
            <div className="col-12 px-0">
              <div className="casino-list casino-list-page casino-list-page-responsive">
                {games.length > 0 ? (
                  games.map((game, index) => {
                    const gameId = game?.gtype || game?.key;

                    return (
                      <CasinoListItem
                        key={`${gameId}-${index}`}
                        image={game?.img || `/casino-icons/lc/${gameId}.jpg`}
                        link={`/casino/${gameId}`}
                        isLock={!user?.role?.length}
                        errorMessage={
                          !user?.role?.length
                            ? "Please login to access!"
                            : "This casino game is currently locked by the administrator."
                        }
                      />
                    );
                  })
                ) : (
                  <div className="text-center py-3">
                    No casino games available
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
