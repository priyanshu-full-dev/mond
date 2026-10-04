import { useEffect, useState } from "react";

import LatestEvents from "@/components/LatestEvents";
import SportsTabs from "@/components/SportsTabs";

import { getActiveGames } from "@/services/dashboard";
import { getLocalStorage } from "@/libs/utils";

function Dashboard() {
  const [sportsData, setSportsData] = useState([]);
  const [loading, setLoading] = useState(false);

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
  // FETCH SPORTS DATA
  // =========================================

  const fetchSportsData = async (showLoading = false) => {
    try {
      if (showLoading) {
        setLoading(true);
      }

      const auth = getLocalStorage();
      const currentUser = auth?.user || null;

      const allRecords = [];

      for (const etid of SPORT_IDS) {
        try {
          const payload = {
            etid,
            type: "all",
          };

          // =====================================
          // PARENT
          // =====================================

          if (currentUser?.parent) {
            payload.parent = currentUser.parent;
          }

          const data = await getActiveGames(payload);

          // =====================================
          // RESPONSE TO ARRAY
          // =====================================

          if (data && typeof data === "object") {
            const records = Object.values(data)
              .flat()
              .filter(Boolean)
              .map((item) => ({
                ...item,

                // Agar API record me etid nahi hai
                // to current API etid use hoga
                etid:
                  item?.etid !== undefined && item?.etid !== null
                    ? item.etid
                    : etid,
              }));

            allRecords.push(...records);
          }
        } catch (error) {
          console.error(`Error fetching sports data for etid ${etid}:`, error);
        }
      }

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

      setSportsData(sortedRecords);
    } catch (error) {
      console.error("Error fetching all sports data:", error);

      setSportsData([]);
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
