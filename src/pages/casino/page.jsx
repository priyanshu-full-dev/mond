import React, { useEffect, useMemo, useRef, useState } from "react";
import "./casino.css";
import VideoStreaming from "@/components/VideoStreaming";
import CasinoHeader from "@/components/CasinoHeader";
import Title from "@/components/Title";
import Remark from "@/components/Remark";
import CasinoLastResults from "@/components/CasinoLastResults";
import CommonTable from "@/components/CommonTable";
import PlaceBetBox from "@/components/PlaceBetBox";
import CommonModal from "@/components/CommonModal";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  casinoBetPlaceRequest,
  checkGameRequest,
  getButtonList,
  getCasinoGameData,
  getCasinoPlaceBet,
  getCasinoRightSideRules,
  getCasinoRules,
  getLastResultData,
  getPlaceBet,
  getSportDetails,
  placeBetRequest,
} from "@/services/dashboard";
import StatisticsBox from "@/components/StatisticsBox";
import { casinoComponentMap } from "@/libs/casinoComponentMap";
import CasinoTitleHeaderMobile from "@/components/CasinoTitleHeaderMobile";
import { showToast } from "@/libs/toast-utilis";
import { formatAmount, kbcLabel, renderMinMaxBox } from "@/libs/utils";
import CasinoBottomResult from "@/components/CasinoBottomResult";
import { lastCasinoResultRequest } from "@/services/layout";
import Scorecard from "@/components/Scorecard";
import DisconnectionModal from "@/components/DisconnectionModal";
import { useUser } from "@/Context/UserProvider";

