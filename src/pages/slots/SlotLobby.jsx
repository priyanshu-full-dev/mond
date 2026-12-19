import React, { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useUser } from "@/Context/UserProvider";
import { launchSlotGame } from "@/services/slots";
import { launchVirtualCasinoGame } from "@/services/virtualCasino";
import "./slots.css";

function getSafeReturnPath(raw) {
  const value = String(raw || "").trim();
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return "/slots";
  }
  return value;
}

const SlotLobby = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, fetchUser } = useUser();

  const gameId = searchParams.get("gameId") || "";
  const gameName = searchParams.get("name") || "Game";
  const provider = searchParams.get("provider") || "slots";
  const fromPath = getSafeReturnPath(searchParams.get("from"));

  const [launchUrl, setLaunchUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const exitingRef = useRef(false);

  const syncWallet = useCallback(() => {
    if (typeof fetchUser === "function") {
      fetchUser();
    }
  }, [fetchUser]);

  const goBack = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    syncWallet();
    navigate(fromPath, { replace: true });
  }, [navigate, syncWallet, fromPath]);

  useEffect(() => {
    if (!user?._id) {
      navigate("/login", { replace: true });
      return;
    }

    const handlePopState = () => {
      goBack();
    };

    window.history.pushState({ slotLobby: true }, "", window.location.href);
    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
      syncWallet();
    };
  }, [user?._id, navigate, goBack, syncWallet]);

  useEffect(() => {
    let active = true;
    if (provider === "vimaan") {
      navigate("/vimaan", { replace: true });
      return () => {
        active = false;
      };
    }
    if (!gameId) {
      setErrorMsg("Game ID is missing. Please select a game again.");
      return () => {
        active = false;
      };
    }

    exitingRef.current = false;
    setErrorMsg("");
    setLaunchUrl("");

    const launcher =
      provider === "nexorng" ? launchVirtualCasinoGame : launchSlotGame;

    launcher({
      gameId,
      returnUrl: `${window.location.origin}${fromPath}`,
    })
      .then((res) => {
        if (!active) return;
        const url = res?.data?.launchUrl || res?.launchUrl;
        if (!url) {
          throw new Error(res?.message || "Slot launch URL was not returned.");
        }
        setLaunchUrl(url);
      })
      .catch((err) => {
        if (!active) return;
        console.error("SlotLobby launch failed:", err);
        setErrorMsg(
          err?.message ||
            err?.response?.data?.message ||
            "Unable to launch game. Please try again."
        );
      });

    return () => {
      active = false;
    };
  }, [gameId, retryCount, fromPath, provider]);

  // Real-time postMessage bridge + exit/back interception so NexoRNG returns straight to JSK page
  useEffect(() => {
    let expectedOrigin = "";
    if (launchUrl) {
      try {
        expectedOrigin = new URL(launchUrl).origin;
      } catch {
        expectedOrigin = "";
      }
    }

    const handleMessage = (e) => {
      if (!e?.data) return;
      if (
        expectedOrigin &&
        e.origin &&
        e.origin !== expectedOrigin &&
        e.origin !== "https://slots.igambliglobal.us" &&
        e.origin !== "https://launch.nexorng.cc" &&
        e.origin !== "https://vimaan.professor.monster"
      ) {
        return;
      }

      const rawType =
        typeof e.data === "string" ? e.data : e.data?.type || e.data?.action || "";
      const type = String(rawType).toUpperCase();

      if (type === "NEXO_BALANCE_UPDATE" || type === "NEXO_ROUND_RESULT") {
        syncWallet();
        return;
      }

      if (
        type === "NEXO_EXIT" ||
        type === "NEXO_BACK" ||
        type === "NEXO_HOME" ||
        type === "NEXO_CLOSE" ||
        type === "NEXO_RETURN" ||
        type === "EXIT" ||
        type === "BACK" ||
        type === "HOME" ||
        type === "CLOSE" ||
        type === "LOBBY"
      ) {
        goBack();
      }
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [launchUrl, syncWallet, goBack]);

  // If the iframe navigates back to our own origin (returnUrl), exit iframe to the exact JSK page
  const handleIframeLoad = useCallback(
    (e) => {
      try {
        const href = e.currentTarget?.contentWindow?.location?.href;
        if (href && href.startsWith(window.location.origin)) {
          goBack();
        }
      } catch {
        // Cross-origin iframe while playing — ignore SecurityError
      }
    },
    [goBack]
  );

  return (
    <div className="slot-lobby-fullscreen">
      {errorMsg ? (
        <div className="slot-lobby-error">
          <p className="text-danger fw-bold mb-3">{errorMsg}</p>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-primary fw-bold btn-sm"
              onClick={() => setRetryCount((c) => c + 1)}
            >
              Retry
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={goBack}
            >
              Back
            </button>
          </div>
        </div>
      ) : launchUrl ? (
        <iframe
          id="nexoSlotFrame"
          key={launchUrl}
          src={launchUrl}
          title={gameName}
          allow="autoplay; fullscreen; screen-wake-lock"
          className="slot-lobby-iframe"
          onLoad={handleIframeLoad}
        />
      ) : (
        <div className="loader-overlay">
          <img
            src="/loder/loader-ten.gif"
            alt="Loading..."
            className="loader-ten-img"
          />
        </div>
      )}
    </div>
  );
};

export default SlotLobby;
