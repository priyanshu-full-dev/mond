"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import "./cricketv.css";
import VideoStreaming from "@/components/VideoStreaming";
import CasinoHeader from "@/components/CasinoHeader";
import Title from "@/components/Title";
import CommonTable from "@/components/CommonTable";
import PlaceBetBox from "@/components/PlaceBetBox";
import CommonModal from "@/components/CommonModal";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
  checkGameRequest,
  getButtonList,
  getCasinoRules,
  getCricketTvData,
  getGamePrivateData,
  getGamePrivateRecords,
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
import Scorecard from "@/components/Scorecard";
import {
  computeCashoutTwoRunnerBest,
  getLocalStorage,
  sport,
} from "@/libs/utils";
import { showToast } from "@/libs/toast-utilis";
import CasinoTitleHeaderMobile from "@/components/CasinoTitleHeaderMobile";
import { useUser } from "@/Context/UserProvider";

const CricketTVPage = () => {
  const { gameEtId, gameId } = useParams();
  const { user } = useUser();
  const location = useLocation();
  const navigation = useNavigate();
  const [gameRecord, setGameRecord] = useState(null);
  const [selectedBet, setSelectedBet] = useState(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [activeTab, setActiveTab] = useState("ODDS");
  const [stake, setStake] = useState(0);
  const [myBets, setMyBets] = useState([]);
  const [rulesModalShow, setRulesModalShow] = useState({
    isShow: false,
    record: null,
  });

  const [bookBet, setBookBet] = useState(null);
  const [gameSportScoreDeltas, setGameSportScoreDeltas] = useState(null);
  const [gameDetailPrivate, setGameDetailPrivate] = useState(null);
  const [gameData, setGameData] = useState(null);
  const [buttonList, setButtonList] = useState(null);
  const [cricketTvData, setCricketTvData] = useState(null);
  const cricketTvDetailsRef = useRef(null);

  const fetchBookBet = async () => {
    try {
      const bookBet = await getPlaceBet(gameId, "pending");
      setBookBet(bookBet);
    } catch (error) { }
  };
  const fetchSportScoreDeltas = async () => {
    try {
      const data = await getSportDetails({
        gmid: gameId,
        etid: gameEtId,
      });
      setGameSportScoreDeltas(data?.scoreboard);
    } catch (error) { }
  };

  const fetchGameDeltas = async () => {
    try {
      const payload = {
        etid: gameEtId,
        gmid: gameId,
      };
      const data = await getGamePrivateData(payload);
      cricketTvDetailsRef.current = data?.[0];
      setGameDetailPrivate(data?.[0]);
      fetchSportScoreDeltas();
    } catch (error) {
      console.error("Error fetching game deltas:", error);
    }
  };
  const fetchButtonList = async (type = "game") => {
    try {
      const res = await getButtonList(type);
      setButtonList((pre) => ({ ...pre, [type]: res?.data }));
    } catch (error) { }
  };
  const fetchCricketTvData = async () => {
    try {
      if (cricketTvDetailsRef?.current?.gtype && gameId) {
        const cricketTvData = await getCricketTvData({
          gtype: cricketTvDetailsRef?.current?.gtype,
          gmid: gameId,
        });
        setCricketTvData(cricketTvData);
      }
    } catch (error) {
      console.error("Error fetching game deltas:", error);
    }
  };
  const fetchGameData = async () => {
    try {
      const payload = {
        etid: gameEtId,
        gmid: gameId,
        vir: true,
      };
      const data = await getGamePrivateRecords(payload);
      setGameData(data);
    } catch (error) {
      console.error("Error fetching game deltas:", error);
    }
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
    fetchGameDeltas();
    fetchGameData();
    if (user?.role?.length > 0) {
      fetchBookBet();
      fetchButtonList();
    }
    fetchCricketTvData();
    const interval = setInterval(() => {
      fetchCricketTvData();
    }, 1000);
    const intervalGameData = setInterval(() => {
      fetchGameData();
    }, 5000);
    const intervalGameScore = setInterval(() => {
      fetchSportScoreDeltas();
    }, 10000);
    return () => {
      clearInterval(interval);
      clearInterval(intervalGameData);
      clearInterval(intervalGameScore);
      clearTimeout(checkTimeout);
      isMounted = false;
    };
  }, [gameId]);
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
  };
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

  const handleBetSubmit = async (profit = 0) => {
    // const min = ["match", "match1"].includes(selectedBet?.data?.gtype)
    //   ? selectedBet?.data?.min > 0
    //     ? selectedBet?.data?.min
    //     : selectedBet?.data?.min
    //   : selectedBet?.bet?.min;
    // const max = ["match", "match1"].includes(selectedBet?.data?.gtype)
    //   ? selectedBet?.data?.maxb > 0
    //     ? selectedBet?.data?.maxb
    //     : selectedBet?.data?.max
    //   : selectedBet?.bet?.max;
    // const min = gameRecord?.bet_limit?.[selectedBet?.data?.gtype]?.min ?? 0;
    // const max = gameRecord?.bet_limit?.[selectedBet?.data?.gtype]?.max ?? 0;
    const min = 0;
    const max = 0;
    try {
      const payload = {
        etid: gameEtId,
        cid: gameDetailPrivate?.cid,
        cType: gameDetailPrivate?.gtype,
        gameId: gameId,
        marketId: selectedBet?.data?.mid,
        sectionId: selectedBet?.bet?.sid,
        uRate: selectedBet?.odds?.odds,
        oRate: selectedBet?.odds?.odds,
        amount: stake,
        betType: selectedBet?.odds?.otype,
        eventName: gameDetailPrivate?.ename,
        marketName: selectedBet?.data?.mname,
        sectionName: selectedBet?.bet?.nat,
        gType: selectedBet?.data?.gtype,
        profit: profit,
        size: selectedBet?.odds?.size,
        min: min,
        max: max,
        liveBook: {
          [selectedBet?.data?.mid]: ["match", "match1"].includes(
            selectedBet?.data?.gtype
          )
            ? selectedBet?.data?.section?.map(({ sid }) => {
                const liveBook = Number(
                  (selectedBet?.data?.gtype === "match1"
                    ? selectedBet?.bet?.sid === sid
                      ? (selectedBet?.odds?.otype === "lay" ? -1 : 1) *
                        ((stake * parseFloat(selectedBet?.odds?.odds)) / 100)
                      : (selectedBet?.odds?.otype === "lay" ? 1 : -1) * stake
                    : selectedBet?.bet?.sid === sid
                    ? (selectedBet?.odds?.otype === "lay" ? -1 : 1) *
                      ((parseFloat(selectedBet?.odds?.odds) - 1) * stake)
                    : (selectedBet?.odds?.otype === "lay" ? 1 : -1) * stake
                  ).toFixed(2)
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
      fetchBookBet();
    } catch (error) {
      showToast.error(error?.message);
    }
    setSelectedBet(null);
    setStake(0);
  };
  const handleRulesClick = async () => {
    try {
      const type = gameDetailPrivate?.gtype;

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
            <div className={bettingClass}>{`${item?.sectionName} ${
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
  return (
    <div className="casino-page w-100">
      <div className="center-container">
        <div className="casino-page-container ball-by-ball">
          <CasinoHeader
            title={gameDetailPrivate?.ename ?? ""}
            onClick={handleRulesClick}
            showRoundId={false}
            roundId={gameDetailPrivate?.stime ?? ""}
          />
          <CasinoTitleHeaderMobile
            activeTab={activeTab}
            placedBetCount={bookBet?.bets?.length ?? 0}
            gameTabLabel={"ODDS"}
            roundId={gameDetailPrivate?.stime ?? ""}
            onTabChange={setActiveTab}
          />
          {gameSportScoreDeltas && (
            <Scorecard scoreboard={gameSportScoreDeltas} />
          )}
          {useMemo(() => {
            return (
              gameDetailPrivate?.gtype && (
                <VideoStreaming
                  isTimer={true}
                  gameEtId={"cricketv"}
                  count={cricketTvData?.t1?.lt}
                  cards={
                    cricketTvData?.t1?.card?.length > 0
                      ? cricketTvData?.t1?.card
                          ?.split("|")
                          ?.map((item) => item.split(","))
                      : null
                  }
                  url={
                    user?.role === "user" && gameId?.length > 0
                      ? `${import.meta.env.VITE_API_API_URL_ENDPOINT}/video/${
                          gameDetailPrivate?.gtype
                        }`
                      : null
                  }
                />
              )
            );
          }, [gameDetailPrivate, cricketTvData])}
          {activeTab === "ODDS" ? (
            <div
              className={`casino-detail game-details-page-container position-relative ${sport?.[gameEtId]}`}
            >
              {gameData?.length > 0 &&
                gameData
                  ?.filter((item) => gameRecord?.bet_config?.[item?.gtype])
                  ?.map((item, index) => (
                    <div
                      key={index}
                      className={`market-${item?.dtype} ${
                        item?.gtype === "oddeven" || item?.gtype === "fancy1"
                          ? "full-w-tbl"
                          : ""
                      }`}
                    >
                      <Title
                        label={item?.mname}
                        className="mt-1"
                        cashout={
                          ["match1", "match"].includes(item?.gtype) &&
                          item?.rc === 2
                        }
                        onClick={() => {
                          if (item?.status === "SUSPENDED") {
                            return;
                          }
                          const results = [];
                          const sections = item?.section || [];
                          const spotsData = bookBet?.spotsData?.find(
                            (bet) => bet?.mid === item?.mid
                          );

                          if (!spotsData || !sections.length) return;
                          const result = computeCashoutTwoRunnerBest(
                            spotsData.sdata,
                            item.section,
                            item?.gtype
                          );
                          const minStake = Number(item?.min || 0);
                          const maxStake = Number(item?.max || 0);
                          const isBookmaker = item?.gtype === "match1";
                          for (const spot of spotsData.sdata) {
                            const sec = sections.find(
                              (s) => s.sid === spot.sid
                            );
                            if (!sec) continue;

                            const loss =
                              spot.amount < 0 ? Math.abs(spot.amount) : 0;
                            if (loss === 0) continue;

                            const backOdds = sec.odds.find(
                              (o) => o.otype === "back" && o.odds > 0
                            )?.odds;
                            const layOdds = sec.odds.find(
                              (o) => o.otype === "lay" && o.odds > 0
                            )?.odds;
                            if (!layOdds && !backOdds) continue;

                            const opposite =
                              sections.find((s) => s.sid !== spot.sid)?.nat ||
                              "";

                            let hedgeStake = 0;

                            if (isBookmaker) {
                              hedgeStake = Number(
                                ((loss * 100) / layOdds).toFixed(2)
                              );
                            } else {
                              hedgeStake = Number(
                                (loss / (layOdds - 1)).toFixed(2)
                              );
                            }

                            if (minStake && hedgeStake < minStake)
                              hedgeStake = minStake;
                            if (maxStake && hedgeStake > maxStake)
                              hedgeStake = maxStake;

                            results.push({
                              section: sec.nat,
                              sid: sec.sid,
                              loss,
                              bestOption: {
                                team: opposite,
                                betType: "lay",
                                odds: layOdds,
                                stake: hedgeStake,
                              },
                            });
                          }

                          // ✅ Pick lowest loss section
                          const lowestLoss = results.sort(
                            (a, b) => a.loss - b.loss
                          )[0];
                          if (!lowestLoss) return;

                          const targetTeam = sections.find(
                            (s) => s.nat === lowestLoss.bestOption.team
                          );
                          const odds = targetTeam?.odds?.find(
                            (o) =>
                              o.otype === lowestLoss.bestOption.betType &&
                              o.odds > 0
                          );
                          const { odds: resultOdd, ...casoutData } = {
                            ...result?.chosen,
                          };
                          handleBetSelect(
                            targetTeam,
                            {
                              ...odds,
                              odds: result?.chosen?.odds,
                              size: result?.chosen?.stake,
                            },
                            item,
                            { ...casoutData, customBetType: "cashoutBet" }
                          );

                          // handleBetSelect(targetTeam, { ...odds, odds: result?.chosen?.odds}, item);
                          setStake(Number(result?.chosen?.rawStake.toFixed(2)));
                        }}
                      />
                      {item?.gtype === "match1" ? (
                        <BookmakerTable
                          data={item}
                          onSelect={handleBetSelect}
                          selectedBet={selectedBet}
                          stake={stake}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => data?.mid === item?.mid
                          )}
                        // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : ["fancy", "meter", "khado"].includes(item?.gtype) ? (
                        <FancyBetsTable
                          data={item}
                          onSelect={handleBetSelect}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => data?.mid === item?.mid
                          )}
                        // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : item?.gtype === "fancy1" ? (
                        <FancyBetsOneTable
                          data={item}
                          onSelect={handleBetSelect}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => data?.mid === item?.mid
                          )}
                        // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : item?.gtype === "match" ? (
                        <MatchTable
                          data={item}
                          onSelect={handleBetSelect}
                          selectedBet={selectedBet}
                          stake={stake}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => data?.mid === item?.mid
                          )}
                        // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : item?.gtype === "oddeven" ? (
                        <OddEvenBetsTable
                          data={item}
                          onSelect={handleBetSelect}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => data?.mid === item?.mid
                          )}
                        // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : item?.gtype === "cricketcasino" ? (
                        <CricketCasinoTable
                          data={item}
                          onSelect={handleBetSelect}
                          spotsData={bookBet?.spotsData?.find(
                            (data) => data?.mid === item?.mid
                          )}
                          bookBet={bookBet}
                        // bet_limit={gameRecord?.bet_limit?.[item?.gtype]}
                        />
                      ) : (
                        ""
                      )}
                    </div>
                  ))}
            </div>
          ) : (
            <div className="pleased-bet-table-wrapper">
              <CommonTable
                columns={["Matched Bet", "Odds", "Stake"]}
                rows={myBets}
              />
            </div>
          )}
        </div>
      </div>

      <div className="sidebar right-sidebar casino-right-sidebar">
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
        {isMobileView && (
          <CommonModal
            show={selectedBet}
            className="rules-model"
            onHide={handleBetReset}
            title="Place Bet"
            size="lg"
            defaultPadding="p-0"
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
      <CommonModal
        show={rulesModalShow?.isShow}
        className="rules-model"
        record={rulesModalShow?.record}
        onHide={() => setRulesModalShow({ isShow: false, record: null })}
        title={`${gameDetailPrivate?.ename} Rules`}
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
    </div>
  );
};

export default CricketTVPage;
