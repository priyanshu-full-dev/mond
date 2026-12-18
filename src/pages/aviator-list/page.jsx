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

const CRASH_REGEX =
  /atomic|bomb|balloon|jump|strike|fire|burn|shock|thunder|jet|volt|xtra|scratch|instant|mega|wheel|spin|win|hot|fortune|wildy/;

const CRASH_TABS = [
  { key: "all", label: "All Crash", match: () => true },
  {
    key: "instant",
    label: "Instant Win",
    match: (g) => /scratch|instant|mega|strike|jump|balloon|bomb/.test(nameOf(g)),
  },
  {
    key: "turbo",
    label: "Turbo & Fire",
    match: (g) => /atomic|fire|burn|shock|thunder|jet|volt|xtra|hot/.test(nameOf(g)),
  },
  {
    key: "wheel",
    label: "Wheel & Spin",
    match: (g) => /wheel|spin|fortune/.test(nameOf(g)),
  },
];

export default function AviatorListPage() {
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
        const crashList = (Array.isArray(list) ? list : []).filter((g) =>
          CRASH_REGEX.test(nameOf(g))
        );
        if (active) setGames(crashList);
      } catch (err) {
        console.error("Failed to load crash games:", err);
        if (active) showToast.error("Unable to load crash games right now.");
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
    const def = CRASH_TABS.find((t) => t.key === activeTab) || CRASH_TABS[0];
    return games.filter((g) => def.match(g));
  }, [games, activeTab]);

  const handleGameClick = (game) => {
    if (!user?._id) {
      showToast.error("Please login to play Crash games");
      navigate("/login");
      return;
    }
    if (!["user", "demo"].includes(user.role)) {
      showToast.error("Only player accounts can play crash games");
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
    const gname = String(game?.name || "Crash Game").trim();
    navigate(
      `/slot-lobby?gameId=${encodeURIComponent(gid)}&name=${encodeURIComponent(gname)}&from=${encodeURIComponent("/aviator-list")}`
    );
  };

  return (
    <div className="slots-page-wrapper">
      <MenuTabs />

      <div className="slots-main-tabs">
        {CRASH_TABS.map((tab) => (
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
          No crash games available.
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
                title={game.name || "Crash Game"}
                aria-label={`Play ${game.name || "Crash Game"}`}
              >
                <img
                  src={imgs.primary}
                  alt={game.name || "Crash Game"}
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
}
