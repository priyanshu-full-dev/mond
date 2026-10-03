import React, { useEffect, useState } from "react";

import LatestEvents from "@/components/LatestEvents";
import SportsTabs from "@/components/SportsTabs";

import { getActiveGames } from "@/services/dashboard";
import { getTabList } from "@/services/layout";
import { getLocalStorage } from "@/libs/utils";

function Dashboard() {
  // =========================================
  // STATES
  // =========================================

  const [tabList, setTabList] = useState([]);
  const [activeTab, setActiveTab] = useState(null);

  // Default active sport = Cricket
  const [selectedEId, setSelectedEId] = useState(4);

  const [sportsData, setSportsData] = useState([]);
  const [loading, setLoading] = useState(false);

  // =========================================
  // SPORT API ORDER
  // =========================================
  // 4 = Cricket
  // 2 = Tennis
  // 1 = Soccer

  const SPORT_IDS = [4, 2, 1];

  // =========================================
  // GET TABS
  // =========================================

  const fetchTabs = async () => {
    try {
      const data = await getTabList();

      const tabs = Array.isArray(data) ? data : [];

      setTabList(tabs);

      // Default active tab = Cricket
      if (tabs.length > 0) {
        setActiveTab(
          tabs?.[0]?.name ||
            tabs?.[0]?.ename ||
            tabs?.[0]?.label ||
            "Cricket"
        );
      } else {
        setActiveTab("Cricket");
      }
    } catch (error) {
      console.error("Error fetching tabs:", error);

      setTabList([]);
      setActiveTab("Cricket");
    }
  };

  // =========================================
  // GET ALL SPORTS DATA
  // =========================================
  // Order:
  // 4 → Cricket
  // 2 → Tennis
  // 1 → Soccer

  const fetchSportsData = async (showLoading = false) => {
    try {
      if (showLoading) {
        setLoading(true);
      }

      const auth = getLocalStorage();
      const currentUser = auth?.user || null;

      const allRecords = [];

      // =========================================
      // SEQUENTIAL API CALL
      // =========================================

      for (const etid of SPORT_IDS) {
        try {
          const payload = {
            etid,
            type: "all",
          };

          if (currentUser?.parent) {
            payload.parent = currentUser.parent;
          }

      

          const data = await getActiveGames(payload);

          // =========================================
          // CONVERT RESPONSE TO ARRAY
          // =========================================

          if (data && typeof data === "object") {
            const records = Object.values(data)
              .flat()
              .filter(Boolean);

            allRecords.push(...records);
          }
        } catch (error) {
          console.error(
            `Error fetching sports data for etid ${etid}:`,
            error
          );

          // Agar ek sport fail ho jaye,
          // baaki sports continue rahenge.
        }
      }

      // =========================================
      // SORT ALL SPORTS DATA
      // =========================================

      const sortedRecords = allRecords.sort((a, b) => {
        // =========================================
        // INPLAY FIRST
        // =========================================

        const aInplay =
          a?.iplay === true ||
          a?.iplay === 1 ||
          a?.iplay === "1";

        const bInplay =
          b?.iplay === true ||
          b?.iplay === 1 ||
          b?.iplay === "1";

        if (aInplay && !bInplay) {
          return -1;
        }

        if (!aInplay && bInplay) {
          return 1;
        }

        // =========================================
        // THEN START TIME
        // =========================================

        return (
          new Date(a?.stime || 0) -
          new Date(b?.stime || 0)
        );
      });

      // =========================================
      // SET FINAL DATA
      // =========================================

      setSportsData(sortedRecords);

    
    } catch (error) {
      console.error(
        "Error fetching all sports data:",
        error
      );

      setSportsData([]);
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  // =========================================
  // INITIAL TABS
  // =========================================

  useEffect(() => {
    fetchTabs();
  }, []);

  // =========================================
  // SPORTS API POLLING
  // =========================================

  useEffect(() => {
    let isMounted = true;
    let timeout = null;

    const runFetch = async (isFirst = false) => {
      // =========================================
      // API ORDER:
      // 4 → Cricket
      // 2 → Tennis
      // 1 → Soccer
      // =========================================

      await fetchSportsData(isFirst);

      if (!isMounted) {
        return;
      }

      // =========================================
      // NEXT CALL AFTER 30 SECONDS
      // =========================================

      timeout = setTimeout(() => {
        runFetch(false);
      }, 30000);
    };

    // =========================================
    // FIRST API CALL
    // =========================================

    runFetch(true);

    // =========================================
    // CLEANUP
    // =========================================

    return () => {
      isMounted = false;

      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, []);

  // =========================================
  // TAB CHANGE
  // =========================================

  const handleTabChange = (label, index, etid) => {
    setActiveTab(label);

    if (etid !== undefined && etid !== null) {
      setSelectedEId(etid);
    }
  };

  // =========================================
  // RENDER
  // =========================================

  return (
    <div className="home-page main-home-page">
      <div className="center-container">

        {/* =====================================
            LATEST EVENTS
        ===================================== */}

        <LatestEvents
          sportsData={sportsData}
          loading={loading}
        />

        {/* =====================================
            SPORTS TABS + SPORTS DATA
        ===================================== */}

        <SportsTabs
          tabList={tabList}
          activeTab={activeTab}
          selectedEId={selectedEId}
          onTabChange={handleTabChange}
          sportsData={sportsData}
          loading={loading}
        />

      </div>
    </div>
  );
}

export default Dashboard;