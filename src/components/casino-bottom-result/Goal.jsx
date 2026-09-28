import React from "react";
import "./casino-bottom-result.css";
// import Image from image";

const Goal = ({ data }) => {
  if (!data) return null; // safeguard if no data is passed

  // rdesc is "Cristiano Ronaldo#Shot Goal"
  const [player, action] = data.rdesc.split("#");

  return (
    <div className="row mt-2">
      <div className="text-center">
        <div className="goal-result cricket20ballresult">
          <img
            src="/v91/static/front/img/balls/soccer-ball.png"
            alt="Soccer Ball"
            width={250}
            height={250}
          />
          <span>
            {action} by {player}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Goal;
