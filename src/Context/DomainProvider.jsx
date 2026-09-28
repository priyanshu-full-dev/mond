import { createContext, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const DomainContext = createContext(null);

export function DomainProvider({ children, initialConfig }) {
  const [config, setConfig] = useState(initialConfig || null);
  const router = useLocation();

  useEffect(() => {
    setConfig(initialConfig);
    if (initialConfig) return;

    // const fetchConfig = async () => {
    //   try {
    //     const data = await fetchDomainConfig();
    //     if (!data) {
    //       router.replace("/404");
    //       return;
    //     }
    //     setConfig(data);
    //   } catch (err) {
    //     router.replace("/404");
    //   } finally {
    //   }
    // };

    // fetchConfig();
  }, [router, initialConfig]);

  return (
    <DomainContext.Provider value={config}>{children}</DomainContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDomainConfig() {
  return useContext(DomainContext);
}
