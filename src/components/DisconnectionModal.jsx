import React, { useCallback, useEffect, useState } from "react";
import "./DisconnectionModal.css";
const DisconnectionModal = ({
  timeout = 120000,
  onReconnect,
  onHome,
  isInactive,
  setIsInactive,
}) => {
  let activityTimer;

  const resetTimer = useCallback(() => {
    clearTimeout(activityTimer);
    activityTimer = setTimeout(() => {
      setIsInactive(true);
    }, timeout);
  }, [timeout]);

  const handleActivity = useCallback(() => {
    if (isInactive) return;
    resetTimer();
  }, [isInactive, resetTimer]);

  useEffect(() => {
    const events = ["mousemove", "keydown", "scroll", "click", "touchstart"];

    events.forEach((event) => window.addEventListener(event, handleActivity));
    resetTimer();

    return () => {
      clearTimeout(activityTimer);
      events.forEach((event) =>
        window.removeEventListener(event, handleActivity)
      );
    };
  }, [handleActivity, resetTimer]);

  if (!isInactive) return null;

  return (
    <div className="disconnected-message-main">
      <div className="disconnected-message">
        <div className="text-center">
          <i className="fas fa-exclamation-triangle me-2"></i>
          <b>Disconnection due to inactivity</b>
        </div>
        <div className="mt-3 text-center">
          Are you there? You have been disconnected. Please go back to home or
          start playing again
        </div>
        <div className="disconnected-buttons mt-3">
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={onReconnect}
          >
            Reconnect
          </button>
          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={onHome}
          >
            <span>Home</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default DisconnectionModal;
