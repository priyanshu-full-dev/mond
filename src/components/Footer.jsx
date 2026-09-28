import React from "react";
import "./footer.css";
import { Link } from "react-router-dom";
import { getWhatsAppNumber } from "@/libs/utils";
import { useDomainConfig } from "@/Context/DomainProvider";

const Footer = () => {
  const config = useDomainConfig();
  return (
    <>
      <section className="footer">
        <div className="footer-top">
          {/* Footer Links */}
          <div className="footer-links">
            <nav className="navbar navbar-expand-sm">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link to="/" target="_blank" className="nav-link">
                    Terms and Conditions
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/" target="_blank" className="nav-link">
                    Responsible Gaming
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Support Details */}
          {config?.socialLinks?.whatsapp?.length > 0 && (
            <div className="support-detail">
              <h2>24X7 Support</h2>
              <p>{getWhatsAppNumber(config?.socialLinks?.whatsapp)}</p>
            </div>
          )}

          {/* Social Icons */}
          <div className="social-icons-box">
            {config?.socialLinks &&
              Object?.keys(config?.socialLinks) &&
              Object?.keys(config?.socialLinks)
                ?.filter((item) => config?.socialLinks?.[item]?.length > 0)
                ?.map((item, index) => {
                  return (
                    <div key={index} className="social-icon">
                      <a
                        href={config?.socialLinks?.[item]}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src={`/v91/static/front/img/social-icons/${item}.png`}
                          alt={item}
                          width={30}
                          height={30}
                        />
                      </a>
                    </div>
                  );
                })}
          </div>
        </div>
      </section>
      <div className="footer-bottom">
        {/* Secure Logo */}
        <div className="secure-logo d-flex align-items-center">
          <div>
            <img src="/ssl.png" alt="SSL Secure" width={50} height={30} />
          </div>
          <div className="ml-2">
            <b>100% SAFE</b>
            <div>Protected connection and encrypted data.</div>
          </div>
        </div>

        {/* Certification Logos */}
        <div className="d-inline-block ml-3">
          <Link to="/">
            <img
              src="/v91/static/front/img/18plus.png"
              alt="18+"
              width={40}
              height={40}
            />
          </Link>
          <Link to="/" target="_blank">
            <img
              src="/v91/static/front/img/gamecare.png"
              alt="GamCare"
              width={80}
              height={40}
            />
          </Link>
          <Link to="/" target="_blank">
            <img
              src="/v91/static/front/img/gt.png"
              alt="Gambling Therapy"
              width={80}
              height={40}
            />
          </Link>
        </div>
      </div>
      <div className="footer-text">
        <p className="text-center p-0 m-0">
          © Copyright 2026. All Rights Reserved.
        </p>
      </div>
    </>
  );
};

export default Footer;
