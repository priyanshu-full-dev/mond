// import { getLastChildMatches } from "@/libs/utils";
import { globalSearch } from "@/services/layout";
import { Link } from "react-router-dom";
import React, { useCallback, useState } from "react";
import debounce from "lodash.debounce";

const SearchBar = ({ showSearchInput, onSearchClick, className }) => {
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const handleSearch = useCallback(
    debounce(async (query) => {
      if (!query) {
        setSearchResults([]);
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
  return (
    <div className={`search-box-container ${className}`}>
      <div className="search-box">
        <input
          type="search"
          placeholder="Search here"
          className={`form-control ${
            showSearchInput ? "search-input-show" : ""
          }`}
          value={searchText}
          onChange={onInputChange}
        />
        <a onClick={onSearchClick}>
          {/* <i
            className={`fas fa-search-plus ${
              showSearchInput ? "ps-1" : "ps-0"
            }`}
          /> */}
          <img
            src="/v91/static/front/img/icons/search-plus-solid.svg"
            alt="home"
            className={`searchPluseIcon ${showSearchInput ? "ms-1" : "ms-0"}`}
          />
        </a>

        {showSearchInput && searchResults?.length > 0 && (
          <div className="search-list">
            {searchResults?.map((sport, index) => (
              <React.Fragment key={index}>
                <div className="search-game-name">
                  <b>{sport?.etype}</b>
                </div>

                {sport?.matches?.length > 0 &&
                  sport?.matches?.map((match, i) => (
                    <Link
                      href={`/game-details/${match?.etid}/${match?.gmid}`}
                      onClick={() => {
                        onSearchClick();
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
