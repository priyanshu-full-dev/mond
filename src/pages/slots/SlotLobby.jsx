import React, { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useUser } from "@/Context/UserProvider";
import { launchSlotGame } from "@/services/slots";
import "./slots.css";

const SlotLobby = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, fetchUser } = useUser();

  const gameId = searchParams.get("gameId") || "";
  const gameName = searchParams.get("name") || "Slot Game";

  const [launchUrl, setLaunchUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const syncWallet = useCallback(() => {
    if (typeof fetchUser === "function") {
      fetchUser();
    }
  }, [fetchUser]);

  const goBack = useCallback(() => {
    syncWallet();
    navigate("/slots", { replace: true });
  }, [navigate, syncWallet]);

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
    if (!gameId) {
      setErrorMsg("Game ID is missing. Please select a slot game again.");
      return () => {
        active = false;
      };
    }

    setErrorMsg("");
    setLaunchUrl("");

    launchSlotGame({
      gameId,
      returnUrl: `${window.location.origin}/slots`,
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
            "Unable to launch slot game. Please try again."
        );
      });

    return () => {
      active = false;
    };
  }, [gameId, retryCount]);

  // Real-time postMessage bridge per NexoRNG Slots spec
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
      if (!e?.data || !e.data.type) return;
      if (
        expectedOrigin &&
        e.origin &&
        e.origin !== expectedOrigin &&
        e.origin !== "https://slots.igambliglobal.us"
      ) {
        return;
      }

      const { type } = e.data;
      if (type === "NEXO_BALANCE_UPDATE" || type === "NEXO_ROUND_RESULT") {
        syncWallet();
      }
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, [launchUrl, syncWallet]);

  return (
    <div className="slot-lobby-fullscreen">
      {errorMsg ? (
        <div className="slot-lobby-error">
          <p className="text-danger fw-bold mb-3">{errorMsg}</p>
          <div className="d-flex gap-2">
            <button
              type="button"
              className="btn btn-warning fw-bold btn-sm"
              onClick={() => setRetryCount((c) => c + 1)}
            >
              Retry
            </button>
            <button
              type="button"
              className="btn btn-outline-light btn-sm"
              onClick={goBack}
            >
              Back to Slots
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
        />
      ) : (
        <div className="slot-lobby-error">
          <div className="spinner-border text-warning mb-2" role="status" />
          <small>Loading {gameName}...</small>
        </div>
      )}
    </div>
  );
};

export default SlotLobby;
