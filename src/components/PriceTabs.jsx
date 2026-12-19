"use client";

import React, { useEffect, useState } from "react";
import "./PriceTabs.css";
import { updateButton } from "@/services/dashboard";

const DEFAULT_BUTTONS = [
  { label: "1k", value: 1000 },
  { label: "2k", value: 2000 },
  { label: "5k", value: 5000 },
  { label: "10k", value: 10000 },
  { label: "20k", value: 20000 },
  { label: "25k", value: 25000 },
];

const PriceTabForm = ({ buttons, handelUpdate }) => {
  const initialButtons =
    Array.isArray(buttons) && buttons.length > 0 ? buttons : DEFAULT_BUTTONS;
  const [formData, setFormData] = useState(initialButtons);
  const [isChanged, setIsChanged] = useState(false);

  useEffect(() => {
    const next =
      Array.isArray(buttons) && buttons.length > 0 ? buttons : DEFAULT_BUTTONS;
    setFormData(next);
    setIsChanged(false);
  }, [buttons]);

  const handleChange = (index, field, value) => {
    const updated = [...formData];
    updated[index] = { ...updated[index], [field]: value };
    setFormData(updated);

    const isDifferent =
      JSON.stringify(updated) !== JSON.stringify(initialButtons);
    setIsChanged(isDifferent);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isChanged || !(Array.isArray(buttons) && buttons.length > 0)) {
      handelUpdate(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="price-tab-form">
      <div className="price-tab-table-wrap">
        <table className="price-tab-table">
          <thead>
            <tr>
              <th>Price Label</th>
              <th>Price Value</th>
            </tr>
          </thead>
          <tbody>
            {formData.map((btn, idx) => (
              <tr key={idx}>
                <td>
                  <input
                    type="text"
                    className="price-input price-input-label"
                    value={btn.label ?? ""}
                    onChange={(e) => handleChange(idx, "label", e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    className="price-input price-input-value"
                    value={btn.value ?? ""}
                    onChange={(e) =>
                      handleChange(
                        idx,
                        "value",
                        e.target.value === "" ? 0 : Number(e.target.value)
                      )
                    }
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button type="submit" className="btn price-submit-btn w-100 mt-2">
        Submit
      </button>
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
    <div className="price-tabs-container">
      <ul className="mb-2 d-flex gap-1 price-tab">
        <li className="nav-item">
          <button
            type="button"
            className={`nav-link ${activeTab === "game" ? "active" : ""}`}
            onClick={() => setActiveTab("game")}
          >
            Game Buttons
          </button>
        </li>
        <li className="nav-item">
          <button
            type="button"
            className={`nav-link ${activeTab === "casino" ? "active" : ""}`}
            onClick={() => setActiveTab("casino")}
          >
            Casino Buttons
          </button>
        </li>
      </ul>

      <div className="tab-content">
        {activeTab === "game" ? (
          <PriceTabForm
            buttons={buttonList?.game}
            handelUpdate={handelUpdate}
          />
        ) : (
          <PriceTabForm
            buttons={buttonList?.casino}
            handelUpdate={handelUpdate}
          />
        )}
      </div>
    </div>
  );
};

export default PriceTabs;
