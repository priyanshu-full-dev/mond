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

const SportsTabs = ({ id }) => {
  const { user } = useUser();

  const [activeTab, setActiveTab] = useState(null);

  const [activeGame, setActiveGame] = useState(() => sportsTabCache.get(Number(id ?? 4)) || []);

  const [casinoData, setCasinoData] = useState([]);

  const [selectedEId, setSelectedEId] = useState(id ?? 4);

  const [loading, setLoading] = useState(false);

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

    fetchTableList(id, true);
  }, [id]);

  useEffect(() => {
    let isMounted = true;

    let timeout = null;

    const runFetch = async (isFirst = false) => {
      if (!selectedEId) {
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

  const handleGameClick = (e, item) => {
    if (item?.iscc !== 0 && item?.iscc !== 4) {
      e.preventDefault();

      e.stopPropagation();

      showToast.error("Locked by admin");

      return;
    }
  };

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

    const activeGameRow =
      activeGame?.map((item) => {
        const sectionOne = item?.section?.find((section) => section?.sno === 1);

        const sectionTwo = item?.section?.find((section) => section?.sno === 2);

        const sectionThree = item?.section?.find(
          (section) => section?.sno === 3,
        );

        const isLocked = item?.iscc !== 0 && item?.iscc !== 4;

        return {
          Game: (
            <div className="d-flex justify-content-space-between w-100">
              <Link
                to={
                  isLocked ? "#" : `/game-details/${item?.etid}/${item?.gmid}`
                }
                state={{
                  ename: item?.ename,

                  stime: item?.stime,
                }}
                onClick={(e) => handleGameClick(e, item)}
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
  }, [activeGame, activeTab, id, selectedEId]);

  return (
    <>
      <Tabs
        tabs={[]}
        activeTab={activeTab}
        onTabClick={handleTabChange}
        className="sports-tab"
      />

      <div className="tab-content-section mt-1">
        <BetTable columns={columns} rows={rows} loading={loading} />
      </div>

      {!id && (
        <div className="home-page-casino-list">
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
              <div className="text-center py-3">No casino games available</div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default SportsTabs;
