"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import moment from "moment";
import "./game-details.css";
import CasinoHeader from "@/components/CasinoHeader";
import Title from "@/components/Title";
import CommonTable from "@/components/CommonTable";
import PlaceBetBox from "@/components/PlaceBetBox";
import MobileInlineBetBox, {
  isRowSelectedBet,
} from "@/components/MobileInlineBetBox";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  checkGameRequest,
  getButtonList,
  getCurrentIp,
  getGamePrivateData,
  getGamePrivateRecords,
  getGraphicIv,
  getHighlightProductData,
  getPlaceBet,
  getSportDetails,
  placeBetRequest,
} from "@/services/dashboard";
import BookmakerTable from "@/components/BookmakerTable";
import FancyBetsTable from "@/components/FancyBetsTable";
import MatchTable from "@/components/MatchTable";
import OddEvenBetsTable from "@/components/OddEvenBetsTable";
import CricketCasinoTable from "@/components/CricketCasinoTable";
import FancyBetsOneTable from "@/components/FancyBetsOneTable";
import { Link } from "react-router-dom";
import Scorecard from "@/components/Scorecard";
import CasinoTitleHeaderMobile from "@/components/CasinoTitleHeaderMobile";
import { showToast } from "@/libs/toast-utilis";
import { useUser } from "@/Context/UserProvider";
import CommonModal from "@/components/CommonModal";
import {
  computeCashoutTwoRunnerBest,
  formatAmount,
  getLocalStorage,
  sport,
} from "@/libs/utils";
import { useDomainConfig } from "@/Context/DomainProvider";

const GameDetailPage = () => {
  const { gameId, gameEtId } = useParams();
  const navigation = useNavigate();
  const { user, setIsLoading } = useUser();
  const config = useDomainConfig();
  const [gameRecord, setGameRecord] = useState(null);
  const [selectedBet, setSelectedBet] = useState(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [activeTab, setActiveTab] = useState("ODDS");
  const [stake, setStake] = useState(0);
  const [gameDetailPrivate, setGameDetailPrivate] = useState(null);
  const [gameSportScoreDeltas, setGameSportScoreDeltas] = useState(null);
  const [bookBet, setBookBet] = useState(null);
  const [gameData, setGameData] = useState(null);
  const [highlightProduct, setHighlightProduct] = useState(null);
  const [buttonList, setButtonList] = useState(null);
  const [liveTvUrl, setLiveTvUrl] = useState(null);
  const cricketTvDetailsRef = useRef(null);
  const [graphicLiveTv, setGraphicLiveTv] = useState(null);
  const [currentIp, setCurrentId] = useState(null);
  const [showMobileTv, setShowMobileTv] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState(["ALL"]);
  const [oneClickBet, setOneClickBet] = useState(false);
  const fetchBookBet = async () => {
    try {
      const bookBet = await getPlaceBet(gameId, "pending");
      setBookBet(bookBet);
    } catch (error) { }
  };

 const location = useLocation();

  const { ename, stime } = location.state || {};


  // const fetchSportScoreDeltas = async () => {
  //   try {
  //     const isStarted = cricketTvDetailsRef?.current?.stime
  //       ? new Date() >= new Date(cricketTvDetailsRef?.current?.stime)
  //       : true;
  //     if (
  //       cricketTvDetailsRef?.current?.oldgmid &&
  //       gameEtId === "4" &&
  //       isStarted
  //     ) {
  //       const data = await getSportDetails({
  //         gmid: gameId,
  //         etid: gameEtId,
  //       });
  //       setGameSportScoreDeltas(data?.scoreboard);
  //     }
  //   } catch (error) { }
  // };

const fetchDmdScore = async () => {
  try {
    if (!gameEtId || !gameId) {
      setGameSportScoreDeltas(null);
      return;
    }

    const storageBase = (import.meta.env.VITE_API_STORAGE || "http://localhost:8080").replace(/\/$/, "");
    const endpoints = [
      `${storageBase}/api2/v4/dmd-score/${gameEtId}/${gameId}`,
    ];

    for (const url of endpoints) {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 1800);
        const response = await fetch(url, {
          method: "GET",
          headers: { Accept: "application/json" },
          signal: ctrl.signal,
        });
        clearTimeout(timer);

        if (!response.ok) continue;
        const result = await response.json();
        if (result?.ok && result?.scorecard?.data) {
          setGameSportScoreDeltas(result.scorecard.data);
          return;
        }
      } catch {}
    }

    setGameSportScoreDeltas(null);
  } catch (error) {
    console.error("DMD SCORE ERROR:", error);
    setGameSportScoreDeltas(null);
  }
};

