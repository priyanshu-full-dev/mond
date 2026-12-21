import { Link, useLocation, useNavigate } from "react-router-dom";
import React, { useEffect, useRef, useState } from "react";
import "./Header.css";
import { Dropdown } from "react-bootstrap";
import { showToast } from "@/libs/toast-utilis";
import { useUser } from "@/Context/UserProvider";
import CommonModal from "./CommonModal";
import PriceTabs from "./PriceTabs";
import { getButtonList } from "@/services/dashboard";
import CommonTable from "./CommonTable";
import {
  accessRulesRequest,
  demoLogin,
  getAllBets,
  getBanner,
  getRulesList,
} from "@/services/layout";
import { LOCALSTORAGE_KEY, sport, updateLocalStorage } from "@/libs/utils";
import SearchBar from "./casino-result/SearchBar";
import { useDomainConfig } from "@/Context/DomainProvider";
// import homeSvg from "../../public/v91/static/front/img/icons/home-solid.svg";
import { encryptPayload, getEnv } from "@/libs/crypto";
import { formatBalance } from "../libs/utils";
import MobileAccountDrawer from "./MobileAccountDrawer";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Cricket", href: "/all-sports/4" },
  { label: "Tennis", href: "/all-sports/2" },
  { label: "Football", href: "/all-sports/1" },
  { label: "Table Tennis", href: "/all-sports/8" },
  { label: "Baccarat", href: "/casino-list/LC/4/22" },
  { label: "32 Cards", href: "/casino-list/LC/4/24" },
  { label: "Teenpatti", href: "/casino-list/LC/4/20" },
  { label: "Poker", href: "/casino-list/LC/4/21" },
  { label: "Lucky 7", href: "/casino-list/LC/4/27" },
  { label: "Slots", href: "/slots" },
  { label: "Fantasy", href: "/fantasy-list" },
  { label: "Crash", href: "/aviator-list" },
  { label: "Lottery", href: "/lottery" },
];
const STORAGE_URL = getEnv("VITE_API_STORAGE");
const BACK_BTN_PREFIXES = [
  "/game-details",
  "/cricketv",
  "/virtual-cricket",
  "/casino/",
  "/account-statement",
  "/current-bet",
  "/activity-log",
  "/casino-results",
  "/live-casino-bets",
  "/secure-auth",
  "/change-password",
  "/deposit",
  "/withdraw",
  "/deposit-statement",
  "/withdraw-statement",
  "/bonus",
  "/slot-lobby",
  "/vimaan",
  "/aviator-list",
  "/lottery",
  "/casino-list",
  "/slots",
  "/fantasy-list",
];

const Logo = ({ headerLogo, onMenuClick, showBackButton, onBackClick }) => (
  <div className="logo-header">
    {showBackButton ? (
      <button
        type="button"
        className="mobile-menu-btn mobile-back-btn d-xl-none"
        aria-label="Go back"
        onClick={onBackClick}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 16 24"
          width="14"
          height="22"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12.5 2.5L3.5 12l9 9.5"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    ) : (
      <button
        type="button"
        className="mobile-menu-btn d-xl-none"
        aria-label="Open menu"
        onClick={onMenuClick}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 20"
          width="22"
          height="18"
          fill="currentColor"
          aria-hidden="true"
        >
          <rect x="0" y="1" width="24" height="3" rx="1.5" />
          <rect x="0" y="8.5" width="24" height="3" rx="1.5" />
          <rect x="0" y="16" width="24" height="3" rx="1.5" />
        </svg>
      </button>
    )}
    <Link to="/">
      {headerLogo ? (() => {
        const fullUrl = `${STORAGE_URL}${headerLogo}`;
        const logoSrc =
          headerLogo === "/uploads/localhost/logo-1797702231983.png"
            ? "/login/logo-cached.png"
            : fullUrl;
        return (
          <img
            src={logoSrc}
            alt="Header Logo"
            className="main-header-logo"
            decoding="sync"
            fetchPriority="high"
            onError={(e) => {
              if (e.currentTarget.dataset.fallbackApplied) return;
              e.currentTarget.dataset.fallbackApplied = "1";
              e.currentTarget.src = fullUrl;
            }}
          />
        );
      })() : (
        <img src="/logo.png" alt="JSK Logo" className="main-header-logo" />
      )}
    </Link>
  </div>
);

