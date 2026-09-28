import React from "react";

const BetLock = ({
  textStyle,
  content,
  style,
  className,
  backgroundColor = "#373636d6",
}) => {
  return (
    <div
      className={`d-flex justify-content-center align-items-center ${className}`}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        width: "100%",
        height: "100%",
        backgroundColor: backgroundColor,
        zIndex: 99,
        borderRadius: 0,
        cursor: "not-allowed",
        ...style,
      }}
    >
      <span className={textStyle} style={{ color: "#fff" }}>
        <b>{content}</b>
      </span>
    </div>
  );
};

export default BetLock;
