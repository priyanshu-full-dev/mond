import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MenuTabs } from "@/components/LatestEvents";
import { useUser } from "@/Context/UserProvider";
import { showToast } from "@/libs/toast-utilis";
import { getVirtualCasinoGames } from "@/services/virtualCasino";
import "../slots/slots.css";

function getCardUrls(code) {
  return {
    primary: `https://launch.nexorng.com/cards/${code}/thumb-anim.webp`,
    fallback: `https://launch.nexorng.cc/cards/${code}/thumb-anim.webp`,
  };
}

const FANTASY_TABS = [
  { key: "all", label: "All Games" },
  { key: "arcade", label: "Arcade" },
  { key: "dice", label: "Dice" },
  { key: "roulette", label: "Roulette" },
  { key: "cards", label: "Cards" },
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
        const { games: list } = await getVirtualCasinoGames([
          "arcade",
          "dice",
          "roulette",
          "cards",
        ]);
        if (active) setGames(Array.isArray(list) ? list : []);
      } catch (err) {
        console.error("Failed to load NexoRNG fantasy games:", err);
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
    if (activeTab === "all") return games;
    return games.filter(
      (g) => String(g?.category || "").toLowerCase() === activeTab
    );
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
    const gid = String(game?.code || game?.id || "").trim();
    const gname = String(game?.name || "Fantasy Game").trim();
    navigate(
      `/slot-lobby?provider=nexorng&gameId=${encodeURIComponent(gid)}&name=${encodeURIComponent(gname)}&from=${encodeURIComponent("/fantasy-list")}`
    );
  };

  return (
    <div className="slots-page-wrapper">
      <MenuTabs />

      <div className="slots-main-tabs">
        {FANTASY_TABS.map((tab) => (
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
            const code = game?.code || game?.id;
            const urls = getCardUrls(code);
            return (
              <button
                type="button"
                key={game?.id || code || idx}
                className="slots-card"
                onClick={() => handleGameClick(game)}
                title={game?.name || "Fantasy Game"}
                aria-label={`Play ${game?.name || "Fantasy Game"}`}
              >
                <img
                  src={urls.primary}
                  alt={game?.name || "Fantasy Game"}
                  loading={idx < 10 ? "eager" : "lazy"}
                  decoding="async"
                  onError={(e) => {
                    if (e.currentTarget.dataset.fallbackApplied) return;
                    e.currentTarget.dataset.fallbackApplied = "1";
                    if (e.currentTarget.src !== urls.fallback) {
                      e.currentTarget.src = urls.fallback;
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
