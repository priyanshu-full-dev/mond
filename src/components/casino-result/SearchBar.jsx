// import { getLastChildMatches } from "@/libs/utils";
import { globalSearch } from "@/services/layout";
import { Link } from "react-router-dom";
import React, { useCallback, useEffect, useRef, useState } from "react";
import debounce from "lodash.debounce";

const SearchBar = ({
  showSearchInput,
  onSearchClick,
  className = "",
  alwaysOpen = false,
}) => {
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!alwaysOpen) return;
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [alwaysOpen]);

  const handleSearch = useCallback(
    debounce(async (query) => {
      if (!query) {
        setSearchResults([]);
        setIsOpen(false);
        return;
      }
      try {
        const response = await globalSearch(query);
        const grouped = response.reduce((acc, item) => {
          if (!acc[item.etype]) {
            acc[item.etype] = [];
          }
          acc[item.etype].push(item);
          return acc;
        }, {});
        const groupedArray = Object.entries(grouped).map(
          ([etype, matches]) => ({
            etype,
            matches,
          })
        );
        setSearchResults(groupedArray || []);
        setIsOpen((groupedArray || []).length > 0);
      } catch (err) {
        console.error("Search failed:", err);
      }
    }, 500),
    []
  );
  const onInputChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    handleSearch(value);
  };

  const shouldShowResults = alwaysOpen
    ? isOpen && searchResults?.length > 0
    : showSearchInput && searchResults?.length > 0;

  return (
    <div
      ref={containerRef}
      className={`search-box-container ${alwaysOpen ? "search-box-inline" : ""} ${className}`}
    >
      <div className="search-box">
        <input
          type="search"
          placeholder={alwaysOpen ? "Search" : "Search here"}
          className={`form-control ${
            alwaysOpen
              ? "search-input-inline"
              : showSearchInput
              ? "search-input-show"
              : ""
          }`}
          value={searchText}
          onChange={onInputChange}
          onFocus={() => {
            if (alwaysOpen && searchResults?.length > 0) setIsOpen(true);
          }}
        />
        {!alwaysOpen && (
          <a onClick={onSearchClick}>
            <img
              src="/v91/static/front/img/icons/search-plus-solid.svg"
              alt="search"
              className={`searchPluseIcon ${showSearchInput ? "ms-1" : "ms-0"}`}
            />
          </a>
        )}

        {shouldShowResults && (
          <div className="search-list">
            {searchResults?.map((sport, index) => (
              <React.Fragment key={index}>
                <div className="search-game-name">
                  <b>{sport?.etype}</b>
                </div>

                {sport?.matches?.length > 0 &&
                  sport?.matches?.map((match, i) => (
                    <Link
                      to={`/game-details/${match?.etid}/${match?.gmid}`}
                      onClick={() => {
                        if (!alwaysOpen && onSearchClick) onSearchClick();
                        setIsOpen(false);
                        setSearchResults([]);
                        setSearchText("");
                      }}
                      key={i}
                    >
                      <div className="search-list-item">
                        <div className="search-tournament-name">
                          <b>{match?.ename}</b>
                        </div>
                        <div className="search-game-date">{match?.stime}</div>
                      </div>
                    </Link>
                  ))}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
