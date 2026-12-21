import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MenuTabs } from "@/components/LatestEvents";
import { useUser } from "@/Context/UserProvider";
import { showToast } from "@/libs/toast-utilis";
import { getVirtualCasinoGames } from "@/services/virtualCasino";
import "../slots/slots.css";
import "./fantasy-list.css";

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

const MOBILE_FANTASY_PROVIDERS = [
  { id: "dim-fantasy", label: "DIM FANTASY", icon: "diamond" },
  { id: "spribe", label: "SPRIBE", icon: "spribe" },
  { id: "pascal", label: "PASCAL", icon: "pascal" },
  { id: "our", label: "OUR", icon: "our" },
  { id: "smart", label: "SMART", icon: "smart" },
  { id: "scratch", label: "SCRATCH", icon: "our" },
  { id: "darwin", label: "DARWIN", icon: "darwin" },
  { id: "gemini", label: "GEMINI", icon: "gemini" },
  { id: "studio21", label: "STUDIO21", icon: "studio21" },
  { id: "beon", label: "BEON", icon: "beon" },
  { id: "jacktop", label: "JACKTOP", icon: "jacktop" },
  { id: "kingmidas", label: "KINGMIDAS", icon: "kingmidas" },
  { id: "aviatrix", label: "AVIATRIX", icon: "aviatrix" },
];

const FantasyProviderIcon = ({ type }) => {
  switch (type) {
    case "diamond":
      return (
        <svg width="28" height="22" viewBox="0 0 32 24" fill="none" aria-hidden="true">
          <polygon points="7,3 25,3 30,9 16,22 2,9" fill="#0d6efd" />
          <polygon points="7,3 16,3 12,9 2,9" fill="#50b4ff" />
          <polygon points="16,3 25,3 30,9 20,9" fill="#0044aa" />
          <text x="16" y="13.5" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="900">DF</text>
        </svg>
      );
    case "spribe":
      return (
        <span style={{ fontSize: "24px", fontWeight: 900, color: "#d64545", lineHeight: 1 }} aria-hidden="true">
          S
        </span>
      );
    case "pascal":
      return (
        <span style={{ fontSize: "13px", fontWeight: 900, color: "#1d5fe2", letterSpacing: "-0.3px", lineHeight: 1 }} aria-hidden="true">
          <span style={{ color: "#e5a93b", marginRight: "2px" }}>P</span>PASCAL
        </span>
      );
    case "our":
      return (
        <span style={{ fontSize: "15px", fontWeight: 900, color: "#e88835", letterSpacing: "-0.5px", lineHeight: 1, textShadow: "1px 1px 0 #111" }} aria-hidden="true">
          OUR
        </span>
      );
    case "smart":
      return (
        <span style={{ fontSize: "11px", fontWeight: 900, color: "#f5a623", lineHeight: 1, display: "inline-flex", alignItems: "center", gap: "3px" }} aria-hidden="true">
          <span style={{ background: "#f5a623", color: "#fff", borderRadius: "4px", padding: "1px 4px", fontSize: "12px" }}>S</span>
          <span>SMARTSOFT</span>
        </span>
      );
    case "darwin":
      return (
        <svg width="34" height="18" viewBox="0 0 38 20" fill="none" aria-hidden="true">
          <polygon points="2,2 8,2 14,18 8,18" fill="#b7b32e" />
          <polygon points="14,10 20,2 25,2 19,10" fill="#c7c443" />
          <polygon points="22,18 28,2 34,2 28,18" fill="#b7b32e" />
        </svg>
      );
    case "gemini":
      return (
        <svg width="26" height="22" viewBox="0 0 28 24" fill="none" aria-hidden="true">
          <path d="M5 3C10 7 10 17 5 21M23 3C18 7 18 17 23 21" stroke="#b6875b" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="14" cy="12" r="7" stroke="#c89f76" strokeWidth="1.4" />
        </svg>
      );
    case "studio21":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#1f1f1f" strokeWidth="2.4" />
          <path d="M12 2.5A9.5 9.5 0 0 1 21.5 12" stroke="#15c6d6" strokeWidth="2.4" />
          <path d="M21.5 12A9.5 9.5 0 0 1 12 21.5" stroke="#e4519a" strokeWidth="2.4" />
          <circle cx="12" cy="10.2" r="2.2" fill="#111" />
          <circle cx="9.6" cy="13.8" r="2.2" fill="#111" />
          <circle cx="14.4" cy="13.8" r="2.2" fill="#111" />
        </svg>
      );
    case "beon":
      return (
        <span style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", lineHeight: 0.95 }} aria-hidden="true">
          <span style={{ fontSize: "13px", fontWeight: 900, color: "#9da56d", letterSpacing: "0.5px" }}>BEON</span>
          <span style={{ fontSize: "6px", fontWeight: 700, color: "#b7bc96", letterSpacing: "0.6px" }}>GAMING</span>
        </span>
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
    case "kingmidas":
      return (
        <svg width="26" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true">
          <path d="M3 19V5L9.5 11L14 4L18.5 11L25 5V19H3Z" fill="#cfa34b" />
          <rect x="6" y="16.5" width="16" height="2.5" fill="#a67c2c" />
        </svg>
      );
    case "aviatrix":
      return (
        <svg width="26" height="22" viewBox="0 0 28 22" fill="none" aria-hidden="true">
          <path d="M4 18L13 11L17 4L21 9L14 14L24 18L16 17L10 20L4 18Z" fill="#7c63d6" />
        </svg>
      );
    default:
      return null;
  }
};

