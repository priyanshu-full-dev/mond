
import React, { useState } from "react";
import "./bonus.css";
import CasinoHeader from "@/components/CasinoHeader";
import CommonModal from "@/components/CommonModal";

const Bonus = () => {
  const [showTerms, setShowTerms] = useState(false);
  const transactions = [
    { date: "2025-08-20", tranNo: "TXN10001", amount: 1000 },
    { date: "2025-08-21", tranNo: "TXN10002", amount: 2000 },
    { date: "2025-08-22", tranNo: "TXN10003", amount: 5000 },
    { date: "2025-08-23", tranNo: "TXN10004", amount: 3000 },
  ];

  const coupons = [
    {
      name: "ALL GAMES SPECIAL 10%",
      couponAmount: 100,
      depoAmount: 1000,
      tranNo: "TXN10001",
      status: "Active",
      givenDate: "2025-08-20",
      expireDate: "2025-09-20",
    },
    {
      name: "ALL GAMES SPECIAL 20%",
      couponAmount: 200,
      depoAmount: 1000,
      tranNo: "TXN10002",
      status: "Active",
      givenDate: "2025-08-21",
      expireDate: "2025-09-21",
    },
    {
      name: "ALL GAMES SPECIAL 30%",
      couponAmount: 300,
      depoAmount: 1000,
      tranNo: "TXN10003",
      status: "Pending",
      givenDate: "2025-08-22",
      expireDate: "2025-09-22",
    },
    {
      name: "BOOKMAKER & FANCY SPECIAL 10%",
      couponAmount: 100,
      depoAmount: 1000,
      tranNo: "TXN10004",
      status: "Active",
      givenDate: "2025-08-23",
      expireDate: "2025-09-23",
    },
    {
      name: "BOOKMAKER & FANCY SPECIAL 15%",
      couponAmount: 150,
      depoAmount: 1000,
      tranNo: "TXN10005",
      status: "Expired",
      givenDate: "2025-07-15",
      expireDate: "2025-08-15",
    },
    {
      name: "BOOKMAKER & FANCY SPECIAL 25%",
      couponAmount: 250,
      depoAmount: 1000,
      tranNo: "TXN10006",
      status: "Active",
      givenDate: "2025-08-10",
      expireDate: "2025-09-10",
    },
    {
      name: "CASINO SPECIAL 7%",
      couponAmount: 70,
      depoAmount: 1000,
      tranNo: "TXN10007",
      status: "Active",
      givenDate: "2025-08-05",
      expireDate: "2025-09-05",
    },
    {
      name: "CASINO SPECIAL 12%",
      couponAmount: 120,
      depoAmount: 1000,
      tranNo: "TXN10008",
      status: "Pending",
      givenDate: "2025-08-12",
      expireDate: "2025-09-12",
    },
    {
      name: "CASINO SPECIAL 15%",
      couponAmount: 150,
      depoAmount: 1000,
      tranNo: "TXN10009",
      status: "Active",
      givenDate: "2025-08-18",
      expireDate: "2025-09-18",
    },
    {
      name: "ALL GAMES SPECIAL 50%",
      couponAmount: 500,
      depoAmount: 1000,
      tranNo: "TXN10010",
      status: "Active",
      givenDate: "2025-08-25",
      expireDate: "2025-09-25",
    },
  ];
  return (
    <div className="report-page">
      <div className="center-container">
        <div className="card">
          <CasinoHeader
            title="Bonus"
            className="card-header"
            terms={true}
            showTerms={() => setShowTerms(true)}
          />
          <div className="card-body">
            <div className="coupon">
              <div className="row row5">
                {/* Left Section */}
                <div className="col-md-3">
                  <div className="coupon-list">
                    <div className="table-responsive">
                      <table className="table">
                        <thead>
                          <tr>
                            <th className="coupon-date">Date</th>
                            <th className="coupon-amount text-end">Tran. No</th>
                            <th className="coupon-amount text-end">Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          {transactions.length > 0 ? (
                            transactions.map((t, i) => (
                              <tr key={i}>
                                <td>{t.date}</td>
                                <td className="text-end">{t.tranNo}</td>
                                <td className="text-end">{t.amount}</td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td className="text-center" colSpan={3}>
                                No record found!
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Right Section */}
                <div className="col-md-9">
                  <div className="coupon-banners"></div>
                </div>
              </div>

              {/* Coupon Table */}
              <div className="mt-3">
                <div className="table-responsive">
                  <table className="table coupon-table">
                    <thead>
                      <tr>
                        <th className="coupon-name">Coupon Name</th>
                        <th className="coupon-amount text-end">
                          Coupon Amount
                        </th>
                        <th className="coupon-amount text-end">Depo Amount</th>
                        <th className="coupon-amount text-end">Tran. No</th>
                        <th></th>
                        <th className="coupon-status">Status</th>
                        <th className="coupon-date">Given Date</th>
                        <th className="coupon-date">Expire Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {coupons.length > 0 ? (
                        coupons.map((c, i) => (
                          <tr key={i}>
                            <td>{c.name}</td>
                            <td className="text-end">{c.couponAmount}</td>
                            <td className="text-end">{c.depoAmount}</td>
                            <td className="text-end">{c.tranNo}</td>
                            <td></td>
                            <td>{c.status}</td>
                            <td>{c.givenDate}</td>
                            <td>{c.expireDate}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td className="text-center" colSpan={8}>
                            No record found!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CommonModal
        show={showTerms}
        className="rules-model"
        onHide={() => setShowTerms(false)}
        title="Terms and Conditions"
        size="lg"
      >
        <h2 className="text-center">
          <b>JSK1 BONUS RULS</b>
        </h2>{" "}
        <ul className="pl-4 mt-3">
          {" "}
          <li>
            <b>ALL GAMES SPECIAL 10%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 10% Bonus, User have to complete the
            Turnover of 40x times of the Deposited Amount to get 100/- Bonus.
            Turnover count in All Games.
          </li>
          <br />{" "}
          <li>
            <b>ALL GAMES SPECIAL 20%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 20% Bonus, User have to complete the
            Turnover of 60x times of the Deposited Amount to get 200/- Bonus.
            Turnover count in All Games.
          </li>
          <br />{" "}
          <li>
            <b>ALL GAMES SPECIAL 30%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 30% Bonus, User have to complete the
            Turnover of 50x times of the Deposited Amount to get 300/- Bonus.
            Turnover count in All Games.
          </li>
          <br />{" "}
          <li>
            <b>BOOKMAKER &amp; FANCY SPECIAL 10%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 10% Bonus, User have to complete the
            Turnover of 20x times of the Deposited Amount to get 100/- Bonus.
            Turnover count in All Bookmaker and Fancy Games.
          </li>
          <br />{" "}
          <li>
            <b>BOOKMAKER &amp; FANCY SPECIAL 15%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 15% Bonus, User have to complete the
            Turnover of 25x times of the Deposited Amount to get 150/-
            Bonus.Turnover count in All Bookmaker and Fancy Games.
          </li>
          <br />{" "}
          <li>
            <b>BOOKMAKER &amp; FANCY SPECIAL 25%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 25% Bonus, User have to complete the
            Turnover of 35x times of the Deposited Amount to get 250/- Bonus.
            Turnover count in All Bookmaker and Fancy Games.
          </li>
          <br />{" "}
          <li>
            <b>CASINO SPECIAL 7%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 7% Bonus, User have to complete the Turnover
            of 14x times of the Deposited Amount to get 70/- Bonus. Turnover
            count in Casino Games.
          </li>
          <br />{" "}
          <li>
            <b>CASINO SPECIAL 12%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 12% Bonus, User have to complete the
            Turnover of 21x times of the Deposited Amount to get 120/-
            Bonus.Turnover count in Casino Games.
          </li>
          <br />{" "}
          <li>
            <b>CASINO SPECIAL 15%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 15% Bonus, User have to complete the
            Turnover of 23x times of the Deposited Amount to get 150/- Bonus.
            Turnover count in Casino Games.
          </li>
          <br />{" "}
          <li>
            <b>ALL GAMES SPECIAL 50%</b>
            <br /> The Bonus Will Be Added to User wallet once the User
            Completed the Required Turnover. i.e., If the Deposited Amount is
            1000 And User Activated 50% Bonus, User have to complete the
            Turnover of 175x times of the Deposited Amount to get 500/- Bonus.
            Turnover count in All Games.
          </li>{" "}
        </ul>
      </CommonModal>
    </div>
  );
};

export default Bonus;
