import React, { useEffect, useState } from "react";

const MaintenanceScreen = ({ domainConfig, fetchDomainConfig }) => {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    if (domainConfig?.maintenance_mode && domainConfig?.maintenance_deadline) {
      const deadline = new Date(domainConfig.maintenance_deadline).getTime();

      const interval = setInterval(() => {
        const now = Date.now();
        const diff = deadline - now;

        if (diff <= 0) {
          clearInterval(interval);
          fetchDomainConfig?.();
        } else {
          setTimeLeft(diff);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [domainConfig?.maintenance_mode, domainConfig?.maintenance_deadline]);

  if (!!domainConfig && domainConfig?.maintenance_mode) {
    const formatTime = (ms) => {
      const totalSeconds = Math.floor(ms / 1000);
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      return `${hours}h ${minutes}m ${seconds}s`;
    };

    return (
      <>
        <style>{`
          .maintenance-wrapper {
            min-height: 100vh;
            background: linear-gradient(135deg, #0088cc 0%, #005580 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            font-family: Arial, sans-serif;
          }
          
          .maintenance-container {
            background: white;
            border-radius: 15px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            padding: 50px 40px;
            max-width: 600px;
            width: 100%;
            text-align: center;
          }
          
          .maintenance-icon {
            font-size: 80px;
            margin-bottom: 20px;
            animation: bounce 2s infinite;
          }
          
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          
          .maintenance-title {
            color: #0088cc;
            font-size: 32px;
            font-weight: bold;
            margin-bottom: 15px;
          }
          
          .maintenance-message {
            color: #666;
            font-size: 18px;
            margin-bottom: 30px;
            line-height: 1.6;
          }
          
          .countdown-section {
            background: #f8f9fa;
            border-radius: 10px;
            padding: 25px;
            margin-top: 25px;
          }
          
          .countdown-label {
            color: #888;
            font-size: 14px;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 1px;
          }
          
          .countdown-timer {
            font-size: 48px;
            font-weight: bold;
            color: #0088cc;
            font-family: 'Courier New', monospace;
            margin: 15px 0;
          }
          
          .completion-time {
            color: #666;
            font-size: 14px;
            margin-top: 10px;
          }
          
          .spinner-border {
            width: 3rem;
            height: 3rem;
            border-width: 0.3em;
            margin-top: 20px;
          }
        `}</style>
        <div className="maintenance-wrapper">
          <div className="maintenance-container">
            <div className="maintenance-icon"><img src="/v91/static/maintanance.png" width={200} /></div>

            <h1 className="maintenance-title">Under Maintenance</h1>

            <p className="maintenance-message">
              {domainConfig?.maintenance_message ||
                "We're currently performing scheduled maintenance to improve your experience. We'll be back online shortly!"}
            </p>

            {domainConfig?.maintenance_deadline && timeLeft > 0 && (
              <div className="countdown-section">
                <div className="countdown-label">Time Remaining</div>
                <div className="countdown-timer">{formatTime(timeLeft)}</div>
                <div className="completion-time">
                  Expected completion:{" "}
                  {new Date(
                    domainConfig?.maintenance_deadline
                  ).toLocaleString()}
                </div>
              </div>
            )}

            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </>
    );
  }

  return null;
};

export default MaintenanceScreen;
