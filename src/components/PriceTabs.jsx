"use client";

import React, { useState } from "react";
import "./PriceTabs.css";
import { updateButton } from "@/services/dashboard";

const PriceTabForm = ({ buttons, handelUpdate }) => {
  const [formData, setFormData] = useState(buttons || []);
  const [isChanged, setIsChanged] = useState(false);

  const handleChange = (index, field, value) => {
    const updated = [...formData];
    updated[index] = { ...updated[index], [field]: value };
    setFormData(updated);

    const isDifferent = JSON.stringify(updated) !== JSON.stringify(buttons);
    setIsChanged(isDifferent);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isChanged) {
      handelUpdate(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row row10 mb-2">
        <div className="mb-1 col-6">
          <label className="form-label m-0 p-0">
            <b>Price Label:</b>
          </label>
        </div>
        <div className="mb-1 col-6">
          <label className="form-label m-0 p-0">
            <b>Price Value:</b>
          </label>
        </div>
      </div>

      {formData?.map((btn, idx) => (
        <div key={idx} className="row row10">
          <div className="mb-3 col-6 position-relative">
            <input
              type="text"
              className="form-control"
              value={btn.label}
              onChange={(e) => handleChange(idx, "label", e.target.value)}
            />
          </div>
          <div className="mb-3 col-6 position-relative">
            <input
              type="number"
              className="form-control"
              value={btn.value}
              onChange={(e) =>
                handleChange(
                  idx,
                  "value",
                  e.target.value === "" ? 0 : Number(e.target.value)
                )
              }
            />
          </div>
        </div>
      ))}

      <div className="row">
        <div className="col-6">
          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={!isChanged}
          >
            Update
          </button>
        </div>
      </div>
    </form>
  );
};

const PriceTabs = ({ buttonList, onClose, fetchButtonList }) => {
  const [activeTab, setActiveTab] = useState("game");
  const handelUpdate = async (updatedData) => {
    try {
      await updateButton(updatedData);
      await fetchButtonList(activeTab);
      onClose();
    } catch (error) {}
  };
  return (
    <>
      <ul className="mb-3 d-flex gap-0 price-tab">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "game" ? "active" : ""}`}
            onClick={() => setActiveTab("game")}
          >
            Game Buttons
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === "casino" ? "active" : ""}`}
            onClick={() => setActiveTab("casino")}
          >
            Casino Buttons
          </button>
        </li>
      </ul>

      <div className="tab-content">
        <div
          className={`tab-pane fade ${
            activeTab === "game" ? "show active" : ""
          }`}
        >
          <PriceTabForm
            buttons={buttonList?.game}
            handelUpdate={handelUpdate}
          />
        </div>
        <div
          className={`tab-pane fade ${
            activeTab === "casino" ? "show active" : ""
          }`}
        >
          <PriceTabForm
            buttons={buttonList?.casino}
            handelUpdate={handelUpdate}
          />
        </div>
      </div>
    </>
  );
};

export default PriceTabs;
