import CasinoListItem from "@/components/CasinoListItem";
import { MenuTabs } from "@/components/LatestEvents";
import casinoData from "../../../data/casinoData.json";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { useUser } from "@/Context/UserProvider";
import { showToast } from "@/libs/toast-utilis";
import "./casino-list.css";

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

const MOBILE_PROVIDERS = [
  { id: "4", label: "OUR CASINO", path: "/casino-list/LC/4/35", icon: "cards" },
  { id: "19", label: "OUR VIRTUAL", path: "/casino-list/LC/19/19", icon: "cards" },
  { id: "ezugi", label: "EZUGI", icon: "ezugi" },
  { id: "evolution", label: "EVOLUTION", icon: "evolution" },
  { id: "jacktop", label: "JACKTOP", icon: "jacktop" },
  { id: "cockfight", label: "COCKFIGHT", icon: "cockfight" },
  { id: "redcarat", label: "RED CARAT", icon: "redcarat" },
  { id: "creedroomz", label: "CREEDROOMZ", icon: "creedroomz" },
  { id: "holi", label: "HOLI", icon: "holi" },
];

const ProviderIcon = ({ type }) => {
  switch (type) {
    case "cards":
      return (
        <svg width="30" height="24" viewBox="0 0 34 26" fill="none" aria-hidden="true">
          <rect x="2" y="4" width="14" height="19" rx="2" transform="rotate(-14 2 4)" fill="#f7e5cf" stroke="#b85a1c" strokeWidth="1.4" />
          <path d="M9.5 11.5L7.5 15.2H11.5L9.5 11.5Z" fill="#b85a1c" />
          <circle cx="21" cy="14" r="9.5" fill="#d97222" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="21" cy="14" r="6.2" fill="none" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="2 1.8" />
          <path d="M21 10.6C19.2 12.2 17.8 13.6 17.8 15C17.8 16 18.6 16.6 19.6 16.6C20.2 16.6 20.7 16.3 21 15.8C21.3 16.3 21.8 16.6 22.4 16.6C23.4 16.6 24.2 16 24.2 15C24.2 13.6 22.8 12.2 21 10.6Z" fill="#ffffff" />
        </svg>
      );
    case "ezugi":
      return (
        <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-hidden="true">
          <path d="M4 2H20V6H9V9H18V13H9V16H20V20H4V2Z" fill="#111111" />
          <path d="M16 2H20V6H16V2Z" fill="#d8202c" />
        </svg>
      );
    case "evolution":
      return (
        <svg width="26" height="22" viewBox="0 0 26 22" fill="none" aria-hidden="true">
          <path d="M7 2C13.5 2 19 6 19 11C19 16 13.5 20 7 20C9.5 16.5 10.6 13.8 10.6 11C10.6 8.2 9.5 5.5 7 2Z" fill="#7c1f3c" />
          <path d="M5 11C9 11 12.5 8 15 4" stroke="#d87596" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "jacktop":
      return (
        <svg width="26" height="24" viewBox="0 0 26 24" fill="none" aria-hidden="true">
          <ellipse cx="13" cy="9" rx="8" ry="2.2" fill="#c79545" />
          <path d="M8 9C8 5.2 10 3 13 3C16 3 18 5.2 18 9H8Z" fill="#d8ab5d" />
          <circle cx="13" cy="13.5" r="4.5" fill="#e8ba82" />
          <path d="M8 15.5C8.5 19.5 10.5 22 13 22C15.5 22 17.5 19.5 18 15.5C16.5 17.2 14.8 17.8 13 17.8C11.2 17.8 9.5 17.2 8 15.5Z" fill="#a86d28" />
        </svg>
      );
    case "cockfight":
      return (
        <svg width="26" height="24" viewBox="0 0 26 24" fill="none" aria-hidden="true">
          <path d="M12 4C13.5 2 15.8 2.5 16.2 4.5C17.6 4.2 18.6 5.4 18 6.8C19.5 8.2 19.8 11.2 18.5 14C17.2 17 15.2 20 12.5 21.5H9.5C9.5 19 8.2 16 7.5 13C6.8 10 8.5 6.8 11.2 6.2C11.2 5.2 11.5 4.5 12 4Z" fill="#efc33e" />
          <path d="M7.5 10.5L5 11.5L7.5 12.8V10.5Z" fill="#e39d24" />
        </svg>
      );
    case "redcarat":
      return (
        <svg width="26" height="24" viewBox="0 0 26 24" fill="none" aria-hidden="true">
          <rect x="2" y="1" width="22" height="22" rx="1.5" fill="#e33333" />
          <path d="M6 12L9 8L13 12L17 8L20 12L17 16L13 12L9 16L6 12Z" fill="#ffffff" />
          <circle cx="13" cy="12" r="2.2" fill="#e33333" />
          <circle cx="13" cy="6.5" r="1.4" fill="#ffffff" />
          <circle cx="13" cy="17.5" r="1.4" fill="#ffffff" />
        </svg>
      );
    case "creedroomz":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 3H18V21H15V6H9V3Z" fill="#6d6442" />
          <path d="M13 7L15 6V21L13 19.5V7Z" fill="#9c8e5e" />
          <circle cx="11.5" cy="12.8" r="1.1" fill="#4a432b" />
        </svg>
      );
    case "holi":
      return (
        <span
          style={{
            fontSize: "24px",
            fontWeight: 900,
            letterSpacing: "-1px",
            lineHeight: 1,
            display: "inline-flex",
            alignItems: "center",
          }}
          aria-hidden="true"
        >
          <span style={{ color: "#e63973" }}>h</span>
          <span style={{ color: "#f4c430" }}>o</span>
          <span style={{ color: "#2ab7ca" }}>l</span>
          <span style={{ color: "#70c1b3" }}>i</span>
        </span>
      );
    default:
      return null;
  }
};

