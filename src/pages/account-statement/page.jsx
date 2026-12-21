"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { debounce } from "lodash";
import "./account-statement.css";
import CasinoHeader from "@/components/CasinoHeader";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import CustomPagination from "@/components/CustomPagination";
import {
  getAccountStatement,
  fetchAccountData,
} from "@/services/accountStatement";
import CasinoBottomResult from "@/components/CasinoBottomResult";
import { lastCasinoResultRequest } from "@/services/layout";
import moment from "moment";
import { useUser } from "@/Context/UserProvider";
import { formatNumber } from "@/libs/utils";

const AccountStatement = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [rawData, setRawData] = useState([]);
  const [accountStatement, setAccountStatement] = useState([]);
  const { user, setIsLoading } = useUser();
  const [selectType, setSelectType] = useState("");
  const [itemsPerPage, setItemsPerPage] = useState(25);
  const [currentPage, setCurrentPage] = useState(1);

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const [showBottomResult, setShowBottomResult] = useState({
    isShow: false,
    record: null,
  });

  const lastProcessedTerm = useRef("");

  useEffect(() => {
    const today = moment();
    const sevenDaysAgo = moment().subtract(7, "days");
    setStartDate(sevenDaysAgo.toDate());
    setEndDate(today.toDate());
  }, []);

  const minDate = moment().subtract(1, "month").toDate();
  const maxDate = new Date();

  const fetchAccountStatement = async (selectedType) => {
    try {
      setIsLoading(true);
      const formattedStartDate = moment(startDate).format("YYYY-MM-DD");
      const formattedEndDate = moment(endDate).format("YYYY-MM-DD");

      let response;
      if (selectedType === "account") {
        response = await fetchAccountData(user?._id, {
          startDate: formattedStartDate,
          endDate: formattedEndDate,
        });
      } else if (selectedType === "game" || selectedType === "casino") {
        response = await getAccountStatement(selectedType, {
          startDate: formattedStartDate,
          endDate: formattedEndDate,
        });
      }

      setRawData(response || []);
      setAccountStatement(response || []);
      setSelectType(selectedType);
      setCurrentPage(1);
    } catch (error) {
      console.error("Error:", error);
      setRawData([]);
      setAccountStatement([]);
    } finally {
      setIsLoading(false);
    }
  };

  const debouncedSearch = useCallback(
    debounce((term) => {
      if (!term.trim()) {
        setAccountStatement(rawData);
        if (lastProcessedTerm.current !== "") {
          setCurrentPage(1);
          lastProcessedTerm.current = "";
        }
        return;
      }

      const lowerTerm = term.toLowerCase();

      const filtered = rawData.filter((item) => {
        if (selectType === "account") {
          return (
            item?.remarks?.toLowerCase().includes(lowerTerm) ||
            moment(item?.createdAt).format("DD/MM/YYYY").includes(term) ||
            item?.amount?.toString().includes(term)
          );
        }

        if (item?.isSynthetic) {
          return item?.remarks?.toLowerCase().includes(lowerTerm);
        }

        const bet = item?.bets?.[0];
        return (
          bet?.eventName?.toLowerCase().includes(lowerTerm) ||
          item?.marketId?.toString().includes(term) ||
          bet?.sectionName?.toLowerCase().includes(lowerTerm) ||
          moment(bet?.updatedAt).format("DD/MM/YYYY").includes(term)
        );
      });

      setAccountStatement(filtered);
      if (term !== lastProcessedTerm.current) {
        setCurrentPage(1);
        lastProcessedTerm.current = term;
      }
    }, 300),
    [rawData, selectType],
  );

  useEffect(() => {
    debouncedSearch(searchTerm);
  }, [searchTerm, debouncedSearch]);

  const totalPages = Math.ceil(accountStatement.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = accountStatement.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="report-page acct-stmt-page">
      <div className="center-container">
        <div className="card">
          <div className="d-none d-xl-block">
            <CasinoHeader
              title="Account Statement"
              className="card-header report-title-card-header"
            />
          </div>
          <div className="mob-report-title d-xl-none">Account Statement</div>
          <div className="card-body">
            {/* Mobile top Search bar */}
            <div className="mob-report-search-wrap d-xl-none mb-2">
              <input
                type="search"
                className="mob-report-search-input"
                placeholder="Search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <i className="fas fa-search mob-report-search-icon" aria-hidden="true" />
            </div>

            <CasinoForm
              selectType={selectType}
              fetchAccountStatement={fetchAccountStatement}
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
              minDate={minDate}
              maxDate={maxDate}
            />
            <CasinoControls
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              totalRecords={rawData.length}
              filteredRecords={accountStatement.length}
              itemsPerPage={itemsPerPage}
              setItemsPerPage={setItemsPerPage}
            />

            <div className="mt-1 table-responsive mob-report-table-wrap">
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th className="text-end">Sr no</th>
                    <th className="text-end">Credit</th>
                    <th className="text-end">Debit</th>
                    <th className="text-end d-none d-xl-table-cell">Pts</th>
                    <th className="mob-remark-th">Remark</th>
                  </tr>
                </thead>

                {selectType === "account" ? (
                  <tbody>
                    {accountStatement.length > 0 ? (
                      currentItems.map((item, index) => (
                        <tr key={index}>
                          <td>
                            {moment(item?.createdAt).format(
                              "DD/MM/YYYY HH:mm:ss",
                            )}
                          </td>
                          <td className="text-end">
                            {indexOfFirstItem + index + 1}
                          </td>
                          <td className="text-success text-end">
                            {item?.amount > 0 ? formatNumber(item.amount) : ""}
                          </td>
                          <td className="text-danger text-end">
                            {item?.amount < 0
                              ? formatNumber(Math.abs(item.amount))
                              : ""}
                          </td>
                          <td
                            className={`text-end d-none d-xl-table-cell ${item.pts > 0 ? "text-success" : "text-danger"
                              }`}
                          >
                            {formatNumber(item?.pts) || 0}
                          </td>
                          <td>{item?.remarks || "-"}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center mob-no-records">
                          no records found
                        </td>
                      </tr>
                    )}
                  </tbody>
                ) : (selectType === "game" || selectType === "casino") ? (
                  <tbody>
                    {accountStatement.length > 0 ? (
                      currentItems.map((item, index) => (
                        <tr
                          key={index}
                          className="cursor-pointer"
                          onClick={async () => {
                            try {
                              if (item?.isSynthetic) return;
                              setIsLoading(true);
                              if (
                                ["slots", "nexorng", "vimaan"].includes(item?.bets?.[0]?.gType) ||
                                ["SLOTS", "NEXORNG"].includes(item?.bets?.[0]?.etid)
                              ) {
                                const firstBet = item.bets[0];
                                setShowBottomResult({
                                  isShow: true,
                                  record: {
                                    t1: {
                                      rid: firstBet?.cresult?.roundId || item?.marketId,
                                      ename: firstBet?.eventName || "Slot Game",
                                      mtime: moment(firstBet?.updatedAt || firstBet?.createdAt).format(
                                        "MM/DD/YYYY h:mm:ss A",
                                      ),
                                      win: firstBet?.winner || "",
                                    },
                                  },
                                  gtype: "slots",
                                  bets: item?.bets,
                                  profit: item?.totalProfit,
                                });
                              } else if (item?.bets?.[0]?.subType) {
                                const response =
                                  await lastCasinoResultRequest({
                                    gmid: 0,
                                    mid: item?.marketId,
                                    gtype: item?.bets[0]?.gType,
                                    dtype: "cs",
                                  });
                                if (response?.t1?.rid) {
                                  setShowBottomResult({
                                    isShow: true,
                                    record: response,
                                    gtype: item?.bets[0]?.gType,
                                    bets: item?.bets,
                                    profit: item?.totalProfit,
                                  });
                                }
                              } else {
                                setShowBottomResult({
                                  isShow: true,
                                  gtype: item?.bets[0]?.gType,
                                  bets: item?.bets,
                                  profit: item?.totalProfit,
                                });
                              }
                            } catch (error) {
                              console.log(error);
                            } finally {
                              setIsLoading(false);
                            }
                          }}
                        >
                          <td>
                            {moment(
                              item?.bets?.[0]?.updatedAt || item?.lastUpdated,
                            ).format("DD/MM/YYYY HH:mm:ss")}
                          </td>
                          <td className="text-end">
                            {indexOfFirstItem + index + 1}
                          </td>
                          <td className="text-success text-end">
                            {item?.totalProfit > 0
                              ? formatNumber(item.totalProfit)
                              : ""}
                          </td>
                          <td className="text-danger text-end">
                            {item?.totalProfit < 0
                              ? formatNumber(Math.abs(item.totalProfit))
                              : ""}
                          </td>
                          <td
                            className={`text-end d-none d-xl-table-cell ${item.pts > 0 ? "text-success" : "text-danger"
                              }`}
                          >
                            {formatNumber(item?.pts) || 0}
                          </td>
                          <td>
                            {item?.isSynthetic
                              ? item?.remarks
                              : `${item?.bets?.[0]?.eventName} | R.No: ${item?.bets?.[0]?.cresult?.roundId ||
                              item?.bets?.[0]?.marketId
                              }`}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center mob-no-records">
                          no records found
                        </td>
                      </tr>
                    )}
                  </tbody>
                ) : (
                  <tbody>
                    <tr>
                      <td colSpan="6" className="text-center mob-no-records">
                        no records found
                      </td>
                    </tr>
                  </tbody>
                )}
              </table>
            </div>

            {accountStatement.length > 0 && (
              <CustomPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </div>
      </div>

      {showBottomResult?.isShow && (
        <CasinoBottomResult
          show={showBottomResult.isShow}
          record={showBottomResult.record}
          onHide={() => setShowBottomResult({ isShow: false, record: null })}
          gameEtId={showBottomResult.gtype}
          bets={showBottomResult.bets}
          profit={showBottomResult.profit}
        />
      )}
    </div>
  );
};

// Updated CasinoForm with Start & End Date + Constraints
const CasinoForm = ({
  fetchAccountStatement,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  minDate,
  maxDate,
}) => {
  const [selectedReportType, setSelectedReportType] = useState("account");
  const startDateRef = useRef(null);
  const endDateRef = useRef(null);

  return (
    <form className="row g-2 mob-report-form">
      {/* Start Date */}
      <div className="col-lg-2 col-md-3 col-6">
        <label className="mob-field-label d-xl-none">From</label>
        <div className="date-picker mb-2">
          <DatePicker
            ref={startDateRef}
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            dateFormat="dd/MM/yyyy"
            className="form-control w-100"
            wrapperClassName="custom-datepicker-wrapper"
            placeholderText="Start Date"
            maxDate={maxDate}
            minDate={minDate}
          />
          <i
            className="far fa-calendar"
            onClick={() => startDateRef.current?.setOpen(true)}
          ></i>
        </div>
      </div>

      {/* End Date */}
      <div className="col-lg-2 col-md-3 col-6">
        <label className="mob-field-label d-xl-none">To</label>
        <div className="date-picker mb-2">
          <DatePicker
            ref={endDateRef}
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            dateFormat="dd/MM/yyyy"
            className="form-control w-100"
            wrapperClassName="custom-datepicker-wrapper"
            placeholderText="End Date"
            maxDate={maxDate}
            minDate={minDate}
          />
          <i
            className="far fa-calendar"
            onClick={() => endDateRef.current?.setOpen(true)}
          ></i>
        </div>
      </div>

      {/* Report Type */}
      <div className="col-lg-3 col-md-4 col-12">
        <label className="mob-field-label d-xl-none">Type</label>
        <select
          className="form-select mb-2"
          value={selectedReportType}
          onChange={(e) => setSelectedReportType(e.target.value)}
        >
          <option value="account">All</option>
          <option value="account">Deposit/Withdraw Reports</option>
          <option value="game">Sport Report</option>
          <option value="casino">Casino Reports</option>
        </select>
      </div>

      {/* Submit Button */}
      <div className="col-lg-2 col-md-2 col-12 d-grid">
        <button
          type="button"
          className="btn btn-primary btn-block h-38 mob-submit-btn"
          onClick={(e) => {
            e.preventDefault();
            fetchAccountStatement(selectedReportType);
          }}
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
  filteredRecords,
  itemsPerPage,
  setItemsPerPage,
}) => {
  return (
    <div className="row g-2 mt-0.5 justify-content-between align-items-center mob-controls-row">
      {/* Show Entries Dropdown */}
      <div className="col-lg-2 col-auto">
        <div className="d-flex align-items-center gap-2 mb-0">
          <span>Show</span>
          <select
            className="form-select mob-entries-select"
            value={itemsPerPage}
            onChange={(e) => setItemsPerPage(Number(e.target.value))}
          >
            {[10, 25, 50, 100].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          <span>Entries</span>
        </div>
      </div>

      {/* Export icons on mobile (matching reference) */}
      <div className="col-auto d-xl-none">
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

      {/* Search Box (desktop only — mobile uses top search bar) */}
      <div className="col-lg-2 d-none d-xl-block">
        <div className="input-group mb-2">
          <span className="me-2 align-self-center">Search:</span>
          <input
            type="search"
            className="form-control"
            placeholder={`${filteredRecords} records...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default AccountStatement;
