import React, { useEffect, useMemo, useState } from "react";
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

const SlotsPage = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const [activeMainTab, setActiveMainTab] = useState("all");
  const [activeSubTab, setActiveSubTab] = useState("all");
  const [games, setGames] = useState([]);
  const [loadingGames, setLoadingGames] = useState(true);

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

  const filteredGames = useMemo(() => {
    const mainDef = MAIN_TABS.find((t) => t.key === activeMainTab) || MAIN_TABS[0];
    const subDef = SUB_TABS.find((t) => t.key === activeSubTab) || SUB_TABS[0];
    return games.filter((g) => {
      const gid = String(g?.gameId || g?.id || "").trim();
      if (!gid) return false;
      return mainDef.match(g) && subDef.match(g);
    });
  }, [games, activeMainTab, activeSubTab]);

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
    <div className="slots-page-wrapper">
      <MenuTabs />

      {/* Top main tab bar — dynamic --bg-secondary / --bg-primary */}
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

      {/* Second rounded-pill sub-tab bar — dynamic --bg-primary65 / --bg-primary */}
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
  );
};

export default SlotsPage;
