import React, { useRef } from "react";
import "./Tabs.css";

const staticTabs = [
  {
    eid: "inplay",
    ename: "IN PLAY",
    tab: true,
    hideMobileIcon: true,
  },
  {
    eid: 40,
    ename: "POLITICS",
    tab: true,
  },
  {
    eid: 4,
    ename: "CRICKET",
    tab: true,
  },
  {
    eid: 1,
    ename: "FOOTBALL",
    tab: true,
  },
  {
    eid: 2,
    ename: "TENNIS",
    tab: true,
  },
  {
    eid: 15,
    ename: "BASKETBALL",
    tab: true,
  },
  {
    eid: 66,
    ename: "KABADDI",
    tab: true,
  },
  {
    eid: 8,
    ename: "TABLE TENNIS",
    tab: true,
  },
  {
    eid: 10,
    ename: "HORSE RACING",
    tab: true,
  },
  {
    eid: 65,
    ename: "GREYHOUND RACING",
    tab: true,
  },
  {
    eid: 53,
    ename: "BASEBALL",
    tab: true,
  },
  {
    eid: 18,
    ename: "VOLLEYBALL",
    tab: true,
  },
  {
    eid: 19,
    ename: "ICE HOCKEY",
    tab: true,
  },
  {
    eid: 22,
    ename: "BADMINTON",
    tab: true,
  },
  {
    eid: 3,
    ename: "MIXED MARTIAL ARTS",
    tab: true,
  },
  {
    eid: 6,
    ename: "BOXING",
    tab: true,
  },
  {
    eid: 9,
    ename: "FUTSAL",
    tab: true,
  },
  {
    eid: 39,
    ename: "HANDBALL",
    tab: true,
  },
  {
    eid: 54,
    ename: "RUGBY UNION",
    tab: true,
  },
  {
    eid: 55,
    ename: "RUGBY LEAGUE",
    tab: true,
  },
  {
    eid: 57,
    ename: "DARTS",
    tab: true,
  },
  {
    eid: 58,
    ename: "AMERICAN FOOTBALL",
    tab: true,
  },
  {
    eid: 59,
    ename: "SNOOKER",
    tab: true,
  },
  {
    eid: 52,
    ename: "MOTOR SPORTS",
    tab: true,
  },
  {
    eid: 38,
    ename: "VIRTUAL SPORTS",
    tab: true,
  },
  {
    eid: 5,
    ename: "GOLF",
    tab: true,
  },
  {
    eid: 7,
    ename: "BEACH VOLLEYBALL",
    tab: true,
  },
  {
    eid: 11,
    ename: "E GAMES",
    tab: true,
  },
  {
    eid: 16,
    ename: "MOTOGP",
    tab: true,
  },
  {
    eid: 17,
    ename: "CHESS",
    tab: true,
  },
  {
    eid: 29,
    ename: "CYCLING",
    tab: true,
  },
  {
    eid: 32,
    ename: "MOTORBIKES",
    tab: true,
  },
  {
    eid: 33,
    ename: "ATHLETICS",
    tab: true,
  },
  {
    eid: 35,
    ename: "BASKETBALL 3X3",
    tab: true,
  },
  {
    eid: 37,
    ename: "SUMO",
    tab: true,
  },
  {
    eid: 62,
    ename: "SOCCER",
    tab: true,
  },
  {
    eid: 64,
    ename: "ESPORTS",
    tab: true,
  },
  {
    eid: 67,
    ename: "BOAT RACING",
    tab: true,
  },
  {
    eid: 68,
    ename: "ESOCCER",
    tab: true,
  },
];

const toTitleCase = (str = "") =>
  str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

const Tabs = ({
  activeTab,
  onTabClick,
  className = "",
}) => {
  const tabRefs = useRef([]);
  const listRef = useRef(null);

  const handleTabClick = (label, index, eid) => {
    if (onTabClick) {
      onTabClick(label, index, eid);
    }

    // Scroll clicked tab into center
    const tabEl = tabRefs.current[index];
    const container = listRef.current;

    if (tabEl && container) {
      const offset =
        tabEl.offsetLeft -
        container.offsetLeft -
        container.clientWidth / 2 +
        tabEl.clientWidth / 2;

      container.scrollTo({
        left: offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <ul
      ref={listRef}
      className={`nav nav-pills com-tab overflow-auto flex-nowrap ${className}`}
      style={{
        scrollBehavior: "smooth",
      }}
    >
      {staticTabs
        .filter((item) => item?.tab)
        .map((tab, index) => (
          <li
            className="nav-item"
            key={`${tab.eid}-${index}`}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
          >
            <a
              className={`nav-link ${
                activeTab === tab?.ename
                  ? "active"
                  : ""
              }`}
              onClick={() =>
                handleTabClick(
                  tab?.ename,
                  index,
                  tab?.eid
                )
              }
              role="button"
            >
              {/* Mobile icon */}
              {!tab?.hideMobileIcon && (
                <div className="d-xl-none">
                  <i
                    className={`icon icon-${tab?.eid}`}
                  ></i>
                </div>
              )}

              <span>
                <span className="d-none d-xl-inline">{tab?.ename}</span>
                <span className="d-xl-none">{toTitleCase(tab?.ename)}</span>
              </span>
            </a>
          </li>
        ))}
    </ul>
  );
};

export default Tabs;