// import Image from image";
import React from "react";
import "./casino-bottom-result.css";
const Lucky15 = ({ data }) => {
  return (
    <div className="row mt-2">
      <div className="text-center">
        <div className="cricket20ballpopup cricket20ballresult">
          <img
            src="/v91/static/front/img/balls/ball-blank.png"
            alt="Cricket Ball"
            width={150}
            height={150}
          />
          <span>{data?.rdesc}</span>
        </div>
      </div>
    </div>
  );
};

export default Lucky15;
