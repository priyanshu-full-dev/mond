import React, { useEffect, useMemo, useState } from "react";

import "./SportsTabs.css";

import Tabs from "./Tabs";

import { Link } from "react-router-dom";

import GameIcon from "./GameIcon";

import OddEvenBlock from "./OddEvenBlock";

import CasinoListItem from "./CasinoListItem";

import { getActiveGames } from "@/services/dashboard";

import casinoMatrix from "../../data/casinoData.json";

import BetTable from "./BetTable";

import moment from "moment";

import { useUser } from "@/Context/UserProvider";

import { getLocalStorage } from "@/libs/utils";

import { showToast } from "@/libs/toast-utilis";

const sportsTabCache = new Map();

const SPORT_GROUPS = [
  { etid: 4, label: "Cricket" },
  { etid: 1, label: "Football" },
  { etid: 2, label: "Tennis" },
];

const PadlockIcon = () => (
  <svg
    viewBox="0 0 18 20"
    width="17"
    height="19"
    fill="#ffffff"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9 1a4.5 4.5 0 0 0-4.5 4.5V8H3.8A2.3 2.3 0 0 0 1.5 10.3v6.4A2.3 2.3 0 0 0 3.8 19h10.4a2.3 2.3 0 0 0 2.3-2.3v-6.4A2.3 2.3 0 0 0 14.2 8h-.7V5.5A4.5 4.5 0 0 0 9 1zm2.2 7V5.5a2.2 2.2 0 1 0-4.4 0V8h4.4zM9 11.7a1.3 1.3 0 0 1 1 2.13v1.67a1 1 0 1 1-2 0v-1.67A1.3 1.3 0 0 1 9 11.7z"
    />
  </svg>
);

const TvIcon = () => (
  <svg
    viewBox="0 0 24 22"
    width="17"
    height="16"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M8.2 1.3a1 1 0 0 1 1.4 0L12 3.7l2.4-2.4a1 1 0 1 1 1.4 1.4L13.7 4.8H20a3 3 0 0 1 3 3v8.4a3 3 0 0 1-3 3h-.7v1a1 1 0 0 1-2 0v-1H6.7v1a1 1 0 0 1-2 0v-1H4a3 3 0 0 1-3-3V7.8a3 3 0 0 1 3-3h6.3L8.2 2.7a1 1 0 0 1 0-1.4zM4.5 7.5a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h11.2a1 1 0 0 0 1-1v-7a1 1 0 0 0-1-1H4.5zm14.8 2.2a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm0 3.3a1 1 0 1 1 0 2 1 1 0 0 1 0-2z" />
  </svg>
);

const GamepadIcon = () => (
  <svg
    viewBox="0 0 24 16"
    width="21"
    height="15"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.5 1h-13A4.5 4.5 0 0 0 1 5.5v4A4.5 4.5 0 0 0 5.5 14c1.3 0 2.5-.56 3.32-1.45L10 11h4l1.18 1.55A4.5 4.5 0 0 0 18.5 14a4.5 4.5 0 0 0 4.5-4.5v-4A4.5 4.5 0 0 0 18.5 1zM8 8H6.5v1.5h-1V8H4V7h1.5V5.5h1V7H8v1zm8.5.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm2.5-2a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
  </svg>
);

const isInplayEvent = (item) =>
  item?.iplay === true || item?.iplay === 1 || item?.iplay === "1";

