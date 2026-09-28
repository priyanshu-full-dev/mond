import React, { useEffect, useRef, useState } from "react";
import "@pqina/flip/dist/flip.min.css";

const Flip = ({ value = 0, countdownSeconds = 0 }) => {
  const tickRef = useRef(null);
  const tickInstanceRef = useRef(null);
  const intervalRef = useRef(null);
  const [Tick, setTick] = useState(null);

  const tickLibRef = useRef(null);

  const format2 = (n) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

  const FLIP_INTERVAL_MS = 1000;

  useEffect(() => {
    let mounted = true;

    import("@pqina/flip").then((mod) => {
      if (!mounted) return;
      const TickLib = mod.default;
      tickLibRef.current = TickLib;
      setTick(TickLib);

      try {
        if (tickRef.current) {
          tickInstanceRef.current = TickLib.DOM.create(tickRef.current, {
            value: "00",
          });
        }
      } catch (err) {
        console.warn("Failed to create Tick instance", err);
      }
    });

    return () => {
      mounted = false;
      if (tickLibRef.current && tickRef.current) {
        try {
          tickLibRef.current.DOM.destroy(tickRef.current);
        } catch (err) {
          console.warn("Failed to destroy Tick instance", err);
        }
      } else {
        tickInstanceRef.current?.destroy?.();
      }
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (!Tick || !tickInstanceRef.current) return;

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (countdownSeconds <= 0) {
      tickInstanceRef.current.value = format2(value);
      return;
    }

    let remaining = countdownSeconds;

    // Initial display
    tickInstanceRef.current.value = format2(remaining);

    intervalRef.current = setInterval(() => {
      remaining -= 1;

      if (remaining <= 0) {
        tickInstanceRef.current.value = "00";
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        return;
      }

      tickInstanceRef.current.value = format2(remaining);
    }, FLIP_INTERVAL_MS);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [countdownSeconds, value, Tick]);

  return (
    <div ref={tickRef} className="tick">
      <div data-repeat="true" aria-hidden="true">
        <span data-view="flip"></span>
      </div>
    </div>
  );
};

export default Flip;