import React from "react";
import "./Title.css";

const Title = ({
  label = "Title",
  isSuspended = false,
  linkText = "",
  linkHref = "",
  className,
  cashout = false,
  onClick = null,
  leftText = false,
  onCashOut,
}) => {
  return (
    <div className={`market-title  ${className}`} onClick={onClick}>
      <span>{label}</span>
      <span>
        {linkHref ? (
          <a href={linkHref}>{linkText}</a>
        ) : (
          linkText && <span>{linkText}</span>
        )}
        {cashout && (
          <div
            className={`btn bg-success border-0 btn-sm`}
            onClick={onCashOut}
          >
            Cashout
          </div>
        )}
        {leftText && <span>{leftText}</span>}
      </span>
    </div>
  );
};

export default Title;
