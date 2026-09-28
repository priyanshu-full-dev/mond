// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import "./LatestEvents.css";
// import { getLatestEventList } from "@/services/layout";

// const LatestEventItem = ({ text, icon, href }) => (
//   <div className="latest-event-item">
//     <Link className="blink_me" to={href}>
//       <i className={`d-icon me-1 icon-${icon}`} />
//       <span>{text}</span>
//     </Link>
//   </div>
// );
// export const MenuTabs = () => {
//   return (
//     <ul className="nav nav-tabs d-xl-none menu-tabs menu-tabs-casino">
//       <li className="nav-item">
//         <Link to="/" className="nav-link active p-0" aria-current="page">
//           Sports
//         </Link>
//       </li>
//       <li className="nav-item">
//         <Link to="/casino-list/LC/4/35" className="nav-link p-0">
//           Our Casino
//         </Link>
//       </li>
//       {/* <li className="nav-item">
//         <Link to="/" className="nav-link p-0">
//           Live Casino
//         </Link>
//       </li> */}
//       <li className="nav-item">
//         <Link to="/" className="nav-link p-0">
//           Slots
//         </Link>
//       </li>
//       <li className="nav-item">
//         <Link to="/" className="nav-link p-0">
//           Fantasy
//         </Link>
//       </li>
//     </ul>
//   );
// };
// const LatestEvents = () => {
//   const [eventList, setEventList] = useState(null);
//   const fetchLatestEvents = async () => {
//     try {
//       const response = await getLatestEventList();
//       setEventList(response);
//     } catch (error) {
//       console.error("Failed to fetch latest events:", error);
//     }
//   };

//   useEffect(() => {
//     fetchLatestEvents();
//   }, []);
//   return (
//     <>
//       <div className="latest-event">
//         {eventList?.length > 0 &&
//           eventList?.map((event, index) => (
//             <LatestEventItem
//               key={index}
//               text={event?.name}
//               href={`/game-details/${event?.sportId}/${event?.id}`}
//               icon={event?.sportId}
//             />
//           ))}
//       </div>
//       <MenuTabs />
//     </>
//   );
// };

// export default LatestEvents;


import React from "react";
import { Link } from "react-router-dom";
import "./LatestEvents.css";

const dummyEvents = [
  {
    id: "101",
    sportId: "4",
    name: "India vs Australia",
  },
  {
    id: "102",
    sportId: "1",
    name: "Real Madrid vs Barcelona",
  },
  {
    id: "103",
    sportId: "2",
    name: "Alcaraz vs Sinner",
  },
  {
    id: "104",
    sportId: "4",
    name: "England vs Pakistan",
  },
  {
    id: "105",
    sportId: "1",
    name: "Manchester United vs Chelsea",
  },
];

const LatestEventItem = ({ text, icon, href }) => (
  <div className="latest-event-item">
    <Link className="blink_me" to={href}>
      <i className={`d-icon me-1 icon-${icon}`} />
      <span>{text}</span>
    </Link>
  </div>
);

export const MenuTabs = () => {
  return (
    <ul className="nav nav-tabs d-xl-none menu-tabs menu-tabs-casino">
      <li className="nav-item">
        <Link to="/" className="nav-link active p-0" aria-current="page">
          Sports
        </Link>
      </li>

      <li className="nav-item">
        <Link to="/casino-list/LC/4/35" className="nav-link p-0">
          Our Casino
        </Link>
      </li>

      <li className="nav-item">
        <Link to="/" className="nav-link p-0">
          Slots
        </Link>
      </li>

      <li className="nav-item">
        <Link to="/" className="nav-link p-0">
          Fantasy
        </Link>
      </li>
    </ul>
  );
};

const LatestEvents = () => {
  // Temporary dummy data
  const eventList = dummyEvents;

  return (
    <>
      <div className="latest-event">
        {eventList.map((event, index) => (
          <LatestEventItem
            key={index}
            text={event.name}
            href={`/game-details/${event.sportId}/${event.id}`}
            icon={event.sportId}
          />
        ))}
      </div>

      <MenuTabs />
    </>
  );
};

export default LatestEvents;