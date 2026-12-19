import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import moment from "moment";
import { useDomainConfig } from "@/Context/DomainProvider";
import { getEnv } from "@/libs/crypto";
import { getActiveGames } from "@/services/dashboard";
import { getLocalStorage } from "@/libs/utils";
import "./MobileSidebar.css";

const STORAGE_URL = getEnv("VITE_API_STORAGE");

const RACING_SPORTS = [
  { name: "Horse Racing", etid: 7 },
  { name: "Greyhound Racing", etid: 4339 },
];

const CASINO_LINKS = [
  { label: "Our Casino", to: "/casino-list/LC/4/35" },
  { label: "Teenpatti", to: "/casino-list/LC/4/20" },
  { label: "Poker", to: "/casino-list/LC/4/21" },
  { label: "Baccarat", to: "/casino-list/LC/4/22" },
  { label: "32 Cards", to: "/casino-list/LC/4/24" },
  { label: "Lucky 7", to: "/casino-list/LC/4/27" },
  { label: "Slots", to: "/slots" },
  { label: "Crash", to: "/aviator-list" },
  { label: "Lottery", to: "/lottery" },
  { label: "Fantasy", to: "/fantasy-list" },
];

const FALLBACK_EVENTS = [
  { name: "Politics", etid: 40 },
  { name: "Cricket", etid: 4 },
  { name: "Football", etid: 1 },
  { name: "Tennis", etid: 2 },
  { name: "Table Tennis", etid: 8 },
  { name: "Badminton", etid: 22 },
  { name: "Esoccer", etid: 68 },
  { name: "Basketball", etid: 15 },
  { name: "Volleyball", etid: 18 },
  { name: "Snooker", etid: 59 },
  { name: "Ice Hockey", etid: 19 },
  { name: "E Games", etid: 11 },
  { name: "Futsal", etid: 9 },
  { name: "Handball", etid: 39 },
  { name: "Kabaddi", etid: 66 },
  { name: "Golf", etid: 5 },
  { name: "Rugby League", etid: 55 },
  { name: "Boxing", etid: 6 },
  { name: "Beach Volleyball", etid: 65 },
  { name: "Mixed Martial Arts", etid: 3 },
];

const PlusIcon = () => (
  <svg
    viewBox="0 0 16 16"
    width="14"
    height="14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M8 2v12M2 8h12"
      stroke="currentColor"
      strokeWidth="3.6"
      strokeLinecap="square"
    />
  </svg>
);

const CloseIcon = ({ size = 13, strokeWidth = 3.6, round = false }) => (
  <svg
    viewBox="0 0 16 16"
    width={size}
    height={size}
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M3 3l10 10M13 3L3 13"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap={round ? "round" : "square"}
    />
  </svg>
);

const SPORT_BAR_COLORS = {
  7: "#9c4d32", // Horse Racing
  4339: "#6b5b4f", // Greyhound Racing
  4: "#3a4987", // Cricket
  1: "#2ab485", // Football
  2: "#d9822b", // Tennis
};

const flattenTreeMatches = (nodes = [], fallbackEtid = null) => {
  const result = [];
  const walk = (list) => {
    if (!Array.isArray(list)) return;
    list.forEach((node) => {
      if (!node) return;
      if (Array.isArray(node.children) && node.children.length > 0) {
        walk(node.children);
      } else if (node.gmid || node.name || node.ename) {
        result.push({
          ...node,
          etid: node.etid ?? fallbackEtid,
          name: node.ename || node.name || "",
          stime: node.stime || node.date || "",
        });
      }
    });
  };
  walk(nodes);
  return result;
};

const formatRaceTime = (stime) => {
  if (!stime) return "";
  const parsed = moment(stime, [
    "M/D/YYYY hh:mm:ss A",
    "M/D/YYYY h:mm:ss A",
    "DD/MM/YYYY HH:mm:ss",
    "HH:mm",
    moment.ISO_8601,
  ]);
  return parsed.isValid() ? parsed.format("HH:mm") : "";
};

const getMatchRoute = (item, fallbackEtid) => {
  const iscc = Number(item?.iscc || 0);
  const prefix =
    iscc === 1
      ? "cricketv"
      : iscc === 2
      ? "virtual-cricket"
      : "game-details";
  return `/${prefix}/${item?.etid ?? fallbackEtid}/${item?.gmid}`;
};

