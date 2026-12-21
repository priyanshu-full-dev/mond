"use client";

import React, { useState, useEffect, useMemo } from "react";
import "./current-bet.css";
import CasinoHeader from "@/components/CasinoHeader";
import CustomPagination from "@/components/CustomPagination";
import { Form } from "react-bootstrap";
import { getAllBets } from "@/services/layout";
import moment from "moment";
import { sport } from "@/libs/utils";

const CurrentBet = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [bets, setBets] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [selectGameType, setSelectGameType] = useState("game");
  const [showEntries, setShowEntries] = useState(25);
  const [betStatus, setBetStatus] = useState("matched");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]); // Stores bet IDs
  const [totalServerBets, setTotalServerBets] = useState(0);
  const [totalServerAmount, setTotalServerAmount] = useState(0);
  const headerCheckboxRef = React.useRef(null);

  const [debouncedSearch, setDebouncedSearch] = useState(searchTerm);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedSearch(searchTerm), 500);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const fetchCurrentBet = async () => {
    try {
      const response = await getAllBets({
        type: selectGameType,
        page: currentPage,
        limit: showEntries,
        search: debouncedSearch,
        filter: filterType,
      });
      const data = response?.bets ?? response ?? [];
      setBets(data);
      setTotalServerBets(
        response?.totalRecords ??
          (Array.isArray(response) ? response.length : data.length) ??
          0,
      );
      setTotalServerAmount(response?.totalAmount ?? 0);
    } catch (error) {
      console.error("Error fetching bets:", error);
    }
  };

  const currentData = useMemo(() => bets, [bets]);
  const filteredData = useMemo(() => bets, [bets]);

  // Initial fetch avoided here as the Filter effect will handle it on mount
  // fetchCurrentBet is called by the dependencies in the effects below

  // Handle filters and reset page
  useEffect(() => {
    if (currentPage === 1) {
      fetchCurrentBet();
    } else {
      setCurrentPage(1);
    }
    setSelectedRows([]);
  }, [showEntries, filterType, selectGameType, debouncedSearch]);

  // Handle page change specifically
  useEffect(() => {
    fetchCurrentBet();
    setSelectedRows([]);
  }, [currentPage]);

  // Indeterminate Checkbox Logic
  useEffect(() => {
    if (headerCheckboxRef.current) {
      headerCheckboxRef.current.indeterminate =
        selectedRows.length > 0 && selectedRows.length < bets.length;
    }
  }, [selectedRows, bets]);

  // Calculate Totals based on Selection or Server Data
  const { displayTotalBets, displayTotalAmount } = useMemo(() => {
    if (selectedRows.length > 0) {
      const selectedBets = bets.filter((bet) => selectedRows.includes(bet._id));
      const selectedAmount = selectedBets.reduce(
        (sum, bet) => sum + (bet.amount || 0),
        0,
      );
      return {
        displayTotalBets: selectedRows.length,
        displayTotalAmount: selectedAmount,
      };
    } else {
      return {
        displayTotalBets: totalServerBets,
        displayTotalAmount: totalServerAmount,
      };
    }
  }, [selectedRows, bets, totalServerBets, totalServerAmount]);

  const totalBets = totalServerBets;
  const totalPages = useMemo(() => {
    return Math.ceil(totalBets / showEntries) || 1;
  }, [totalBets, showEntries]);

  const toggleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(bets.map((bet) => bet._id));
    } else {
      setSelectedRows([]);
    }
  };

  const toggleRow = (id) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter((i) => i !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  // console.log("currentData", currentData);

  const displayedBets = betStatus === "deleted" ? [] : bets;
  const shownTotalBets = betStatus === "deleted" ? 0 : displayTotalBets;
  const shownTotalAmount = betStatus === "deleted" ? 0 : displayTotalAmount;

  return (
    <div className="report-page current-bet-page">
      <div className="center-container">
        <div className="card">
          <div className="d-none d-xl-block">
            <CasinoHeader
              title="Current Bets"
              className="card-header report-title-card-header"
            />
          </div>
          <div className="mob-report-title d-xl-none">Current Bets</div>
          <div className="card-body">
            {/* Mobile top Search bar */}
            <div className="mob-report-search-wrap d-xl-none">
              <input
                type="search"
                className="mob-report-search-input"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <i
                className="fas fa-search mob-report-search-icon"
                aria-hidden="true"
              />
            </div>

            {/* Mobile Sports | Casino dark tab bar */}
            <div className="mob-bet-tabs d-xl-none">
              <button
                type="button"
                className={`mob-bet-tab ${selectGameType === "game" ? "active" : ""}`}
                onClick={() => {
                  if (selectGameType !== "game") {
                    setBets([]);
                    setSelectGameType("game");
                  }
                }}
              >
                Sports
              </button>
              <button
                type="button"
                className={`mob-bet-tab ${selectGameType === "casino" ? "active" : ""}`}
                  onClick={() => {
                    if (selectGameType !== "casino") {
                      setBets([]);
                      setBetStatus("matched");
                      setSelectGameType("casino");
                    }
                  }}
              >
                Casino
              </button>
            </div>

            {/* Mobile radio row 1: Matched / Deleted (Sports only shows Deleted) */}
            <div className="mob-bet-radio-row d-xl-none">
              <label className="mob-bet-radio">
                <input
                  type="radio"
                  name="mobBetStatus"
                  checked={betStatus === "matched"}
                  onChange={() => setBetStatus("matched")}
                />
                <span className="mob-bet-radio-dot" />
                <span>Matched</span>
              </label>
              {selectGameType === "game" && (
                <label className="mob-bet-radio">
                  <input
                    type="radio"
                    name="mobBetStatus"
                    checked={betStatus === "deleted"}
                    onChange={() => setBetStatus("deleted")}
                  />
                  <span className="mob-bet-radio-dot" />
                  <span>Deleted</span>
                </label>
              )}
            </div>

            {/* Mobile Show Entries + Export icons */}
            <div className="d-flex d-xl-none align-items-center justify-content-between mob-bet-entries-row">
              <div className="d-flex align-items-center gap-2">
                <span className="mob-bet-entries-label">Show</span>
                <select
                  className="form-select mob-entries-select"
                  value={showEntries}
                  onChange={(e) => setShowEntries(Number(e.target.value))}
                >
                  {[10, 25, 50, 100].map((num) => (
                    <option key={num} value={num}>
                      {num}
                    </option>
                  ))}
                </select>
                <span className="mob-bet-entries-label">Entries</span>
              </div>
              <div className="mob-export-icons">
                <svg
                  width="28"
                  height="33"
                  viewBox="0 0 24 28"
                  fill="none"
                  aria-label="Export PDF"
                >
                  <path d="M2 0h14l8 8v20H2V0z" fill="#6b6b6b" />
                  <path d="M16 0l8 8h-8V0z" fill="#a8a8a8" />
                  <text
                    x="12.5"
                    y="21"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="8.5"
                    fontWeight="800"
                    fontFamily="Arial, sans-serif"
                  >
                    PDF
                  </text>
                </svg>
                <svg
                  width="28"
                  height="33"
                  viewBox="0 0 24 28"
                  fill="none"
                  aria-label="Export Excel"
                >
                  <path d="M2 0h14l8 8v20H2V0z" fill="#6b6b6b" />
                  <path d="M16 0l8 8h-8V0z" fill="#a8a8a8" />
                  <text
                    x="12.5"
                    y="22"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="13.5"
                    fontWeight="800"
                    fontFamily="Arial, sans-serif"
                  >
                    X
                  </text>
                </svg>
              </div>
            </div>

            {/* Mobile radio row 2: All / Back / Lay */}
            <div className="mob-bet-radio-row d-xl-none">
              {[
                { key: "all", label: "All" },
                { key: "back", label: "Back" },
                { key: "lay", label: "Lay" },
              ].map((opt) => (
                <label key={opt.key} className="mob-bet-radio">
                  <input
                    type="radio"
                    name="mobBetFilter"
                    checked={filterType === opt.key}
                    onChange={() => setFilterType(opt.key)}
                  />
                  <span className="mob-bet-radio-dot" />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>

            {/* Mobile Total Bets / Total Amount */}
            <div className="mob-bet-totals d-xl-none">
              <span>
                Total Bets: <strong>{shownTotalBets}</strong>
              </span>
              <span>
                Total Amount: <strong>{shownTotalAmount}</strong>
              </span>
            </div>

            {/* Desktop Form & Controls */}
            <div className="d-none d-xl-block">
              <CasinoForm
                fetchCurrentBet={fetchCurrentBet}
                selectGameType={selectGameType}
                setSelectGameType={setSelectGameType}
                setBets={setBets}
              />
              <CasinoControls
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                filterType={filterType}
                setFilterType={setFilterType}
                totalBets={displayTotalBets}
                totalAmount={displayTotalAmount}
                showEntries={showEntries}
                setShowEntries={setShowEntries}
              />
            </div>

            <div className="mt-2 table-responsive mob-report-table-wrap">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    {selectGameType === "game" && <th>Sports</th>}
                    <th>Event Name</th>
                    {selectGameType === "game" && <th>Market Name</th>}
                    <th>Nation</th>
                    <th className="text-end mob-wrap-th">
                      User <br className="d-xl-none" />
                      Rate
                    </th>
                    <th className="text-end">Amount</th>
                    <th className="mob-wrap-th">
                      Place <br className="d-xl-none" />
                      Date
                    </th>
                    <th>
                      <span className="d-none d-xl-inline">
                        <input
                          type="checkbox"
                          ref={headerCheckboxRef}
                          onChange={toggleSelectAll}
                          checked={
                            selectedRows.length === bets.length &&
                            bets.length > 0
                          }
                        />
                      </span>
                      <span className="d-xl-none">Action</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {displayedBets.length > 0 ? (
                    displayedBets.map((item, index) => (
                      <tr key={item._id || index}>
                        {selectGameType === "game" && (
                          <td
                            className={`text-capitalize ${item?.betType === "lay" ? "bg-pink" : "bg-info"}`}
                          >
                            {sport?.[item?.etid]}
                          </td>
                        )}
                        <td
                          className={
                            item?.betType === "lay" ? "bg-pink" : "bg-info"
                          }
                        >
                          {selectGameType === "game"
                            ? item.eventName
                            : item?.gType}
                        </td>
                        {selectGameType === "game" && (
                          <td
                            className={
                              item?.betType === "lay" ? "bg-pink" : "bg-info"
                            }
                          >
                            {item.marketName}
                          </td>
                        )}
                        <td
                          className={
                            item?.betType === "lay" ? "bg-pink" : "bg-info"
                          }
                        >
                          {item.sectionName}
                        </td>
                        <td
                          className={`text-end
                            ${item?.betType === "lay" ? "bg-pink" : "bg-info"}
                          `}
                        >
                          {item.uRate}
                        </td>
                        <td
                          className={`text-end
                           ${item?.betType === "lay" ? "bg-pink" : "bg-info"}
                          `}
                        >
                          {item.amount}
                        </td>
                        <td
                          className={
                            item?.betType === "lay" ? "bg-pink" : "bg-info"
                          }
                        >
                          {moment(item.createdAt).format("DD/MM/YYYY HH:mm:ss")}
                        </td>
                        <td
                          className={
                            item?.betType === "lay" ? "bg-pink" : "bg-info"
                          }
                        >
                          <input
                            type="checkbox"
                            checked={selectedRows.includes(item._id)}
                            onChange={() => toggleRow(item._id)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={selectGameType === "game" ? 8 : 6}
                        className="text-center mob-no-records"
                      >
                        no records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="d-none d-xl-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mt-2">
              <small className="text-muted">
                {totalBets === 0
                  ? "Showing 0 to 0 of 0 entries"
                  : `Showing ${
                      (currentPage - 1) * showEntries + 1
                    } to ${Math.min(
                      currentPage * showEntries,
                      totalBets,
                    )} of ${totalBets} entries`}
              </small>
              <CustomPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CasinoForm = ({
  fetchCurrentBet,
  selectGameType,
  setSelectGameType,
  setBets,
}) => {
  return (
    <form className="row row10">
      <div className="col-lg-2 col-md-3">
        <select
          className="form-select mb-4"
          value={selectGameType}
          onChange={(event) => {
            setBets([]);
            setSelectGameType(event.target.value);
          }}
        >
          <option value="" disabled>
            Select Report Type
          </option>
          <option value="game">Sports</option>
          <option value="casino">Casino</option>
        </select>
      </div>
      <div className="col-lg-2 col-md-2 d-grid">
        <button
          type="button"
          className="btn btn-primary btn-block h-38"
          onClick={fetchCurrentBet}
        >
          Submit
        </button>
      </div>
    </form>
  );
};

const CasinoControls = ({
  searchTerm,
  setSearchTerm,
  filterType,
  setFilterType,
  totalBets,
  totalAmount,
  showEntries,
  setShowEntries,
}) => {
  return (
    <div className="row row10 mt-2 justify-content-between align-items-center">
      <div className="col-lg-2 col-5">
        <div className="input-group mb-2">
          <span className="me-2 align-self-center">Show</span>
          <select
            className="form-select"
            value={showEntries}
            onChange={(e) => setShowEntries(Number(e.target.value))}
          >
            {[10, 25, 50, 100].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          <span className="ms-2 align-self-center">Entries</span>
        </div>
      </div>

      <div className="col-lg-4 col-md-6 col-7 text-center">
        <Form.Check
          inline
          type="radio"
          id="filter-all"
          name="betFilter"
          label="All"
          checked={filterType === "all"}
          onChange={(e) => e.target.checked && setFilterType("all")}
          className="cursor-pointer"
        />
        <Form.Check
          inline
          type="radio"
          id="filter-back"
          name="betFilter"
          label="Back"
          checked={filterType === "back"}
          onChange={(e) => e.target.checked && setFilterType("back")}
          className="cursor-pointer"
        />
        <Form.Check
          inline
          type="radio"
          id="filter-lay"
          name="betFilter"
          label="Lay"
          checked={filterType === "lay"}
          onChange={(e) => e.target.checked && setFilterType("lay")}
          className="cursor-pointer"
        />
      </div>

      <div className="col-lg-3 col-md-6 col-6 text-center">
        <div>
          Total Bets: <span className="me-2">{totalBets}</span> Total Amount:{" "}
          <span
            className={`${
              totalAmount > 0 ? "text-success" : "text-danger"
            } me-2`}
          >
            {totalAmount}
          </span>
        </div>
      </div>

      <div className="col-lg-2 col-6">
        <div className="input-group mb-2 ">
          <span className="me-2 align-self-center">Search:</span>
          <input
            type="search"
            className="form-control"
            placeholder={`${totalBets} records...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default CurrentBet;
