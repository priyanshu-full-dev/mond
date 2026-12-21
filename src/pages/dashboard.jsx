import { useEffect, useState } from "react";

import LatestEvents from "@/components/LatestEvents";
import SportsTabs from "@/components/SportsTabs";

import { getActiveGames } from "@/services/dashboard";
import { getLocalStorage } from "@/libs/utils";

let cachedSportsData = (() => {
  try {
    const raw = sessionStorage.getItem("__d247_home_sports");
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
})();

function Dashboard() {
  const [sportsData, setSportsData] = useState(cachedSportsData);
  const [loading, setLoading] = useState(cachedSportsData.length === 0);

  const SPORT_IDS = [4, 1, 2];

  // =========================================
  // SPORT PRIORITY
  // =========================================

  const SPORT_PRIORITY = {
    4: 1, // Cricket
    1: 2, // Soccer
    2: 3, // Tennis
  };

  // =========================================
  // CHECK INPLAY
  // =========================================

  const isInplay = (item) => {
    return item?.iplay === true || item?.iplay === 1 || item?.iplay === "1";
  };

  // =========================================
  // FETCH SPORTS DATA (Parallel + Cached)
  // =========================================

  const fetchSportsData = async (showLoading = false) => {
    try {
      if (showLoading && cachedSportsData.length === 0) {
        setLoading(true);
      }

      const auth = getLocalStorage();
      const currentUser = auth?.user || null;

      const results = await Promise.all(
        SPORT_IDS.map(async (etid) => {
          try {
            const payload = {
              etid,
              type: "all",
            };
            if (currentUser?.parent) {
              payload.parent = currentUser.parent;
            }
            const data = await getActiveGames(payload);
            if (data && typeof data === "object") {
              return Object.values(data)
                .flat()
                .filter(Boolean)
                .map((item) => ({
                  ...item,
                  etid:
                    item?.etid !== undefined && item?.etid !== null
                      ? item.etid
                      : etid,
                }));
            }
            return [];
          } catch (error) {
            console.error(`Error fetching sports data for etid ${etid}:`, error);
            return [];
          }
        })
      );

      const allRecords = results.flat();

      const sortedRecords = allRecords.sort((a, b) => {
        // =====================================
        // INPLAY PRIORITY
        // =====================================

        const aInplay = isInplay(a);
        const bInplay = isInplay(b);

        if (aInplay && !bInplay) {
          return -1;
        }

        if (!aInplay && bInplay) {
          return 1;
        }

        // =====================================
        // SPORT PRIORITY
        // =====================================

        const aEtid = Number(a?.etid);
        const bEtid = Number(b?.etid);

        const aPriority = SPORT_PRIORITY[aEtid] ?? 999;

        const bPriority = SPORT_PRIORITY[bEtid] ?? 999;

        if (aPriority !== bPriority) {
          return aPriority - bPriority;
        }

        // =====================================
        // START TIME
        // =====================================

        const aTime = new Date(a?.stime || 0).getTime();

        const bTime = new Date(b?.stime || 0).getTime();

        return aTime - bTime;
      });

      // =========================================
      // SET SPORTS DATA
      // =========================================

      if (sortedRecords.length > 0 || cachedSportsData.length === 0) {
        if (sortedRecords.length > 0) {
          cachedSportsData = sortedRecords;
          try {
            sessionStorage.setItem("__d247_home_sports", JSON.stringify(sortedRecords));
          } catch {}
        }
        setSportsData(sortedRecords);
      }
    } catch (error) {
      console.error("Error fetching all sports data:", error);
      if (cachedSportsData.length === 0) {
        setSportsData([]);
      }
    } finally {
      if (showLoading) {
        setLoading(false);
      }
    }
  };

  const inplayData = sportsData.filter((item) => isInplay(item));

  // =========================================
  // LOG INPLAY DATA
  // =========================================

  useEffect(() => {
  }, [inplayData]);

  // =========================================
  // SPORTS API POLLING
  // =========================================

  useEffect(() => {
    let isMounted = true;
    let timeout = null;

    const runFetch = async (isFirst = false) => {
      await fetchSportsData(isFirst);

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
  }, []);

  // =========================================
  // UI
  // =========================================

  return (
    <div className="home-page main-home-page">
      <div className="center-container">
        <LatestEvents sportsData={inplayData} />

        <SportsTabs sportsData={sportsData} />
      </div>
    </div>
  );
}

export default Dashboard;