const SubTabIcon = ({ id }) => {
  switch (id) {
    case "35":
    case "148":
    case "52":
    case "19":
      return (
        <svg width="19" height="19" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <rect x="2" y="2" width="6.8" height="6.8" rx="1.6" />
          <rect x="11.2" y="2" width="6.8" height="6.8" rx="1.6" />
          <rect x="2" y="11.2" width="6.8" height="6.8" rx="1.6" />
          <rect x="11.2" y="11.2" width="6.8" height="6.8" rx="1.6" />
        </svg>
      );
    case "31":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 3V9M12 15V21M3 12H9M15 12H21" />
        </svg>
      );
    case "20":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <rect x="3" y="4" width="11" height="15" rx="1.5" transform="rotate(-12 3 4)" opacity="0.88" />
          <rect x="10" y="5" width="11" height="15" rx="1.5" stroke="#e6e6e6" strokeWidth="1.2" />
        </svg>
      );
    case "21":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <circle cx="12" cy="12" r="5" />
          <path d="M12 3V7M12 17V21M3 12H7M17 12H21" />
        </svg>
      );
    case "22":
      return (
        <svg width="21" height="18" viewBox="0 0 24 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M2 5H22V10C22 14.5 17.5 17.5 12 17.5C6.5 17.5 2 14.5 2 10V5Z" fill="currentColor" opacity="0.85" />
          <rect x="6" y="7" width="3" height="2" rx="0.5" fill="#e6e6e6" stroke="none" />
          <rect x="10.5" y="7" width="3" height="2" rx="0.5" fill="#e6e6e6" stroke="none" />
          <rect x="15" y="7" width="3" height="2" rx="0.5" fill="#e6e6e6" stroke="none" />
        </svg>
      );
    case "23":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12.5" r="7.5" />
          <path d="M7.5 7.5L6 4L9.5 6M16.5 7.5L18 4L14.5 6" />
          <circle cx="9.5" cy="11.5" r="0.9" fill="currentColor" />
          <circle cx="14.5" cy="11.5" r="0.9" fill="currentColor" />
          <path d="M9.5 15.2C10.5 16 13.5 16 14.5 15.2" />
        </svg>
      );
    default:
      return (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="3" />
          <circle cx="9" cy="9" r="1.2" fill="currentColor" />
          <circle cx="15" cy="15" r="1.2" fill="currentColor" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        </svg>
      );
  }
};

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

