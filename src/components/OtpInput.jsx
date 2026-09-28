import React, { useEffect, useRef, useState } from "react";

const OtpInput = ({ length = 6, onComplete, isReset }) => {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputRefs = useRef([]);

  const handleChange = (value, index) => {
    // Only last digit
    const newValue = value.slice(-1);
    const newOtp = [...otp];
    newOtp[index] = newValue;
    setOtp(newOtp);

    // Move focus to next field if value entered
    if (newValue && index < length - 1) {
      inputRefs.current[index + 1].focus();
    }

    // Trigger complete callback if all filled
    if (newOtp.every((val) => val !== "")) {
      onComplete && onComplete(newOtp.join(""));
    }
  };
  const reset = () => {
    setOtp(Array(length).fill(""));
  };

  useEffect(() => {
    if (isReset) {
      reset();
    }
  }, [isReset]);
  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      if (otp[index] === "") {
        // Move to previous input if empty
        if (index > 0) {
          inputRefs.current[index - 1].focus();
        }
      } else {
        // Clear current input
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData
      .getData("text")
      .trim()
      .slice(0, length)
      .split("");
    const newOtp = [...otp];

    pasteData.forEach((char, i) => {
      newOtp[i] = char;
      if (inputRefs.current[i]) {
        inputRefs.current[i].value = char;
      }
    });

    setOtp(newOtp);
    if (pasteData.length === length) {
      onComplete && onComplete(pasteData.join(""));
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputRefs.current[index] = el)}
          type="tel"
          maxLength={1}
          value={digit}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onPaste={handlePaste}
          style={{
            width: "2em",
            textAlign: "center",
            margin: "0 3px",
            fontSize: "1.2rem",
          }}
        />
      ))}
    </div>
  );
};

export default OtpInput;
