import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MenuTabs } from "@/components/LatestEvents";
import { useUser } from "@/Context/UserProvider";
import { showToast } from "@/libs/toast-utilis";
import { getSlotGames } from "@/services/slots";
import slotGamesData from "../../../data/slotGames.json";
import "./slots.css";

const LOCAL_FILE_BY_SLUG = slotGamesData.reduce((acc, item) => {
  const filename = String(item?.image || "").split("/").pop();
  if (filename) {
    const slug = filename.replace(/\.[^.]+$/, "").toLowerCase();
    acc[slug] = filename;
  }
  return acc;
}, {});

function resolveSlotCardImages(game) {
  const slug = String(game?.slug || "").trim().toLowerCase();
  const exactFilename = slug ? LOCAL_FILE_BY_SLUG[slug] : "";
  if (exactFilename) {
    return {
      primary: `https://slots.igambliglobal.us/cards/${exactFilename}`,
      fallback: `https://games.globalplay.in/pg-slot-media/thumbnails/2x2/${exactFilename}`,
    };
  }
  const thumb = String(game?.thumbnailUrl || game?.image || "").trim();
  const gifFallback = slug
    ? `https://slots.igambliglobal.us/cards/${slug}.gif`
    : thumb;
  return {
    primary: thumb || gifFallback,
    fallback: gifFallback,
  };
}

const nameOf = (g) => `${String(g?.name || "")} ${String(g?.slug || "")}`.toLowerCase();

const MAIN_TABS = [
  { key: "all", label: "All Slots", match: () => true },
  {
    key: "fruits",
    label: "Fruits",
    match: (g) => /fruit|tropic|cocktail|sweet|cherry|bonanza|valentine|beach/.test(nameOf(g)),
  },
  {
    key: "books",
    label: "Books",
    match: (g) => /book|parchment|tribe/.test(nameOf(g)),
  },
  {
    key: "gems",
    label: "Gems & 777",
    match: (g) => /gem|stone|diamond|opal|jewel|\b7\b|\b77\b|7s|777|bar|gold|riches/.test(nameOf(g)),
  },
  {
    key: "adventure",
    label: "Adventure",
    match: (g) =>
      /pirate|pharaoh|sands|egypt|aztec|mummy|tomb|temple|dragon|viking|samurai|knight|gladiator|warrior|bandit|mafia|quest|treasure|goblin|hell|zeus|arena/.test(
        nameOf(g)
      ),
  },
  {
    key: "wild",
    label: "Wild & Wheel",
    match: (g) => /wild|wheel|spin|retro|xtra|lucky|fortune|hot/.test(nameOf(g)),
  },
  {
    key: "scratch",
    label: "Scratch",
    match: (g) => /scratch|instant win|mega prize/.test(nameOf(g)),
  },
];

const SUB_TABS = [
  { key: "all", label: "All Games", match: () => true },
  {
    key: "slot",
    label: "Slot Game",
    match: (g) => !/scratch|instant win|mega prize/.test(nameOf(g)),
  },
  {
    key: "scratch",
    label: "Scratch Game",
    match: (g) => /scratch|instant win|mega prize/.test(nameOf(g)),
  },
  {
    key: "book",
    label: "Book Game",
    match: (g) => /book|parchment/.test(nameOf(g)),
  },
  {
    key: "classic",
    label: "Classic 777",
    match: (g) => /\b7\b|\b77\b|7s|777|bar|gem|diamond/.test(nameOf(g)),
  },
  {
    key: "wheel",
    label: "Wheel & Wild",
    match: (g) => /wheel|wild|spin/.test(nameOf(g)),
  },
  {
    key: "hot",
    label: "Hot Games",
    match: (g) => /hot|fire|burn|xtra|lucky|mega/.test(nameOf(g)),
  },
];

const MOBILE_SLOT_PROVIDERS = [
  "JILI",
  "AMIGO",
  "TURBO GAMES",
  "RED TIGER",
  "1X2 GAMING",
  "BB GAMES",
  "BOOONGO",
  "DRAGOON SOFT",
  "EVOPLAY",
  "FANTASMA GAMES",
  "HABANERO",
  "HACKSAW GAMING",
  "IRON DOG STUDIO",
  "KALAMBA GAMES",
  "LADY LUCK",
  "NOLIMIT CITY",
  "OMI GAMING",
  "ONETOUCH",
  "PLAYPEARLS",
  "PUSH GAMING",
  "QUICKSPIN",
  "RELAX GAMING",
  "RTG SLOTS",
  "SPEARHEAD STUDIOS",
  "SLOTMILL",
  "SPLITROCK GAMING",
  "THUNDERKICK",
  "WOOHOO GAMES",
  "YGGDRASIL",
  "VIRTUAL GAMES",
  "KINGMIDAS",
  "EGT",
];