const CATEGORY_GAMES = {
  4: {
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
  45: {
    all: ["teen20v1"],
    20: ["teen20v1"],
    21: ["poker", "poker20", "poker6"],
    22: ["baccarat", "baccarat2", "29card"],
    23: ["dt20", "dt6", "dt202", "dtl20", "dt2"],
    24: ["card32", "card32eu"],
  },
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
  const navigate = useNavigate();
  const { user } = useUser();

  const currentTypeId = typeId || "4";
  const subTabs = SUB_TABS[currentTypeId] || SUB_TABS["4"];
  const activeSubTab = subTabs.find((tab) => tab.id === casinoId) || subTabs[0];
  const activeMainTab =
    MAIN_TABS.find((tab) => tab.id === currentTypeId) || MAIN_TABS[0];

  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const subTabsAnchorRef = useRef(null);

  // Smooth slow scroll on mobile open/refresh so Sub-Tabs sit right under the fixed header
  useEffect(() => {
    if (typeof window === "undefined" || window.innerWidth >= 1200) return;

    let rafId = null;
    let cancelled = false;

    const cancelScroll = () => {
      cancelled = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const startTimeout = setTimeout(() => {
      if (cancelled || !subTabsAnchorRef.current) return;

      const headerEl = document.querySelector(".header");
      const headerHeight = headerEl
        ? headerEl.getBoundingClientRect().height
        : parseFloat(
            getComputedStyle(document.documentElement).getPropertyValue(
              "--mobile-header-height"
            )
          ) || 89;

      const startY =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        0;
      const rectTop =
        subTabsAnchorRef.current.getBoundingClientRect().top + startY;
      const targetY = Math.max(0, Math.round(rectTop - headerHeight));
      const distance = targetY - startY;
      if (Math.abs(distance) <= 4) return;

      const duration = 900;
      const startTime = performance.now();
      const easeInOutCubic = (t) =>
        t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

      window.addEventListener("touchstart", cancelScroll, {
        passive: true,
        once: true,
      });
      window.addEventListener("wheel", cancelScroll, {
        passive: true,
        once: true,
      });

      const step = (now) => {
        if (cancelled) return;
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const nextY = startY + distance * easeInOutCubic(progress);
        window.scrollTo({ top: nextY, behavior: "instant" });
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        }
      };

      rafId = requestAnimationFrame(step);
    }, 320);

    return () => {
      clearTimeout(startTimeout);
      cancelScroll();
      window.removeEventListener("touchstart", cancelScroll);
      window.removeEventListener("wheel", cancelScroll);
    };
  }, [currentTypeId]);

  const games = useMemo(() => {
    if (!Array.isArray(casinoData)) return [];

    const typeGames = CATEGORY_GAMES[currentTypeId];
    if (!typeGames) return [];

    const activeSubId = activeSubTab?.id;
    let list = [];

    if (currentTypeId === "4" && activeSubId === "35") {
      list = casinoData.filter((game) => game?.gtype || game?.key);
    } else {
      const isCategoryAll =
        (currentTypeId === "45" && activeSubId === "148") ||
        (currentTypeId === "52" && activeSubId === "52") ||
        (currentTypeId === "19" && activeSubId === "19");

      const allowedGames = isCategoryAll
        ? typeGames.all || []
        : typeGames[activeSubId];

      if (!Array.isArray(allowedGames)) return [];

      list = casinoData.filter((game) => {
        const gameId = game?.gtype || game?.key;
        return allowedGames.includes(gameId);
      });
    }

    const q = searchQuery.trim().toLowerCase();
    if (!q) return list;

    return list.filter((game) => {
      const name = String(game?.name || game?.key || game?.gtype || "").toLowerCase();
      return name.includes(q);
    });
  }, [currentTypeId, activeSubTab, searchQuery]);

  const activeProviderLabel =
    currentTypeId === "19"
      ? "OUR VIRTUAL"
      : currentTypeId === "45"
        ? "OUR VIP CASINO"
        : currentTypeId === "52"
          ? "OUR PREMIUM CASINO"
          : "OUR CASINO";

  const handleProviderClick = (provider) => {
    if (provider.path) {
      navigate(provider.path);
      return;
    }
    if (!user?.role?.length) {
      showToast.error("Please login to access!");
      return;
    }
    showToast.error(`${provider.label} games coming soon!`);
  };

  return (
    <div className="home-page">
      <div className="d-none d-xl-block">
        <MenuTabs />
      </div>

      {/* ================================================
          MOBILE LIVE CASINO VIEW (Reference Match)
      ================================================= */}
      <div className="mob-live-casino-page d-xl-none">
        <div className="mob-lc-providers-section">
          <h3 className="mob-lc-section-title">PROVIDERS</h3>
          <div className="mob-lc-providers-grid">
            {MOBILE_PROVIDERS.map((provider) => {
              const isActive = provider.id === currentTypeId;
              return (
                <button
                  key={provider.id}
                  type="button"
                  className={`mob-lc-provider-card ${isActive ? "active" : ""}`}
                  onClick={() => handleProviderClick(provider)}
                >
                  <span className="mob-lc-provider-icon">
                    <ProviderIcon type={provider.icon} />
                  </span>
                  <span className="mob-lc-provider-name">{provider.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mob-lc-header-bar">
          <h3 className="mob-lc-section-title">{activeProviderLabel}</h3>
          <button
            type="button"
            className="mob-lc-search-toggle"
            aria-label="Search casino games"
            onClick={() => setShowMobileSearch((prev) => !prev)}
          >
            <i className="fas fa-search" aria-hidden="true" />
          </button>
        </div>

        {showMobileSearch && (
          <div className="mob-lc-search-row">
            <input
              type="search"
              className="mob-lc-search-input"
              placeholder="Search casino games..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
            />
          </div>
        )}

        <div className="mob-lc-subtabs-wrap" ref={subTabsAnchorRef}>
          <ul className="mob-lc-subtabs">
            {subTabs.map((tab) => {
              const isActive = tab.id === activeSubTab.id;
              return (
                <li className="mob-lc-subtab-item" key={tab.id}>
                  <Link
                    to={`/casino-list/LC/${currentTypeId}/${tab.id}`}
                    className={`mob-lc-subtab-link ${isActive ? "active" : ""}`}
                  >
                    <span className="mob-lc-subtab-icon">
                      <SubTabIcon id={tab.id} />
                    </span>
                    <span>{tab.name}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="mob-lc-grid">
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
            <div className="mob-lc-empty">No casino games available</div>
          )}
        </div>
      </div>

      {/* ================================================
          DESKTOP LIVE CASINO VIEW (Unchanged)
      ================================================= */}
      <div className="center-container d-none d-xl-block">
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
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: "bold",
                            textTransform: "uppercase",
                          }}
                        >
                          {tab.name}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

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