const CasinoPage = () => {
  const params = useParams();
  const id = params?.gameId;
  const { user, setIsLoading } = useUser();
  const [selectedBet, setSelectedBet] = useState(null);
  const [showBottomResult, setShowBottomResult] = useState({
    isShow: false,
    record: null,
  });
  const navigation = useNavigate();
  const location = useLocation();
  const [isInactive, setIsInactive] = useState(false);
  const [buttonList, setButtonList] = useState(null);
  const [gameRecord, setGameRecord] = useState(null);

  const [bookBet, setBookBet] = useState(null);
  const bookBetRef = useRef(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [stake, setStake] = useState(0);
  const [myBets, setMyBets] = useState([]);
  const [activeTab, setActiveTab] = useState("Game");
  const [rulesModalShow, setRulesModalShow] = useState({
    isShow: false,
    record: null,
  });
  const [casinoRule, setCasinoRule] = useState(null);
  const [gameDetailPrivate, setGameDetailPrivate] = useState(null);
  const [gameData, setGameData] = useState(null);
  const [selectedMatkaMid, setSelectedMatkaMid] = useState(null);
  const [lastResultData, setLastResultData] = useState(null);
  const [gameSportScoreDeltas, setGameSportScoreDeltas] = useState(null);
  const cricketTvDetailsRef = useRef(null);
  const gameEtId = id;
  const lastResultCount = useRef(0);
  const fetchSportScoreDeltas = async () => {
    try {
      if (cricketTvDetailsRef?.current?.oldgmid) {
        const data = await getSportDetails({
          etid: "casino",
          gmid: id,
        });
        setGameSportScoreDeltas(data?.scoreboard);
      }
    } catch (error) {}
  };
  const fetchBookBet = async (mid, gmid) => {
    try {
      let bookBet = null;
      if (gmid) {
        bookBet = await getPlaceBet(gmid, "pending");
      } else {
        bookBet = await getCasinoPlaceBet(mid, gameEtId, "pending");
      }
      setBookBet(bookBet);
      bookBetRef.current = bookBet;
    } catch (error) {}
  };
  const fetchGameDeltas = async () => {
    try {
      const payload = {
        type: gameEtId,
      };
      const data = await getCasinoGameData(payload);

      setGameDetailPrivate(data);
    } catch (error) {
      console.error("Error fetching game deltas:", error);
    }
  };

  const lastMarketKey = useRef(null);
  const fetchGameData = async (isInitial = false) => {
    try {
      const payload = {
        type: gameEtId,
      };
      const selectedJoker = bookBetRef?.current?.bets?.find(
        (item) => item?.selected?.length > 0,
      );
      const joker = Number(selectedJoker?.selected ?? 14);
      if (gameEtId === "joker1") {
        payload["j"] = joker;
      }
      const data = await getCasinoGameData(payload);
      const lastTime = data?.lt ?? data?.t1?.lt;
      const fullTime = data?.ft ?? data?.t1?.ft;
      const marketId = data?.mid ?? data?.t1?.mid ?? data?.t1?.oldgmid;
      const lastMarketId =
        lastMarketKey?.current && lastMarketKey?.current !== marketId;
      lastMarketKey.current = marketId;
      if (data?.isLastResult || isInitial || lastMarketId) {
        const lastResult = await getLastResultData({ gType: gameEtId });

        fetchBookBet((data ?? data?.t1)?.mid, data?.t1?.gmid);
        setLastResultData({ ...lastResult });
        setSelectedBet(null);
        if (
          !["roulette11", "ourroullete", "roulette13", "roulette12"].includes(
            gameEtId,
          )
        ) {
          setStake(0);
        }
        if (!!selectedBet?.selected) {
          selectedBet?.selected?.clear();
        }
      }
      if (isInitial) {
        lastResultCount.current = lastTime;
      } else if (lastTime === fullTime) {
        lastResultCount.current = fullTime;
      } else if (lastTime === 0) {
        lastResultCount.current = 0;
      }

      const hasValidCasinoData =
        data &&
        typeof data === "object" &&
        (Boolean(data?.mid || data?.t1?.mid || data?.t1?.oldgmid) ||
          (Array.isArray(data?.sub) && data.sub.length > 0) ||
          (Array.isArray(data?.t2) && data.t2.length > 0));

      if (hasValidCasinoData) {
        cricketTvDetailsRef.current = data?.t1;
        setGameData(data);
      }
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching game deltas:", error);
      setIsLoading(false);
    }
  };

  const fetchButtonList = async (type = "casino") => {
    try {
      const res = await getButtonList(type);
      setButtonList((pre) => ({ ...pre, [type]: res?.data }));
    } catch (error) {}
  };

  const fetchCasinoRule = async () => {
    try {
      const rule = await getCasinoRightSideRules({ type: id });

      setCasinoRule(rule?.data);
    } catch (error) {}
  };

  const checkGame = async () => {
    try {
      const res = await checkGameRequest({ gmid: id });
      setGameRecord(res);
    } catch (error) {
      if (!error?.data?.isActive) {
        // navigation("/");
      }
    }
  };
  useEffect(() => {
    setIsLoading(true);
    if (!id && !id?.length > 0) {
      // update logic here or redirect to list
      // notFound();
    }
    fetchGameDeltas();
    if (
      [
        "teen20c",
        "teen20",
        "teen20v1",
        "pteen20",
        "tteen20",
        "teen8",
        "poker",
        "patti2",
        "teensin",
        "teen20b",
        "teenmuf",
      ].includes(id)
    ) {
      fetchCasinoRule();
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
    fetchButtonList();
    fetchGameData(true);
    let intervalGameScore;
    if (["superover3", "superover", "cricketv3"].includes(id)) {
      fetchSportScoreDeltas();
      intervalGameScore = setInterval(() => {
        fetchSportScoreDeltas();
      }, 10000);
    }

    let inFlight = false;
    const interval = setInterval(() => {
      if (inFlight) return;
      inFlight = true;
      Promise.resolve(fetchGameData()).finally(() => {
        inFlight = false;
      });
    }, 250);

    return () => {
      clearInterval(interval);
      clearTimeout(checkTimeout);
      isMounted = false;
      if (intervalGameScore) clearInterval(intervalGameScore);
    };
  }, [id]);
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
  const handleBetReset = () => {
    setSelectedBet(null);
    setStake(0);
    if (!!selectedBet?.selected) {
      selectedBet?.selected?.clear();
    }
  };

  const handleBetSelect = async (bet, data, gameData, selected) => {
    if (!user?.role?.length > 0) {
      showToast.error("Please login to access!");
      return;
    }
    if (user?.betLock) {
      showToast.error("Your betting access is locked. Please contact support.");
      return;
    }
    if (
      ["roulette11", "ourroullete", "roulette13", "roulette12"].includes(
        gameEtId,
      )
    ) {
      const odds = bet?.otype === "lay" ? bet?.l : bet?.b;
      if (bet.gstatus === "SUSPENDED" || !odds > 0) {
        return;
      }

      // const min = gameRecord?.bet_limit?.casino?.min ?? 0;
      // const max = gameRecord?.bet_limit?.casino?.max ?? 0;
      try {
        const payload = {
          subType: gameEtId,
          marketId: data?.mid,
          sectionId: bet?.i,
          subId: 0,
          uRate: bet?.otype === "lay" ? bet?.l : bet?.b,
          amount: stake,
          betType: bet?.otype ?? "back",
          gType: data?.gtype ?? gameEtId,
          sectionName: bet?.n,
          min: data?.min,
          max: data?.max,
        };
        const response = await casinoBetPlaceRequest(payload);
        showToast.success(response?.message);
        fetchBookBet(data?.mid);
      } catch (error) {
        showToast.error(error?.message);
      }
      setSelectedBet(null);
    } else if (
      ["superover3", "superover2", "superover", "cricketv3"].includes(gameEtId)
    ) {
      setStake(bet?.stake > 0 ? bet.stake : 0);
      setSelectedBet({ bet, odds: data, data: gameData, selected });
    } else {
      const odds = bet?.otype === "lay" ? bet?.l : bet?.b;
      if (bet.gstatus === "SUSPENDED" || !odds > 0) {
        return;
      }
      setStake(bet?.stake > 0 ? bet.stake : 0);
      setSelectedBet({
        bet,
        data,
        odds: {
          odds: odds,
          otype: bet?.otype,
        },
        selected,
      });
    }
  };
  const handleBetSubmit = async (profit = 0) => {
    if (!user?.role?.length > 0) {
      showToast.error("Please login to access!");
      return;
    }
    if (user?.betLock) {
      showToast.error("Your betting access is locked. Please contact support.");
      return;
    }

    if (
      ["superover3", "superover2", "superover", "cricketv3"].includes(gameEtId)
    ) {
      await handleGameBettingSubmit(profit);
    } else {
      await handleCasinoBetSubmit(profit);
    }
  };

  const handleGameBettingSubmit = async (profit = 0) => {
    const min = ["match", "match1"].includes(selectedBet?.data?.gtype)
      ? selectedBet?.data?.min > 0
        ? selectedBet?.data?.min
        : selectedBet?.data?.minb
      : selectedBet?.bet?.min;
    const max = ["match", "match1"].includes(selectedBet?.data?.gtype)
      ? selectedBet?.data?.max > 0
        ? selectedBet?.data?.max
        : selectedBet?.data?.maxb
      : selectedBet?.bet?.max;
    // const min = gameRecord?.bet_limit?.casino?.min ?? 0;
    // const max = gameRecord?.bet_limit?.casino?.max ?? 0;
    try {
      const payload = {
        etid: gameData?.t1?.etid,
        cid: gameData?.t1?.cid,
        cType: gameData?.t1?.gtype,
        gameId: gameData?.t1?.gmid,
        marketId: selectedBet?.data?.mid,
        sectionId: selectedBet?.bet?.sid,
        uRate: selectedBet?.odds?.odds,
        oRate: selectedBet?.odds?.odds,
        amount: stake,
        betType: selectedBet?.odds?.otype,
        eventName: gameData?.t1?.ename,
        marketName: selectedBet?.data?.mname,
        sectionName: selectedBet?.bet?.nat,
        gType: selectedBet?.data?.gtype ?? gameEtId,
        profit: profit,
        size: selectedBet?.odds?.size,
        min: min,
        max: max,
        liveBook: {
          [selectedBet?.data?.mid]: ["match", "match1"].includes(
            selectedBet?.data?.gtype,
          )
            ? selectedBet?.data?.section?.map(({ sid }) => {
                const liveBook = Number(
                  (selectedBet?.data?.gtype !== "match1"
                    ? selectedBet?.bet?.sid === sid
                      ? (selectedBet?.odds?.otype === "lay" ? -1 : 1) *
                        ((stake * parseFloat(selectedBet?.odds?.odds)) / 100)
                      : (selectedBet?.odds?.otype === "lay" ? 1 : -1) * stake
                    : selectedBet?.bet?.sid === sid
                      ? (selectedBet?.odds?.otype === "lay" ? -1 : 1) *
                        ((parseFloat(selectedBet?.odds?.odds) - 1) * stake)
                      : (selectedBet?.odds?.otype === "lay" ? 1 : -1) * stake
                  ).toFixed(2),
                );
                return {
                  sid,
                  liveBook,
                };
              })
            : [],
        },
      };
      if (["match", "match1"].includes(selectedBet?.data?.gtype)) {
        payload.sections = selectedBet?.data?.section?.map(({ sid, nat }) => ({
          sid,
          nat,
        }));
      }
      const response = await placeBetRequest(payload);
      showToast.success(response?.message);
      fetchBookBet(gameData?.t1?.mid, gameData?.t1?.gmid);
    } catch (error) {
      showToast.error(error?.message);
    }
    setSelectedBet(null);
    setStake(0);
  };

  const handleCasinoBetSubmit = async (profit = 0) => {
    try {
      if (gameEtId === "teen62" || selectedBet?.data?.gtype === "teen62") {
        if (selectedBet?.bet) {
          selectedBet.bet.min = 100;
        }
      }
      // const min = gameRecord?.bet_limit?.casino?.min ?? 0;
      // const max = gameRecord?.bet_limit?.casino?.max ?? 0;
      const payload = {
        subType: selectedBet?.bet?.subtype,
        marketId: (gameData ?? gameData?.t1)?.mid,
        sectionId: selectedBet?.bet?.sid,
        subId: selectedBet?.bet?.subId ?? 0,
        uRate:
          selectedBet?.bet?.otype === "lay"
            ? selectedBet?.bet?.l
            : selectedBet?.bet?.b,
        amount: selectedBet?.bet?.stakeMultiple
          ? selectedBet?.bet?.stakeMultiple * stake
          : stake,
        betType: selectedBet?.bet?.otype ?? "back",
        gType: selectedBet?.data?.gtype ?? gameEtId,
        sectionName: selectedBet?.bet?.nat,
        min: selectedBet?.bet?.min,
        max: selectedBet?.bet?.max,
        profit: profit,
        bhav:
          selectedBet?.bet?.otype === "lay"
            ? selectedBet?.bet?.lbhav
            : selectedBet?.bet?.bbhav,
        liveBook: {
          [(gameData ?? gameData?.t1)?.mid]: [],
        },
      };
      if (!!selectedBet?.selected) {
        const selectedVal =
          gameEtId === "kbc"
            ? JSON.stringify(selectedBet?.selected?.value)
            : Array.isArray(selectedBet?.selected?.value)
              ? selectedBet?.selected?.value?.join()
              : selectedBet?.selected?.value;
        payload.selected = selectedVal;
        selectedBet?.selected?.clear();
      }
      if (selectedBet?.bet?.ucard && selectedBet?.bet?.type === "random") {
        payload.ucard = selectedBet?.bet?.ucard;
        payload.type = selectedBet?.bet?.type;
      }
      const response = await casinoBetPlaceRequest(payload);
      showToast.success(response?.message);
      fetchBookBet((gameData ?? gameData?.t1)?.mid ?? gameData?.t1?.oldgmid);
    } catch (error) {
      showToast.error(error?.message);
    }
    setSelectedBet(null);
    setStake(0);
  };
  const handleRulesClick = async () => {
    try {
      const type = gameEtId;

      const rulesRes = await getCasinoRules({ type });

      setRulesModalShow({
        isShow: true,
        record: rulesRes,
      });
    } catch (error) {
      console.error("Failed to fetch rules:", error);
    }
  };
  const bookBetting = useMemo(() => {
    return (
      bookBet?.bets?.map((item) => {
        const bettingClass = item?.betType === "lay" ? "lay" : "back";

        return {
          "Matched Bet": (
            <div className={bettingClass}>{item?.sectionName}</div>
          ),
          Odds: <div className={bettingClass}>{item?.uRate}</div>,
          Stake: <div className={bettingClass}>{item?.amount}</div>,
        };
      }) ?? []
    );
  }, [bookBet]);
  const isExcludedGame = ["queen", "3cardj", "worli2", "worli"].includes(
    gameEtId,
  );

  const GameConfig = casinoComponentMap?.[gameEtId];
  const checkResultCard = [
    "roulette12",
    "roulette13",
    "roulette11",
    "ourroullete",
  ].includes(gameEtId);
  const hideLeftSection = ["superover2", "worli3"].includes(gameEtId);
  const onReconnect = () => {
    setIsInactive(false);
  };

  const onHome = () => {
    navigation("/casino-list/LC/4");
  };

  return (
    <div className="casino-page w-100">
      <DisconnectionModal
        onReconnect={onReconnect}
        onHome={onHome}
        isInactive={isInactive}
        setIsInactive={setIsInactive}
        timeout={120000}
      />
      <div className="center-container">
        <div className="casino-page-container ball-by-ball">
          <CasinoHeader
            title={
              lastResultData?.res1?.cname ?? lastResultData?.g?.cname ?? ""
            }
            onClick={!isExcludedGame ? handleRulesClick : null}
            showRoundId={gameEtId !== "worli3"}
            roundId={
              gameEtId === "worli3"
                ? ""
                : (gameData ?? gameData?.t1)?.mid ?? gameData?.t1?.oldgmid ?? ""
            }
          />
          {gameEtId === "worli3" &&
            Array.isArray(gameData?.sub) &&
            gameData.sub.length > 0 && (
              <div className="matka-markets-strip">
                {gameData.sub.map((mkt, idx) => {
                  const activeMid =
                    selectedMatkaMid ?? gameData.sub[0]?.mid;
                  const isActive = String(mkt.mid) === String(activeMid);
                  return (
                    <button
                      type="button"
                      key={mkt.mid ?? idx}
                      className={`matka-market-box ${isActive ? "active" : ""}`}
                      onClick={() => setSelectedMatkaMid(mkt.mid)}
                    >
                      <div className="matka-market-name">
                        {String(mkt.mname || "").toUpperCase()}
                      </div>
                      <div className="matka-market-timer">
                        <i className="far fa-clock me-1" />
                        {mkt.ptime || "00:00:00"}
                      </div>
                      <div className="matka-market-time">
                        {String(mkt.mtime || "").toUpperCase()}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          <CasinoTitleHeaderMobile
            activeTab={activeTab}
            placedBetCount={bookBet?.bets?.length ?? 0}
            roundId={
              gameEtId === "worli3"
                ? ""
                : `Round ID: ${
                    (gameData ?? gameData?.t1)?.mid ?? gameData?.t1?.oldgmid ?? ""
                  }`
            }
            onTabChange={setActiveTab}
            gameTabLabel={GameConfig?.title || "Game"}
          />
          {gameSportScoreDeltas && (
            <Scorecard scoreboard={gameSportScoreDeltas} />
          )}
          {
            <div
              className={
                [
                  "roulette12",
                  "roulette13",
                  "roulette11",
                  "ourroullete",
                ].includes(gameEtId)
                  ? "position-relative roulette-main-page"
                  : ""
              }
            >
              <VideoStreaming
                isTimer={gameEtId !== "worli3"}
                roundId={
                  (gameData ?? gameData?.t1)?.mid ?? gameData?.t1?.oldgmid ?? ""
                }
                gameEtId={gameEtId}
                hideLeftSection={hideLeftSection}
                resultScore={
                  checkResultCard
                    ? (gameData?.card ?? gameData?.t1?.card)
                    : (gameData?.rdesc ?? gameData?.t1?.rdesc)
                }
                cards={
                  (gameData?.card ?? gameData?.t1?.card)?.length > 0
                    ? (gameData?.card ?? gameData?.t1?.card)?.split(/[|,]/)
                    : null
                }
                leftCard={
                  gameData?.lcard?.length > 0
                    ? gameData?.lcard?.split(/[|,]/)
                    : null
                }
                count={lastResultCount?.current}
                bookBet={bookBet}
                isInactive={isInactive}
                url={
                  user?.role === "user" && id?.length > 0
                    ? `${
                        import.meta.env.VITE_API_API_URL_ENDPOINT
                      }/video/${gameEtId}`
                    : null
                }
              />
              {activeTab === "Game" ? (
                <div className="casino-detail detail-page-container position-relative">
                  {gameEtId && GameConfig ? (
                    <>
                      <GameConfig.component
                        data={gameData}
                        chartData={lastResultData?.g}
                        onSelect={handleBetSelect}
                        selectedBet={selectedBet}
                        stake={stake}
                        lastResultData={lastResultData}
                        bookBet={bookBet}
                        setStake={setStake}
                        gameEtId={gameEtId}
                        selectedMarketMid={selectedMatkaMid}
                        // bet_limit={gameRecord?.bet_limit?.casino}
                        {...(GameConfig?.extraProps ?? {})}
                      />
                      {gameData?.remark && <Remark text={gameData?.remark} />}
                      <Title
                        label="Last Result"
                        linkText="View All"
                        linkHref={`/casino-results?type=${gameEtId}`}
                        className="mt-1"
                      />
                      {lastResultData?.res?.length > 0 && (
                        <CasinoLastResults
                          results={lastResultData?.res}
                          gameEtId={gameEtId}
                          displayValue={GameConfig.displayValue}
                          onClick={async (marketId) => {
                            try {
                              setIsLoading(true);
                              const response = await lastCasinoResultRequest({
                                gmid: 0,
                                mid: marketId,
                                gtype: gameEtId,
                                dtype: "cs",
                              });

                              let bookBet = null;
                              try {
                                if (
                                  [
                                    "superover3",
                                    "superover2",
                                    "superover",
                                    "cricketv3",
                                  ].includes(gameEtId)
                                ) {
                                  bookBet = await getPlaceBet(marketId);
                                } else {
                                  bookBet = await getCasinoPlaceBet(
                                    marketId,
                                    gameEtId,
                                    false,
                                    false,
                                  );
                                }
                              } catch {
                                bookBet = null;
                              }
                              const totalProfit = bookBet?.bets?.reduce(
                                (sum, bet) => sum + (bet.profit || 0),
                                0,
                              );

                              if (response?.t1?.rid) {
                                setShowBottomResult({
                                  isShow: true,
                                  record: response,
                                  bets: bookBet?.bets,
                                  profit: totalProfit,
                                });
                              }
                              setIsLoading(false);
                            } catch (error) {
                              console.error(
                                "Error fetching last result:",
                                error,
                              );
                            } finally {
                              setIsLoading(false);
                            }
                          }}
                        />
                      )}
                      <div className="d-block d-xl-none  mt-2">
                        {[
                          "teen20c",
                          "teen20",
                          "teen20v1",
                          "pteen20",
                          "tteen20",
                          "teen8",
                          "poker",
                          "patti2",
                          "teensin",
                          "teen20b",
                          "teenmuf",
                        ].includes(id) &&
                          casinoRule?.length > 0 && (
                            <>
                              <Title label="Rules" />
                              {casinoRule?.map((item, index) => {
                                return (
                                  <React.Fragment key={index}>
                                    <CommonTable
                                      className="border-some"
                                      title={item?.hed}
                                      columns={["Hand", "Payout"]}
                                      rows={item?.child?.map((val) => {
                                        return {
                                          Payout: val?.resval,
                                          Hand: val?.nat,
                                        };
                                      })}
                                    />
                                  </React.Fragment>
                                );
                              })}
                            </>
                          )}
                        {["ourroullete"].includes(id) && gameData?.sub2 && (
                          <div className="sidebar-box my-bet-container roulette-rules mt-2 w-50 d-md-none">
                            {/* <Title label="Rates" /> */}
                            <CommonTable
                              className="border-some roulette-rules"
                              columns={["Single", "Split", "Street", "Corner"]}
                              rows={[gameData?.sub2]}
                            />
                          </div>
                        )}
                        {["superover"].includes(id) && (
                          <>
                            <Title label="ENGLAND vs RSA Inning's Card Rules" />
                            <CommonTable
                              className="super-over-rule"
                              columns={["Cards", "Count", "Value"]}
                              rows={[
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/cardA.png"
                                        alt="Card A"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball1.png"
                                      alt="Ball 1"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card2.png"
                                        alt="Card 2"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball2.png"
                                      alt="Ball 2"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card3.png"
                                        alt="Card 3"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball3.png"
                                      alt="Ball 3"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card4.png"
                                        alt="Card 4"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball4.png"
                                      alt="Ball 4"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card6.png"
                                        alt="Card 6"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball6.png"
                                      alt="Ball 6"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/card10.png"
                                        alt="Card 10"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <img
                                      src="/v91/static/front/img/superover/balls/ball0.png"
                                      alt="Ball 0"
                                    />
                                  ),
                                },
                                {
                                  Cards: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/superover/cards/cardK.png"
                                        alt="Card K"
                                      />
                                      <span className="ms-2">X</span>
                                    </>
                                  ),
                                  Count: "5",
                                  Value: (
                                    <>
                                      <span>Wicket</span>
                                      <img
                                        src="/v91/static/front/img/superover/balls/wicket.png"
                                        alt="Wicket"
                                      />
                                    </>
                                  ),
                                },
                              ]}
                            />
                          </>
                        )}
                        {["trap"].includes(id) && (
                          <div className="trap-number-icon d-flex">
                            <img src="/v91/static/front/img/trap13.png" />
                            <img src="/v91/static/front/img/trap14.png" />
                            <img src="/v91/static/front/img/trap15.png" />
                          </div>
                        )}
                        {["dolidana"].includes(id) && (
                          <>
                            <Title label="Rules" />
                            <CommonTable
                              className="doli-dana-rules w-100"
                              columns={["Win", "Loss"]}
                              rows={[
                                {
                                  Win: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice3.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice3.png"
                                        alt
                                      />
                                    </>
                                  ),
                                  Loss: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice1.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice1.png"
                                        alt
                                      />
                                    </>
                                  ),
                                },
                                {
                                  Win: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice5.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice5.png"
                                        alt
                                      />
                                    </>
                                  ),
                                  Loss: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice2.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice2.png"
                                        alt
                                      />
                                    </>
                                  ),
                                },
                                {
                                  Win: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice6.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice6.png"
                                        alt
                                      />
                                    </>
                                  ),
                                  Loss: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice4.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice4.png"
                                        alt
                                      />
                                    </>
                                  ),
                                },
                                {
                                  Win: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice5.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice6.png"
                                        alt
                                      />
                                    </>
                                  ),
                                  Loss: (
                                    <>
                                      <img
                                        src="/v91/static/front/img/dice1.png"
                                        alt
                                      />
                                      <img
                                        src="/v91/static/front/img/dice2.png"
                                        alt
                                      />
                                    </>
                                  ),
                                },
                              ]}
                            />
                          </>
                        )}
                      </div>
                    </>
                  ) : null}
                </div>
              ) : (
                <div className="pleased-bet-table-wrapper">
                  <CommonTable
                    columns={["Matched Bet", "Odds", "Stake"]}
                    rows={bookBetting ?? []}
                  />
                </div>
              )}
            </div>
          }
        </div>
      </div>

      <div className="sidebar right-sidebar casino-right-sidebar">
        <StatisticsBox stats={lastResultData?.g} />
        {!!selectedBet && (
          <div className="mb-1">
            <Title
              label="Place Bet"
              className="mt-0"
              leftText={`Range: ${formatAmount(
                selectedBet?.bet?.min,
              )} To ${formatAmount(selectedBet?.bet?.max)}`}
            />
            <PlaceBetBox
              selectedBet={selectedBet}
              stake={stake}
              setStake={setStake}
              onSubmit={handleBetSubmit}
              buttonList={buttonList}
              buttonListType={"casino"}
              handleBetReset={handleBetReset}
              fetchButtonList={fetchButtonList}
              isCasino={true}
              setSelectedBet={setSelectedBet}
            />
          </div>
        )}
        {isMobileView && (
          <CommonModal
            show={selectedBet}
            className="rules-model"
            onHide={handleBetReset}
            title="Place Bet"
            // size="lg"
            defaultPadding="p-0"
          >
            <PlaceBetBox
              selectedBet={selectedBet}
              stake={stake}
              setStake={setStake}
              onSubmit={handleBetSubmit}
              buttonList={buttonList}
              buttonListType={"casino"}
              handleBetReset={handleBetReset}
              fetchButtonList={fetchButtonList}
              isCasino={true}
              setSelectedBet={setSelectedBet}
              isMobileView={isMobileView}
              bookBet={bookBet?.spotsData}
            />
          </CommonModal>
        )}
        {["trap"].includes(id) && (
          <div className="trap-number-icon d-flex">
            <img src="/v91/static/front/img/trap13.png" />
            <img src="/v91/static/front/img/trap14.png" />
            <img src="/v91/static/front/img/trap15.png" />
          </div>
        )}
        <>
          {["lottcard"].includes(id) && (
            <div className="lottery-buttons">
              <button className="btn btn-lottery">Repeat</button>
              <button className="btn btn-lottery">Clear</button>
              <button className="btn btn-lottery">Remove</button>
            </div>
          )}
        </>
        <Title label="My Bet" />
        {id !== "kbc" && (
          <div className="pleased-bet-table-wrapper">
            <CommonTable
              columns={["Matched Bet", "Odds", "Stake"]}
              rows={bookBetting ?? []}
            />
          </div>
        )}
        {id === "kbc" && (
          <div className="my-bets">
            {bookBet?.bets?.map((item, index) => {
              let selected;
              try {
                selected = item?.selected ? JSON.parse(item.selected) : null;
              } catch {
                selected = item?.selected;
              }
              return (
                <div
                  className="kbcbtesbox casino-place-bet-row back-border"
                  key={index}
                >
                  {selected &&
                    Object.keys(selected)?.length > 0 &&
                    Object.keys(selected)
                      ?.filter((key) => key !== "bt")
                      ?.sort((a, b) => selected[a]?.sid - selected[b]?.sid)
                      ?.map((val, i) => (
                        <div className="bet-box" key={i}>
                          <span>{`[Q${i + 1}] ${selected?.[val]?.nat}`}</span>
                        </div>
                      ))}

                  {selected && selected?.bt > 0 && (
                    <div className="text-center">
                      <div
                        className={
                          selected?.bt === 1
                            ? "fivebtn"
                            : selected?.bt === 2
                              ? "hbtn"
                              : "fbtn"
                        }
                      >
                        {kbcLabel[selected?.bt]}
                      </div>
                    </div>
                  )}
                  <div className="w-100 text-center text-fancy">
                    <b>{item?.amount}</b>
                  </div>
                </div>
              );
            })}
          </div>
        )}
        <>
          {[
            "teen20c",
            "teen20",
            "teen20v1",
            "pteen20",
            "tteen20",
            "teen8",
            "poker",
            "patti2",
            "teensin",
            "teen20b",
            "teenmuf",
          ].includes(id) &&
            casinoRule?.length > 0 && (
              <>
                <Title label="Rules" />
                {casinoRule?.map((item, index) => {
                  return (
                    <React.Fragment key={index}>
                      <CommonTable
                        className="border-some"
                        title={item?.hed}
                        columns={["Hand", "Payout"]}
                        rows={item?.child?.map((val) => {
                          return { Payout: val?.resval, Hand: val?.nat };
                        })}
                      />
                    </React.Fragment>
                  );
                })}
              </>
            )}
        </>
        {["ourroullete"].includes(id) && gameData?.sub2 && (
          <>
            <Title label="Rates" />
            <CommonTable
              className="border-some roulette-rules"
              columns={["Single", "Split", "Street", "Corner"]}
              rows={[gameData?.sub2]}
            />
          </>
        )}
        {["superover"].includes(id) && (
          <>
            <Title label="ENGLAND vs RSA Inning's Card Rules" />
            <CommonTable
              className="super-over-rule"
              columns={["Cards", "Count", "Value"]}
              rows={[
                {
                  Cards: (
                    <>
                      <img
                        src="/v91/static/front/img/superover/cards/cardA.png"
                        alt="Card A"
                      />
                      <span className="ms-2">X</span>
                    </>
                  ),
                  Count: "5",
                  Value: (
                    <img
                      src="/v91/static/front/img/superover/balls/ball1.png"
                      alt="Ball 1"
                    />
                  ),
                },
                {
                  Cards: (
                    <>
                      <img
                        src="/v91/static/front/img/superover/cards/card2.png"
                        alt="Card 2"
                      />
                      <span className="ms-2">X</span>
                    </>
                  ),
                  Count: "5",
                  Value: (
                    <img
                      src="/v91/static/front/img/superover/balls/ball2.png"
                      alt="Ball 2"
                    />
                  ),
                },
                {
                  Cards: (
                    <>
                      <img
                        src="/v91/static/front/img/superover/cards/card3.png"
                        alt="Card 3"
                      />
                      <span className="ms-2">X</span>
                    </>
                  ),
                  Count: "5",
                  Value: (
                    <img
                      src="/v91/static/front/img/superover/balls/ball3.png"
                      alt="Ball 3"
                    />
                  ),
                },
                {
                  Cards: (
                    <>
                      <img
                        src="/v91/static/front/img/superover/cards/card4.png"
                        alt="Card 4"
                      />
                      <span className="ms-2">X</span>
                    </>
                  ),
                  Count: "5",
                  Value: (
                    <img
                      src="/v91/static/front/img/superover/balls/ball4.png"
                      alt="Ball 4"
                    />
                  ),
                },
                {
                  Cards: (
                    <>
                      <img
                        src="/v91/static/front/img/superover/cards/card6.png"
                        alt="Card 6"
                      />
                      <span className="ms-2">X</span>
                    </>
                  ),
                  Count: "5",
                  Value: (
                    <img
                      src="/v91/static/front/img/superover/balls/ball6.png"
                      alt="Ball 6"
                    />
                  ),
                },
                {
                  Cards: (
                    <>
                      <img
                        src="/v91/static/front/img/superover/cards/card10.png"
                        alt="Card 10"
                      />
                      <span className="ms-2">X</span>
                    </>
                  ),
                  Count: "5",
                  Value: (
                    <img
                      src="/v91/static/front/img/superover/balls/ball0.png"
                      alt="Ball 0"
                    />
                  ),
                },
                {
                  Cards: (
                    <>
                      <img
                        src="/v91/static/front/img/superover/cards/cardK.png"
                        alt="Card K"
                      />
                      <span className="ms-2">X</span>
                    </>
                  ),
                  Count: "5",
                  Value: (
                    <>
                      <span>Wicket</span>
                      <img
                        src="/v91/static/front/img/superover/balls/wicket.png"
                        alt="Wicket"
                      />
                    </>
                  ),
                },
              ]}
            />
          </>
        )}
        {["dolidana"].includes(id) && (
          <>
            <Title label="Rules" />
            <CommonTable
              className="doli-dana-rules w-100"
              columns={["Win", "Loss"]}
              rows={[
                {
                  Win: (
                    <>
                      <img src="/v91/static/front/img/dice3.png" />
                      <img src="/v91/static/front/img/dice3.png" />
                    </>
                  ),
                  Loss: (
                    <>
                      <img src="/v91/static/front/img/dice1.png" />
                      <img src="/v91/static/front/img/dice1.png" />
                    </>
                  ),
                },
                {
                  Win: (
                    <>
                      <img src="/v91/static/front/img/dice5.png" />
                      <img src="/v91/static/front/img/dice5.png" />
                    </>
                  ),
                  Loss: (
                    <>
                      <img src="/v91/static/front/img/dice2.png" />
                      <img src="/v91/static/front/img/dice2.png" />
                    </>
                  ),
                },
                {
                  Win: (
                    <>
                      <img src="/v91/static/front/img/dice6.png" />
                      <img src="/v91/static/front/img/dice6.png" />
                    </>
                  ),
                  Loss: (
                    <>
                      <img src="/v91/static/front/img/dice4.png" />
                      <img src="/v91/static/front/img/dice4.png" />
                    </>
                  ),
                },
                {
                  Win: (
                    <>
                      <img src="/v91/static/front/img/dice5.png" />
                      <img src="/v91/static/front/img/dice6.png" />
                    </>
                  ),
                  Loss: (
                    <>
                      <img src="/v91/static/front/img/dice1.png" />
                      <img src="/v91/static/front/img/dice2.png" />
                    </>
                  ),
                },
              ]}
            />
          </>
        )}
      </div>
      <CommonModal
        show={rulesModalShow?.isShow}
        className="rules-model"
        record={rulesModalShow?.record}
        onHide={() => setRulesModalShow({ isShow: false, record: null })}
        title={`${
          lastResultData?.res1?.cname ?? lastResultData?.g?.cname
        } Rules`}
        size="lg"
      >
        {rulesModalShow?.record?.length > 0 &&
          rulesModalShow?.record?.map((item, index) => (
            <div
              className="rules-wrapper"
              key={index}
              dangerouslySetInnerHTML={{ __html: item?.rules }}
            />
          ))}
      </CommonModal>
      {showBottomResult?.isShow && (
        <CasinoBottomResult
          show={showBottomResult?.isShow}
          record={showBottomResult?.record}
          onHide={() => setShowBottomResult({ isShow: false, record: null })}
          gameEtId={gameEtId}
          bets={showBottomResult?.bets}
          profit={showBottomResult?.profit}
        />
      )}
    </div>
  );
};

export default CasinoPage;