const FantasyListPage = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const [activeTab, setActiveTab] = useState("all");
  const [mobileProvider, setMobileProvider] = useState("dim-fantasy");
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const activeTitleRef = useRef(null);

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

  // Slow smooth auto-scroll on mobile open/refresh so the active provider & games sit cleanly in view
  useEffect(() => {
    if (loading) return;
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
      if (cancelled || !activeTitleRef.current) return;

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
        activeTitleRef.current.getBoundingClientRect().top + startY;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetY = Math.min(
        maxScroll,
        Math.max(0, Math.round(rectTop - headerHeight))
      );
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
  }, [loading]);

  const filteredGames = useMemo(() => {
    if (activeTab === "all") return games;
    return games.filter(
      (g) => String(g?.category || "").toLowerCase() === activeTab
    );
  }, [games, activeTab]);

  const activeProviderLabel =
    MOBILE_FANTASY_PROVIDERS.find((p) => p.id === mobileProvider)?.label ||
    "DIM FANTASY";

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
    <div className="slots-page-wrapper mob-fantasy-enabled">
      <div className="d-none d-xl-block">
        <MenuTabs />
      </div>

      {/* ================================================
          MOBILE FANTASY GAMES VIEW (Reference Match)
      ================================================= */}
      <div className="mob-fantasy-view d-xl-none">
        <div className="mob-fantasy-providers-section">
          <h3 className="mob-fantasy-section-title">PROVIDERS</h3>
          <div className="mob-fantasy-providers-grid">
            {MOBILE_FANTASY_PROVIDERS.map((provider) => (
              <button
                key={provider.id}
                type="button"
                className={`mob-fantasy-provider-card ${
                  mobileProvider === provider.id ? "active" : ""
                }`}
                onClick={() => setMobileProvider(provider.id)}
              >
                <span className="mob-fantasy-provider-icon">
                  <FantasyProviderIcon type={provider.icon} />
                </span>
                <span className="mob-fantasy-provider-name">{provider.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mob-fantasy-active-title" ref={activeTitleRef}>
          <h3 className="mob-fantasy-section-title">{activeProviderLabel}</h3>
        </div>

        {loading ? (
          <div className="slots-grid">
            {Array.from({ length: 9 }).map((_, idx) => (
              <div key={idx} className="slots-skeleton" />
            ))}
          </div>
        ) : filteredGames.length === 0 ? (
          <div className="mob-fantasy-empty">No fantasy games available.</div>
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
                    loading={idx < 9 ? "eager" : "lazy"}
                    decoding="async"
                    onError={(e) => {
                      if (e.currentTarget.dataset.fallbackApplied) return;
                      e.currentTarget.dataset.fallbackApplied = "1";
                      if (e.currentTarget.src !== urls.fallback) {
                        e.currentTarget.src = urls.fallback;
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
          DESKTOP FANTASY GAMES VIEW (Unchanged)
      ================================================= */}
      <div className="d-none d-xl-block">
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
    </div>
  );
};

export default FantasyListPage;
