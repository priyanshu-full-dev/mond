import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MenuTabs } from "@/components/LatestEvents";
import { useUser } from "@/Context/UserProvider";
import { showToast } from "@/libs/toast-utilis";
import { getVirtualCasinoGames } from "@/services/virtualCasino";
import "../slots/slots.css";
import "./CrashGames.css";

const AVIATOR_IMAGE = "https://sitethemedata.com/casino_icons/other/aviator/1.jpg";

function isVimaanGame(game) {
  const code = String(game?.code || "").toLowerCase();
  const id = String(game?.id || "").trim();
  const name = String(game?.name || "").toLowerCase();
  return code === "vimaanlive" || id === "88.0034" || name.includes("vimaan");
}

function getCardUrls(game) {
  if (isVimaanGame(game)) {
    return {
      primary: AVIATOR_IMAGE,
      fallback: "https://launch.nexorng.com/cards/vimaanlive/thumb-anim.webp",
    };
  }
  const code = game?.code || game?.id;
  return {
    primary: `https://launch.nexorng.com/cards/${code}/thumb-anim.webp`,
    fallback: `https://launch.nexorng.cc/cards/${code}/thumb-anim.webp`,
  };
}

export default function AviatorListPage() {
  const navigate = useNavigate();
  const { user } = useUser();

  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        setLoading(true);
        const { games: list } = await getVirtualCasinoGames(["crash"]);
        const arr = Array.isArray(list) ? [...list] : [];
        const hasVimaan = arr.some(isVimaanGame);
        if (!hasVimaan) {
          arr.unshift({ id: "88.0034", code: "vimaanlive", name: "Vimaan", category: "crash" });
        } else {
          arr.sort((a, b) => (isVimaanGame(b) ? 1 : 0) - (isVimaanGame(a) ? 1 : 0));
        }
        if (active) setGames(arr);
      } catch (err) {
        console.error("Failed to load NexoRNG crash games:", err);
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
    if (isVimaanGame(game)) {
      navigate("/vimaan");
      return;
    }
    const gid = String(game?.code || game?.id || "").trim();
    const gname = String(game?.name || "Crash Game").trim();
    navigate(
      `/slot-lobby?provider=nexorng&gameId=${encodeURIComponent(gid)}&name=${encodeURIComponent(gname)}&from=${encodeURIComponent("/aviator-list")}`
    );
  };

  return (
    <div className="slots-page-wrapper aviator-crash-page">
      <div className="d-none d-xl-block">
        <MenuTabs />
      </div>

      {loading ? (
        <div className="slots-grid">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="slots-skeleton" />
          ))}
        </div>
      ) : games.length === 0 ? (
        <div className="text-center py-5 fw-bold text-muted">
          No crash games available.
        </div>
      ) : (
        <div className="slots-grid">
          {games.map((game, idx) => {
            const code = game?.code || game?.id;
            const urls = getCardUrls(game);
            return (
              <button
                type="button"
                key={game?.id || code || idx}
                className="slots-card"
                onClick={() => handleGameClick(game)}
                title={game?.name || "Crash Game"}
                aria-label={`Play ${game?.name || "Crash Game"}`}
              >
                <img
                  src={urls.primary}
                  alt={game?.name || "Crash Game"}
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
}
