

import React, { useState } from "react";
import "./Sidebar.css";
import { Link } from "react-router-dom";
import { useUser } from "@/Context/UserProvider";

const AccordionItem = ({ item, level = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  const hasChildren =
    Array.isArray(item?.children) && item.children.length > 0;

  const toggle = () => {
    if (hasChildren) {
      setIsOpen((prev) => !prev);
    }
  };

  // Match
  if (!hasChildren) {
    return (
      <div className={`accordion-section level-${level}`}>
        <div className="accordion-header">
          <Link
            to={`/${
              item?.iscc === 0
                ? "game-details"
                : item?.iscc === 1
                ? "cricketv"
                : "virtual-cricket"
            }/${item?.etid}/${item?.gmid}`}
          >
            <div>{item?.name}</div>
          </Link>
        </div>
      </div>
    );
  }

  // Sport / Competition
  return (
    <div className={`accordion-section level-${level}`}>
      <div className="accordion-header" onClick={toggle}>
        <span>
          {isOpen ? (
            <i className="far fa-minus-square me-1" />
          ) : (
            <i className="far fa-plus-square me-1" />
          )}
        </span>

        <div>{item?.name}</div>
      </div>

      {isOpen && (
        <div className="accordion-body">
          {item.children.map((child, index) => (
            <AccordionItem
              key={`${child?.gmid || child?.cid || child?.etid}-${index}`}
              item={child}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const SportsAccordion = ({ treeList = [], allList = [] }) => {
  const { user } = useUser();

  

  const [openSections, setOpenSections] = useState({
    "All Sports": true,
    "Racing Sports": true,
    Others: true,
  });

  const toggleSection = (section) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const racingSports = [
    {
      name: "Horse Racing",
      etid: 7,
    },
    {
      name: "Greyhound Racing",
      etid: 4339,
    },
  ];

  return (
    <div className="sidebar-wrapper">

      {/* Racing Sports */}
      <div className="main-section">
        <div
          className="main-header"
          onClick={() => toggleSection("Racing Sports")}
        >
          Racing Sports

          <span>
            {openSections["Racing Sports"] ? (
              <i
                className="fas fa-chevron-up"
                style={{ fontSize: "13px" }}
              />
            ) : (
              <i
                className="fas fa-chevron-down"
                style={{ fontSize: "13px" }}
              />
            )}
          </span>
        </div>

        {openSections["Racing Sports"] && (
          <div className="main-body">
            {racingSports.map((sport) => (
              <div
                className="accordion-item accordion-item-normal"
                key={sport.etid}
              >
                {sport.name}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Others */}
      {(!user || user.role === "user") && (
        <div className="main-section">
          <div
            className="main-header"
            onClick={() => toggleSection("Others")}
          >
            Others

            <span>
              {openSections["Others"] ? (
                <i
                  className="fas fa-chevron-up"
                  style={{ fontSize: "13px" }}
                />
              ) : (
                <i
                  className="fas fa-chevron-down"
                  style={{ fontSize: "13px" }}
                />
              )}
            </span>
          </div>

          {openSections["Others"] && (
            <div className="main-body">
              {allList?.length > 0 &&
                allList.map((item, index) => (
                  <Link
                    to={`/casino-list/LC/${item?.ctype}`}
                    key={index}
                  >
                    <div className="accordion-item accordion-item-normal">
                      {item?.cname}
                    </div>
                  </Link>
                ))}
            </div>
          )}
        </div>
      )}

      {/* All Sports */}
      <div className="main-section">
        <div
          className="main-header"
          onClick={() => toggleSection("All Sports")}
        >
          All Sports

          <span>
            {openSections["All Sports"] ? (
              <i
                className="fas fa-chevron-up"
                style={{ fontSize: "13px" }}
              />
            ) : (
              <i
                className="fas fa-chevron-down"
                style={{ fontSize: "13px" }}
              />
            )}
          </span>
        </div>

        {openSections["All Sports"] && (
          <div className="main-body">
            {treeList?.length > 0 ? (
              treeList.map((sport, index) => (
                <AccordionItem
                  key={`${sport?.etid}-${index}`}
                  item={sport}
                />
              ))
            ) : (
              <div className="accordion-item accordion-item-normal">
                No sports available
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SportsAccordion;