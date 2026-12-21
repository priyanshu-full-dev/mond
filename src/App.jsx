import { useEffect, useState, Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./pages/Layout";
import PrivateRoute from "./PrivateRoute";
import { DomainProvider } from "@/Context/DomainProvider";
import { fetchDomainConfig } from "@/services/layout";
import MaintenanceScreen from "@/components/MaintenanceScreen";
import { useUser } from "./Context/UserProvider";
import useSecurity from "./hook/useSecurity";

// Lazy load all pages
const Dashboard = lazy(() => import("./pages/dashboard"));
const AviatorList = lazy(() => import("./pages/aviator-list/page"));
const Login = lazy(() => import("./pages/login/page"));
const WithdrawStatement = lazy(() => import("./pages/withdraw-statement/page"));
const DepositStatement = lazy(() => import("./pages/deposit-statement/page"));
const Bonus = lazy(() => import("./pages/bonus/page"));
const AccountStatement = lazy(() => import("./pages/account-statement/page"));
const CurrentBet = lazy(() => import("./pages/current-bet/page"));
const ActivityLog = lazy(() => import("./pages/activity-log/page"));
const CasinoResultsPage = lazy(() => import("./pages/casino-results/page"));
const LiveCasinoBetsPage = lazy(() => import("./pages/live-casino-bets/page"));
const SecureAuthPage = lazy(() => import("./pages/secure-auth/page"));
const ChangePasswordPage = lazy(() => import("./pages/change-password/page"));
const RegisterPage = lazy(() => import("./pages/register/page"));
const GameDetailPage = lazy(() => import("./pages/game-details/page"));
const VirtualCricketPage = lazy(() => import("./pages/virtual-cricket/page"));
const CricketTVPage = lazy(() => import("./pages/cricketv/page"));
const CasinoPage = lazy(() => import("./pages/casino/page"));
const AllSportPage = lazy(() => import("./pages/all-sports/page"));
const CasinoListPage = lazy(() => import("./pages/casino-list/page"));
const SlotsPage = lazy(() => import("./pages/slots/page"));
const SlotLobby = lazy(() => import("./pages/slots/SlotLobby"));
const VimaanPage = lazy(() => import("./pages/vimaan/page"));
const FantasyListPage = lazy(() => import("./pages/fantasy-list/page"));
const LotteryPage = lazy(() => import("./pages/lottery/page"));
const DepositPage = lazy(() => import("./pages/deposit/page"));
const WithdrawPage = lazy(() => import("./pages/withdraw/page"));
const PaymentIMPSPage = lazy(() => import("./pages/Payment/IMPSPayment/page"));
const UPIPaymentPage = lazy(() => import("./pages/Payment/UPIPayment/page"));
const PaymentProcessing = lazy(() =>
  import("./pages/Payment/PaymentProcessing/page")
);
const ForgotPasswordPage = lazy(() =>
  import("./pages/ForgotPassword/ForgotPasswordPage")
);

const STORE_URL = import.meta.env.VITE_API_STORAGE;

const routes = [
  { path: "/", element: <Dashboard />, private: false },
  { path: "/login", element: <Login />, private: false },
  { path: "/register", element: <RegisterPage />, private: false },
  { path: "/forgot-password", element: <ForgotPasswordPage />, private: false },
  {
    path: "/game-details/:gameEtId/:gameId",
    element: <GameDetailPage />,
    private: false,
  },
  {
    path: "/virtual-cricket/:gameEtId/:gameId",
    element: <VirtualCricketPage />,
    private: false,
  },
  {
    path: "/cricketv/:gameEtId/:gameId",
    element: <CricketTVPage />,
    private: false,
  },
  { path: "/all-sports/:sportId", element: <AllSportPage />, private: false },
  {
    path: "/casino-list/LC/:typeId",
    element: <CasinoListPage />,
    private: false,
  },
  {
    path: "/casino-list/LC/:typeId/:casinoId",
    element: <CasinoListPage />,
    private: false,
  },
  {
    path: "/aviator-list",
    element: <AviatorList />,
    private: false,
  },
  {
    path: "/slots",
    element: <SlotsPage />,
    private: false,
  },
  {
    path: "/slot-lobby",
    element: <SlotLobby />,
    private: true,
    role: ["user", "demo"],
  },
  {
    path: "/vimaan",
    element: <VimaanPage />,
    private: true,
    role: ["user", "demo"],
  },
  {
    path: "/fantasy-list",
    element: <FantasyListPage />,
    private: false,
  },
  {
    path: "/lottery",
    element: <LotteryPage />,
    private: false,
  },
  {
    path: "/account-statement",
    element: <AccountStatement />,
    private: true,
    role: ["user", "demo"],
  },
  {
    path: "/current-bet",
    element: <CurrentBet />,
    private: true,
    role: ["user", "demo"],
  },
  {
    path: "/casino-results",
    element: <CasinoResultsPage />,
    private: true,
    role: ["user", "demo"],
  },
  {
    path: "/withdraw-statement",
    element: <WithdrawStatement />,
    private: true,
    role: ["user"],
  },
  {
    path: "/deposit-statement",
    element: <DepositStatement />,
    private: true,
    role: ["user"],
  },
  {
    path: "/activity-log",
    element: <ActivityLog />,
    private: true,
    role: ["user"],
  },
  {
    path: "/live-casino-bets",
    element: <LiveCasinoBetsPage />,
    private: true,
    role: ["user"],
  },
  {
    path: "/secure-auth",
    element: <SecureAuthPage />,
    private: true,
    role: ["user"],
  },
  {
    path: "/change-password",
    element: <ChangePasswordPage />,
    private: true,
    role: ["user"],
  },
  { path: "/deposit", element: <DepositPage />, private: true, role: ["user"] },
  {
    path: "/withdraw",
    element: <WithdrawPage />,
    private: true,
    role: ["user"],
  },
  {
    path: "/casino/:gameId",
    element: <CasinoPage />,
    private: true,
    role: ["user", "demo"],
  },
  {
    path: "/payment-imps/:id",
    element: <PaymentIMPSPage />,
    private: true,
    role: ["user"],
  },
  {
    path: "/payment-upi/:id",
    element: <UPIPaymentPage />,
    private: true,
    role: ["user"],
  },
  {
    path: "/payment-processing",
    element: <PaymentProcessing />,
    private: true,
    role: ["user"],
  },
  {
    path: "*",
    element: <h1 className="text-center text-4xl mt-20">404 Not Found</h1>,
    private: false,
  },
];

// Loading fallback component
const PageLoader = () => (
  <div className="loader-overlay">
    <img
      src="/loder/loader-ten.gif"
      alt="Loading..."
      className="loader-ten-img"
    />
  </div>
);

function getCachedDomainCfg() {
  try {
    const raw =
      localStorage.getItem("__d247_domcfg") ||
      sessionStorage.getItem("__d247_domcfg");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function applyDomainTheme(config) {
  if (!config) return;
  if (config?.title) {
    document.title = config.title;
  }
  if (config?.favicon) {
    let link =
      document.querySelector("link[rel*='icon']") ||
      document.createElement("link");
    link.rel = "icon";
    link.href = STORE_URL + config.favicon;
    document.head.appendChild(link);
  }
  if (config?.domain_scheme) {
    const css = `:root { ${Object.entries(config.domain_scheme)
      .map(([k, v]) => `${k}: ${v};`)
      .join(" ")} }`;

    let style = document.getElementById("theme-vars");
    if (!style) {
      style = document.createElement("style");
      style.id = "theme-vars";
      document.head.appendChild(style);
    }
    style.textContent = css;
  }
}

function App() {
  useSecurity(); // Enable runtime security measures
  const { user } = useUser();
  const [domainConfig, setDomainConfig] = useState(() => {
    const cached = getCachedDomainCfg();
    if (cached) applyDomainTheme(cached);
    return cached;
  });
  const [loading, setLoading] = useState(() => !getCachedDomainCfg());
  const [error, setError] = useState(false);

  async function fetchDomainConfigs() {
    if (!domainConfig) setLoading(true);
    try {
      const config = await fetchDomainConfig();
      try {
        if (config?.title) {
          const serialized = JSON.stringify(config);
          localStorage.setItem("__d247_domcfg", serialized);
          sessionStorage.setItem("__d247_domcfg", serialized);
        }
      } catch {}

      if (!config?.title) {
        document.title = "Loading...";
        setError(true);
      } else {
        setError(false);
      }

      applyDomainTheme(config);
      setDomainConfig(config);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDomainConfigs();
  }, []);

  if (error && !domainConfig) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
        <h2 className="text-xl font-semibold mb-2 text-red-600">
          Unable to load site configuration.
        </h2>
        <p>Please try again later or contact +63 9451469623</p>
      </div>
    );
  }

  if (!!domainConfig && domainConfig?.maintenance_mode) {
    return (
      <MaintenanceScreen domainConfig={domainConfig} fetchDomainConfig={fetchDomainConfigs} />
    );
  }

  if (loading) {
    return null;
  }

  return (
    <DomainProvider initialConfig={domainConfig}>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            {routes.map(({ path, element, private: isPrivate, role }) => {
              if (!user && path === "/" && domainConfig?.show_login_page) {
                return <Route key={path} path={path} element={<Login />} />;
              }

              if (path === "/register" && domainConfig?.hide_register_page) {
                return (
                  <Route
                    key={path}
                    path={path}
                    element={<Navigate to="/" replace />}
                  />
                );
              }

              if (isPrivate) {
                return (
                  <Route
                    key={path}
                    path={path}
                    element={<PrivateRoute role={role}>{element}</PrivateRoute>}
                  />
                );
              }

              return <Route key={path} path={path} element={element} />;
            })}
          </Routes>
        </Suspense>
      </Layout>
    </DomainProvider>
  );
}

export default App;
