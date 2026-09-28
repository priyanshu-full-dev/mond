"use client";

import React from "react";
import "./CustomPagination.css";

const CustomPagination = ({ currentPage, totalPages, onPageChange }) => {
  const handleGoToPage = (e) => {
    const page = Number(e.target.value);
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  return (
    <div className="custom-pagination d-flex align-items-center flex-wrap">
      <button
        className={currentPage === 1 ? "disabled" : ""}
        onClick={() => onPageChange(1)}
        disabled={currentPage === 1}
      >
        First
      </button>

      <button
        className={currentPage === 1 ? "disabled" : ""}
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      <button
        className={currentPage === totalPages ? "disabled" : ""}
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>

      <button
        className={currentPage === totalPages ? "disabled" : ""}
        onClick={() => onPageChange(totalPages)}
        disabled={currentPage === totalPages}
      >
        Last
      </button>

      <div className="d-flex align-items-center gap-2 ms-2 pe-0">
        <span className="me-2">
          Page <b>{currentPage}</b> of <b>{totalPages}</b>
        </span>
        <span className="me-2">| Go to Page</span>
        <input
          type="number"
          className="form-control"
          style={{ width: "70px" }}
          min="1"
          max={totalPages}
          value={currentPage}
          onChange={handleGoToPage}
        />
      </div>
    </div>
  );
};

export default CustomPagination;
