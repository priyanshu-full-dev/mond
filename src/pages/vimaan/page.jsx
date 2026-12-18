import React, { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "@/Context/UserProvider";
import { showToast } from "@/libs/toast-utilis";
import {
  getVimaanState,
  placeVimaanBet,
  cancelVimaanBet,
  cashOutVimaan,
  getMyVimaanBets,
} from "@/services/vimaan";
import "./vimaan.css";

const PRESETS = [10, 50, 100, 500, 1000, 2500, 5000, 10000];

function multiplierFromElapsedSec(elapsedSec) {
  if (elapsedSec <= 0) return 1.0;
  return Math.pow(Math.E, 0.065 * elapsedSec) + elapsedSec * 0.05;
}

function getPillClass(val) {
  const n = Number(val) || 1;
  if (n >= 10) return "vimaan-pill vimaan-pill--pink";
  if (n >= 2) return "vimaan-pill vimaan-pill--purple";
  return "vimaan-pill vimaan-pill--blue";
}

function formatMoney(v) {
  const n = Number(v || 0);
  return n.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function VimaanCanvas({
  gameState,
  liveMultiplier,
  waitingRemainingSec,
  waitingTotalSec,
  crashPoint,
  cashoutBanner,
  onDismissBanner,
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const stateRef = useRef({
    gameState,
    liveMultiplier,
    crashPoint,
  });

  useEffect(() => {
    stateRef.current = { gameState, liveMultiplier, crashPoint };
  }, [gameState, liveMultiplier, crashPoint]);

  const animRef = useRef({
    time: 0,
    angle: 0,
    flyAway: 0,
    glow: 0,
    planeFrames: [],
    planesReady: false,
    circleImg: null,
    circleReady: false,
    lastX: 0,
    lastY: 0,
    lastState: "WAITING",
  });

  useEffect(() => {
    const srcs = [
      "/vimaan/plane_f0.png",
      "/vimaan/plane_f1.png",
      "/vimaan/plane_f2.png",
    ];
    let loaded = 0;
    const frames = srcs.map((src) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loaded += 1;
        if (loaded === srcs.length) {
          animRef.current.planeFrames = frames;
          animRef.current.planesReady = true;
        }
      };
      return img;
    });

    const circle = new Image();
    circle.src = "/vimaan/circleanimation.svg";
    circle.onload = () => {
      animRef.current.circleImg = circle;
      animRef.current.circleReady = true;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let rafId;

    const resize = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      if (!containerRef.current) {
        rafId = requestAnimationFrame(draw);
        return;
      }
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      const { gameState: gs, liveMultiplier: mult } = stateRef.current;
      const a = animRef.current;

      a.time += 1;
      if (gs !== a.lastState) {
        if (gs === "WAITING") {
          a.flyAway = 0;
          a.glow = 0;
        }
        if (gs === "CRASHED") {
          a.flyAway = 0.01;
        }
        a.lastState = gs;
      }

      ctx.clearRect(0, 0, w, h);

      // 1. Background base
      ctx.fillStyle = "#080a0f";
      ctx.fillRect(0, 0, w, h);

      // 2. Rotating sunburst rays
      if (gs === "FLYING") {
        a.angle += 0.0028;
      } else {
        a.angle += 0.0007;
      }
      if (a.circleReady && a.circleImg) {
        ctx.save();
        ctx.globalAlpha = gs === "FLYING" ? 0.36 : 0.2;
        ctx.translate(0, h);
        ctx.rotate(a.angle);
        const radius = Math.max(w, h) * 2.2;
        ctx.drawImage(a.circleImg, -radius, -radius, radius * 2, radius * 2);
        ctx.restore();
      }

      // 3. Ambient glow (blue < 2x, purple >= 2x)
      const targetGlow = mult >= 2 ? 1 : 0;
      a.glow += (targetGlow - a.glow) * 0.04;
      const grad = ctx.createRadialGradient(
        w * 0.42,
        h * 0.56,
        10,
        w * 0.42,
        h * 0.56,
        Math.max(w, h) * 0.72
      );
      if (gs === "FLYING") {
        const r = Math.round(52 + (145 - 52) * a.glow);
        const g = Math.round(180 + (62 - 180) * a.glow);
        const b = Math.round(255 + (248 - 255) * a.glow);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0.24)`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // 4. Axis lines & dots
      const padLeft = 24;
      const padBottom = 22;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(padLeft, 12);
      ctx.lineTo(padLeft, h - padBottom);
      ctx.lineTo(w - 14, h - padBottom);
      ctx.stroke();

      // 5. Curve + Plane during FLYING
      const originX = padLeft;
      const originY = h - padBottom;

      if (gs === "FLYING") {
        const norm = Math.min(1, Math.log(Math.max(1, mult)) / Math.log(12));
        const bobX = Math.sin(a.time * 0.04) * 6;
        const bobY = Math.cos(a.time * 0.055) * 6;
        const endX = originX + (w - padLeft - 76) * (0.14 + 0.76 * norm) + bobX;
        const endY =
          originY - (h - padBottom - 56) * (0.12 + 0.72 * Math.pow(norm, 0.85)) + bobY;
        const cpX = originX + (endX - originX) * 0.56;
        const cpY = originY - (originY - endY) * 0.08;

        a.lastX = endX;
        a.lastY = endY;

        // Filled gradient under curve
        const areaGrad = ctx.createLinearGradient(originX, endY, originX, originY);
        areaGrad.addColorStop(0, "rgba(229, 5, 57, 0.36)");
        areaGrad.addColorStop(1, "rgba(229, 5, 57, 0.04)");
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.quadraticCurveTo(cpX, cpY, endX, endY);
        ctx.lineTo(endX, originY);
        ctx.closePath();
        ctx.fillStyle = areaGrad;
        ctx.fill();

        // Main curve stroke
        ctx.beginPath();
        ctx.moveTo(originX, originY);
        ctx.quadraticCurveTo(cpX, cpY, endX, endY);
        ctx.strokeStyle = "#e50539";
        ctx.lineWidth = 3.5;
        ctx.lineCap = "round";
        ctx.stroke();

        // Draw plane sprite
        const planeW = w < 520 ? 64 : 84;
        const planeH = planeW * 0.56;
        const frameIdx = Math.floor(a.time / 4) % 3;
        const slope = Math.atan2(endY - cpY, endX - cpX);
        ctx.save();
        ctx.translate(endX, endY);
        ctx.rotate(Math.max(-0.48, Math.min(-0.12, slope)));
        if (a.planesReady && a.planeFrames[frameIdx]) {
          ctx.drawImage(
            a.planeFrames[frameIdx],
            -planeW * 0.25,
            -planeH * 0.78,
            planeW,
            planeH
          );
        } else {
          ctx.fillStyle = "#e50539";
          ctx.beginPath();
          ctx.moveTo(0, -10);
          ctx.lineTo(36, 0);
          ctx.lineTo(0, 10);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else if (gs === "CRASHED" && a.flyAway < 1.5) {
        a.flyAway += 0.045;
        const flyX = (a.lastX || w * 0.5) + a.flyAway * w * 0.55;
        const flyY = (a.lastY || h * 0.45) - a.flyAway * h * 0.55;
        const planeW = w < 520 ? 64 : 84;
        const planeH = planeW * 0.56;
        const frameIdx = Math.floor(a.time / 3) % 3;
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - a.flyAway);
        ctx.translate(flyX, flyY);
        ctx.rotate(-0.35);
        if (a.planesReady && a.planeFrames[frameIdx]) {
          ctx.drawImage(
            a.planeFrames[frameIdx],
            -planeW * 0.25,
            -planeH * 0.78,
            planeW,
            planeH
          );
        }
        ctx.restore();
      } else if (gs === "WAITING") {
        // Resting plane near bottom-left runway
        const planeW = w < 520 ? 60 : 76;
        const planeH = planeW * 0.56;
        const frameIdx = Math.floor(a.time / 5) % 3;
        const idleY = originY - 12 + Math.sin(a.time * 0.08) * 2.5;
        ctx.save();
        ctx.translate(originX + 18, idleY);
        if (a.planesReady && a.planeFrames[frameIdx]) {
          ctx.drawImage(
            a.planeFrames[frameIdx],
            0,
            -planeH * 0.85,
            planeW,
            planeH
          );
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const progressPct =
    waitingTotalSec > 0
      ? Math.max(0, Math.min(100, (waitingRemainingSec / waitingTotalSec) * 100))
      : 0;

  return (
    <div ref={containerRef} className="vimaan-canvas-card">
      <canvas ref={canvasRef} className="vimaan-canvas" />

      {cashoutBanner && (
        <div
          className="vimaan-toast-banner vimaan-toast-banner--win"
          onClick={onDismissBanner}
          role="button"
          tabIndex={0}
        >
          <span>You cashed out at {Number(cashoutBanner.mult).toFixed(2)}x!</span>
          <span className="vimaan-toast-amt">
            +₹{formatMoney(cashoutBanner.payout)}
          </span>
        </div>
      )}

      <div className="vimaan-center-overlay">
        {gameState === "WAITING" && (
          <>
            <div className="vimaan-waiting-label">Waiting For Next Round</div>
            <div className="vimaan-progress-track">
              <div
                className="vimaan-progress-fill"
                style={{ width: `${progressPct.toFixed(1)}%` }}
              />
            </div>
            <div className="vimaan-countdown-text">
              Starting in {Number(waitingRemainingSec || 0).toFixed(1)}s
            </div>
          </>
        )}

        {gameState === "FLYING" && (
          <div className="vimaan-multiplier-text">
            {Number(liveMultiplier || 1).toFixed(2)}x
          </div>
        )}

        {gameState === "CRASHED" && (
          <>
            <div className="vimaan-flew-away">Flew Away!</div>
            <div className="vimaan-multiplier-text vimaan-multiplier-text--crashed">
              {Number(crashPoint || liveMultiplier || 1).toFixed(2)}x
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function BetPanelCard({
  slot,
  gameState,
  liveMultiplier,
  serverPanel,
  busy,
  onPlaceBet,
  onCancelBet,
  onCashOut,
}) {
  const [amount, setAmount] = useState(100);
  const [autoEnabled, setAutoEnabled] = useState(false);
  const [autoTarget, setAutoTarget] = useState("2.00");

  const hasActiveBet =
    serverPanel &&
    serverPanel.status === "ACCEPTED" &&
    !serverPanel.isNextRound;
  const isQueued = serverPanel && serverPanel.isNextRound;
  const isLocked = Boolean(hasActiveBet || isQueued);

  const activeStake = hasActiveBet ? Number(serverPanel.amount) : Number(amount || 0);
  const livePayout = (activeStake * Number(liveMultiplier || 1)).toFixed(2);

  let btnMode = "bet";
  let btnLabel = gameState === "WAITING" ? "BET" : "NEXT ROUND";
  let btnSub = `₹${formatMoney(amount)}`;

  if (isQueued) {
    btnMode = "cancel";
    btnLabel = "CANCEL";
    btnSub = "Waiting next round";
  } else if (hasActiveBet) {
    if (gameState === "WAITING") {
      btnMode = "cancel";
      btnLabel = "CANCEL";
      btnSub = `₹${formatMoney(activeStake)}`;
    } else if (gameState === "FLYING") {
      btnMode = "cashout";
      btnLabel = "CASH OUT";
      btnSub = `₹${livePayout}`;
    } else {
      btnMode = "bet";
      btnLabel = "NEXT ROUND";
      btnSub = `₹${formatMoney(amount)}`;
    }
  }

  const handleAction = () => {
    if (busy) return;
    if (btnMode === "cancel") {
      onCancelBet(slot, serverPanel?.betId);
    } else if (btnMode === "cashout") {
      onCashOut(slot, serverPanel?.betId);
    } else {
      const numericAmt = Number(amount);
      if (!Number.isFinite(numericAmt) || numericAmt < 10) {
        showToast.error("Minimum bet is ₹10");
        return;
      }
      const parsedAuto = autoEnabled ? Number(autoTarget) : null;
      if (autoEnabled && (!Number.isFinite(parsedAuto) || parsedAuto < 1.01)) {
        showToast.error("Auto cashout must be at least 1.01x");
        return;
      }
      onPlaceBet(slot, numericAmt, parsedAuto);
    }
  };

  return (
    <div className="vimaan-bet-card">
      <div className="vimaan-bet-card-head">
        <span className="vimaan-slot-badge">Bet Panel {slot}</span>
        <label className="vimaan-auto-wrap">
          <input
            type="checkbox"
            checked={autoEnabled}
            disabled={isLocked}
            onChange={(e) => setAutoEnabled(e.target.checked)}
          />
          <span>Auto Cashout</span>
          <input
            type="number"
            min="1.01"
            max="100"
            step="0.10"
            className="vimaan-auto-input"
            value={autoTarget}
            disabled={!autoEnabled || isLocked}
            onChange={(e) => setAutoTarget(e.target.value)}
          />
        </label>
      </div>

      <div className="vimaan-bet-controls">
        <div className="vimaan-amount-col">
          <div className="vimaan-stepper">
            <button
              type="button"
              className="vimaan-stepper-btn"
              disabled={isLocked}
              onClick={() => setAmount((prev) => Math.max(10, Number(prev || 0) - 50))}
            >
              −
            </button>
            <input
              type="number"
              min="10"
              max="100000"
              className="vimaan-amount-input"
              value={amount}
              disabled={isLocked}
              onChange={(e) => setAmount(e.target.value)}
            />
            <button
              type="button"
              className="vimaan-stepper-btn"
              disabled={isLocked}
              onClick={() =>
                setAmount((prev) => Math.min(100000, Number(prev || 0) + 50))
              }
            >
              +
            </button>
          </div>

          <div className="vimaan-preset-grid">
            {PRESETS.map((val) => (
              <button
                key={val}
                type="button"
                disabled={isLocked}
                className={`vimaan-preset-btn ${Number(amount) === val ? "active" : ""}`}
                onClick={() => setAmount(val)}
              >
                {val >= 1000 ? `${val / 1000}K` : val}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={handleAction}
          className={`vimaan-action-btn vimaan-action-btn--${btnMode}`}
        >
          <span className="vimaan-action-label">
            {busy ? "..." : btnLabel}
          </span>
          <span className="vimaan-action-sub">{btnSub}</span>
        </button>
      </div>
    </div>
  );
}

export default function VimaanPage() {
  const navigate = useNavigate();
  const { user, fetchUser } = useUser();

  const [gameState, setGameState] = useState("WAITING");
  const [liveMultiplier, setLiveMultiplier] = useState(1.0);
  const [waitingRemainingSec, setWaitingRemainingSec] = useState(7);
  const [waitingTotalSec, setWaitingTotalSec] = useState(7);
  const [crashPoint, setCrashPoint] = useState(null);
  const [history, setHistory] = useState([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [liveBets, setLiveBets] = useState([]);
  const [totalBetsCount, setTotalBetsCount] = useState(0);
  const [totalStake, setTotalStake] = useState(0);
  const [panels, setPanels] = useState({ 1: null, 2: null });
  const [wallet, setWallet] = useState(null);
  const [busySlot, setBusySlot] = useState({ 1: false, 2: false });
  const [cashoutBanner, setCashoutBanner] = useState(null);
  const [betsTab, setBetsTab] = useState("all");
  const [myBets, setMyBets] = useState([]);

  // Sync timing refs for smooth 60fps local multiplier extrapolation
  const timingRef = useRef({
    state: "WAITING",
    serverOffsetMs: 0,
    flightStartTime: 0,
    waitingEndsAt: 0,
    lastRoundId: null,
  });

  const refreshMyBets = useCallback(async () => {
    try {
      const res = await getMyVimaanBets();
      if (res?.success && Array.isArray(res.data)) {
        setMyBets(res.data);
      }
    } catch {
      // Ignore silent refresh error
    }
  }, []);

  const syncState = useCallback(async () => {
    try {
      const res = await getVimaanState();
      const d = res?.data;
      if (!d) return;

      const offset = Number(d.serverTime || Date.now()) - Date.now();
      timingRef.current.serverOffsetMs = offset;
      timingRef.current.state = d.state;
      timingRef.current.flightStartTime = Number(d.flightStartTime || 0);
      timingRef.current.waitingEndsAt =
        Number(d.serverTime || Date.now()) + Number(d.waitingRemainingSec || 0) * 1000;

      setGameState(d.state);
      setWaitingTotalSec(Number(d.waitingTotalSec || 7));
      setWaitingRemainingSec(Number(d.waitingRemainingSec || 0));
      setCrashPoint(d.crashPoint ?? null);
      if (d.state === "FLYING") {
        setLiveMultiplier(Number(d.multiplier || 1));
      } else if (d.state === "CRASHED") {
        setLiveMultiplier(Number(d.crashPoint || d.multiplier || 1));
      } else {
        setLiveMultiplier(1.0);
      }
      if (Array.isArray(d.history)) setHistory(d.history);
      if (Array.isArray(d.liveBets)) setLiveBets(d.liveBets);
      setTotalBetsCount(Number(d.totalBetsCount || 0));
      setTotalStake(Number(d.totalStake || 0));
      if (d.panels) setPanels(d.panels);
      if (d.wallet) setWallet(d.wallet);

      if (d.roundId && d.roundId !== timingRef.current.lastRoundId) {
        timingRef.current.lastRoundId = d.roundId;
        if (user?._id) refreshMyBets();
      }
    } catch {
      // Retry on next poll tick
    }
  }, [refreshMyBets, user?._id]);

  // Poll backend state every 450ms
  useEffect(() => {
    syncState();
    const interval = setInterval(syncState, 450);
    return () => clearInterval(interval);
  }, [syncState]);

  // Smooth 60fps local multiplier / countdown interpolation
  useEffect(() => {
    let rafId;
    const loop = () => {
      const t = timingRef.current;
      const estServerNow = Date.now() + t.serverOffsetMs;
      if (t.state === "FLYING" && t.flightStartTime > 0) {
        const elapsedSec = Math.max(0, (estServerNow - t.flightStartTime) / 1000);
        const calc = multiplierFromElapsedSec(elapsedSec);
        setLiveMultiplier(Math.max(1.0, Math.round(calc * 100) / 100));
      } else if (t.state === "WAITING" && t.waitingEndsAt > 0) {
        const rem = Math.max(0, (t.waitingEndsAt - estServerNow) / 1000);
        setWaitingRemainingSec(rem);
      }
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!cashoutBanner) return;
    const timer = setTimeout(() => setCashoutBanner(null), 4000);
    return () => clearTimeout(timer);
  }, [cashoutBanner]);

  const handlePlaceBet = async (slot, amount, autoCashout) => {
    setBusySlot((prev) => ({ ...prev, [slot]: true }));
    try {
      const res = await placeVimaanBet({ slot, amount, autoCashout });
      if (res?.success) {
        showToast.success(res.message || "Bet placed!");
        if (res.data) {
          setWallet((w) => ({
            ...(w || {}),
            balance: res.data.balance,
            exp: res.data.exp,
            spendableBalance: res.data.spendableBalance,
          }));
        }
        await syncState();
        fetchUser?.();
      } else {
        showToast.error(res?.message || "Unable to place bet.");
      }
    } catch (err) {
      showToast.error(err?.message || "Unable to place bet.");
    } finally {
      setBusySlot((prev) => ({ ...prev, [slot]: false }));
    }
  };

  const handleCancelBet = async (slot, betId) => {
    setBusySlot((prev) => ({ ...prev, [slot]: true }));
    try {
      const res = await cancelVimaanBet({ slot, betId });
      if (res?.success) {
        showToast.success(res.message || "Bet cancelled.");
        if (res.data) {
          setWallet((w) => ({
            ...(w || {}),
            balance: res.data.balance,
            exp: res.data.exp,
            spendableBalance: res.data.spendableBalance,
          }));
        }
        await syncState();
        fetchUser?.();
      } else {
        showToast.error(res?.message || "Unable to cancel bet.");
      }
    } catch (err) {
      showToast.error(err?.message || "Unable to cancel bet.");
    } finally {
      setBusySlot((prev) => ({ ...prev, [slot]: false }));
    }
  };

  const handleCashOut = async (slot, betId) => {
    setBusySlot((prev) => ({ ...prev, [slot]: true }));
    try {
      const res = await cashOutVimaan({ slot, betId });
      if (res?.success && res.data?.bet) {
        setCashoutBanner({
          mult: res.data.bet.cashoutMult,
          payout: res.data.bet.payout,
        });
        setWallet((w) => ({
          ...(w || {}),
          balance: res.data.balance,
          exp: res.data.exp,
          spendableBalance: res.data.spendableBalance,
        }));
        await syncState();
        refreshMyBets();
        fetchUser?.();
      } else {
        showToast.error(res?.message || "Too late to cash out.");
      }
    } catch (err) {
      showToast.error(err?.message || "Too late to cash out.");
    } finally {
      setBusySlot((prev) => ({ ...prev, [slot]: false }));
    }
  };

  const displayBalance =
    wallet?.spendableBalance ??
    Math.max(0, Number(user?.balance || 0) + Math.min(0, Number(user?.exp || 0)));

  return (
    <div className="vimaan-page">
      {/* Top Bar */}
      <div className="vimaan-topbar">
        <div className="vimaan-topbar-left">
          <button
            type="button"
            className="vimaan-back-btn"
            onClick={() => navigate("/aviator-list")}
          >
            <i className="fas fa-arrow-left" />
            <span>Back</span>
          </button>
          <div className="vimaan-brand">
            <span className="vimaan-brand-dot" />
            <span>VIMAAN</span>
          </div>
        </div>

        <div className="vimaan-wallet-pill">
          <span>Balance</span>
          <strong>₹{formatMoney(displayBalance)}</strong>
        </div>
      </div>

      {/* Round History Bar */}
      <div className="vimaan-history-wrap">
        <div className="vimaan-history-bar">
          <div className="vimaan-history-pills">
            {history.slice(0, 14).map((val, idx) => (
              <span key={idx} className={getPillClass(val)}>
                {Number(val).toFixed(2)}x
              </span>
            ))}
          </div>
          <button
            type="button"
            className="vimaan-history-toggle"
            onClick={() => setHistoryOpen((o) => !o)}
            title="Round History"
          >
            <i className="fas fa-history" />
            <i className={`fas fa-caret-${historyOpen ? "up" : "down"}`} />
          </button>
        </div>

        {historyOpen && (
          <div className="vimaan-history-modal">
            <div className="vimaan-history-modal-head">
              <span>Round History</span>
              <button
                type="button"
                className="vimaan-history-toggle"
                onClick={() => setHistoryOpen(false)}
              >
                <i className="fas fa-times" />
              </button>
            </div>
            <div className="vimaan-history-grid">
              {history.slice(0, 25).map((val, idx) => (
                <span key={idx} className={getPillClass(val)}>
                  {Number(val).toFixed(2)}x
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="vimaan-layout">
        {/* Left: Live Bets / My Bets */}
        <div className="vimaan-bets-panel">
          <div className="vimaan-bets-tabs">
            <button
              type="button"
              className={`vimaan-bets-tab ${betsTab === "all" ? "active" : ""}`}
              onClick={() => setBetsTab("all")}
            >
              All Bets
            </button>
            <button
              type="button"
              className={`vimaan-bets-tab ${betsTab === "my" ? "active" : ""}`}
              onClick={() => {
                setBetsTab("my");
                refreshMyBets();
              }}
            >
              My Bets
            </button>
          </div>

          {betsTab === "all" ? (
            <>
              <div className="vimaan-bets-summary">
                <span>
                  Bets: <strong>{totalBetsCount}</strong>
                </span>
                <span>
                  Total: <strong>₹{formatMoney(totalStake)}</strong>
                </span>
              </div>
              <div className="vimaan-bets-head">
                <span>User</span>
                <span>Bet</span>
                <span>X</span>
                <span style={{ textAlign: "right" }}>Win</span>
              </div>
              <div className="vimaan-bets-list">
                {liveBets.map((b) => (
                  <div
                    key={b.id}
                    className={`vimaan-bet-row ${b.cashedOut ? "vimaan-bet-row--won" : ""} ${b.isMe ? "vimaan-bet-row--me" : ""}`}
                  >
                    <span>{b.user}</span>
                    <span>₹{Number(b.amount).toFixed(0)}</span>
                    <span className="vimaan-bet-mult">
                      {b.cashedOut && b.cashoutMult
                        ? `${Number(b.cashoutMult).toFixed(2)}x`
                        : "—"}
                    </span>
                    <span className="vimaan-bet-win">
                      {b.cashedOut && b.payout
                        ? `₹${Number(b.payout).toFixed(2)}`
                        : "—"}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="vimaan-bets-head">
                <span>Time</span>
                <span>Bet</span>
                <span>X</span>
                <span style={{ textAlign: "right" }}>P/L</span>
              </div>
              <div className="vimaan-bets-list">
                {myBets.length === 0 ? (
                  <div className="vimaan-empty">No Vimaan bets yet.</div>
                ) : (
                  myBets.map((b) => {
                    const isWon = b.status === "won";
                    const isLost = b.status === "lost";
                    return (
                      <div
                        key={b.id}
                        className={`vimaan-bet-row ${isWon ? "vimaan-bet-row--won" : ""} ${isLost ? "vimaan-bet-row--lost" : ""}`}
                      >
                        <span>
                          {b.createdAt
                            ? new Date(b.createdAt).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "—"}
                        </span>
                        <span>₹{Number(b.amount).toFixed(0)}</span>
                        <span className="vimaan-bet-mult">
                          {isWon && b.multiplier
                            ? `${Number(b.multiplier).toFixed(2)}x`
                            : b.winner || b.status}
                        </span>
                        <span
                          className={
                            isWon
                              ? "vimaan-bet-win"
                              : isLost
                              ? "vimaan-bet-loss"
                              : ""
                          }
                        >
                          {isWon
                            ? `+₹${Number(b.profit).toFixed(2)}`
                            : isLost
                            ? `-₹${Number(b.amount).toFixed(2)}`
                            : "Pending"}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}
        </div>

        {/* Right: Canvas + Dual Bet Panels */}
        <div className="vimaan-stage-col">
          <VimaanCanvas
            gameState={gameState}
            liveMultiplier={liveMultiplier}
            waitingRemainingSec={waitingRemainingSec}
            waitingTotalSec={waitingTotalSec}
            crashPoint={crashPoint}
            cashoutBanner={cashoutBanner}
            onDismissBanner={() => setCashoutBanner(null)}
          />

          <div className="vimaan-bet-grid">
            <BetPanelCard
              slot={1}
              gameState={gameState}
              liveMultiplier={liveMultiplier}
              serverPanel={panels[1]}
              busy={busySlot[1]}
              onPlaceBet={handlePlaceBet}
              onCancelBet={handleCancelBet}
              onCashOut={handleCashOut}
            />
            <BetPanelCard
              slot={2}
              gameState={gameState}
              liveMultiplier={liveMultiplier}
              serverPanel={panels[2]}
              busy={busySlot[2]}
              onPlaceBet={handlePlaceBet}
              onCancelBet={handleCancelBet}
              onCashOut={handleCashOut}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
