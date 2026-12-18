import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MenuTabs } from "@/components/LatestEvents";
import { useUser } from "@/Context/UserProvider";
import { showToast } from "@/libs/toast-utilis";
import { getSlotGames } from "@/services/slots";
import slotGamesData from "../../../data/slotGames.json";
import "../slots/slots.css";

const LOCAL_FILE_BY_SLUG = slotGamesData.reduce((acc, item) => {
  const filename = String(item?.image || "").split("/").pop();
  if (filename) {
    const slug = filename.replace(/\.[^.]+$/, "").toLowerCase();
    acc[slug] = filename;
  }
  return acc;
}, {});

function resolveCardImages(game) {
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

const FANTASY_REGEX =
  /dragon|magic|arcane|booo|voodoo|goblin|hell|zeus|pharaoh|mummy|immortal|viking|samurai|knight|gladiator|warrior|aztec|temple|pyramid|tomb|pirate|monolith|arena|legend|tribe|parchment|opal|galaxy|space|frost|book of|sands|treasure|quest|spooky|mafia|bandit|arabian/;

const FANTASY_MAIN_TABS = [
  { key: "all", label: "All Fantasy", match: () => true },
  {
    key: "myth",
    label: "Myth & Legends",
    match: (g) => /dragon|zeus|hell|pharaoh|mummy|aztec|immortal|legend|monolith|arena|arabian/.test(nameOf(g)),
  },
  {
    key: "magic",
    label: "Magic & Arcane",
    match: (g) => /magic|arcane|booo|voodoo|spooky|frost|opal|goblin/.test(nameOf(g)),
  },
  {
    key: "warriors",
    label: "Warriors",
    match: (g) => /viking|samurai|knight|gladiator|warrior|pirate|bandit|mafia/.test(nameOf(g)),
  },
  {
    key: "books",
    label: "Books & Quests",
    match: (g) => /book of|parchment|tribe|quest|treasure|temple|pyramid|tomb|sands/.test(nameOf(g)),
  },
  {
    key: "space",
    label: "Space & Sci-Fi",
    match: (g) => /space|galaxy|future|glitch/.test(nameOf(g)),
  },
];

const FantasyListPage = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const [activeTab, setActiveTab] = useState("all");
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        const list = await getSlotGames();
        const fantasyOnly = (Array.isArray(list) ? list : []).filter((g) =>
          FANTASY_REGEX.test(nameOf(g))
        );
        if (active) setGames(fantasyOnly);
      } catch (err) {
        console.error("Failed to load fantasy games:", err);
        if (active) showToast.error("Unable to load fantasy games right now.");
      } finally {
        if (active) setLoading(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const filteredGames = useMemo(() => {
    const def = FANTASY_MAIN_TABS.find((t) => t.key === activeTab) || FANTASY_MAIN_TABS[0];
    return games.filter((g) => def.match(g));
  }, [games, activeTab]);

  const handleGameClick = (game) => {
    if (!user?._id) {
      showToast.error("Please login to play Fantasy games");
      navigate("/login");
      return;
    }
    if (!["user", "demo"].includes(user.role)) {
      showToast.error("Only player accounts can play fantasy games");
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
    const gname = String(game?.name || "Fantasy Game").trim();
    navigate(
      `/slot-lobby?gameId=${encodeURIComponent(gid)}&name=${encodeURIComponent(gname)}&from=${encodeURIComponent("/fantasy-list")}`
    );
  };

  return (
    <div className="slots-page-wrapper">
      <MenuTabs />

      <div className="slots-main-tabs">
        {FANTASY_MAIN_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`slots-main-tab-btn ${activeTab === tab.key ? "active" : ""}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="slots-grid">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="slots-skeleton" />
          ))}
        </div>
      ) : filteredGames.length === 0 ? (
        <div className="text-center py-5 fw-bold text-muted">
          No fantasy games available.
        </div>
      ) : (
        <div className="slots-grid">
          {filteredGames.map((game, idx) => {
            const imgs = resolveCardImages(game);
            return (
              <button
                type="button"
                key={game.gameId || game.id || idx}
                className="slots-card"
                onClick={() => handleGameClick(game)}
                title={game.name || "Fantasy Game"}
                aria-label={`Play ${game.name || "Fantasy Game"}`}
              >
                <img
                  src={imgs.primary}
                  alt={game.name || "Fantasy Game"}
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

export default FantasyListPage;
