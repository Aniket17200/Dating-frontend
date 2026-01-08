import { useState, useRef, useEffect } from 'react';
import type { ChangeEvent, KeyboardEvent, ClipboardEvent } from 'react';

import { useNavigate } from 'react-router-dom';

export const useOtpVerify = (otpLength: number = 4) => {
    const navigate = useNavigate();
    const [otp, setOtp] = useState<string[]>(new Array(otpLength).fill(""));
    const [timer, setTimer] = useState(30);
    const [isResendActive, setIsResendActive] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);

    // Refs to control input focus programmatically
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Timer Countdown Effect
    useEffect(() => {
        let interval: number | undefined;
        if (timer > 0) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        } else {
            setIsResendActive(true);
        }
        return () => clearInterval(interval);
    }, [timer]);

    const handleResend = () => {
        setTimer(30);
        setIsResendActive(false);
        setOtp(new Array(otpLength).fill(""));
        inputRefs.current[0]?.focus();
        // Logic to trigger API resend goes here
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const value = e.target.value;
        if (isNaN(Number(value))) return;

        const newOtp = [...otp];
        // Allow only last entered character
        newOtp[index] = value.substring(value.length - 1);
        setOtp(newOtp);

        // Move to next input if value is entered
        if (value && index < otpLength - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === "Backspace" && !otp[index] && index > 0) {
            // Move back if current is empty
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("text").slice(0, otpLength);
        if (!/^\d+$/.test(pastedData)) return;

        const digits = pastedData.split("");
        const newOtp = [...otp];
        digits.forEach((digit, i) => {
            newOtp[i] = digit;
        });
        setOtp(newOtp);

        // Focus the box after the last pasted digit
        const nextIndex = Math.min(digits.length, otpLength - 1);
        inputRefs.current[nextIndex]?.focus();
    };

    const handleSubmit = () => {
        setIsVerifying(true);
        const code = otp.join("");
        console.log("Verifying code:", code);

        // Simulate API call
        setTimeout(() => {
            setIsVerifying(false);
            // alert(`Verified code: ${code}`);
            navigate('/profile-setup');
        }, 1500);
    };

    return {
        otp,
        timer,
        isResendActive,
        isVerifying,
        inputRefs,
        handleChange,
        handleKeyDown,
        handlePaste,
        handleResend,
        handleSubmit
    };
};
