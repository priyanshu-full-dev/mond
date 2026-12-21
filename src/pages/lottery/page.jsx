import React, { useEffect, useState } from "react";
import { MenuTabs } from "@/components/LatestEvents";
import { useUser } from "@/Context/UserProvider";
import "../slots/slots.css";
import "./lottery.css";

const UserLockIllustration = () => (
  <svg
    className="lottery-lock-svg"
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <clipPath id="lotteryBadgeClip">
        <circle cx="100" cy="100" r="96" />
      </clipPath>
    </defs>
    <g clipPath="url(#lotteryBadgeClip)">
      {/* Deep blue circular background */}
      <circle cx="100" cy="100" r="96" fill="#293b7b" />

      {/* Long diagonal flat shadow */}
      <polygon
        points="44,126 118,52 206,140 132,214"
        fill="#151f47"
      />
      <polygon
        points="74,64 112,64 206,158 142,206"
        fill="#151f47"
      />

      {/* User silhouette (orange) */}
      <circle cx="82" cy="70" r="19" fill="#eb6c3c" />
      <path
        d="M44 128C44 106 60 92 82 92C104 92 120 106 120 128H44Z"
        fill="#eb6c3c"
      />

      {/* Padlock shackle */}
      <path
        d="M111 94V82C111 71.5 119.5 63 130 63C140.5 63 149 71.5 149 82V94"
        stroke="#d5dde5"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M130 63C140.5 63 149 71.5 149 82V94"
        stroke="#b8c4cf"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />

      {/* Padlock body (two-tone gold/yellow) */}
      <rect x="103" y="92" width="54" height="48" rx="6" fill="#f9be22" />
      <path
        d="M130 92H151C154.314 92 157 94.6863 157 98V134C157 137.314 154.314 140 151 140H130V92Z"
        fill="#f0a014"
      />

      {/* Keyhole */}
      <circle cx="130" cy="112" r="5.5" fill="#d9671e" />
      <polygon points="126.5,113 133.5,113 132,126 128,126" fill="#d9671e" />
    </g>
  </svg>
);

const LotteryPage = () => {
  const { user } = useUser();
  const isRealUser = Boolean(user?._id && user?.role === "user");
  const [showToastBanner, setShowToastBanner] = useState(true);

  useEffect(() => {
    setShowToastBanner(true);
    const timer = setTimeout(() => {
      setShowToastBanner(false);
    }, 3500);
    return () => clearTimeout(timer);
  }, [isRealUser]);

  return (
    <div className="slots-page-wrapper lottery-page-wrapper">
      <div className="d-none d-xl-block">
        <MenuTabs />
      </div>

      {showToastBanner && (
        <div
          className={`lottery-toast-banner ${isRealUser ? "is-compact" : ""}`}
          role="alert"
          onClick={() => setShowToastBanner(false)}
        >
          <span className="lottery-toast-icon" aria-hidden="true">
            ×
          </span>
          <span className="lottery-toast-text">
            {isRealUser
              ? "No Record Found."
              : "Sorry for inconvience! USE Real ID to play all these games."}
          </span>
        </div>
      )}

      <div className="lottery-restricted-wrap">
        <div className="lottery-restricted-card">
          <UserLockIllustration />
          <h2 className="lottery-restricted-title">
            Sorry For
            <br />
            Inconvenience!
          </h2>
          <p className="lottery-restricted-subtitle">
            Login with Real USER to play all these games.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LotteryPage;
