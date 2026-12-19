import React from "react";
import "./index.css";

const Spinner = () => {
  return (
    <div className="spinner-bg">
      <img
        src="/loder/loader-ten.gif"
        alt="Loading..."
        className="spinner-loader-img"
      />
    </div>
  );
};

export default Spinner;
