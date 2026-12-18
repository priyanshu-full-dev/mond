import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import moment from "moment";
import { MenuTabs } from "@/components/LatestEvents";
import { useUser } from "@/Context/UserProvider";
import { showToast } from "@/libs/toast-utilis";
import { getSlotGames, getSlotRounds } from "@/services/slots";
import slotGamesData from "../../../data/slotGames.json";
import CustomPagination from "@/components/CustomPagination";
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

function isScratchGame(game) {
  return (
    /scratch/i.test(String(game?.name || "")) ||
    /scratch/i.test(String(game?.slug || ""))
  );
}

const SlotsPage = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  // Top bar: "games" | "history"
  const [activeMainTab, setActiveMainTab] = useState("games");
  // Second pill bar: "all" | "slot" | "scratch"
  const [activeCategory, setActiveCategory] = useState("all");

  const [games, setGames] = useState([]);
  const [loadingGames, setLoadingGames] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  // Bet history state (fetched from existing Bet model via /api/slots/rounds)
  const [rounds, setRounds] = useState([]);
  const [loadingRounds, setLoadingRounds] = useState(false);
  const [historySearch, setHistorySearch] = useState("");
  const [historyPage, setHistoryPage] = useState(1);
  const [historyTotalPages, setHistoryTotalPages] = useState(1);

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

  const fetchRounds = async (page = 1, search = historySearch) => {
    if (!user?._id) return;
    try {
      setLoadingRounds(true);
      const res = await getSlotRounds({ page, limit: 20, search });
      setRounds(res.rounds || []);
      setHistoryPage(res.page || page);
      setHistoryTotalPages(res.totalPages || 1);
    } catch {
      setRounds([]);
    } finally {
      setLoadingRounds(false);
    }
  };

  useEffect(() => {
    if (activeMainTab === "history" && user?._id) {
      fetchRounds(1, historySearch);
    }
  }, [activeMainTab, user?._id]);

  const categoryCounts = useMemo(() => {
    const scratch = games.filter(isScratchGame).length;
    return {
      all: games.length,
      slot: games.length - scratch,
      scratch,
    };
  }, [games]);

  const filteredGames = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return games.filter((g) => {
      const gid = String(g?.gameId || g?.id || "").trim();
      if (!gid) return false;
      if (activeCategory === "scratch" && !isScratchGame(g)) return false;
      if (activeCategory === "slot" && isScratchGame(g)) return false;
      if (!q) return true;
      return (
        String(g?.name || "").toLowerCase().includes(q) ||
        String(g?.slug || "").toLowerCase().includes(q) ||
        gid.toLowerCase().includes(q)
      );
    });
  }, [games, searchQuery, activeCategory]);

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
      `/slot-lobby?gameId=${encodeURIComponent(gid)}&name=${encodeURIComponent(gname)}`
    );
  };

  return (
    <div className="slots-page-wrapper">
      <MenuTabs />

      {/* Top main tab bar (dynamic --bg-secondary / --bg-primary) */}
      <div className="slots-main-tabs">
        <button
          type="button"
          className={`slots-main-tab-btn ${activeMainTab === "games" && activeCategory === "all" ? "active" : ""}`}
          onClick={() => {
            setActiveMainTab("games");
            setActiveCategory("all");
          }}
        >
          Slots ({categoryCounts.all})
        </button>
        <button
          type="button"
          className={`slots-main-tab-btn ${activeMainTab === "games" && activeCategory === "scratch" ? "active" : ""}`}
          onClick={() => {
            setActiveMainTab("games");
            setActiveCategory("scratch");
          }}
        >
          Scratch ({categoryCounts.scratch})
        </button>
        {user?._id && (
          <button
            type="button"
            className={`slots-main-tab-btn ${activeMainTab === "history" ? "active" : ""}`}
            onClick={() => setActiveMainTab("history")}
          >
            Bet History
          </button>
        )}
      </div>

      {/* Second rounded-pill sub-tab bar (dynamic --bg-primary65 / --bg-primary) */}
      <div className="slots-sub-tabs-bar">
        {activeMainTab === "games" ? (
          <>
            <div className="slots-sub-tabs">
              <button
                type="button"
                className={`slots-sub-tab-btn ${activeCategory === "all" ? "active" : ""}`}
                onClick={() => setActiveCategory("all")}
              >
                All Games
              </button>
              <button
                type="button"
                className={`slots-sub-tab-btn ${activeCategory === "slot" ? "active" : ""}`}
                onClick={() => setActiveCategory("slot")}
              >
                Slot Game
              </button>
              <button
                type="button"
                className={`slots-sub-tab-btn ${activeCategory === "scratch" ? "active" : ""}`}
                onClick={() => setActiveCategory("scratch")}
              >
                Scratch Game
              </button>
            </div>
            <input
              type="search"
              className="slots-search-input"
              placeholder="Search game..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </>
        ) : (
          <form
            className="d-flex align-items-center justify-content-between w-100 gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              fetchRounds(1, historySearch);
            }}
          >
            <div className="slots-sub-tabs">
              <span className="slots-sub-tab-btn active">Slot Bet History</span>
            </div>
            <div className="d-flex align-items-center gap-2">
              <input
                type="search"
                className="slots-search-input"
                placeholder="Search game / round ID..."
                value={historySearch}
                onChange={(e) => setHistorySearch(e.target.value)}
              />
              <button type="submit" className="slots-history-btn">
                Search
              </button>
            </div>
          </form>
        )}
      </div>

      {activeMainTab === "games" ? (
        loadingGames ? (
          <div className="slots-grid">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div key={idx} className="slots-skeleton" />
            ))}
          </div>
        ) : filteredGames.length === 0 ? (
          <div className="text-center py-5 fw-bold text-muted">
            No slot games available.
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
        )
      ) : (
        <div className="slots-history-card card">
          <div className="card-body p-2">
            <div className="table-responsive">
              <table className="table table-bordered table-striped mb-2 slots-history-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Game</th>
                    <th>Round ID</th>
                    <th className="text-end">Bet</th>
                    <th className="text-end">Win</th>
                    <th className="text-end">Net P/L</th>
                    <th className="text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loadingRounds ? (
                    <tr>
                      <td colSpan="7" className="text-center py-3">
                        Loading slot bet history...
                      </td>
                    </tr>
                  ) : rounds.length > 0 ? (
                    rounds.map((row) => {
                      const betAmt = Number(row?.cresult?.bet ?? row?.amount ?? 0);
                      const winAmt = Number(row?.cresult?.win ?? 0);
                      const netAmt = Number(row?.cresult?.net ?? row?.profit ?? 0);
                      return (
                        <tr key={row._id}>
                          <td>
                            {moment(row?.createdAt).format("DD/MM/YYYY HH:mm:ss")}
                          </td>
                          <td>{row?.eventName || "Slot Game"}</td>
                          <td>
                            <code>
                              {row?.cresult?.roundId ||
                                row?.selected ||
                                row?.marketId}
                            </code>
                          </td>
                          <td className="text-end">{betAmt.toFixed(2)}</td>
                          <td className="text-end">{winAmt.toFixed(2)}</td>
                          <td
                            className={`text-end fw-bold ${
                              netAmt > 0
                                ? "text-success"
                                : netAmt < 0
                                ? "text-danger"
                                : ""
                            }`}
                          >
                            {netAmt > 0 ? "+" : ""}
                            {netAmt.toFixed(2)}
                          </td>
                          <td className="text-center">
                            <span
                              className={`badge ${
                                row?.status === "won" ? "bg-success" : "bg-danger"
                              } text-capitalize`}
                            >
                              {row?.status || "-"}
                            </span>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center py-3">
                        No slot bets found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {rounds.length > 0 && historyTotalPages > 1 && (
              <CustomPagination
                currentPage={historyPage}
                totalPages={historyTotalPages}
                onPageChange={(page) => fetchRounds(page, historySearch)}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SlotsPage;
