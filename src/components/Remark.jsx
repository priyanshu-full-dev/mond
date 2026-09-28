import React from "react";
import "./Remark.css";
const Remark = ({ text }) => {
  return (
    <div className="casino-remark mt-1">
      {/* <div className="remark-icon">
        <img
          src="/v91/static/front/img/icons/remark.png"
          alt="Remark Icon"
        />
      </div> */}
      <marquee scrollamount="3">{text}</marquee>
    </div>
  );
};

export default Remark;
