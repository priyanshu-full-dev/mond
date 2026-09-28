"use client";

import React, { useState, useEffect } from "react";
import "./casinoResults.css";
import CasinoHeader from "@/components/CasinoHeader";
import DatePicker from "react-datepicker";
import CustomPagination from "@/components/CustomPagination";
import { getWithdrawStatement } from "@/services/layout";
import { formatBalance } from "@/libs/utils";
import moment from "moment";
import { useNavigate } from "react-router-dom";
import { useDomainConfig } from "@/Context/DomainProvider";
import { useUser } from "@/Context/UserProvider";

const WithdrawStatement = () => {
  const now = new Date();
  const { setIsLoading } = useUser();
  const [searchTerm, setSearchTerm] = useState("");
  const [data, setData] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [startDate, setStartDate] = useState(
    new Date(now.getFullYear(), now.getMonth(), 1)
  );
  const [endDate, setEndDate] = useState(now);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const totalPages = Math.ceil(total / limit);


  const config = useDomainConfig();
  const navigate = useNavigate();

  useEffect(() => {
    if (!!config && !config?.online_deposit_withdrawal) {
      navigate("/", { replace: true });
    }
  }, [config, navigate]);
  const fetchWithdrawals = async () => {
    setIsLoading(true);
    try {
      const params = {
        startDate,
        endDate,
        status: statusFilter,
        search: searchTerm,
        page,
        limit,
      };
      const res = await getWithdrawStatement(params);
      setData(res?.transactions || []);
      setTotal(res?.total || 0);
    } catch (err) {
      console.error("Error fetching withdrawals:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const debounce = setTimeout(() => {
      fetchWithdrawals();
    }, 400);
    return () => clearTimeout(debounce);
  }, [searchTerm, page, limit]);

  return (
    <div className="report-page">
      <div className="center-container">
        <div className="card">
          <CasinoHeader
            title="Withdraw Statement"
            className="card-header report-title-card-header"
          />
          <div className="card-body">
            <CasinoForm
              startDate={startDate}
              setStartDate={setStartDate}
              endDate={endDate}
              setEndDate={setEndDate}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              onSubmit={fetchWithdrawals}
            />

            <CasinoControls
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              limit={limit}
              setLimit={setLimit}
            />

            <CasinoTable data={data} />

            <CustomPagination
              totalPages={totalPages}
              currentPage={page}
              onPageChange={setPage}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const CasinoForm = ({
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  statusFilter,
  setStatusFilter,
  onSubmit,
}) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <form className="row row10" onSubmit={handleSubmit}>
      <div className="col-lg-2 col-md-3">
        <div className="date-picker mb-2">
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            dateFormat="dd/MM/yyyy"
            className="form-control w-100"
            wrapperClassName="custom-datepicker-wrapper"
          />
          <i className="far fa-calendar"></i>
        </div>
      </div>

      <div className="col-lg-2 col-md-3">
        <div className="date-picker mb-2">
          <DatePicker
            selected={endDate}
            onChange={(date) => setEndDate(date)}
            dateFormat="dd/MM/yyyy"
            className="form-control w-100"
            wrapperClassName="custom-datepicker-wrapper"
          />
          <i className="far fa-calendar"></i>
        </div>
      </div>

      <div className="col-lg-2 col-md-3">
        <select
          className="form-select mb-2"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="in-process">In-Process</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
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

const CasinoControls = ({ searchTerm, setSearchTerm, limit, setLimit }) => {
  return (
    <div className="row row10 mt-2 justify-content-between">
      <div className="col-lg-2 col-6">
        <div className="input-group mb-2">
          <span className="me-2 align-self-center">Show</span>
          <select
            className="form-select"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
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
        <div className="input-group mb-2">
          <span className="me-2 align-self-center">Search:</span>
          <input
            type="search"
            className="form-control"
            placeholder="Search withdrawals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

const CasinoTable = ({ data }) => {
  return (
    <div className="table-responsive mt-2">
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Withdraw Name</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Date</th>
            <th>Remark</th>
          </tr>
        </thead>
        <tbody>
          {data && data.length > 0 ? (
            data.map((item, index) => (
              <tr key={index}>
                <td>{item?.methodId?.title ?? item?.methodId?.upiId ?? item?.methodId?.bankName}</td>
                <td>₹{formatBalance(Math.abs(item.amount || 0))}</td>
                <td>{item.status}</td>
                <td>{moment(item?.createdAt).format("DD/MM/YYYY HH:mm:ss")}</td>
                <td>{item.remarks}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default WithdrawStatement;
