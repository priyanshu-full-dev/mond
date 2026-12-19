import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { useDomainConfig } from "@/Context/DomainProvider";
import { getEnv } from "@/libs/crypto";
import { formatBalance } from "@/libs/utils";
import "./MobileAccountDrawer.css";

const STORAGE_URL = getEnv("VITE_API_STORAGE");

const MobileAccountDrawer = ({
  isOpen,
  onClose,
  userDetails,
  onSignOut,
  onOpenButtonValues,
}) => {
  const config = useDomainConfig();
  const { pathname } = useLocation();

  useEffect(() => {
    onClose();
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const username = userDetails?.username || "";
  const formattedBal = String(formatBalance(userDetails?.balance)).replace(
    /,/g,
    ""
  );
  const formattedExp = String(formatBalance(userDetails?.exp)).replace(
    /,/g,
    ""
  );

  const drawer = (
    <div
      className={`mob-acct-drawer d-xl-none ${isOpen ? "open" : ""}`}
      aria-hidden={!isOpen}
    >
      {/* Top Bar */}
      <div className="mob-acct-header">
        <div className="mob-acct-brand">
          <Link
            to="/"
            className="mob-acct-home-link"
            onClick={onClose}
            aria-label="Home"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 576 512"
              width="25"
              height="22"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M280.37 148.26L96 300.11V464a16 16 0 0 0 16 16l112.06-.29a16 16 0 0 0 15.92-16V368a16 16 0 0 1 16-16h64a16 16 0 0 1 16 16v95.64a16 16 0 0 0 16 16.05L464 480a16 16 0 0 0 16-16V300L295.67 148.26a12.19 12.19 0 0 0-15.3 0zM571.6 251.47L488 182.56V44.05a12 12 0 0 0-12-12h-56a12 12 0 0 0-12 12v72.61L318.47 43a48 48 0 0 0-61 0L4.34 251.47a12 12 0 0 0-1.6 16.9l25.5 31A12 12 0 0 0 45.15 301l235.22-193.74a12.19 12.19 0 0 1 15.3 0L530.9 301a12 12 0 0 0 16.9-1.6l25.5-31a12 12 0 0 0-1.7-16.93z" />
            </svg>
          </Link>
          <Link to="/" className="mob-acct-logo-link" onClick={onClose}>
            {config?.logo ? (
              <img
                src={`${STORAGE_URL}${config.logo}`}
                alt="Logo"
                className="mob-acct-logo"
              />
            ) : (
              <img src="/logo.png" alt="Logo" className="mob-acct-logo" />
            )}
          </Link>
        </div>

        <button
          type="button"
          className="mob-acct-close-btn"
          onClick={onClose}
          aria-label="Close account menu"
        >
          <svg
            viewBox="0 0 16 16"
            width="22"
            height="22"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M3 3l10 10M13 3L3 13"
              stroke="currentColor"
              strokeWidth="3.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="mob-acct-body">
        {/* User Summary */}
        <div className="mob-acct-summary">
          <div className="mob-acct-username">{username}</div>
          <div className="mob-acct-stats">
            <span>
              <b>Balance:</b> {formattedBal}
            </span>
            <span className="mob-acct-sep">|</span>
            <span>
              <b>Exposure:</b> {formattedExp}
            </span>
          </div>
        </div>

        {/* Menu Section */}
        <div className="mob-acct-menu-header">Menu</div>
        <div className="mob-acct-menu-list">
          {config?.online_deposit_withdrawal &&
            userDetails?.role === "user" && (
              <>
                <Link
                  to="/withdraw-statement"
                  className="mob-acct-item"
                  onClick={onClose}
                >
                  Withdraw Statement
                </Link>
                <Link
                  to="/deposit-statement"
                  className="mob-acct-item"
                  onClick={onClose}
                >
                  Deposit Statement
                </Link>
              </>
            )}

          <Link
            to="/account-statement"
            className="mob-acct-item"
            onClick={onClose}
          >
            Account Statement
          </Link>

          <Link to="/current-bet" className="mob-acct-item" onClick={onClose}>
            Current Bets
          </Link>

          {userDetails?.role === "user" && (
            <Link
              to="/activity-log"
              className="mob-acct-item"
              onClick={onClose}
            >
              Activity Logs
            </Link>
          )}

          <Link
            to="/casino-results"
            className="mob-acct-item"
            onClick={onClose}
          >
            Casino Results
          </Link>

          <button
            type="button"
            className="mob-acct-item mob-acct-item-btn"
            onClick={() => {
              onClose();
              onOpenButtonValues();
            }}
          >
            Set Button Value
          </button>

          {userDetails?.role === "user" && (
            <>
              <Link
                to="/secure-auth"
                className="mob-acct-item"
                onClick={onClose}
              >
                Security Auth Verification
              </Link>
              <Link
                to="/change-password"
                className="mob-acct-item"
                onClick={onClose}
              >
                Change Password
              </Link>
            </>
          )}
        </div>

        <div className="mob-acct-divider" />

        <button
          type="button"
          className="mob-acct-logout-btn"
          onClick={() => {
            onClose();
            onSignOut();
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );

  return typeof document !== "undefined"
    ? createPortal(drawer, document.body)
    : null;
};

export default MobileAccountDrawer;