const GuestOptions = ({ createDemoUser, config }) => (
  <>
    <button
      className="btn-home-login btn-demo m-0 ms-md-1"
      onClick={createDemoUser}
    >
      Demo
    </button>
    <Link className="btn-home-login m-0 ms-md-1 me-1" to="/login">
      Login
    </Link>
    {!config?.hide_register_page && (
      <Link className="btn-home-login m-0 ms-md-1" to="/register">
        Register
      </Link>
    )}
  </>
);

const UserOptions = ({
  showSearchInput,
  onSearchClick,
  onSignOut,
  userDetails,
  setButtonValueModalShow,
  showMarket,
  setShowMarket,
  handelRules,
  handelCloseRules,
  rules,
  showRules,
  fetchCurrentBet,
  bets,
  isMobileView,
  handelAccept,
  handelCancelRules,
  config,
}) => {
  const [selectedRules, setSelectedRules] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isAccountDrawerOpen, setIsAccountDrawerOpen] = useState(false);
  useEffect(() => {
    setSelectedRules(rules?.[0]);
  }, [rules]);

  return (
    <>
      {userDetails && userDetails?.username && (
        <SearchBar
          className={"d-none d-xl-block"}
          showSearchInput={showSearchInput}
          onSearchClick={onSearchClick}
        />
      )}

      <div className="header-rules ms-3">
        <div
          className="cursor-pointer"
          onClick={() => {
            handelRules(true);
          }}
        >
          <b>Rules</b>
        </div>
      </div>
      {config?.online_deposit_withdrawal &&
        userDetails &&
        userDetails?.role === "user" &&
        userDetails?.username && (
          <div className="ms-3 d-none d-xl-flex">
            <Link to="/deposit" className="btn btn-success me-1 rounded-0">
              Deposit
            </Link>
            <Link to="/withdraw" className="btn btn-danger rounded-0">
              Withdraw
            </Link>
          </div>
        )}
      <div className="user-balance ms-1 ms-xl-3">
        <div>
          <span className="d-none d-xl-inline">Balance:</span>
          <span className="d-xl-none">Bal:</span>{" "}
          <b className="d-none d-xl-inline">
            {formatBalance(userDetails?.balance)}
          </b>
          <span className="d-xl-none mobile-bal-val">
            {String(formatBalance(userDetails?.balance)).replace(/,/g, "")}
          </span>
        </div>
        <div>
          <span
            className="mobile-exp-text"
            onClick={() =>
              userDetails?.exp !== 0 &&
              userDetails?.exp < 0 &&
              fetchCurrentBet()
            }
          >
            <span>Exp:</span>{" "}
            <b className="cursor-pointer d-none d-xl-inline">
              {formatBalance(userDetails?.exp)}
            </b>
            <span className="cursor-pointer d-xl-none mobile-exp-val">
              {String(formatBalance(userDetails?.exp)).replace(/,/g, "")}
            </span>
          </span>
          <button
            type="button"
            className="user-name user-name-responsive d-xl-none"
            onClick={() => setIsAccountDrawerOpen(true)}
          >
            <span>{userDetails?.username}</span>
          </button>
          <MobileAccountDrawer
            isOpen={isAccountDrawerOpen}
            onClose={() => setIsAccountDrawerOpen(false)}
            userDetails={userDetails}
            onSignOut={onSignOut}
            onOpenButtonValues={() => setButtonValueModalShow(true)}
          />
          <Dropdown className="d-none">
            <Dropdown.Toggle
              id="dropdown-autoclose-true"
              className="user-name user-name-responsive dropdown-toggle"
            >
              <span>{userDetails?.username}</span>
              <i className="fas fa-chevron-down ms-1 fa-chevron-down-drop d-none d-xl-inline" />
            </Dropdown.Toggle>

            <Dropdown.Menu>
              {config?.online_deposit_withdrawal &&
                userDetails?.role === "user" && (
                  <>
                    <Dropdown.Item as={Link} to="/withdraw-statement">
                      Withdraw Statement
                    </Dropdown.Item>
                    <Dropdown.Item as={Link} to="/deposit-statement">
                      Deposit Statement
                    </Dropdown.Item>
                    {/* <Dropdown.Item as={Link} to="/bonus">
                      Bonus
                    </Dropdown.Item> */}
                  </>
                )}
              {/* {userDetails?.role === "user" && (
                <Dropdown.Item as={Link} to="/bonus">
                  Bonus
                </Dropdown.Item>
              )} */}
              <Dropdown.Item as={Link} to="/account-statement">
                Account Statement
              </Dropdown.Item>
              <Dropdown.Item as={Link} to="/current-bet">
                Current Bet
              </Dropdown.Item>
              {userDetails?.role === "user" && (
                <Dropdown.Item as={Link} to="/activity-log">
                  Activity Logs
                </Dropdown.Item>
              )}
              <Dropdown.Item as={Link} to="/casino-results">
                Casino Results
              </Dropdown.Item>
              {/* {userDetails?.role === "user" && (
                <Dropdown.Item as={Link} to="/live-casino-bets">
                  Live Casino Bets
                </Dropdown.Item>
              )} */}
              <Dropdown.Item onClick={() => setButtonValueModalShow(true)}>
                Set Button Values
              </Dropdown.Item>
              {userDetails?.role === "user" && (
                <>
                  <Dropdown.Item as={Link} to="/secure-auth">
                    Security Auth Verification
                  </Dropdown.Item>
                  <Dropdown.Item as={Link} to="/change-password">
                    Change Password
                  </Dropdown.Item>
                </>
              )}
              {isMobileView && (
                <Dropdown.Item onClick={handelRules}>Rules</Dropdown.Item>
              )}

              <Dropdown.Divider />
              <Dropdown.Item as="span" onClick={onSignOut}>
                SignOut
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>

      <Dropdown className="d-none d-xl-block">
        <Dropdown.Toggle
          id="dropdown-autoclose-true"
          className="user-name ms-3  dropdown-toggle"
        >
          {userDetails?.username} <i className="fas fa-chevron-down ms-1" />
        </Dropdown.Toggle>

        <Dropdown.Menu>
          {config?.online_deposit_withdrawal &&
            userDetails?.role === "user" && (
              <>
                <Dropdown.Item as={Link} to="/withdraw-statement">
                  Withdraw Statement
                </Dropdown.Item>
                <Dropdown.Item as={Link} to="/deposit-statement">
                  Deposit Statement
                </Dropdown.Item>
              </>
            )}
          {/* {userDetails?.role === "user" && (
            <Dropdown.Item as={Link} to="/bonus">
              Bonus
            </Dropdown.Item>
          )} */}
          <Dropdown.Item as={Link} to="/account-statement">
            Account Statement
          </Dropdown.Item>
          <Dropdown.Item as={Link} to="/current-bet">
            Current Bet
          </Dropdown.Item>
          {userDetails?.role === "user" && (
            <>
              {" "}
              <Dropdown.Item as={Link} to="/activity-log">
                Activity Logs
              </Dropdown.Item>
            </>
          )}
          <Dropdown.Item as={Link} to="/casino-results">
            Casino Results
          </Dropdown.Item>
          {/* {userDetails?.role === "user" && (
            <Dropdown.Item as={Link} to="/live-casino-bets">
              Live Casino Bets
            </Dropdown.Item>
          )} */}
          <Dropdown.Item onClick={() => setButtonValueModalShow(true)}>
            Set Button Values
          </Dropdown.Item>
          {userDetails?.role === "user" && (
            <>
              <Dropdown.Item as={Link} to="/secure-auth">
                Security Auth Verification
              </Dropdown.Item>
              <Dropdown.Item as={Link} to="/change-password">
                Change Password
              </Dropdown.Item>
            </>
          )}
          {isMobileView && (
            <Dropdown.Item onClick={handelRules}>Rules</Dropdown.Item>
          )}

          <Dropdown.Divider />
          <Dropdown.Item as="span" onClick={onSignOut}>
            SignOut
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
      <CommonModal
        show={showMarket}
        className="market-modal"
        onHide={() => setShowMarket(false)}
        title="My Market"
        size="xl"
        defaultPadding="p-2"
      >
        <CommonTable
          columns={["Event Type", "Event Name", "Match Name", "Trade"]}
          rows={bets?.map((item) => ({
            "Event Type": sport?.[item?.etid],
            "Event Name": (
              <Link
                onClick={() => {
                  setShowMarket(false);
                }}
                to={`/${
                  item?.cType && item?.cType?.includes("cricketv")
                    ? `cricketv`
                    : item?.cType?.le
                      ? `virtual-cricket`
                      : `game-details`
                }/${item?.etid}/${item?.gameId}`}
              >
                <span>{item?.eventName}</span>
              </Link>
            ),
            "Match Name": item?.marketName,
            Trade: item?.tradeCount,
          }))}
        />
      </CommonModal>
      <CommonModal
        show={showRules}
        backdrop={userDetails?.isAcceptRules ? true : "static"}
        className="rules-modal"
        onHide={() => {
          handelCloseRules();
          setSelectedRules(null);
          if (!userDetails?.isAcceptRules) {
            handelCancelRules();
          }
        }}
        title="Rules"
        size="xl"
        defaultPadding="p-2"
      >
        <div className="rules-left-sidebar">
          <div className="nav nav-pills">
            {rules?.map((item, index) => (
              <div className="nav-item w-100" key={index}>
                <div
                  onClick={() => setSelectedRules(item)}
                  className={`nav-link rounded-0 ${
                    selectedRules?.etname === item?.etname ? "active" : ""
                  }`}
                >
                  {item?.etname}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="rules-content">
          {selectedRules?.gametypelist?.length > 0 &&
            selectedRules?.gametypelist?.map((item, index) => {
              return (
                <React.Fragment key={index}>
                  <div className="rules-content-title">{item?.gtype}</div>
                  <div className="rules-content-desc">
                    <div className="table-responsive">
                      <table className="table table-bordered p-0 m-0">
                        <tbody>
                          {item?.rulelist?.length > 0 &&
                            item?.rulelist?.map((rule, index) => {
                              return (
                                <tr key={index}>
                                  <td>
                                    <span
                                      className={
                                        rule?.rcolor === "2"
                                          ? "text-danger"
                                          : ""
                                      }
                                    >
                                      {rule?.rule}
                                    </span>
                                  </td>
                                </tr>
                              );
                            })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </React.Fragment>
              );
            })}
          {!userDetails?.isAcceptRules && (
            <div className="d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary w-100"
                onClick={handelCancelRules}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={isLoading}
                onClick={async () => {
                  setIsLoading(true);
                  await handelAccept();
                  setIsLoading(false);
                }}
              >
                Accept
              </button>
            </div>
          )}
        </div>
      </CommonModal>
    </>
  );
};

const Navigation = () => (
  <div className="header-bottom d-none d-xl-block">
    <nav className="navbar navbar-expand">
      <ul className="navbar-nav">
        {navLinks.map(({ label, href }) => (
          <li key={href} className="nav-item">
            <Link className="nav-link" to={href}>
              {label}
            </Link>
          </li>
        ))}

        <li className="nav-item aviator">
          <Link className="nav-link" to="/">
            {/* Add SVG or Logo here */}
          </Link>
        </li>
      </ul>
    </nav>
  </div>
);

const Header = ({ onMenuClick }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [showMarket, setShowMarket] = useState(false);
  const [bets, setBets] = useState(null);
  const [setWelcome, setShowWelcome] = useState(false);
  const [bannerData, setBannerData] = useState(null);

  const [showRules, setShowRules] = useState(false);
  const [rules, setRules] = useState(null);
  const [showSearchInput, setShowSearchInput] = useState(false);
  const [buttonValueModalShow, setButtonValueModalShow] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [buttonList, setButtonList] = useState(null);
  const headerRef = useRef(null);
  const route = useNavigate();
  const { pathname } = useLocation();
  const showBackButton = BACK_BTN_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix)
  );
  const handleBackClick = () => {
    if (window.history.length > 1) {
      route(-1);
    } else {
      route("/");
    }
  };
  const {
    user,
    logout,
    isAcceptRules,
    fetchUser,
    updateAuth,
    setIsLoading: setIsGlobalLoader,
  } = useUser();
  const config = useDomainConfig();
  const fetchWelcomeBanner = async (type) => {
    try {
      const res = await getBanner(type);
      if (res?.image_path) {
        setShowWelcome(true);
      }
      setBannerData(res);
    } catch (error) {
      setBannerData(null);
    }
  };
  useEffect(() => {
    const hasSeen = localStorage.getItem("seenPopup");
    if (!user?._id) {
      fetchWelcomeBanner("welcomeBanner");
      return;
    }
    if (!hasSeen) {
      fetchWelcomeBanner("authBanner");
      localStorage.setItem("seenPopup", "true");
    }
  }, [user]);
  const onSignOut = () => {
    localStorage.setItem("self-signout", "true");
    logout();
    showToast.success("Logout Successfully");
    route("/");
    setTimeout(() => {
      localStorage.removeItem("self-signout");
    }, 1000 * 60);
  };
  useEffect(() => {
    if (isAcceptRules) {
      handelRules();
    }
  }, [isAcceptRules]);
  const toggleDetails = () => setShowDetails((prev) => !prev);
  const toggleSearch = () => setShowSearchInput((prev) => !prev);
  const fetchCurrentBet = async () => {
    try {
      const response = await getAllBets({ type: "game" });
      const seen = {};

      response.forEach((bet) => {
        const mId = bet.marketId;
        if (!seen[mId]) {
          seen[mId] = { ...bet, tradeCount: 1 };
        } else {
          seen[mId].tradeCount += 1;
        }
      });

      setBets(Object.values(seen));
      if (response?.length > 0) {
        setShowMarket(true);
      }
    } catch (error) {}
  };

  const fetchButtonList = async (type = "game") => {
    try {
      const res = await getButtonList(type);
      setButtonList((pre) => ({ ...pre, [type]: res?.data }));
    } catch (error) {}
  };

  const handelRules = async (globalLoader = false) => {
    try {
      if (globalLoader) {
        setIsGlobalLoader(true);
      }
      const response = await getRulesList();
      setRules(response?.find((item) => item?.lname === "english")?.slist);
      setShowRules(true);
      setIsGlobalLoader(false);
    } catch (error) {
      setIsGlobalLoader(false);
    }
  };

  const handelCloseRules = () => {
    setRules(null);
    setShowRules(false);
  };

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

  const handelAccept = async () => {
    await accessRulesRequest(user?._id);
    const updateUser = { ...user, isAcceptRules: true };
    updateLocalStorage("user", updateUser);
    handelCloseRules();
  };

  const handelCancelRules = () => {
    logout();
    route("/login");
  };

  const createDemoUser = async () => {
    try {
      const res = await demoLogin();
      if (res?.user?._id) {
        const encryptToken = encryptPayload({
          accessToken: res?.accessToken,
          refreshToken: res?.refreshToken,
          user: res?.user,
        });
        localStorage.removeItem("seenPopup");
        localStorage.removeItem("self-signout");
        localStorage.setItem(LOCALSTORAGE_KEY, encryptToken);
        fetchUser();
        updateAuth(true);
        await route("/");
      }
    } catch (error) {}
  };

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;

    const syncHeaderHeight = () => {
      if (window.innerWidth < 1200) {
        document.documentElement.style.setProperty(
          "--mobile-header-height",
          `${el.offsetHeight}px`
        );
      } else {
        document.documentElement.style.removeProperty("--mobile-header-height");
      }
    };

    syncHeaderHeight();

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(syncHeaderHeight);
      ro.observe(el);
    }
    window.addEventListener("resize", syncHeaderHeight);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", syncHeaderHeight);
      document.documentElement.style.removeProperty("--mobile-header-height");
    };
  }, []);

  return (
    <section className="header" ref={headerRef}>
      <div className="header-top position-relative">
        <Logo
          headerLogo={config?.logo}
          onMenuClick={onMenuClick}
          showBackButton={showBackButton}
          onBackClick={handleBackClick}
        />
        <div className="user-details">
          {user && user?.username ? (
            <UserOptions
              userDetails={user}
              showSearchInput={showSearchInput}
              showMarket={showMarket}
              setShowMarket={setShowMarket}
              fetchCurrentBet={fetchCurrentBet}
              bets={bets}
              onSearchClick={toggleSearch}
              onSignOut={onSignOut}
              showRules={showRules}
              handelRules={handelRules}
              handelCloseRules={handelCloseRules}
              rules={rules}
              isMobileView={isMobileView}
              handelAccept={handelAccept}
              config={config}
              handelCancelRules={handelCancelRules}
              setButtonValueModalShow={() => {
                setButtonValueModalShow(true);
                const tasks = [];
                if (!(buttonList?.game?.length > 0)) {
                  tasks.push(fetchButtonList("game"));
                }
                if (!(buttonList?.casino?.length > 0)) {
                  tasks.push(fetchButtonList("casino"));
                }
                if (tasks.length > 0) {
                  Promise.allSettled(tasks);
                }
              }}
            />
          ) : (
            <GuestOptions createDemoUser={createDemoUser} config={config} />
          )}
        </div>
        <div className="d-flex news p-0 align-items-center m-0 mt-xl-0">
          <SearchBar
            className={"d-xl-none"}
            showSearchInput={showSearchInput}
            onSearchClick={toggleSearch}
            alwaysOpen
          />

          {/* {config?.user_announcement && (
            <marquee scrollamount="3" style={{ padding: "4px" }}>
              {config?.user_announcement}

            </marquee>
          )} */}

          <div className="news-marquee-box">
            <span className="news-megaphone-icon d-xl-none" aria-hidden="true">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 25 23"
                width="19"
                height="17"
                fill="none"
              >
                <g transform="rotate(-17 11 12)">
                  <path
                    d="M1.6 10.6C1.6 9.3 2.6 8.3 3.9 8.3h.6v6.8h-.6c-1.3 0-2.3-1-2.3-2.3v-2.2z"
                    fill="currentColor"
                  />
                  <path
                    d="M5.7 8.3C8.5 8.1 11.4 6.6 14.1 3.7c.35-.38 1-.13 1 .4v15.1c0 .53-.65.78-1 .4-2.7-2.9-5.6-4.4-8.4-4.6V8.3z"
                    fill="currentColor"
                  />
                  <path
                    d="M6.0 15.8L9.4 16.1C9.2 17.4 9.5 18.8 10.7 20.1C11.15 20.55 10.8 21.35 10.1 21.4C9.0 21.48 8.05 20.9 7.65 19.9C7.2 18.75 6.95 17.65 6.0 16.8Z"
                    fill="currentColor"
                  />
                  <path
                    d="M17.6 6.8Q20.6 11.45 17.6 16.1"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                  <path
                    d="M20.4 4.2Q25.0 11.45 20.4 18.7"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </g>
              </svg>
            </span>
            <marquee scrollamount="3">
              Win Big Instantly with Scratch Lottery!
            </marquee>
          </div>


          {config?.online_deposit_withdrawal &&
            user &&
            user?.role === "user" &&
            user?.username && (
              <div className="depowith ms-auto">
                <div className="d-xl-none d-flex justify-content-center ms-1">
                  <Link
                    to="/deposit"
                    className="btn btn-success me-1"
                    style={{ fontStyle: "normal" }}
                  >
                    Deposit
                  </Link>
                  <Link
                    to="/withdraw"
                    className="btn btn-danger"
                    style={{ fontStyle: "normal" }}
                  >
                    Withdraw
                  </Link>
                </div>
              </div>
            )}
        </div>
      </div>

      <Navigation />
      <CommonModal
        show={buttonValueModalShow}
        onHide={() => setButtonValueModalShow(false)}
        title="Set Button Value"
        size="md"
        className="set-btn-value-modal"
      >
        <PriceTabs
          buttonList={buttonList}
          fetchButtonList={fetchButtonList}
          onClose={() => setButtonValueModalShow(false)}
        />
      </CommonModal>
      <CommonModal
        show={setWelcome}
        showHeader={false}
        className="welcome-modal"
        onHide={() => {
          setBannerData(null);
          setShowWelcome(false);
        }}
        size="lg"
        defaultPadding="p-0"
      >
        <div className="modal-header d-none d-xl-flex">
          {bannerData?.message?.length > 0 && (
            <div className="modal-title h4">{bannerData?.message}</div>
          )}
          <button
            type="button"
            onClick={() => {
              setBannerData(null);
              setShowWelcome(false);
            }}
            className="btn-close"
            aria-label="Close"
          ></button>
        </div>
        <div className="welcome-poster-wrap">
          <button
            type="button"
            onClick={() => {
              setBannerData(null);
              setShowWelcome(false);
            }}
            className="welcome-poster-close d-xl-none"
            aria-label="Close"
          >
            <i className="fas fa-times" aria-hidden="true" />
          </button>
          <img
            src={
              bannerData?.isThirdParty
                ? isMobileView
                  ? (bannerData?.mobile_image_path ?? bannerData?.image_path)
                  : bannerData?.image_path
                : `${STORAGE_URL}${
                    isMobileView
                      ? (bannerData?.mobile_image_path ?? bannerData?.image_path)
                      : bannerData?.image_path
                  }`
            }
            className="img-fluid welcome-poster-img"
            alt="welcome-img"
          />
        </div>
      </CommonModal>
    </section>
  );
};

export default Header;