const groupMatchesByCompetition = (list = [], fallbackName = "Matches") => {
  const map = new Map();
  list.forEach((item) => {
    if (!item) return;
    const key = item?.cname || item?.name || item?.ename || fallbackName;
    if (!map.has(key)) {
      map.set(key, { name: key, children: [] });
    }
    map.get(key).children.push(item);
  });
  return Array.from(map.values());
};

const MobileSidebar = ({ isOpen, onClose, treeList = [], allList = [] }) => {
  const config = useDomainConfig();
  const { pathname } = useLocation();
  const [casinoOpen, setCasinoOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(true);
  const [selectedSport, setSelectedSport] = useState(null);
  const [sportMatches, setSportMatches] = useState([]);
  const [matchesLoading, setMatchesLoading] = useState(false);
  const [expandedEventEtid, setExpandedEventEtid] = useState(null);
  const [expandedEventNodes, setExpandedEventNodes] = useState([]);
  const [eventLoading, setEventLoading] = useState(false);
  const [expandedCompKey, setExpandedCompKey] = useState(null);

  useEffect(() => {
    onClose();
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      setSelectedSport(null);
      setSportMatches([]);
      setMatchesLoading(false);
      setExpandedEventEtid(null);
      setExpandedEventNodes([]);
      setEventLoading(false);
      setExpandedCompKey(null);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleOpenSport = async (sport, sectionTitle) => {
    setSelectedSport({ ...sport, sectionTitle });

    const etid = sport?.etid;
    const treeNode =
      Array.isArray(treeList) &&
      treeList.find((item) => Number(item?.etid) === Number(etid));
    const localMatches = flattenTreeMatches(
      sport?.children?.length ? sport.children : treeNode?.children,
      etid
    );

    if (localMatches.length > 0) {
      setSportMatches(localMatches);
      setMatchesLoading(false);
      return;
    }

    setSportMatches([]);
    setMatchesLoading(true);
    try {
      const auth = getLocalStorage();
      const payload = { etid, type: "all" };
      if (auth?.user?.parent) {
        payload.parent = auth.user.parent;
      }
      const data = await getActiveGames(payload);
      let list = [];
      if (data && typeof data === "object") {
        const t2 = Array.isArray(data?.t2) ? data.t2 : [];
        const t1 = Array.isArray(data?.t1) ? data.t1 : [];
        const combined =
          t2.length || t1.length ? [...t2, ...t1] : Object.values(data).flat();
        list = combined.filter(Boolean).map((item) => ({
          ...item,
          etid: item?.etid ?? etid,
          name: item?.ename || item?.name || "",
          stime: item?.stime || "",
        }));
      }
      list.sort(
        (a, b) =>
          new Date(a?.stime || 0).getTime() - new Date(b?.stime || 0).getTime()
      );
      setSportMatches(list);
    } catch (err) {
      setSportMatches([]);
    } finally {
      setMatchesLoading(false);
    }
  };

  const filteredTree = Array.isArray(treeList)
    ? treeList.filter((item) => {
        const id = Number(item?.etid);
        const name = String(item?.name || "").trim().toLowerCase();
        if (
          id === 7 ||
          id === 4339 ||
          name === "horse racing" ||
          name === "greyhound racing"
        ) {
          return false;
        }
        return Boolean(name);
      })
    : [];

  const eventsList = filteredTree.length > 0 ? filteredTree : FALLBACK_EVENTS;

  const handleToggleEventSport = async (sport) => {
    const etid = sport?.etid;
    if (expandedEventEtid !== null && Number(expandedEventEtid) === Number(etid)) {
      setExpandedEventEtid(null);
      setExpandedEventNodes([]);
      setExpandedCompKey(null);
      setEventLoading(false);
      return;
    }

    setExpandedEventEtid(etid);
    setExpandedCompKey(null);

    const treeNode =
      Array.isArray(treeList) &&
      treeList.find((item) => Number(item?.etid) === Number(etid));
    const localChildren = Array.isArray(sport?.children) && sport.children.length > 0
      ? sport.children
      : Array.isArray(treeNode?.children) && treeNode.children.length > 0
      ? treeNode.children
      : [];

    if (localChildren.length > 0) {
      setExpandedEventNodes(localChildren);
      setEventLoading(false);
      return;
    }

    setExpandedEventNodes([]);
    setEventLoading(true);
    try {
      const auth = getLocalStorage();
      const payload = { etid, type: "all" };
      if (auth?.user?.parent) {
        payload.parent = auth.user.parent;
      }
      const data = await getActiveGames(payload);
      let list = [];
      if (data && typeof data === "object") {
        const t2 = Array.isArray(data?.t2) ? data.t2 : [];
        const t1 = Array.isArray(data?.t1) ? data.t1 : [];
        const combined =
          t2.length || t1.length ? [...t2, ...t1] : Object.values(data).flat();
        list = combined.filter(Boolean).map((item) => ({
          ...item,
          etid: item?.etid ?? etid,
          name: item?.ename || item?.name || "",
          stime: item?.stime || "",
        }));
      }
      setExpandedEventNodes(groupMatchesByCompetition(list, sport?.name));
    } catch (err) {
      setExpandedEventNodes([]);
    } finally {
      setEventLoading(false);
    }
  };

  const renderEventDropdown = (sport) => {
    const isExpanded =
      expandedEventEtid !== null &&
      Number(expandedEventEtid) === Number(sport.etid);

    return (
      <div key={`${sport?.etid || sport?.name}`} className="mob-sidebar-accordion">
        <button
          type="button"
          className="mob-sidebar-item mob-sidebar-item-btn"
          onClick={() => handleToggleEventSport(sport)}
          aria-expanded={isExpanded}
        >
          {sport.name}
        </button>

        {isExpanded && (
          <div className="mob-sidebar-nested-list">
            {eventLoading ? (
              <div className="mob-sidebar-nested-empty">Loading...</div>
            ) : expandedEventNodes.length > 0 ? (
              expandedEventNodes.map((node, idx) => {
                const hasChildren =
                  Array.isArray(node?.children) && node.children.length > 0;
                const nodeKey = `${sport.etid}-${node?.cid || node?.gmid || idx}`;
                const nodeLabel = node?.ename || node?.name || "";

                if (!hasChildren) {
                  return (
                    <Link
                      key={nodeKey}
                      to={getMatchRoute(node, sport.etid)}
                      state={{ ename: nodeLabel, stime: node?.stime }}
                      className="mob-sidebar-nested-item"
                      onClick={onClose}
                    >
                      {nodeLabel}
                    </Link>
                  );
                }

                const isCompOpen = expandedCompKey === nodeKey;
                return (
                  <div key={nodeKey} className="mob-sidebar-accordion">
                    <button
                      type="button"
                      className="mob-sidebar-nested-item mob-sidebar-item-btn"
                      onClick={() =>
                        setExpandedCompKey(isCompOpen ? null : nodeKey)
                      }
                      aria-expanded={isCompOpen}
                    >
                      {nodeLabel}
                    </button>

                    {isCompOpen && (
                      <div className="mob-sidebar-leaf-list">
                        {flattenTreeMatches(node.children, sport.etid).map(
                          (match, mIdx) => (
                            <Link
                              key={match?.gmid || `${nodeKey}-m-${mIdx}`}
                              to={getMatchRoute(match, sport.etid)}
                              state={{
                                ename: match?.name,
                                stime: match?.stime,
                              }}
                              className="mob-sidebar-leaf-item"
                              onClick={onClose}
                            >
                              {match?.name}
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="mob-sidebar-nested-empty">
                No events available
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  const renderSportDropdown = (sport) => {
    const isExpanded =
      selectedSport && Number(selectedSport.etid) === Number(sport.etid);
    const barColor = SPORT_BAR_COLORS[Number(sport.etid)] || "#9c4d32";

    return (
      <div key={`${sport?.etid || sport?.name}`} className="mob-sidebar-accordion">
        <button
          type="button"
          className={`mob-sidebar-item mob-sidebar-item-btn ${
            isExpanded ? "active" : ""
          }`}
          style={
            isExpanded ? { backgroundColor: barColor, color: "#ffffff" } : undefined
          }
          onClick={() => {
            if (isExpanded) {
              setSelectedSport(null);
              setSportMatches([]);
              setMatchesLoading(false);
            } else {
              handleOpenSport(sport);
            }
          }}
          aria-expanded={Boolean(isExpanded)}
        >
          {sport.name}
        </button>

        {isExpanded && (
          <div className="mob-sidebar-dark-list">
            {matchesLoading ? (
              <div className="mob-sidebar-dark-empty">Loading...</div>
            ) : sportMatches.length > 0 ? (
              sportMatches.map((match, idx) => {
                const timeStr = formatRaceTime(match?.stime);
                return (
                  <Link
                    key={match?.gmid || `${sport.etid}-${idx}`}
                    to={getMatchRoute(match, sport.etid)}
                    state={{ ename: match?.name, stime: match?.stime }}
                    className="mob-sidebar-dark-item"
                    onClick={onClose}
                  >
                    {timeStr && (
                      <span className="mob-sidebar-dark-time">{timeStr}</span>
                    )}
                    <span className="mob-sidebar-dark-name">{match?.name}</span>
                  </Link>
                );
              })
            ) : (
              <div className="mob-sidebar-dark-empty">
                <div>No events available</div>
                <Link
                  to={`/all-sports/${sport.etid}`}
                  className="mob-sidebar-dark-fallback"
                  onClick={onClose}
                >
                  View all {sport.name}
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`mob-sidebar-drawer d-xl-none ${isOpen ? "open" : ""}`}
      aria-hidden={!isOpen}
    >
      {/* Top Bar */}
      <div className="mob-sidebar-header">
        <div className="mob-sidebar-brand">
          <Link
            to="/"
            className="mob-sidebar-home-link"
            onClick={onClose}
            aria-label="Home"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 576 512"
              width="25"
              height="22"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z" />
            </svg>
          </Link>
          <Link to="/" className="mob-sidebar-logo-link" onClick={onClose}>
            {config?.logo ? (
              <img
                src={`${STORAGE_URL}${config.logo}`}
                alt="Logo"
                className="mob-sidebar-logo"
              />
            ) : (
              <img
                src="/logo.png"
                alt="Logo"
                className="mob-sidebar-logo"
              />
            )}
          </Link>
        </div>

        <button
          type="button"
          className="mob-sidebar-close-btn"
          onClick={onClose}
          aria-label="Close menu"
        >
          <CloseIcon size={22} strokeWidth={3.8} round />
        </button>
      </div>

      {/* Content */}
      <div className="mob-sidebar-body">
        {/* Racing Sports */}
        <div className="mob-sidebar-section">
          <div className="mob-sidebar-section-header">
            <span>Racing Sports</span>
          </div>
          <div className="mob-sidebar-list mob-sidebar-racing-list">
            {RACING_SPORTS.map((sport) => renderSportDropdown(sport))}
          </div>
        </div>

        {/* Casino */}
        <div className="mob-sidebar-section">
          <button
            type="button"
            className="mob-sidebar-section-header mob-sidebar-toggle"
            onClick={() => setCasinoOpen((prev) => !prev)}
            aria-expanded={casinoOpen}
          >
            <span>Casino</span>
            <span className="mob-sidebar-toggle-icon">
              {casinoOpen ? (
                <CloseIcon size={12} strokeWidth={3.6} />
              ) : (
                <PlusIcon />
              )}
            </span>
          </button>
          {casinoOpen && (
            <div className="mob-sidebar-list">
              {allList?.length > 0
                ? allList.map((item, idx) => (
                    <Link
                      key={item?.ctype || idx}
                      to={`/casino-list/LC/${item?.ctype}`}
                      className="mob-sidebar-item"
                      onClick={onClose}
                    >
                      {item?.cname}
                    </Link>
                  ))
                : CASINO_LINKS.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="mob-sidebar-item"
                      onClick={onClose}
                    >
                      {item.label}
                    </Link>
                  ))}
            </div>
          )}
        </div>

        {/* Events */}
        <div className="mob-sidebar-section mob-sidebar-section-bordered">
          <button
            type="button"
            className="mob-sidebar-section-header mob-sidebar-toggle"
            onClick={() => setEventsOpen((prev) => !prev)}
            aria-expanded={eventsOpen}
          >
            <span>Events</span>
            <span className="mob-sidebar-toggle-icon">
              {eventsOpen ? (
                <CloseIcon size={12} strokeWidth={3.6} />
              ) : (
                <PlusIcon />
              )}
            </span>
          </button>
          {eventsOpen && (
            <div className="mob-sidebar-list">
              {eventsList.map((sport) => renderEventDropdown(sport))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MobileSidebar;
