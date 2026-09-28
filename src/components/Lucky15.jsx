import React from "react";
import "./Lucky15.css";
import CommonTable from "./CommonTable";
import Title from "./Title";
const Lucky15 = () => {
  const Runs1 = [
    {
      "": "0 Runs",
      Back: (
        <div className="back">
          <p className="p-0 m-0">4.37</p>
          <span>25000</span>
        </div>
      ),
      " ": (
        <div className="fancy-min-max text-end" style={{ maxWidth: "100px" }}>
          <span>Min: 50.00</span>
          <br />
          <span>Max: 25K</span>
        </div>
      ),
    },
    {
      "": "4 Runs",
      Back: (
        <div className="back">
          <p className="p-0 m-0">8.74</p>
          <span>25000</span>
        </div>
      ),
      " ": (
        <div className="fancy-min-max text-end" style={{ maxWidth: "100px" }}>
          <span>Min: 50.00</span>
          <br />
          <span>Max: 25K</span>
        </div>
      ),
    },
  ];
  const Runs2 = [
    {
      "": "1 Run",
      Back: (
        <div className="back">
          <p className="p-0 m-0">2.91</p>
          <span>25000</span>
        </div>
      ),
      " ": (
        <div className="fancy-min-max text-end" style={{ maxWidth: "100px" }}>
          <span>Min: 50.00</span>
          <br />
          <span>Max: 25K</span>
        </div>
      ),
    },
    {
      "": "6 Runs",
      Back: (
        <div className="back">
          <p className="p-0 m-0">-</p>
          <span>-</span>
        </div>
      ),
      " ": (
        <div className="fancy-min-max text-end" style={{ maxWidth: "100px" }}>
          <span>Min: 50.00</span>
          <br />
          <span>Max: 25K</span>
        </div>
      ),
    },
  ];
  const Runs3 = [
    {
      "": "2 Runs",
      Back: (
        <div className="back">
          <p className="p-0 m-0">4.37</p>
          <span>25000</span>
        </div>
      ),
      " ": (
        <div className="fancy-min-max text-end" style={{ maxWidth: "100px" }}>
          <span>Min: 50.00</span>
          <br />
          <span>Max: 25K</span>
        </div>
      ),
    },
    {
      "": "Wicket",
      Back: (
        <div className="back">
          <p className="p-0 m-0">8.74</p>
          <span>25000</span>
        </div>
      ),
      " ": (
        <div className="fancy-min-max text-end" style={{ maxWidth: "100px" }}>
          <span>Min: 50.00</span>
          <br />
          <span>Max: 25K</span>
        </div>
      ),
    },
  ];
  return (
    <div className="Tie-table">
      <Title label="Runs?" />
      <div className="row">
        <div className="col-4">
          <CommonTable columns={["", "Back", " "]} rows={Runs1} />
        </div>
        <div className="col-4">
          <CommonTable columns={["", "Back", " "]} rows={Runs2} />
        </div>
        <div className="col-4">
          <CommonTable columns={["", "Back", " "]} rows={Runs3} />
        </div>
      </div>
    </div>
  );
};

export default Lucky15;
