// import React from "react";
// import "./Scorecard.css";
// const Scorecard = ({ scoreboard }) => {
//   const { message, balls, teams } = scoreboard;
//   return (
//     <div className="scorecard mb-1">
//       <div className="row">
//         <div className="col-12 col-md-6">
//           {teams?.map((item, index) => (
//             <p className="team-1 row" key={index}>
//               <span className="team-name col-3">{item?.name}</span>
//               <span className="score col-4 text-end">{item?.score}</span>
//               {item?.crr?.length > 0 && (
//                 <span className="team-name col-5">
//                   CRR {item?.crr}{" "}
//                   {item?.rr?.length > 0 && <span>RR {item?.rr}</span>}
//                 </span>
//               )}
//             </p>
//           ))}
//         </div>
//         <div className="col-12 col-md-6">
//           <div className="row">
//             <div className="col-12">
//               {message && (
//                 <div className="text-xl-end">
//                   <span>{message}</span>
//                 </div>
//               )}
//               <div className="row">
//                 <div className="col-12">
//                   <p className="text-xl-end ball-by-ball mt-2 p-0 mb-0">
//                     {balls
//                       ?.filter((item) => item?.length > 0)
//                       ?.map((item, index) => (
//                         <span
//                           className={`ball-runs ${
//                             item === "4"
//                               ? "four"
//                               : item === "ww"
//                               ? "wicket"
//                               : item === "6"
//                               ? "six"
//                               : ""
//                           }`}
//                           key={index}
//                         >
//                           {item}
//                         </span>
//                       ))}
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Scorecard;


import React from "react";
import "./Scorecard.css";

const Scorecard = ({ scoreboard }) => {
  if (!scoreboard) return null;

  // Monster API data
  const {
    spnnation1,
    spnnation2,
    score1,
    score2,
    spnrunrate1,
    spnrunrate2,
    spnreqrate1,
    spnreqrate2,
    spnmessage,
    balls,
  } = scoreboard;

  // Monster response ko old UI structure me convert
  const teams = [
    {
      name: spnnation1,
      score: score1,
      crr: spnrunrate1,
      rr: spnreqrate1,
    },
    {
      name: spnnation2,
      score: score2,
      crr: spnrunrate2,
      rr: spnreqrate2,
    },
  ];

  return (
    <div className="scorecard mb-1">
      <div className="row">
        {/* =========================
            LEFT SIDE - TEAMS
        ========================= */}
        <div className="col-12 col-md-6">
          {teams?.map((item, index) => (
            <p className="team-1 row" key={index}>
              <span className="team-name col-3">
                {item?.name || ""}
              </span>

              <span className="score col-4 text-end">
                {item?.score || ""}
              </span>

              {item?.crr?.length > 0 && (
                <span className="team-name col-5">
                  CRR {item?.crr}

                  {item?.rr?.length > 0 && (
                    <span>
                      {" "}
                      RR {item?.rr}
                    </span>
                  )}
                </span>
              )}
            </p>
          ))}
        </div>

        {/* =========================
            RIGHT SIDE - MESSAGE/BALLS
        ========================= */}
        <div className="col-12 col-md-6">
          <div className="row">
            <div className="col-12">
              {spnmessage && (
                <div className="text-xl-end">
                  <span>{spnmessage}</span>
                </div>
              )}

              <div className="row">
                <div className="col-12">
                  <p className="text-xl-end ball-by-ball mt-2 p-0 mb-0">
                    {balls
                      ?.filter((item) => item?.length > 0)
                      ?.map((item, index) => (
                        <span
                          className={`ball-runs ${
                            item === "4"
                              ? "four"
                              : item === "ww"
                              ? "wicket"
                              : item === "6"
                              ? "six"
                              : ""
                          }`}
                          key={index}
                        >
                          {item}
                        </span>
                      ))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Scorecard;