const MobileMatchCard = ({ item, getGameRoute }) => {
  const isLive = isInplayEvent(item);
  const s1 = item?.section?.find((s) => s?.sno === 1);
  const s2 = item?.section?.find((s) => s?.sno === 2);
  const s3 = item?.section?.find((s) => s?.sno === 3);

  const oddsSlots = [
    {
      type: "back",
      val: s1?.odds?.[0]?.odds,
      locked:
        Number(item?.gscode) === 0 ||
        Number(s1?.gscode) === 0 ||
        s1?.gstatus === "SUSPENDED" ||
        !(s1?.odds?.[0]?.odds > 0),
    },
    {
      type: "lay",
      val: s1?.odds?.[1]?.odds,
      locked:
        Number(item?.gscode) === 0 ||
        Number(s1?.gscode) === 0 ||
        s1?.gstatus === "SUSPENDED" ||
        !(s1?.odds?.[1]?.odds > 0),
    },
    {
      type: "back",
      val: s2?.odds?.[0]?.odds,
      locked:
        Number(item?.gscode) === 0 ||
        Number(s2?.gscode) === 0 ||
        s2?.gstatus === "SUSPENDED" ||
        !(s2?.odds?.[0]?.odds > 0),
    },
    {
      type: "lay",
      val: s2?.odds?.[1]?.odds,
      locked:
        Number(item?.gscode) === 0 ||
        Number(s2?.gscode) === 0 ||
        s2?.gstatus === "SUSPENDED" ||
        !(s2?.odds?.[1]?.odds > 0),
    },
    {
      type: "back",
      val: s3?.odds?.[0]?.odds,
      locked:
        Number(item?.gscode) === 0 ||
        Number(s3?.gscode) === 0 ||
        s3?.gstatus === "SUSPENDED" ||
        !(s3?.odds?.[0]?.odds > 0),
    },
    {
      type: "lay",
      val: s3?.odds?.[1]?.odds,
      locked:
        Number(item?.gscode) === 0 ||
        Number(s3?.gscode) === 0 ||
        s3?.gstatus === "SUSPENDED" ||
        !(s3?.odds?.[1]?.odds > 0),
    },
  ];

  const parsedTime = item?.stime
    ? moment(item.stime, [
        "M/D/YYYY hh:mm:ss A",
        "M/D/YYYY h:mm:ss A",
        "DD/MM/YYYY HH:mm:ss",
        moment.ISO_8601,
      ])
    : null;
  const hasValidTime = parsedTime && parsedTime.isValid();
  const dateLine = hasValidTime ? parsedTime.format("DD MMM") : "";
  const timeLine = hasValidTime ? parsedTime.format("HH:mm") : "";

  const subtitle =
    item?.cname ||
    (hasValidTime ? parsedTime.format("DD/MM/YYYY HH:mm:ss") : "");

  return (
    <div className="inplay-match-card">
      <Link
        to={getGameRoute(item)}
        state={{ ename: item?.ename, stime: item?.stime }}
        className="inplay-match-info"
      >
        <div className="inplay-live-col">
          {isLive ? (
            <span className="inplay-live-badge">Live</span>
          ) : (
            <div className="inplay-upcoming-time">
              {dateLine && <span>{dateLine}</span>}
              {timeLine && <span>{timeLine}</span>}
            </div>
          )}
        </div>
        <div className="inplay-match-meta">
          <div className="inplay-match-name">{item?.ename}</div>
          {subtitle && <div className="inplay-match-sub">({subtitle})</div>}
        </div>
        <div className="inplay-match-icons">
          {(Number(item?.iscc) === 4 || item?.f || item?.bm) && (
            <div className="inplay-icons-top">
              {Number(item?.iscc) === 4 && <GamepadIcon />}
              {item?.f && <span className="inplay-flag">F</span>}
              {item?.bm && <span className="inplay-flag">BM</span>}
            </div>
          )}
          {item?.tv && (
            <div className="inplay-icons-bottom">
              <TvIcon />
            </div>
          )}
        </div>
      </Link>
      <div className="inplay-odds-grid">
        {oddsSlots.map((slot, sIdx) => (
          <div
            key={sIdx}
            className={`inplay-odd-cell ${slot.type} ${
              slot.locked ? "is-locked" : ""
            }`}
          >
            {slot.locked ? (
              <PadlockIcon />
            ) : slot.val > 0 ? (
              slot.val
            ) : (
              "-"
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const SportsTabs = ({ id, sportsData = [] }) => {
  const { user } = useUser();

  const [activeTab, setActiveTab] = useState(id ? null : "IN PLAY");

  const [activeGame, setActiveGame] = useState(() =>
    id ? sportsTabCache.get(Number(id)) || [] : []
  );

  const [casinoData, setCasinoData] = useState([]);

  const [selectedEId, setSelectedEId] = useState(id ?? "inplay");

  const [loading, setLoading] = useState(false);

  const inplayGames = useMemo(
    () => (Array.isArray(sportsData) ? sportsData.filter(isInplayEvent) : []),
    [sportsData]
  );

  const groupedInplay = useMemo(() => {
    return SPORT_GROUPS.map((group) => ({
      ...group,
      matches: inplayGames.filter((m) => Number(m?.etid) === group.etid),
    })).filter((group) => group.matches.length > 0);
  }, [inplayGames]);

  const groupedSportEvents = useMemo(() => {
    if (!Array.isArray(activeGame) || activeGame.length === 0) return [];
    const fallbackTitle = activeTab
      ? String(activeTab)
          .toLowerCase()
          .replace(/\b\w/g, (c) => c.toUpperCase())
      : "Events";

    const map = new Map();
    activeGame.forEach((item) => {
      if (!item) return;
      const heading = item?.cname || item?.ename || fallbackTitle;
      if (!map.has(heading)) {
        map.set(heading, { heading, live: [], upcoming: [] });
      }
      const bucket = map.get(heading);
      if (isInplayEvent(item)) {
        bucket.live.push(item);
      } else {
        bucket.upcoming.push(item);
      }
    });
    return Array.from(map.values());
  }, [activeGame, activeTab]);

  const ourCasinoRow = useMemo(() => casinoData.slice(0, 12), [casinoData]);
  const newGamesRow = useMemo(() => casinoData.slice(12, 24), [casinoData]);

  const getAuthUser = () => {
    const auth = getLocalStorage();

    return auth?.user || null;
  };

  const getCasinoName = (game) => {
    return (
      game?.gname || game?.name || game?.gtype || game?.key || "Casino Game"
    );
  };

  const getCasinoImage = (game) =>
    game?.img ||
    (game?.gtype
      ? `/casino-icons/lc/${game.gtype}.jpg`
      : "/casino-icons/lc/default.jpg");

  const getCasinoLink = (game) => {
    const gameId = game?.gmid || game?.gtype || game?.key;

    if (!gameId) {
      return "/casino";
    }

    return `/casino/${gameId}`;
  };

  const fetchTableList = async (etid = 4, showLoading = false) => {
    const cachedForTab = sportsTabCache.get(Number(etid));
    if (showLoading && cachedForTab && cachedForTab.length > 0) {
      setActiveGame(cachedForTab);
      showLoading = false;
    }
    try {
      if (showLoading) {
        setLoading(true);
      }

      const currentUser = getAuthUser();

      const payload = {
        etid,

        type: "all",
      };

      if (currentUser?.parent) {
        payload.parent = currentUser.parent;
      }

      const data = await getActiveGames(payload);

      let record = [];

      if (data && typeof data === "object") {
        // Match Diamond D247 live indexing: in-play matches (t2) with eCricket (iscc === 4) & today's live events first, then upcoming (t1)
        const inPlayList = Array.isArray(data?.t2) ? data.t2 : [];
        const upcomingList = Array.isArray(data?.t1) ? data.t1 : [];
        const combined = inPlayList.length || upcomingList.length
          ? [...inPlayList, ...upcomingList]
          : Object.values(data).flat();

        const dayKey = (s) => {
          const d = new Date(s || 0);
          return isNaN(d.getTime()) ? 0 : new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        };

        record = combined
          .filter(Boolean)
          .sort((a, b) => {
            if (a?.iplay && !b?.iplay) return -1;
            if (!a?.iplay && b?.iplay) return 1;

            if (a?.iplay && b?.iplay) {
              const aIsE = Number(a?.iscc) === 4;
              const bIsE = Number(b?.iscc) === 4;
              if (aIsE !== bIsE) return aIsE ? -1 : 1;

              const aDay = dayKey(a?.stime);
              const bDay = dayKey(b?.stime);
              if (aDay !== bDay) return bDay - aDay;
              return new Date(a?.stime || 0) - new Date(b?.stime || 0);
            }

            return new Date(a?.stime || 0) - new Date(b?.stime || 0);
          });
      }

      if (record.length > 0 || !cachedForTab?.length) {
        if (record.length > 0) {
          sportsTabCache.set(Number(etid), record);
        }
        setActiveGame(record);
      }
    } catch (error) {
      console.error("Error fetching table data:", error);
      if (!cachedForTab?.length) {
        setActiveGame((prev) => (prev.length > 0 ? prev : []));
      }
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  const fetchCasinoData = () => {
    if (id) return;

    const casinoGames = Array.isArray(casinoMatrix)
      ? casinoMatrix
        .map((game) => ({
          ...game,
          key: game?.key || game?.gtype,
          gtype: game?.gtype || game?.key,
          img: getCasinoImage(game),
        }))
        .filter((game) => game?.gtype)
      : [];

    setCasinoData(casinoGames);
  };

  useEffect(() => {
    if (!id) {
      return;
    }

    setSelectedEId(id);
    setActiveTab(null);
    fetchTableList(id, true);
  }, [id]);

  useEffect(() => {
    let isMounted = true;

    let timeout = null;

    const runFetch = async (isFirst = false) => {
      if (!selectedEId || selectedEId === "inplay") {
        return;
      }

      await fetchTableList(selectedEId, isFirst);

      if (!isMounted) {
        return;
      }

      timeout = setTimeout(() => {
        runFetch(false);
      }, 2000);
    };

    runFetch(true);

    return () => {
      isMounted = false;

      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [selectedEId]);

  useEffect(() => {
    fetchCasinoData();
  }, [id]);

  const handleTabChange = (label, index, etid) => {
    setActiveTab(label);

    if (etid !== undefined && etid !== null) {
      setSelectedEId(etid);
    }
  };

  const getGameRoute = (item) => {
    const iscc = Number(item?.iscc || 0);
    const prefix =
      iscc === 1
        ? "cricketv"
        : iscc === 2
          ? "virtual-cricket"
          : "game-details";
    return `/${prefix}/${item?.etid}/${item?.gmid}`;
  };

  const handleGameClick = () => { };

  const columns = ["Game", "1", "X", "2"];

  const rows = useMemo(() => {
    const staticGame = {
      Game: (
        <div className="d-flex justify-content-space-between w-100">
          <Link
            to="/casino/superover2"
            className="w-100 responsive-bold table-text-details"
          >
            Super Over2
          </Link>

          <GameIcon active={true} tv={true} f={true} bm={true} />
        </div>
      ),

      1: <OddEvenBlock oddValue="-" evenValue="-" lock={true} />,

      X: <OddEvenBlock oddValue="-" evenValue="-" />,

      2: <OddEvenBlock oddValue="-" evenValue="-" lock={true} />,
    };

    const staticFootballGame = {
      Game: (
        <div className="d-flex justify-content-space-between w-100">
          <Link to="/casino/goal" className="w-100 table-text-details">
            Goal
          </Link>

          <GameIcon active={true} tv={true} f={true} />
        </div>
      ),

      1: <OddEvenBlock oddValue="-" evenValue="-" lock={true} />,

      X: <OddEvenBlock oddValue="-" evenValue="-" />,

      2: <OddEvenBlock oddValue="-" evenValue="-" lock={true} />,
    };

    const displayedGames =
      !id && selectedEId === "inplay" ? inplayGames : activeGame;

    const activeGameRow =
      displayedGames?.map((item) => {
        const sectionOne = item?.section?.find((section) => section?.sno === 1);

        const sectionTwo = item?.section?.find((section) => section?.sno === 2);

        const sectionThree = item?.section?.find(
          (section) => section?.sno === 3,
        );

        return {
          Game: (
            <div className="d-flex justify-content-space-between w-100">
              <Link
                to={getGameRoute(item)}
                state={{
                  ename: item?.ename,

                  stime: item?.stime,
                }}
                onClick={handleGameClick}
                className="w-100 table-text-details bet-nation-name-text"
              >
                <span className="responsive-bold">{item?.ename}</span>

                <span className="d-none d-md-inline-block"> / </span>

                <span>
                  {moment(item?.stime, "M/D/YYYY hh:mm:ss A").format(
                    "DD/MM/YYYY HH:mm:ss",
                  )}
                </span>
              </Link>

              <GameIcon
                active={item?.iplay}
                tv={item?.tv}
                f={item?.f}
                bm={item?.bm}
                poker={item?.iscc === 1}
                game={item?.iscc === 2}
                e={item?.iscc === 4}
              />
            </div>
          ),

          1: (
            <OddEvenBlock
              oddValue={
                sectionOne?.odds?.[0]?.odds > 0 ? sectionOne.odds[0].odds : "-"
              }
              evenValue={
                sectionOne?.odds?.[1]?.odds > 0 ? sectionOne.odds[1].odds : "-"
              }
              lock={
                Number(item?.gscode) === 0 ||
                Number(sectionOne?.gscode) === 0 ||
                sectionOne?.gstatus === "SUSPENDED"
              }
            />
          ),

          X: (
            <OddEvenBlock
              oddValue={
                sectionTwo?.odds?.[0]?.odds > 0 ? sectionTwo.odds[0].odds : "-"
              }
              evenValue={
                sectionTwo?.odds?.[1]?.odds > 0 ? sectionTwo.odds[1].odds : "-"
              }
              lock={
                Number(item?.gscode) === 0 ||
                Number(sectionTwo?.gscode) === 0 ||
                sectionTwo?.gstatus === "SUSPENDED"
              }
            />
          ),

          2: (
            <OddEvenBlock
              oddValue={
                sectionThree?.odds?.[0]?.odds > 0
                  ? sectionThree.odds[0].odds
                  : "-"
              }
              evenValue={
                sectionThree?.odds?.[1]?.odds > 0
                  ? sectionThree.odds[1].odds
                  : "-"
              }
              lock={
                Number(item?.gscode) === 0 ||
                Number(sectionThree?.gscode) === 0 ||
                sectionThree?.gstatus === "SUSPENDED"
              }
            />
          ),
        };
      }) || [];

    const currentId = String(id ?? selectedEId ?? "");

    const currentTab = String(activeTab ?? "").toLowerCase();

    const isCricket = currentId === "4" || currentTab === "cricket";

    const isFootball =
      currentId === "1" || currentTab === "football" || currentTab === "soccer";

    if (isCricket) {
      return [staticGame, ...activeGameRow];
    }

    if (isFootball) {
      return [staticFootballGame, ...activeGameRow];
    }

    return activeGameRow;
  }, [activeGame, inplayGames, activeTab, id, selectedEId]);

  return (
    <>
      <Tabs
        tabs={[]}
        activeTab={activeTab}
        onTabClick={handleTabChange}
        className="sports-tab"
      />

      {!id && selectedEId === "inplay" ? (
        <>
          {/* Desktop keeps original BetTable */}
          <div className="tab-content-section mt-1 d-none d-xl-block">
            <BetTable columns={columns} rows={rows} loading={loading} />
          </div>

          {/* Mobile grouped In Play view: Cricket -> Football -> Tennis */}
          <div className="mobile-inplay-sections d-xl-none">
            {groupedInplay.length > 0 ? (
              groupedInplay.map((group) => (
                <div key={group.etid} className="inplay-sport-group">
                  <div className="inplay-sport-header">{group.label}</div>
                  {group.matches.map((item, idx) => (
                    <MobileMatchCard
                      key={item?.gmid || `${group.etid}-${idx}`}
                      item={item}
                      getGameRoute={getGameRoute}
                    />
                  ))}
                </div>
              ))
            ) : (
              <div className="inplay-empty-state">
                No live matches available
              </div>
            )}
          </div>
        </>
      ) : (
        <>
          {/* Desktop keeps original BetTable */}
          <div className="tab-content-section mt-1 d-none d-xl-block">
            <BetTable columns={columns} rows={rows} loading={loading} />
          </div>

          {/* Mobile grouped sport view with tournament headings & Coming Up */}
          <div className="mobile-inplay-sections d-xl-none">
            {loading ? (
              <div className="inplay-empty-state">Loading...</div>
            ) : groupedSportEvents.length > 0 ? (
              groupedSportEvents.map((group, gIdx) => (
                <div
                  key={`${group.heading}-${gIdx}`}
                  className="inplay-sport-group"
                >
                  <div className="inplay-sport-header">{group.heading}</div>
                  {group.live.length > 0 && (
                    <>
                      <div className="inplay-coming-up-header">In Play</div>
                      {group.live.map((item, idx) => (
                        <MobileMatchCard
                          key={item?.gmid || `live-${gIdx}-${idx}`}
                          item={item}
                          getGameRoute={getGameRoute}
                        />
                      ))}
                    </>
                  )}
                  {group.upcoming.length > 0 && (
                    <>
                      <div className="inplay-coming-up-header">Comming Up</div>
                      {group.upcoming.map((item, idx) => (
                        <MobileMatchCard
                          key={item?.gmid || `up-${gIdx}-${idx}`}
                          item={item}
                          getGameRoute={getGameRoute}
                        />
                      ))}
                    </>
                  )}
                </div>
              ))
            ) : (
              <div className="inplay-empty-state">No data available</div>
            )}
          </div>
        </>
      )}

      {!id && (
        <>
          {/* Desktop keeps original casino grid */}
          <div className="home-page-casino-list d-none d-xl-block">
            <div className="casino-list mt-2">
              {casinoData?.length > 0 ? (
                casinoData.map((game, index) => {
                  const gameKey = game?.gtype || game?.key || `casino-${index}`;

                  return (
                    <CasinoListItem
                      key={gameKey}
                      name={getCasinoName(game)}
                      image={game.img}
                      link={getCasinoLink(game)}
                      isLock={!user?.role?.length}
                      errorMessage="Please login to access!"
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

          {/* Mobile Casino horizontal rows — only on In Play tab */}
          {selectedEId === "inplay" && (
          <div className="mobile-casino-sections d-xl-none">
            {ourCasinoRow.length > 0 && (
              <div className="mobile-casino-section">
                <div className="mobile-casino-section-header">Our Casino</div>
                <div className="mobile-casino-scroll-row">
                  {ourCasinoRow.map((game, index) => {
                    const gameKey =
                      game?.gtype || game?.key || `our-casino-${index}`;
                    const isLocked = !user?.role?.length;
                    return isLocked ? (
                      <button
                        key={gameKey}
                        type="button"
                        className="mobile-casino-scroll-card"
                        onClick={() =>
                          showToast.error("Please login to access!")
                        }
                      >
                        <img
                          src={game.img}
                          alt={getCasinoName(game)}
                          loading="lazy"
                        />
                      </button>
                    ) : (
                      <Link
                        key={gameKey}
                        to={getCasinoLink(game)}
                        className="mobile-casino-scroll-card"
                      >
                        <img
                          src={game.img}
                          alt={getCasinoName(game)}
                          loading="lazy"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {newGamesRow.length > 0 && (
              <div className="mobile-casino-section">
                <div className="mobile-casino-section-header">New Games</div>
                <div className="mobile-casino-scroll-row">
                  {newGamesRow.map((game, index) => {
                    const gameKey =
                      game?.gtype || game?.key || `new-game-${index}`;
                    const isLocked = !user?.role?.length;
                    return isLocked ? (
                      <button
                        key={gameKey}
                        type="button"
                        className="mobile-casino-scroll-card"
                        onClick={() =>
                          showToast.error("Please login to access!")
                        }
                      >
                        <img
                          src={game.img}
                          alt={getCasinoName(game)}
                          loading="lazy"
                        />
                      </button>
                    ) : (
                      <Link
                        key={gameKey}
                        to={getCasinoLink(game)}
                        className="mobile-casino-scroll-card"
                      >
                        <img
                          src={game.img}
                          alt={getCasinoName(game)}
                          loading="lazy"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
          )}
        </>
      )}
    </>
  );
};

export default SportsTabs;
