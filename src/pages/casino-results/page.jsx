"use client";

import React, { useMemo, useEffect, useState, useRef } from "react";
import "./casinoResults.css";
import CasinoHeader from "@/components/CasinoHeader";
import DatePicker from "react-datepicker";
import CustomPagination from "@/components/CustomPagination";
import {
  getGameWiseCasinoResults,
  lastCasinoResultRequest,
} from "@/services/layout";
import moment from "moment";
import {
  getCasinoDataList,
  getCasinoPlaceBet,
  // getPlaceBet,
} from "@/services/dashboard";
import { useLocation } from "react-router-dom";
import CasinoBottomResult from "@/components/CasinoBottomResult";
import { getLocalStorage } from "@/libs/utils";
import { useUser } from "@/Context/UserProvider";

const CasinoResultsPage = () => {
  const { search } = useLocation();
  const { isLoading, setIsLoading } = useUser()
  const searchParams = new URLSearchParams(search);
  const type = searchParams.get("type");
  const [searchTerm, setSearchTerm] = useState("");
  const [resultsData, setResultData] = useState([]);
  const [selectCasino, setSelectCasino] = useState(type);
  const [entriesPerPage, setEntriesPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [casinoData, setCasinoData] = useState([]);
  const [showBottomResult, setShowBottomResult] = useState({
    isShow: false,
    record: null,
  });
  const filteredData = useMemo(() => {
    const term = (searchTerm || "").trim().toLowerCase();
    if (!term) return resultsData || [];
    return (resultsData || []).filter((item) => {
      const midStr = String(item?.mid ?? "").toLowerCase();
      const natStr = String(item?.nat ?? "").toLowerCase();
      return midStr.includes(term) || natStr.includes(term);
    });
  }, [resultsData, searchTerm]);

  const totalRecords = filteredData.length;
  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(totalRecords / entriesPerPage)),
    [totalRecords, entriesPerPage]
  );

  const fetchCasinoResults = async (selectedDate) => {
    try {
      setIsLoading(true);
      const response = await getGameWiseCasinoResults({
        dateFrom: moment(selectedDate).toISOString(),
        type: selectCasino,
      });
      setCurrentPage(1);
      setEntriesPerPage(10);
      setSearchTerm("");
      setResultData(Array.isArray(response) ? response : response?.data ?? []);
      setIsLoading(false);
    } catch (error) {
      setResultData([]);
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (type) {
      fetchCasinoResults();
    }
  }, [type]);
  useEffect(() => {
    setCurrentPage((p) => Math.min(p, totalPages));
  }, [totalPages]);

  const pageData = useMemo(() => {
    const start = (currentPage - 1) * entriesPerPage;
    return filteredData.slice(start, start + entriesPerPage);
  }, [filteredData, currentPage, entriesPerPage]);
  const fetchCasinoData = async () => {
    try {
      const data = getLocalStorage();
      const user = data?.user;
      const param = {
        gmid: 35,
        ismob: 1,
      };
      if (user?.parent) {
        param.parent = user.parent;
      }
      const casino = await getCasinoDataList(param);
      setCasinoData(casino?.t1);
    } catch (error) {
      console.error("Error fetching casino data:", error);
    }
  };
  const openResultDialog = async (item) => {
    try {
      const response = await lastCasinoResultRequest({
        gmid: 0,
        mid: item?.mid,
        gtype: selectCasino,
        dtype: "cs",
      });

      let bookBet = null;
      try {
        bookBet = await getCasinoPlaceBet(item?.mid, selectCasino, false, false);
      } catch {
        bookBet = null;
      }
      const totalProfit = bookBet?.bets?.reduce(
        (sum, bet) => sum + (bet.profit || 0),
        0
      );

      if (response?.t1?.rid) {
        setShowBottomResult({
          isShow: true,
          record: response,
          bets: bookBet?.bets,
          profit: totalProfit,
        });
      }
    } catch (error) {
      console.log(error, "error");
    }
  };
  useEffect(() => {
    fetchCasinoData();
  }, []);
  return (
    <div className="report-page">
      <div className="center-container">
        <div className="card">
          <CasinoHeader
            title="Casino Results"
            className="card-header report-title-card-header"
          />
          <div className="card-body">
            <CasinoForm
              casinoData={casinoData}
              selectCasino={selectCasino}
              setSelectCasino={setSelectCasino}
              fetchCasinoResults={fetchCasinoResults}
              isLoading={isLoading}
            />

            <CasinoControls
              searchTerm={searchTerm}
              setSearchTerm={(v) => {
                setSearchTerm(v);
                setCurrentPage(1);
              }}
              dataCount={resultsData?.length ?? 0}
              entriesPerPage={entriesPerPage}
              setEntriesPerPage={(n) => {
                setEntriesPerPage(n);
                setCurrentPage(1);
              }}
            />

            <CasinoTable data={pageData} openResultDialog={openResultDialog} />

            <div className="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mt-2">
              <small className="text-muted">
                {totalRecords === 0
                  ? "Showing 0 to 0 of 0 entries"
                  : `Showing ${
                      (currentPage - 1) * entriesPerPage + 1
                    } to ${Math.min(
                      currentPage * entriesPerPage,
                      totalRecords
                    )} of ${totalRecords} entries`}
              </small>

              <CustomPagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </div>
            {showBottomResult?.isShow && (
              <CasinoBottomResult
                show={showBottomResult?.isShow}
                record={showBottomResult?.record}
                onHide={() =>
                  setShowBottomResult({ isShow: false, record: null })
                }
                gameEtId={selectCasino}
                bets={showBottomResult?.bets}
                profit={showBottomResult?.profit}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const CasinoForm = ({
  casinoData,
  selectCasino,
  setSelectCasino,
  fetchCasinoResults,
  isLoading,
}) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const datePickerRef = useRef(null);

  const handleIconClick = () => {
    if (datePickerRef.current) {
      datePickerRef.current.setFocus();
    }
  };

  return (
    <form className="row row10">
      <div className="col-lg-2 col-md-3">
        <div className="date-picker mb-2 ">
          <DatePicker
            ref={datePickerRef}
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            dateFormat="dd/MM/yyyy"
            className="form-control w-100"
            wrapperClassName="custom-datepicker-wrapper"
            maxDate={new Date()}
          />
          <i className="far fa-calendar" onClick={handleIconClick}></i>
        </div>
      </div>

      <div className="col-lg-2 col-md-3">
        <select
          className="form-select mb-2 "
          name="type"
          value={selectCasino}
          onChange={(event) => {
            setSelectCasino(event?.target?.value);
          }}
        >
          <option value="" disabled="">
            Select Casino Type
          </option>
          {casinoData?.map((item, index) => (
            <option key={index} value={item?.gmid}>
              {item?.gname}
            </option>
          ))}
        </select>
      </div>

      <div className="col-lg-2 col-md-2 d-grid">
        <button
          type="button"
          className="btn btn-primary btn-block h-38"
          onClick={async () => fetchCasinoResults(selectedDate)}
          disabled={isLoading}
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
  dataCount,
  entriesPerPage,
  setEntriesPerPage,
}) => {
  return (
    <div className="row row10 mt-2  justify-content-between">
      <div className="col-lg-2 col-6">
        <div className="input-group mb-2">
          <span className="me-2 align-self-center">Show</span>
          <select
            className="form-select"
            value={entriesPerPage}
            onChange={(e) => setEntriesPerPage(Number(e.target.value))}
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
            placeholder={`${dataCount} records...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

const CasinoTable = ({ data, openResultDialog }) => {
  return (
    <div className="table-responsive mt-2 ">
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th className="round-id">Round ID</th>
            <th>Winner</th>
          </tr>
        </thead>
        <tbody>
          {data?.length > 0 ? (
            data.map((item, index) => (
              <tr
                key={item?.rid ?? item?.mid ?? index}
                className="cursor-pointer"
                onClick={() => openResultDialog(item)}
              >
                <td className="round-id">{item?.mid}</td>
                <td>{item?.nat}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={2} className="text-center">
                No results found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
export default CasinoResultsPage;
