"use client";

import React, { useState } from "react";
import "./live-casino-bets.css";
import CasinoHeader from "@/components/CasinoHeader";
import DatePicker from "react-datepicker";
import CustomPagination from "@/components/CustomPagination";

const LiveCasinoBetsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const dummyData = [
    // {
    //   gameName: "Roulette",
    //   type: "Win",
    //   amount: 500,
    //   total: 1500,
    //   date: "20/08/2025",
    //   roundId: "R12345",
    //   transactionId: "TXN1001",
    // },
    // {
    //   gameName: "Blackjack",
    //   type: "Loss",
    //   amount: 200,
    //   total: 800,
    //   date: "21/08/2025",
    //   roundId: "R12346",
    //   transactionId: "TXN1002",
    // },
    // {
    //   gameName: "Baccarat",
    //   type: "Win",
    //   amount: 1000,
    //   total: 2000,
    //   date: "22/08/2025",
    //   roundId: "R12347",
    //   transactionId: "TXN1003",
    // },
    // {
    //   gameName: "Poker",
    //   type: "Loss",
    //   amount: 300,
    //   total: 700,
    //   date: "23/08/2025",
    //   roundId: "R12348",
    //   transactionId: "TXN1004",
    // },
    // {
    //   gameName: "Andar Bahar",
    //   type: "Win",
    //   amount: 750,
    //   total: 1750,
    //   date: "24/08/2025",
    //   roundId: "R12349",
    //   transactionId: "TXN1005",
    // },
  ];
  const filteredData = dummyData.filter(
    (item) =>
      item.gameName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.date.includes(searchTerm) ||
      item.roundId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.transactionId.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className="report-page">
      <div className="center-container">
        <div className="card">
          <CasinoHeader title="Live Casino Bets" className="card-header report-title-card-header" />
          <div className="card-body">
            <CasinoForm />
            <CasinoControls
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
            <div className="table-responsive mt-2">
              <table className="table table-bordered table-striped">
                <thead>
                  <tr>
                    <th>Game Name</th>
                    <th>Type</th>
                    <th className="text-end">Amount</th>
                    <th className="text-end">Total</th>
                    <th>Date</th>
                    <th>Round Id</th>
                    <th>Transaction Id</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.length > 0 ? (
                    filteredData.map((item, index) => (
                      <tr key={index}>
                        <td>{item.gameName}</td>
                        <td>{item.type}</td>
                        <td className="text-end">{item.amount}</td>
                        <td className="text-end">{item.total}</td>
                        <td>{item.date}</td>
                        <td>{item.roundId}</td>
                        <td>{item.transactionId}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="7" className="text-center">
                        No results found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <CustomPagination />
          </div>
        </div>
      </div>
    </div>
  );
};

const CasinoForm = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  return (
    <form className="row row10">
      {/* Date Picker */}
      <div className="col-lg-2 col-md-3">
        <select className="form-select mb-2" defaultValue="">
          <option value="" disabled>
            Select Report Type
          </option>
          <option value="teen">Settled</option>
          <option value="poker">Un-Settled</option>
        </select>
      </div>
      <div className="col-lg-2 col-md-3">
        <div className="date-picker mb-2">
          <DatePicker
            selected={selectedDate}
            onChange={(date) => setSelectedDate(date)}
            dateFormat="dd/MM/yyyy"
            className="form-control w-100"
            wrapperClassName="custom-datepicker-wrapper"
          />
          <i className="far fa-calendar"></i>
        </div>
      </div>
      {/* Casino Type Select */}
      <div className="col-lg-2 col-md-3">
        <select className="form-select mb-2" name="type">
          <option value="" disabled="">
            Select Casino Type
          </option>
          <option value="ezugi">Ezugi</option>
          <option value="ss">Super Spade</option>
          <option value="qt">Slot 3</option>
          <option value="evo">Evolution</option>
          <option value="cockfight">CockFight</option>
          <option value="ludo">Ludo Classic</option>
          <option value="pop-the-ball">PopTheBall</option>
          <option value="binary">Binary</option>
          <option value="tgs">Slot 2</option>
          <option value="slot">Slot</option>
          <option value="tgslive">VivoGames-LuckyStreak</option>
          <option value="rummy">Rummy</option>
          <option value="ludo-lands">Ludo Lands</option>
          <option value="vivo">vivo gaming</option>
          <option value="snakes-and-ladders">snakes and ladders</option>
          <option value="smart">Smart Soft</option>
          <option value="astar">Astar Game</option>
          <option value="bc">Creedroomz</option>
          <option value="tembo">Tembo</option>
          <option value="lottery">Lottery</option>
          <option value="av">Aviator</option>
          <option value="ds">Dragoon soft</option>
          <option value="bcslot">Pascal Game</option>
          <option value="scratch">Scratch</option>
          <option value="darwin">Darwin</option>
          <option value="pg">Pocket Game</option>
          <option value="bet">Bet Core</option>
          <option value="jilli">Jili</option>
          <option value="win">Win</option>
          <option value="gemini1">Gemini</option>
          <option value="amigo">Amigo</option>
        </select>
      </div>

      {/* Submit Button */}
      <div className="col-lg-2 col-md-2 d-grid">
        <button type="submit" className="btn btn-primary btn-block h-38">
          Submit
        </button>
      </div>
    </form>
  );
};

const CasinoControls = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="row row10 mt-2 justify-content-between">
      {/* Show Entries Dropdown */}
      <div className="col-lg-2 col-6">
        <div className="input-group mb-2">
          <span className="me-2 align-self-center">Show</span>
          <select className="form-select">
            {[10, 20, 30, 40, 50].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
          <span className="ms-2 align-self-center">Entries</span>
        </div>
      </div>

      {/* Search Box */}
      <div className="col-lg-2 col-6">
        <div className="input-group mb-2">
          <span className="me-2 align-self-center">Search:</span>
          <input
            type="search"
            className="form-control"
            placeholder="116 records..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default LiveCasinoBetsPage;
