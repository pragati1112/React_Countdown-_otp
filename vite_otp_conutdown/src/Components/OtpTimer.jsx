import React, { useState, useEffect } from 'react';

const OtpTimer = () => {
    const [seconds, setSeconds] = useState(30);
    const [isActive, setIsActive] = useState(true);

    useEffect(() => {
        let timer = null;
        if (isActive && seconds > 0) {
            timer = setInterval(() => {
                setSeconds((prev) => prev - 1);
            }, 1000);
        } else if (seconds === 0) {
            setIsActive(false);
            clearInterval(timer);
        }
        return () => clearInterval(timer);
    }, [isActive, seconds]);

    const handleResend = () => {
        setSeconds(30);
        setIsActive(true);
    };

    return (
        <div className="otp-container">
            <div className="timer-display">
                {seconds > 0 ? (
                    <p>Resend OTP in <span>{seconds}</span> seconds</p>
                ) : (
                    <p>You can resend OTP now</p>
                )}
            </div>
            <button 
                onClick={handleResend} 
                disabled={isActive}
                className="resend-btn"
            >
                Resend OTP
            </button>
        </div>
    );
};

export default OtpTimer;