const MOBILE_SLOT_TABS = [
  { key: "slot", label: "Slot Game", match: () => true },
  {
    key: "table",
    label: "Table Game",
    match: (g) => /table|poker|blackjack|roulette|baccarat|card|dice|sic/.test(nameOf(g)),
  },
  {
    key: "fish",
    label: "Fish Game",
    match: (g) => /fish|hook|ocean|sea|shark|aqua|water/.test(nameOf(g)),
  },
  {
    key: "crash",
    label: "Crash Game",
    match: (g) => /crash|fly|jet|aviator|rocket|mine|plinko|boom|xtra|turbo/.test(nameOf(g)),
  },
];

const SlotMachineIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M4 5C4 3.9 4.9 3 6 3H15C16.1 3 17 3.9 17 5V16H18.5V10.5H19.8V17.5H17V19H18.5V21H2.5V19H4V5ZM6.5 7V13.5H14.5V7H6.5Z" />
    <rect x="7.4" y="8.2" width="1.8" height="4.1" rx="0.3" />
    <rect x="9.8" y="8.2" width="1.8" height="4.1" rx="0.3" />
    <rect x="12.2" y="8.2" width="1.8" height="4.1" rx="0.3" />
    <circle cx="19.15" cy="8.5" r="1.8" />
    <rect x="6.5" y="15.5" width="8" height="1.8" rx="0.6" />
  </svg>
);

