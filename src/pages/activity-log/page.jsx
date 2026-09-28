"use client";
import React, { useState, useEffect, useRef } from "react";
import "./activity-log.css";
import CasinoHeader from "@/components/CasinoHeader";
import DatePicker from "react-datepicker";
import CustomPagination from "@/components/CustomPagination";
import moment from "moment";
import { getUserLogs } from "@/services/layout";

const ActivityLog = () => {
  const [logs, setLogs] = useState([]);
  const [totalLogs, setTotalLogs] = useState(0);

  const [fromDate, setFromDate] = useState(
    moment().subtract(7, "days").startOf("day").toDate(),
  );
  const [toDate, setToDate] = useState(moment().toDate());
  const [logType, setLogType] = useState("login");
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const debounceTimeout = useRef(null);
  const totalPages = Math.ceil(totalLogs / entriesPerPage);

  const fetchLogs = async (page = 1) => {
    try {
      const params = {
        search: debouncedSearch,
        type: logType,
        fromDate: fromDate ? fromDate.toISOString() : undefined,
        toDate: toDate ? toDate.toISOString() : undefined,
        page,
        limit: entriesPerPage,
      };

      const data = await getUserLogs(params);
      setLogs(data?.data || []);
      setTotalLogs(data?.total || 0);
      setCurrentPage(page);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (debounceTimeout.current) clearTimeout(debounceTimeout.current);
    debounceTimeout.current = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(debounceTimeout.current);
  }, [searchTerm]);

  useEffect(() => {
    fetchLogs(1);
  }, [debouncedSearch, entriesPerPage]);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchLogs(1);
  };

  return (
    <div className="report-page">
      <div className="center-container">
        <div className="card">
          <CasinoHeader
            title="Activity Log"
            className="card-header report-title-card-header"
          />
          <div className="card-body ">
            <CasinoForm
              fromDate={fromDate}
              toDate={toDate}
              setFromDate={setFromDate}
              setToDate={setToDate}
              logType={logType}
              setLogType={setLogType}
              handleSubmit={handleSubmit}
            />

            <CasinoControls
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              entriesPerPage={entriesPerPage}
              setEntriesPerPage={setEntriesPerPage}
              fetchLogs={fetchLogs}
            />

            <div className="table-responsive mt-2">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>Username</th>
                    <th>Date</th>
                    <th>IP Address</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.length > 0 ? (
                    logs.map((item, index) => (
                      <tr key={index}>
                        <td>{item.username}</td>
                        <td>
                          {moment(item?.createdAt).format(
                            "DD/MM/YYYY HH:mm:ss",
                          )}
                        </td>
                        <td>{item.ip}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="3" className="text-center">
                        No results found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <CustomPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={fetchLogs}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const CasinoForm = ({
  fromDate,
  toDate,
  setFromDate,
  setToDate,
  logType,
  setLogType,
  handleSubmit,
}) => {
  const fromDateRef = useRef(null);
  const toDateRef = useRef(null);

  return (
    <form className="row row10" onSubmit={handleSubmit}>
      <div className="col-lg-2 col-md-3">
        <div className="date-picker mb-2">
          <DatePicker
            ref={fromDateRef}
            selected={fromDate}
            onChange={(date) => setFromDate(date)}
            dateFormat="dd/MM/yyyy"
            className="form-control w-100"
            placeholderText="From Date"
            wrapperClassName="custom-datepicker-wrapper"
          />
          <i
            className="far fa-calendar"
            onClick={() => fromDateRef.current?.setOpen(true)}
          ></i>
        </div>
      </div>
      <div className="col-lg-2 col-md-3">
        <div className="date-picker mb-2">
          <DatePicker
            ref={toDateRef}
            selected={toDate}
            onChange={(date) => setToDate(date)}
            dateFormat="dd/MM/yyyy"
            className="form-control w-100"
            placeholderText="To Date"
            wrapperClassName="custom-datepicker-wrapper"
          />
          <i
            className="far fa-calendar"
            onClick={() => toDateRef.current?.setOpen(true)}
          ></i>
        </div>
      </div>
      <div className="col-lg-2 col-md-3">
        <select
          className="form-select mb-2"
          value={logType}
          onChange={(e) => setLogType(e.target.value)}
        >
          <option value="">Select Log Type</option>
          <option value="login">Login</option>
          <option value="change_password">Change Password</option>
        </select>
      </div>

      <div className="col-lg-2 col-md-2 d-grid">
        <button type="submit" className="btn btn-primary btn-block h-38">
          Submit
        </button>
      </div>
    </form>
  );
};

const CasinoControls = ({
  searchTerm,
  setSearchTerm,
  entriesPerPage,
  setEntriesPerPage,
  fetchLogs,
}) => (
  <div className="row row10 mt-2  justify-content-between">
    <div className="col-lg-2 col-6">
      <div className="input-group mb-2 ">
        <span className="me-2 align-self-center">Show</span>
        <select
          className="form-select"
          value={entriesPerPage}
          onChange={(e) => {
            setEntriesPerPage(Number(e.target.value));
            fetchLogs(1);
          }}
        >
          {[10, 20, 30, 40, 50].map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
        <span className="ms-2 align-self-center">Entries</span>
      </div>
    </div>

    <div className="col-lg-2 col-6">
      <div className="input-group mb-2 ">
        <span className="me-2 align-self-center">Search:</span>
        <input
          type="search"
          className="form-control"
          placeholder="Search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  </div>
);

export default ActivityLog;
