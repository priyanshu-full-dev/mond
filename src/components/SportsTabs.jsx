import React, { useEffect, useMemo, useState } from "react";

import "./SportsTabs.css";

import Tabs from "./Tabs";

import { Link } from "react-router-dom";

import GameIcon from "./GameIcon";

import OddEvenBlock from "./OddEvenBlock";

import CasinoListItem from "./CasinoListItem";

import { getActiveGames, getCasinoDataList } from "@/services/dashboard";

import { getTabList } from "@/services/layout";

import BetTable from "./BetTable";

import moment from "moment";

import { useUser } from "@/Context/UserProvider";

import { getLocalStorage } from "@/libs/utils";

import { showToast } from "@/libs/toast-utilis";

const STORAGE_URL = import.meta.env.VITE_API_STORAGE;

const SportsTabs = ({
  id,
  tabList: parentTabList,
  activeTab: parentActiveTab,
  selectedEId: parentSelectedEId,
  onTabChange: parentOnTabChange,
  sportsData = [],
  loading: parentLoading = false,
}) => {
  const { user } = useUser();

  // =========================================================
  // STATES
  // =========================================================

  const [activeTab, setActiveTab] = useState(parentActiveTab ?? null);

  const [tabList, setTabList] = useState(parentTabList ?? []);

  const [activeGame, setActiveGame] = useState(sportsData ?? []);

  const [casinoData, setCasinoData] = useState([]);

  const [selectedEId, setSelectedEId] = useState(parentSelectedEId ?? id ?? 4);

  const [loading, setLoading] = useState(parentLoading);

  // =========================================================
  // SYNC PARENT DATA
  // =========================================================

  useEffect(() => {
    if (Array.isArray(parentTabList)) {
      setTabList(parentTabList);
    }
  }, [parentTabList]);

  useEffect(() => {
    if (parentActiveTab !== undefined) {
      setActiveTab(parentActiveTab);
    }
  }, [parentActiveTab]);

  useEffect(() => {
    if (parentSelectedEId !== undefined && parentSelectedEId !== null) {
      setSelectedEId(parentSelectedEId);
    }
  }, [parentSelectedEId]);

  useEffect(() => {
    setActiveGame(Array.isArray(sportsData) ? sportsData : []);
  }, [sportsData]);

  useEffect(() => {
    setLoading(parentLoading);
  }, [parentLoading]);

  // =========================================================
  // HELPERS
  // =========================================================

  const getAuthUser = () => {
    const auth = getLocalStorage();

    return auth?.user || null;
  };

  const getCasinoName = (game) => {
    return (
      game?.gname || game?.name || game?.gtype || game?.key || "Casino Game"
    );
  };

  const getCasinoImage = (game) => {
    if (game?.imgUrl) {
      return `${STORAGE_URL}${game.imgUrl}`;
    }

    if (game?.imgpath) {
      return `/casino-icons/lc/${game.imgpath}`;
    }

    if (game?.gtype) {
      return `/casino-icons/lc/${game.gtype}.jpg`;
    }

    return "/casino-icons/default.png";
  };

  const getCasinoLink = (game) => {
    const gameId = game?.gmid || game?.gtype || game?.key;

    if (!gameId) {
      return "/casino";
    }

    return `/casino/${gameId}`;
  };

  // =========================================================
  // FETCH SPORTS TABLE LIST
  // =========================================================

  const fetchTableList = async (etid = 4, showLoading = false) => {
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
        record = Object.values(data)
          .flat()
          .filter(Boolean)
          .sort((a, b) => {
            // Inplay first
            if (a?.iplay && !b?.iplay) {
              return -1;
            }

            if (!a?.iplay && b?.iplay) {
              return 1;
            }

            // Then by start time
            return new Date(a?.stime || 0) - new Date(b?.stime || 0);
          });
      }

      setActiveGame(record);
    } catch (error) {
      console.error("Error fetching table data:", error);

      setActiveGame([]);
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  // =========================================================
  // FETCH CASINO DATA
  // =========================================================

  const fetchCasinoData = async () => {
    try {
      // Casino section only on home page
      if (id) {
        return;
      }

      // -----------------------------------------------------
      // CASINO TABS
      // -----------------------------------------------------

      const getTabData = await getTabList();

      const tabs = Array.isArray(getTabData) ? getTabData : [];

      // Only update local tabs if parent isn't providing them
      if (!parentTabList) {
        setTabList(tabs);
      }

      if (tabs.length > 0 && !parentActiveTab) {
        setActiveTab(
          tabs?.[0]?.name || tabs?.[0]?.ename || tabs?.[0]?.label || "Cricket",
        );
      }

      // -----------------------------------------------------
      // CASINO MATRIX
      // -----------------------------------------------------

      const currentUser = getAuthUser();

      const param = {
        gmid: 35,
        ismob: 1,
      };

      if (currentUser?.parent) {
        param.parent = currentUser.parent;
      }

      const casino = await getCasinoDataList(param);

      const matrix = casino?.matrix;

      if (!matrix || typeof matrix !== "object" || Array.isArray(matrix)) {
        setCasinoData([]);
        return;
      }

      const casinoGames = Object.entries(matrix)
        .map(([key, value]) => ({
          key,
          ...(value || {}),
          gtype: value?.gtype || key,
        }))
        .filter((game) => game?.gtype);

      setCasinoData(casinoGames);
    } catch (error) {
      console.error("Error fetching casino data:", error);

      setCasinoData([]);
    }
  };

  // =========================================================
  // INITIAL SPORTS FETCH
  // =========================================================

  useEffect(() => {
    // Parent Dashboard is already handling sports API.
    // Only fetch here when this component is used standalone
    // with an id and parent sportsData isn't provided.

    if (!id || Array.isArray(sportsData)) {
      return;
    }

    fetchTableList(id, true);
  }, [id]);

  // =========================================================
  // SPORTS POLLING
  // =========================================================

  useEffect(() => {
    // Parent Dashboard handles sports polling.
    if (parentSelectedEId !== undefined) {
      return;
    }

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
      }, 30000);
    };

    runFetch(true);

    return () => {
      isMounted = false;

      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [selectedEId, parentSelectedEId]);

  // =========================================================
  // CASINO POLLING
  // =========================================================

  useEffect(() => {
    // Don't fetch casino on sports detail pages
    if (id) {
      return;
    }

    let isMounted = true;
    let timeout = null;

    const runFetch = async () => {
      await fetchCasinoData();

      if (!isMounted) {
        return;
      }

      timeout = setTimeout(() => {
        runFetch();
      }, 30000);
    };

    runFetch();

    return () => {
      isMounted = false;

      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [id]);

  // =========================================================
  // TAB CHANGE
  // =========================================================

  const handleTabChange = (label, index, etid) => {
    setActiveTab(label);

    if (etid !== undefined && etid !== null) {
      setSelectedEId(etid);
    }

    if (parentOnTabChange) {
      parentOnTabChange(label, index, etid);
    }
  };

  // =========================================================
  // EVENT CLICK
  // =========================================================

  const handleGameClick = (e, item) => {
    // Only normal sports games are allowed
    if (item?.iscc !== 0) {
      e.preventDefault();
      e.stopPropagation();

      showToast.error("Locked by admin");

      return;
    }
  };

  // =========================================================
  // SPORTS TABLE COLUMNS
  // =========================================================

  const columns = ["Game", "1", "X", "2"];

  // =========================================================
  // SPORTS TABLE ROWS
  // =========================================================

  const rows = useMemo(() => {
    // -------------------------------------------------------
    // BALL BY BALL
    // -------------------------------------------------------

    const staticGame = {
      Game: (
        <div className="d-flex justify-content-space-between w-100">
          <Link
            to="/casino/ballbyball"
            className="w-100 responsive-bold table-text-details"
          >
            Ball by Ball
          </Link>

          <GameIcon active={true} tv={true} f={true} />
        </div>
      ),

      1: <OddEvenBlock oddValue="-" evenValue="-" lock={true} />,

      X: <OddEvenBlock oddValue="-" evenValue="-" />,

      2: <OddEvenBlock oddValue="-" evenValue="-" lock={true} />,
    };

    // -------------------------------------------------------
    // GOAL
    // -------------------------------------------------------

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

    // -------------------------------------------------------
    // ACTIVE SPORTS GAMES
    // -------------------------------------------------------

    const activeGameRow =
      activeGame?.map((item) => {
        const sectionOne = item?.section?.find((section) => section?.sno === 1);

        const sectionTwo = item?.section?.find((section) => section?.sno === 2);

        const sectionThree = item?.section?.find(
          (section) => section?.sno === 3,
        );

        const isLocked = item?.iscc !== 0;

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

                <span className="d-none d-md-inline-block">&nbsp;/&nbsp;</span>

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
              />
            </div>
          ),

          // -------------------------------------------------
          // 1
          // -------------------------------------------------

          1: (
            <OddEvenBlock
              oddValue={
                sectionOne?.odds?.[0]?.odds > 0 ? sectionOne.odds[0].odds : "-"
              }
              evenValue={
                sectionOne?.odds?.[1]?.odds > 0 ? sectionOne.odds[1].odds : "-"
              }
              lock={sectionOne?.gstatus === "SUSPENDED"}
            />
          ),

          // -------------------------------------------------
          // X
          // -------------------------------------------------

          X: (
            <OddEvenBlock
              oddValue={
                sectionTwo?.odds?.[0]?.odds > 0 ? sectionTwo.odds[0].odds : "-"
              }
              evenValue={
                sectionTwo?.odds?.[1]?.odds > 0 ? sectionTwo.odds[1].odds : "-"
              }
              lock={sectionTwo?.gstatus === "SUSPENDED"}
            />
          ),

          // -------------------------------------------------
          // 2
          // -------------------------------------------------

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
              lock={sectionThree?.gstatus === "SUSPENDED"}
            />
          ),
        };
      }) || [];

    // -------------------------------------------------------
    // TAB BASED STATIC ROW
    // -------------------------------------------------------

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

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <>
      {/* =====================================================
          SPORTS / CASINO TABS
      ===================================================== */}

      <Tabs
        tabs={tabList || []}
        activeTab={activeTab}
        onTabClick={handleTabChange}
        className="sports-tab"
      />

      {/* =====================================================
          SPORTS TABLE
      ===================================================== */}

      <div className="tab-content-section mt-1">
        <BetTable columns={columns} rows={rows} loading={loading} />
      </div>

      {/* =====================================================
          CASINO LIST
      ===================================================== */}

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
                    image={getCasinoImage(game)}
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