const SlotsPage = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const [activeMainTab, setActiveMainTab] = useState("all");
  const [activeSubTab, setActiveSubTab] = useState("all");
  const [games, setGames] = useState([]);
  const [loadingGames, setLoadingGames] = useState(true);

  // Mobile state
  const [mobileProvider, setMobileProvider] = useState("JILI");
  const [mobileTab, setMobileTab] = useState("slot");
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [mobileSearch, setMobileSearch] = useState("");
  const mobSubTabsRef = useRef(null);

  useEffect(() => {
    let active = true;
    const loadGames = async () => {
      try {
        setLoadingGames(true);
        const list = await getSlotGames();
        if (active) setGames(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error("Failed to load slot games:", err);
        if (active) showToast.error("Unable to load slot games right now.");
      } finally {
        if (active) setLoadingGames(false);
      }
    };
    loadGames();
    return () => {
      active = false;
    };
  }, []);

  // Slow smooth auto-scroll on mobile open/refresh so Sub-Tabs sit right under the fixed header
  useEffect(() => {
    if (loadingGames) return;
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
      if (cancelled || !mobSubTabsRef.current) return;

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
        mobSubTabsRef.current.getBoundingClientRect().top + startY;
      const targetY = Math.max(0, Math.round(rectTop - headerHeight));
      const distance = targetY - startY;
      if (Math.abs(distance) <= 4) return;

      const duration = 950;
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
  }, [loadingGames]);

  const filteredGames = useMemo(() => {
    const mainDef = MAIN_TABS.find((t) => t.key === activeMainTab) || MAIN_TABS[0];
    const subDef = SUB_TABS.find((t) => t.key === activeSubTab) || SUB_TABS[0];
    return games.filter((g) => {
      const gid = String(g?.gameId || g?.id || "").trim();
      if (!gid) return false;
      return mainDef.match(g) && subDef.match(g);
    });
  }, [games, activeMainTab, activeSubTab]);

  const mobileFilteredGames = useMemo(() => {
    const tabDef = MOBILE_SLOT_TABS.find((t) => t.key === mobileTab) || MOBILE_SLOT_TABS[0];
    const q = mobileSearch.trim().toLowerCase();
    return games.filter((g) => {
      const gid = String(g?.gameId || g?.id || "").trim();
      if (!gid) return false;
      if (!tabDef.match(g)) return false;
      if (q && !nameOf(g).includes(q)) return false;
      return true;
    });
  }, [games, mobileTab, mobileSearch]);

  const handleGameClick = (game) => {
    if (!user?._id) {
      showToast.error("Please login to play Slot games");
      navigate("/login");
      return;
    }
    if (!["user", "demo"].includes(user.role)) {
      showToast.error("Only player accounts can play slot games");
      return;
    }
    if (user.userLock) {
      showToast.error("Your account is locked. Please contact support.");
      return;
    }
    if (user.betLock) {
      showToast.error("Betting is locked for your account.");
      return;
    }
    const gid = String(game?.gameId || game?.id || "").trim();
    const gname = String(game?.name || "Slot Game").trim();
    navigate(
      `/slot-lobby?gameId=${encodeURIComponent(gid)}&name=${encodeURIComponent(gname)}&from=${encodeURIComponent("/slots")}`
    );
  };

  return (
    <div className="slots-page-wrapper mob-slots-enabled">
      <div className="d-none d-xl-block">
        <MenuTabs />
      </div>

      {/* ================================================
          MOBILE SLOTS VIEW (Reference Match)
      ================================================= */}
      <div className="mob-slots-view d-xl-none">
        <div className="mob-slots-providers-section">
          <h3 className="mob-slots-section-title">PROVIDERS</h3>
          <div className="mob-slots-providers-grid">
            {MOBILE_SLOT_PROVIDERS.map((provider) => (
              <button
                key={provider}
                type="button"
                className={`mob-slots-provider-btn ${
                  mobileProvider === provider ? "active" : ""
                }`}
                onClick={() => {
                  setMobileProvider(provider);
                  setMobileTab("slot");
                }}
              >
                {provider}
              </button>
            ))}
          </div>
        </div>

        <div className="mob-slots-header-bar">
          <h3 className="mob-slots-section-title">{mobileProvider}</h3>
          <button
            type="button"
            className="mob-slots-search-toggle"
            aria-label="Search slot games"
            onClick={() => setShowMobileSearch((prev) => !prev)}
          >
            <i className="fas fa-search" aria-hidden="true" />
          </button>
        </div>

        {showMobileSearch && (
          <div className="mob-slots-search-row">
            <input
              type="search"
              className="mob-slots-search-input"
              placeholder="Search slot games..."
              value={mobileSearch}
              onChange={(e) => setMobileSearch(e.target.value)}
              autoFocus
            />
          </div>
        )}

        <div className="mob-slots-subtabs-wrap" ref={mobSubTabsRef}>
          <div className="mob-slots-subtabs">
            {MOBILE_SLOT_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`mob-slots-subtab-btn ${
                  mobileTab === tab.key ? "active" : ""
                }`}
                onClick={() => setMobileTab(tab.key)}
              >
                <span className="mob-slots-subtab-icon">
                  <SlotMachineIcon />
                </span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {loadingGames ? (
          <div className="slots-grid">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div key={idx} className="slots-skeleton" />
            ))}
          </div>
        ) : mobileFilteredGames.length === 0 ? (
          <div className="mob-slots-empty">
            No slot games available in this category.
          </div>
        ) : (
          <div className="slots-grid">
            {mobileFilteredGames.map((game, idx) => {
              const imgs = resolveSlotCardImages(game);
              return (
                <button
                  type="button"
                  key={game.gameId || game.id || idx}
                  className="slots-card"
                  onClick={() => handleGameClick(game)}
                  title={game.name || "Slot Game"}
                  aria-label={`Play ${game.name || "Slot Game"}`}
                >
                  <img
                    src={imgs.primary}
                    alt={game.name || "Slot Game"}
                    loading={idx < 12 ? "eager" : "lazy"}
                    decoding="async"
                    onError={(e) => {
                      if (e.currentTarget.dataset.fallbackApplied) return;
                      e.currentTarget.dataset.fallbackApplied = "1";
                      if (imgs.fallback && e.currentTarget.src !== imgs.fallback) {
                        e.currentTarget.src = imgs.fallback;
                      }
                    }}
                  />
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ================================================
          DESKTOP SLOTS VIEW (Unchanged)
      ================================================= */}
      <div className="d-none d-xl-block">
        <div className="slots-main-tabs">
          {MAIN_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              className={`slots-main-tab-btn ${activeMainTab === tab.key ? "active" : ""}`}
              onClick={() => {
                setActiveMainTab(tab.key);
                setActiveSubTab("all");
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="slots-sub-tabs-bar">
          <div className="slots-sub-tabs">
            {SUB_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                className={`slots-sub-tab-btn ${activeSubTab === tab.key ? "active" : ""}`}
                onClick={() => setActiveSubTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {loadingGames ? (
          <div className="slots-grid">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div key={idx} className="slots-skeleton" />
            ))}
          </div>
        ) : filteredGames.length === 0 ? (
          <div className="text-center py-5 fw-bold text-muted">
            No slot games available in this category.
          </div>
        ) : (
          <div className="slots-grid">
            {filteredGames.map((game, idx) => {
              const imgs = resolveSlotCardImages(game);
              return (
                <button
                  type="button"
                  key={game.gameId || game.id || idx}
                  className="slots-card"
                  onClick={() => handleGameClick(game)}
                  title={game.name || "Slot Game"}
                  aria-label={`Play ${game.name || "Slot Game"}`}
                >
                  <img
                    src={imgs.primary}
                    alt={game.name || "Slot Game"}
                    loading={idx < 10 ? "eager" : "lazy"}
                    decoding="async"
                    onError={(e) => {
                      if (e.currentTarget.dataset.fallbackApplied) return;
                      e.currentTarget.dataset.fallbackApplied = "1";
                      if (imgs.fallback && e.currentTarget.src !== imgs.fallback) {
                        e.currentTarget.src = imgs.fallback;
                      }
                    }}
                  />
                  <div className="slots-card-play">
                    <span>Play</span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default SlotsPage;
