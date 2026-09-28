import { useEffect } from "react";
import { useDomainConfig } from "@/Context/DomainProvider";

export default function HeadConfig() {
  const config = useDomainConfig();

  useEffect(() => {
    if (!config) return;

    if (config.title) {
      document.title = config.title;
    }

    if (config.favicon) {
      const link =
        document.querySelector("link[rel~='icon']") ||
        document.createElement("link");
      link.rel = "icon";
      link.href = config.favicon;
      document.head.appendChild(link);
    }
  }, [config]);

  return null;
}