const fetchDmdTv = async () => {
  try {
    if (!gameEtId || !gameId) {
      setLiveTvUrl(null);
      return;
    }

    const storageBase = (import.meta.env.VITE_API_STORAGE || "http://localhost:8080").replace(/\/$/, "");
    const url = `${storageBase}/api2/v4/dmd-tv/${gameEtId}/${gameId}`;

    console.log("DMD TV URL:", url);

    const response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`DMD TV API failed: ${response.status}`);
    }

    const result = await response.json();

    console.log("DMD TV RESPONSE:", result);

    /*
      Monster response:

      {
        ok: true,
        livetv: {
          url: "https://playg3.livestream11.com/..."
        }
      }
    */

    const tvUrl = result?.livetv?.url;

    if (result?.ok && tvUrl) {
      setLiveTvUrl(tvUrl);
    }
  } catch (error) {
    console.error("DMD TV ERROR:", error);
  }
};

const fetchGameDeltas = async (user) => {
  try {
    const tasks = [
      fetchDmdScore(),
      getGamePrivateData({ etid: gameEtId, gmid: gameId }, true)
        .then((res) => {
          const item = Array.isArray(res) ? res[0] : res;
          if (item) {
            cricketTvDetailsRef.current = item;
            setGameDetailPrivate(item);
          }
        })
        .catch(() => {}),
    ];
    if (user?.role === "user") {
      tasks.push(fetchDmdTv());
    }
    await Promise.all(tasks);
  } catch (error) {
    console.error("Error fetching Monster game data:", error);
  }
};

  const fetchHighlightProductData = async () => {
    try {
      const data = await getHighlightProductData();
      setHighlightProduct(data);
    } catch (error) {
      console.error("Error fetching highlight product data:", error);
    }
  };
  const fetchButtonList = async (type = "game") => {
    try {
      const res = await getButtonList(type);
      setButtonList((pre) => ({ ...pre, [type]: res?.data }));
    } catch (error) { }
  };
  const fetchGameData = async () => {
    try {
      const payload = {
        etid: gameEtId,
        gmid: gameId,
        vir: true,
      };
      const data = await getGamePrivateRecords(payload);
      if (Array.isArray(data) && data.length > 0) {
        setGameData(data);
      } else {
        setGameData((prev) => (Array.isArray(prev) && prev.length > 0 ? prev : data));
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching game deltas:", error);
      setIsLoading(false);
    }
  };

  const fetchLiveGraphicTvUrl = async () => {
    try {
      if (!cricketTvDetailsRef?.current?.gtv) {
        setGraphicLiveTv(null);
        return;
      }
      const payload = {
        id: "graphic",
      };
      const response = await getGraphicIv(payload);
      if (!response?.url) return;
      const count = response?.url.includes("playg2") ? "8" : "5";
      setGraphicLiveTv(
        `${response?.url}/${cricketTvDetailsRef?.current?.gtv}/${count}`,
      );
    } catch (error) { }
  };
  const fetchCurrentIp = async () => {
    try {
      const currentIp = await getCurrentIp();
      setCurrentId(currentIp?.ip);
    } catch (error) { }
  };
  const checkGame = async () => {
    try {
      const res = await checkGameRequest({ gmid: gameId, etid: gameEtId });
      setGameRecord(res);
    } catch (error) {
      if (!error?.data?.isActive) {
        navigation("/");
      }
    }
  };
  useEffect(() => {
    setIsLoading(true);
    fetchCurrentIp();
    const data = getLocalStorage();
    const user = data?.user;
    if (!gameId && !gameId?.length > 0) {
      // update logic here or redirect to list
      // notFound();
    }
    let isMounted = true;
    let checkTimeout;

    const runFetch = async () => {
      await checkGame();
      if (isMounted) {
        checkTimeout = setTimeout(runFetch, 30000);
      }
    };

    runFetch();
    fetchGameDeltas(user);
    fetchGameData();
    if (user?.role?.length > 0) {
      fetchBookBet();
      fetchButtonList();
    }
    // const intervalGameScore = setInterval(() => {
    //   fetchSportScoreDeltas();
    // }, 10000);
    let oddsInFlight = false;
    const interval = setInterval(() => {
      if (oddsInFlight) return;
      oddsInFlight = true;
      Promise.resolve(fetchGameData()).finally(() => {
        oddsInFlight = false;
      });
    }, 120);
    fetchHighlightProductData();
    return () => {
      clearInterval(interval);
      // clearInterval(intervalGameScore);
      clearTimeout(checkTimeout);
      isMounted = false;
    };
  }, [gameId]);

  useEffect(() => {
    const scard = Number(gameDetailPrivate?.scard || 0);
    const iscc = Number(gameDetailPrivate?.iscc || 0);
    const oldgmid = gameDetailPrivate?.oldgmid;
    if (!oldgmid || (scard !== 1 && iscc !== 4)) return;

    const providerId = iscc === 4 ? "7" : "1";
    let closed = false;
    let pingTimer = null;
    let ws = null;

    const connect = () => {
      if (closed) return;
      try {
        ws = new WebSocket("wss://dimclscore.external247services.com/socket.io/?EIO=4&transport=websocket");
        ws.onmessage = (ev) => {
          const msg = String(ev.data || "");
          if (msg.startsWith("0")) {
            let pingMs = 25000;
            try {
              const hs = JSON.parse(msg.slice(1));
              if (hs?.pingInterval) pingMs = hs.pingInterval;
            } catch {}
            if (pingTimer) clearInterval(pingTimer);
            pingTimer = setInterval(() => {
              if (ws?.readyState === WebSocket.OPEN) ws.send("3");
            }, pingMs);
            ws.send("40");
          } else if (msg.startsWith("40")) {
            ws.send(
              "42" +
                JSON.stringify([
                  "subscribe_event",
                  { eventId: String(oldgmid), providerId },
                ])
            );
          } else if (msg === "2") {
            ws.send("3");
          } else if (msg.startsWith("42")) {
            try {
              const parsed = JSON.parse(msg.slice(2));
              if (!Array.isArray(parsed)) return;
              const [evName, payload] = parsed;
              if (
                (evName === "summary_snapshot" || evName === "summary_update") &&
                payload?.summary
              ) {
                const sum = payload.summary;
                if (providerId === "7" || sum.teams) {
                  setGameSportScoreDeltas(sum);
                } else {
                  setGameSportScoreDeltas(
                    sum.data && typeof sum.data === "object" ? sum.data : sum
                  );
                }
                if (String(sum?.matchStatus || "").toLowerCase() === "finished") {
                  try { ws.close(); } catch {}
                }
              }
            } catch {}
          }
        };
      } catch {}
    };

    connect();
    return () => {
      closed = true;
      if (pingTimer) clearInterval(pingTimer);
      try { ws?.close(); } catch {}
    };
  }, [gameDetailPrivate?.oldgmid, gameDetailPrivate?.scard, gameDetailPrivate?.iscc]);
  useEffect(() => {
    // Function to check screen width
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 1200);
    };

    // Initial check
    handleResize();

    // Add event listener
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleBetSelect = (bet, o, data, extraProps) => {
    if (!user?.role?.length > 0) {
      showToast.error("Please login to access!");
      return;
    }
    if (user?.betLock) {
      showToast.error("Your betting access is locked. Please contact support.");
      return;
    }
    setStake(0);
    setSelectedBet({ bet, odds: o, data, ...extraProps });
  };

  const handleBetSubmit = async (profit = 0, odds) => {
    let min = ["match", "match1"].includes(selectedBet?.data?.gtype)
      ? selectedBet?.data?.min > 0
        ? selectedBet?.data?.min
        : selectedBet?.data?.min
      : selectedBet?.bet?.min;
    let max = ["match", "match1"].includes(selectedBet?.data?.gtype)
      ? selectedBet?.data?.maxb > 0
        ? selectedBet?.data?.maxb
        : selectedBet?.data?.max
      : selectedBet?.bet?.max;
    // const min = gameRecord?.bet_limit?.[selectedBet?.data?.gtype]?.min ?? 0;
    // const max = gameRecord?.bet_limit?.[selectedBet?.data?.gtype]?.max ?? 0;
    try {
      const payload = {
        etid: gameEtId,
        cid: gameDetailPrivate?.cid,
        gameId: gameId,
        marketId: selectedBet?.data?.mid,
        sectionId: selectedBet?.bet?.sid,
        uRate: odds ?? selectedBet?.odds?.odds,
        oRate: odds ?? selectedBet?.odds?.odds,
        amount: stake,
        betType: selectedBet?.odds?.otype,
        eventName: gameDetailPrivate?.ename || ename,
        marketName: selectedBet?.data?.mname,
        sectionName: selectedBet?.bet?.nat,
        gType: selectedBet?.data?.gtype,
        profit: profit,
        size: selectedBet?.odds?.size,
        min: min,
        max: max,
        customBetType: selectedBet?.customBetType,
      };
      const response = await placeBetRequest(payload);
      showToast.success(response?.message);
      fetchBookBet();
    } catch (error) {
      showToast.error(error?.message);
    }
    setSelectedBet(null);
    setStake(0);
  };

  const handleBetReset = () => {
    setSelectedBet(null);
    setStake(0);
  };

  const renderInlineBetBox = (marketData, runnerItem) => {
    if (!isMobileView || !isRowSelectedBet(selectedBet, marketData, runnerItem)) {
      return null;
    }
    return (
      <MobileInlineBetBox
        selectedBet={selectedBet}
        stake={stake}
        setStake={setStake}
        onSubmit={handleBetSubmit}
        handleBetReset={handleBetReset}
        buttonList={buttonList}
        buttonListType={"game"}
        setSelectedBet={setSelectedBet}
      />
    );
  };

  const liveTvIframe = useMemo(() => {
    if (!liveTvUrl) return null;

    return (
      <div className="live-tv">
        <iframe
          src={
            user?.role === "user"
              ? import.meta.env.VITE_SHOW_DTV === "true"
                  ? `${import.meta.env.VITE_DTV_URL}?sportid=${gameEtId}&gmid=${gameId}`
                : import.meta.env.VITE_SHOW_FLUX_URL === "true"
                  ? `${import.meta.env.VITE_FLUX_URL}/${gameEtId}/${
                      gameDetailPrivate?.oldgmid ?? gameDetailPrivate?.gmid
                    }`
                : `${import.meta.env.VITE_API_SPORTS_VIDEO_STREAMING_URL}/livestream/${gameDetailPrivate?.gmid ?? gameId}?etid=${gameEtId}`
              : "/v91/static/front/img/live-tv.jpg"
          }
          allow="autoplay; encrypted-media; fullscreen"
          style={{ width: "100%", border: "0px" }}
        ></iframe>
      </div>
    );
  }, [liveTvUrl, user?.role, gameDetailPrivate]);

  const bookBetting = useMemo(() => {
    return (
      bookBet?.bets?.map((item) => {
        const bettingClass = item?.betType === "lay" ? "lay" : "back";

        return {
          "Matched Bet": (
            <div className={bettingClass}>{`${`${
              item?.marketName === "TIED_MATCH" ? "TYE / " : ""
            }`}${item?.sectionName} ${
              item?.gType === "fancy"
                ? `/ ${item?.size}`
                : item?.gType === "oddeven"
                  ? item?.betType === "lay"
                    ? "ODD"
                    : "EVEN"
                  : ""
            }`}</div>
          ),
          Odds: <div className={bettingClass}>{item?.uRate}</div>,
          Stake: <div className={bettingClass}>{item?.amount}</div>,
        };
      }) ?? []
    );
  }, [bookBet]);

  const show_other_fancies = useMemo(() => {
    if (gameEtId === "1" || gameEtId === "2" || gameEtId === "8") {
      return config?.show_other_fancies
    }
    return true;
  }, [config, gameEtId]);

  const visibleMarkets = useMemo(() => {
    if (!Array.isArray(gameData)) return [];
    return gameData.filter((item) => {
      if (
        !show_other_fancies &&
        !["match_odds", "bookmaker"].includes(item?.mname?.toLocaleLowerCase())
      ) {
        const isFootballUnder =
          gameEtId === "1" && item?.mname?.toLocaleLowerCase()?.includes("under");
        if (!isFootballUnder) return false;
      }
      return Boolean(item?.mname);
    });
  }, [gameData, show_other_fancies, gameEtId]);

  const filterNames = useMemo(() => {
    const names = [];
    visibleMarkets.forEach((m) => {
      if (m?.mname && !names.includes(m.mname)) names.push(m.mname);
    });
    return names;
  }, [visibleMarkets]);

  const handleToggleFilter = (name) => {
    if (name === "ALL") {
      setSelectedFilters(["ALL"]);
      return;
    }
    setSelectedFilters((prev) => {
      const base = prev.includes("ALL") ? [...filterNames] : [...prev];
      const next = base.includes(name)
        ? base.filter((f) => f !== name)
        : [...base, name];
      if (next.length === 0 || next.length === filterNames.length) {
        return ["ALL"];
      }
      return next;
    });
  };

  const isFilterChecked = (name) => {
    if (name === "ALL") return selectedFilters.includes("ALL");
    return selectedFilters.includes("ALL") || selectedFilters.includes(name);
  };

  const formatCompactLimit = (val) => {
    const n = Number(val);
    if (!Number.isFinite(n) || n <= 0) return "";
    if (n >= 10000000) return `${+(n / 10000000).toFixed(2)}Cr`;
    if (n >= 100000) return `${+(n / 100000).toFixed(2)}L`;
    if (n >= 1000) return `${+(n / 1000).toFixed(2)}K`;
    return String(Math.round(n));
  };

  const formatShortLimit = (min, max) => {
    const parts = [];
    if (Number(min) > 0) parts.push(`Min:${formatCompactLimit(min)}`);
    if (Number(max) > 0) parts.push(`Max:${formatCompactLimit(max)}`);
    return parts.join(" ");
  };

  const formatLabelCase = (label = "") => {
    const str = String(label || "");
    if (str.toLowerCase() === "oddeven") return "Oddeven";
    return str;
  };

  const matchTitle = gameDetailPrivate?.ename ?? ename ?? "";
  const seriesName = gameDetailPrivate?.cname ?? "";
  const rawMatchTime = gameDetailPrivate?.stime ?? stime ?? "";
  const parsedMatchTime = rawMatchTime
    ? moment(rawMatchTime, [
        "M/D/YYYY hh:mm:ss A",
        "M/D/YYYY h:mm:ss A",
        "DD/MM/YYYY HH:mm:ss",
        moment.ISO_8601,
      ])
    : null;
  const matchTime =
    parsedMatchTime && parsedMatchTime.isValid()
      ? `${parsedMatchTime.format("DD/MM/YYYY HH:mm:ss")} (UTC+05:30)`
      : rawMatchTime;
  const hasTvAvailable =
    Number(gameDetailPrivate?.iscc) === 4 ||
    Boolean(gameDetailPrivate?.tv) ||
    Boolean(liveTvUrl);

  return (
    <div className="casino-page w-100">
      <div className="center-container">
        <div className="casino-page-container ball-by-ball gd-mobile-flex">
          {/* Desktop headers — unchanged */}
          <div className="d-none d-xl-block">
            <CasinoHeader
              title={gameDetailPrivate?.ename ?? ename}
              onClick={null}
              showRoundId={true}
              roundId={gameDetailPrivate?.stime ?? ""}
              date={stime}
            />
          </div>

          {/* Scorecard — sits at VERY TOP on mobile (order: 1) */}
          {(gameSportScoreDeltas || (Number(gameDetailPrivate?.scard) === 2 && String(gameEtId) === "4")) && (
            <div className="gd-scorecard-slot">
              <Scorecard
                scoreboard={
                  gameSportScoreDeltas || {
                    embedUrl: `https://dzfytm4o128av.cloudfront.net/embed/${gameId}?theme=dark`,
                  }
                }
              />
            </div>
          )}

          {/* Mobile Tabs: Game Data | Matched Bets (order: 2) */}
          <div className="gd-mobile-tabs d-xl-none">
            <button
              type="button"
              className={`gd-mobile-tab ${activeTab === "ODDS" ? "active" : ""}`}
              onClick={() => setActiveTab("ODDS")}
            >
              Game Data
            </button>
            <button
              type="button"
              className={`gd-mobile-tab ${activeTab !== "ODDS" ? "active" : ""}`}
              onClick={() => setActiveTab("Placed Bet")}
            >
              Matched Bets{bookBet?.bets?.length > 0 ? ` (${bookBet.bets.length})` : ""}
            </button>
          </div>

          {/* Mobile Match Breadcrumb Bar with TV icon (order: 3) */}
          <div className="gd-mobile-breadcrumb d-xl-none">
            <div className="gd-mobile-breadcrumb-text">
              <div className="gd-mobile-breadcrumb-title">
                {seriesName ? `${seriesName} > ${matchTitle}` : matchTitle}
              </div>
              {matchTime && (
                <div className="gd-mobile-breadcrumb-time">{matchTime}</div>
              )}
            </div>
            <button
              type="button"
              className={`gd-mobile-tv-btn ${showMobileTv ? "active" : ""}`}
              aria-label="Toggle live TV"
              onClick={() => setShowMobileTv((prev) => !prev)}
            >
              <svg
                viewBox="0 0 24 22"
                width="20"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <rect x="2" y="5" width="20" height="14" rx="1.5" />
                <path d="M8 1.5l4 3.5 4-3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Mobile Live TV panel (toggled by TV icon in breadcrumb bar, order: 4) */}
          {showMobileTv && hasTvAvailable && (
            <div className="gd-mobile-tv-panel d-xl-none">
              {Number(gameDetailPrivate?.iscc) === 4 ? (
                <div className="casino-video">
                  <div className="video-box-container bb-video">
                    <div className="casino-video-box">
                      {user?.role === "user" && liveTvIframe ? liveTvIframe : null}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="sidebar-box">{liveTvIframe}</div>
              )}
            </div>
          )}

          {/* Mobile Filter Checkboxes Strip (order: 5) */}
          {activeTab === "ODDS" && filterNames.length > 0 && (
            <div className="gd-mobile-filters d-xl-none">
              <button
                type="button"
                className="gd-filter-chip"
                onClick={() => handleToggleFilter("ALL")}
              >
                <span
                  className={`gd-filter-check ${
                    isFilterChecked("ALL") ? "checked" : ""
                  }`}
                >
                  {isFilterChecked("ALL") ? "✓" : ""}
                </span>
                <span>ALL</span>
              </button>
              {filterNames.map((name) => (
                <button
                  key={name}
                  type="button"
                  className="gd-filter-chip"
                  onClick={() => handleToggleFilter(name)}
                >
                  <span
                    className={`gd-filter-check ${
                      isFilterChecked(name) ? "checked" : ""
                    }`}
                  >
                    {isFilterChecked(name) ? "✓" : ""}
                  </span>
                  <span>{formatLabelCase(name)}</span>
                </button>
              ))}
            </div>
          )}

          {/* Mobile 1 Click Betting Bar (order: 6) */}
          {activeTab === "ODDS" && (
            <div className="gd-mobile-oneclick d-xl-none">
              <button
                type="button"
                role="switch"
                aria-checked={oneClickBet}
                className={`gd-oneclick-switch ${oneClickBet ? "on" : ""}`}
                onClick={() => setOneClickBet((prev) => !prev)}
              >
                <span className="gd-oneclick-knob" />
              </button>
              <span className="gd-oneclick-label">1 Click Betting</span>
              <i className="fas fa-info-circle gd-oneclick-info" aria-hidden="true" />
            </div>
          )}

          {graphicLiveTv?.length > 0 ? (
            <div className="scorestats gd-scorestats-slot">
              <iframe
                src={`${graphicLiveTv}`}
                frameorder="0"
                style={{ width: "100%", height: "100%" }}
              ></iframe>
            </div>
          ) : null}

          {activeTab === "ODDS" ? (
            <div
              className={`casino-detail game-details-page-container gd-markets-slot position-relative ${sport?.[gameEtId]}`}
            >
              {visibleMarkets.length > 0 &&
                visibleMarkets.map((item, index) => {
                  if (isMobileView && !isFilterChecked(item?.mname)) {
                    return null;
                  }
                  const marketLimitText = formatShortLimit(
                    item?.min ?? item?.section?.[0]?.min,
                    item?.max ?? item?.section?.[0]?.max
                  );
                  const isCashout = ["match1", "match"].includes(item?.gtype);
                  const handleCashOutClick = () => {
                    const sections = item?.section || [];
                    const spotsData = bookBet?.spotsData?.find(
                      (bet) => String(bet?.mid) === String(item?.mid),
                    );

                    if (!spotsData || !sections.length) return;
                    const result = computeCashoutTwoRunnerBest(
                      spotsData.sdata,
                      item.section,
                      item?.gtype,
                    );
                    if (result?.candidates?.length === 1) {
                      showToast.error(
                        "You are not eligible for cashout!",
                      );
                      return;
                    }

                    const chosen = result.chosen;
                    const targetTeam = sections.find(
                      (s) => s.sid === chosen.targetSid,
                    );
                    if (!targetTeam) return;

                    const betType = chosen.strategy.startsWith("back")
                      ? "back"
                      : "lay";

                    const marketOddsObj = targetTeam?.odds?.find(
                      (o) => o.otype === betType && o.odds > 0,
                    );

                    const safeOdds = Number(chosen.odds);
                    const validOdds = Number.isFinite(safeOdds) ? safeOdds : 0;

                    const finalOddsObj = {
                      ...(marketOddsObj || {}),
                      odds: validOdds,
                      size: chosen.stake,
                      otype: betType,
                    };

                    const { odds: _collisionOdds, ...safeChosen } = chosen;

                    handleBetSelect(targetTeam, finalOddsObj, item, {
                      ...safeChosen,
                      customBetType: "cashoutBet",
                    });

                    setStake(chosen.stake);
                  };

                  return (
                    <div
                      key={index}
                      className={`market-${item?.dtype} ${
                        item?.gtype === "oddeven" || item?.gtype === "fancy1"
                          ? "full-w-tbl"
                          : ""
                      }`}
                    >
                      {/* Desktop Title — unchanged */}
                      <Title
                        label={item?.mname}
                        isSuspended={item?.status === "SUSPENDED"}
                        className="mt-1 game-details-title d-none d-xl-flex"
                        cashout={isCashout}
                        onCashOut={handleCashOutClick}
                      />

                      {/* Mobile angled ribbon header */}
                      <div className="gd-mobile-ribbon-header d-xl-none">
                        <span className="gd-mobile-ribbon-badge">
                          {formatLabelCase(item?.mname)}
                        </span>
                        <div className="gd-mobile-ribbon-right">
                          {isCashout && (
                            <button
                              type="button"
                              className="btn bg-success text-white border-0 btn-sm gd-mobile-cashout-btn"
                              onClick={handleCashOutClick}
                            >
                              Cashout
                            </button>
                          )}
                          {marketLimitText && (
                            <span className="gd-mobile-ribbon-limit">
                              {marketLimitText}
                            </span>
                          )}
                        </div>
                      </div>
                      {item?.gtype === "match1" ? (
                        <BookmakerTable
                          data={item}
                          onSelect={handleBetSelect}
                          selectedBet={selectedBet}
                          stake={stake}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => String(data?.mid) === String(item?.mid),
                          )}
                          renderInlineBetBox={renderInlineBetBox}
                          // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : ["fancy", "meter", "khado"].includes(item?.gtype) ? (
                        <FancyBetsTable
                          data={item}
                          onSelect={handleBetSelect}
                          selectedBet={selectedBet}
                          stake={stake}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => String(data?.mid) === String(item?.mid),
                          )}
                          isPart={item?.gtype !== "khado"}
                          isKhado={item?.gtype === "khado"}
                          renderInlineBetBox={renderInlineBetBox}
                          // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : item?.gtype === "fancy1" ? (
                        <FancyBetsOneTable
                          data={item}
                          onSelect={handleBetSelect}
                          selectedBet={selectedBet}
                          stake={stake}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => String(data?.mid) === String(item?.mid),
                          )}
                          bookBet={bookBet}
                          renderInlineBetBox={renderInlineBetBox}
                          // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : item?.gtype === "match" || item?.gtype === "fancy2" ? (
                        <MatchTable
                          data={item}
                          onSelect={handleBetSelect}
                          selectedBet={selectedBet}
                          stake={stake}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => String(data?.mid) === String(item?.mid),
                          )}
                          renderInlineBetBox={renderInlineBetBox}
                          // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : item?.gtype === "oddeven" ? (
                        <OddEvenBetsTable
                          data={item}
                          onSelect={handleBetSelect}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => String(data?.mid) === String(item?.mid),
                          )}
                          bookBet={bookBet}
                          renderInlineBetBox={renderInlineBetBox}
                          // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : item?.gtype === "cricketcasino" ? (
                        <CricketCasinoTable
                          data={item}
                          onSelect={handleBetSelect}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => String(data?.mid) === String(item?.mid),
                          )}
                          bookBet={bookBet}
                          renderInlineBetBox={renderInlineBetBox}
                          // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : (
                        ""
                      )}
                    </div>
                  )})}
            </div>
          ) : (
            <div className="pleased-bet-table-wrapper gd-markets-slot">
              <CommonTable
                columns={["Matched Bet", "Odds", "Stake"]}
                rows={bookBetting ?? []}
              />
            </div>
          )}
        </div>
      </div>

      <div className="sidebar right-sidebar casino-right-sidebar">
        {user?.role?.length > 0 &&
          highlightProduct?.length > 0 &&
          highlightProduct?.map((item, index) => (
            <Link
              className="bet-nation-game-name blink-message"
              to={`/casino/${item?.ename}`}
              key={index}
            >
              <i className="fas fa-info-circle me-1"></i>
              <div>{item?.fname}</div>
            </Link>
          ))}

        {(gameDetailPrivate?.tv || liveTvUrl) && (
          <div className="sidebar-box">
            <Title
              label="Live Match"
              className="mt-0 cursor-pointer"
              onClick={() => {
                if (liveTvUrl) {
                  setLiveTvUrl(null);
                } else {
                  setLiveTvUrl(true);
                }
              }}
            />
            {liveTvIframe}
          </div>
        )}
        {!!selectedBet && (
          <div className="mb-1">
            <Title label="Place Bet" className="mt-0" />
            <PlaceBetBox
              selectedBet={selectedBet}
              stake={stake}
              setStake={setStake}
              onSubmit={handleBetSubmit}
              buttonList={buttonList}
              buttonListType={"game"}
              handleBetReset={handleBetReset}
              fetchButtonList={fetchButtonList}
              setSelectedBet={setSelectedBet}
            />
          </div>
        )}
        {false && isMobileView && (
          <CommonModal
            show={selectedBet}
            className="rules-model"
            onHide={handleBetReset}
            title="Place Bet"
            size="lg"
            defaultPadding={`p-2 ${selectedBet?.odds?.otype === "lay" ? "lay" : "back"}`}
          >
            <PlaceBetBox
              selectedBet={selectedBet}
              stake={stake}
              setStake={setStake}
              onSubmit={handleBetSubmit}
              buttonList={buttonList}
              buttonListType={"game"}
              handleBetReset={handleBetReset}
              fetchButtonList={fetchButtonList}
              setSelectedBet={setSelectedBet}
              isMobileView={isMobileView}
              bookBet={bookBet?.spotsData}
            />
          </CommonModal>
        )}
        <Title label="My Bet" />
        <div className="pleased-bet-table-wrapper">
          <CommonTable
            columns={["Matched Bet", "Odds", "Stake"]}
            rows={bookBetting ?? []}
          />
        </div>
      </div>
    </div>
  );
};

export default GameDetailPage;
