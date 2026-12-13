"use client";
import React from "react";
import { Link } from "react-router-dom";
import "./CasinoListItem.css";
import { showToast } from "@/libs/toast-utilis";

const CasinoListItem = ({
  name,
  image,
  link = "#",
  isLock = false,
  errorMessage,
}) => {
  return (
    <div className="casino-list-item">
      {isLock ? (
        <div
          onClick={() => {
            showToast.error(errorMessage);
          }}
        >
          <div
            className="casino-list-item-banner"
            style={{
              backgroundImage: `url("${image}"), url("/casino-icons/default.jpg")`,
            }}
          />
          {name && <div className="casino-list-name">{name}</div>}
        </div>
      ) : (
        <Link to={link}>
          <div
            className="casino-list-item-banner"
            style={{
              backgroundImage: `url("${image}"), url("/casino-icons/default.jpg")`,
            }}
          />
          {/* {name && <div className="casino-list-name">{name}</div>} */}
        </Link>
      )}
    </div>
  );
};

export default CasinoListItem;
