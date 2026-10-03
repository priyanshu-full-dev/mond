import React from "react";
import moment from "moment";
import "./CasinoHeader.css";

const CasinoHeader = ({
  title = "Casino",
  showRoundId = true,
  roundId = "",
  onClick,
  className = "",
  terms = false,
  showTerms,
  date,
}) => {
  const formattedDate = date
    ? moment(date, "M/D/YYYY h:mm:ss A").format("DD/MM/YYYY HH:mm:ss")
    : "";

  return (
    <div className={`casino-header ${className}`}>
      <div className="d-flex align-items-center gap-1">
        <span className="casino-name">
          {title}{" "}

          {onClick && (
            <span onClick={onClick} className="cursor-pointer">
              <small style={{ fontSize: "12px" }}>Rules</small>
            </span>
          )}
        </span>

        {terms && (
          <div className="cursor-pointer" onClick={showTerms}>
            <small style={{ fontSize: "12px" }}>
              Terms and Conditions
            </small>{" "}
            <i
              className="fas fa-info-circle ml-2"
              style={{ fontSize: "12px" }}
            />
          </div>
        )}
      </div>

      {formattedDate && (
        <span className="casino-name">
          {formattedDate}
        </span>
      )}

      {roundId && (
        <span className="casino-rid d-none d-xl-inline-block">
          <small>
            {showRoundId ? "Round ID: " : ""}
            <span>{roundId}</span>
          </small>
        </span>
      )}
    </div>
  );
};

export default CasinoHeader;