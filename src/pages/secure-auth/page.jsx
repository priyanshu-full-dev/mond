"use client";
import React, { useState } from "react";
import "./secure-auth.css";
import CasinoHeader from "@/components/CasinoHeader";
// import { FaAndroid } from "react-icons/fa";

const SecureAuthPage = () => {
  const [activeTab, setActiveTab] = useState("telegram");
  const [password, setPassword] = useState("");
  return (
    <div className="report-page">
      <div className="center-container">
        <div className="card">
          <CasinoHeader
            title="Secure Auth Verification"
            className="card-header report-title-card-header"
          />
          <div className="card-body">
            <div className="container-fluid mt-3 secure-auth">
              <div className="row justify-content-center">
                <div className="col-md-6 text-center">
                  {/* Status */}
                  <div>
                    <span>Secure Auth Verification Status:</span>
                    <b className="bg-danger p-2 text-white ms-3">Disabled</b>
                  </div>

                  <div className="mt-1">
                    Please select below option to enable secure auth
                    verification
                  </div>

                  {/* Tabs */}
                  <div className="nav nav-tabs" role="tablist">
                    <div className="nav-item">
                      <button
                        role="tab"
                        className={`nav-link ${
                          activeTab === "mobile" ? "active" : ""
                        }`}
                        onClick={() => setActiveTab("mobile")}
                      >
                        Enable Using Mobile
                      </button>
                    </div>
                    <div className="nav-item">
                      <button
                        role="tab"
                        className={`nav-link ${
                          activeTab === "telegram" ? "active" : ""
                        }`}
                        onClick={() => setActiveTab("telegram")}
                      >
                        Enable Using Telegram
                      </button>
                    </div>
                  </div>

                  {/* Tab Content */}
                  <div className="tab-content">
                    {/* Mobile Tab */}
                    {activeTab === "mobile" && (
                      <div
                        role="tabpanel"
                        id="secure-auth-tabs-tabpane-1"
                        aria-labelledby="secure-auth-tabs-tab-1"
                        className="fade tab-pane active show"
                      >
                        <div>
                          Please enter below auth code in your 'Secure Auth
                          Verification App'.
                        </div>
                        <div className="verification-code mt-1">497678</div>
                        <div className="mt-1">
                          <b>
                            If you haven't downloaded,
                            <br />
                            please download 'Secure Auth Verification App' from
                            below link.
                          </b>
                        </div>
                        <div className="mt-1">
                          Using this app you will receive auth code during login
                          authentication
                        </div>
                      </div>
                    )}

                    {/* Telegram Tab */}
                    {activeTab === "telegram" && (
                      <div
                        role="tabpanel"
                        id="secure-auth-tabs-tabpane-2"
                        aria-labelledby="secure-auth-tabs-tab-2"
                        className="fade tab-pane active show"
                      >
                        <div className="mt-2">
                          Please enter your login password to continue
                        </div>
                        <div className="login-password mt-1 d-flex">
                          <input
                            type="password"
                            className="form-control"
                            placeholder="Enter your login password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                          />
                          <button
                            className="btn btn-success ms-2"
                            disabled={!password}
                            onClick={() => alert("Connection ID generated!")}
                          >
                            Get Connection ID
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecureAuthPage;
