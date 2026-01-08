import React from 'react';
import { useOtpVerify } from '../hooks/useOtpVerify';
import BackgroundBlobs from '../components/email_verification/BackgroundBlobs';
import Header from '../components/email_verification/Header';

const EmailVerification = () => {
    const {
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
    } = useOtpVerify(4);

    // Helper to format timer 00:00
    const formattedTimer = `00:${timer.toString().padStart(2, '0')}`;

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-display antialiased overflow-x-hidden relative">
            <BackgroundBlobs />
            <Header />

            {/* Main Content */}
            <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-8 w-full">
                <div className="w-full max-w-[480px] flex flex-col gap-6">

                    {/* Card Container */}
                    <div className="bg-white dark:bg-slate-800 rounded-[2rem] shadow-xl shadow-slate-200/50 dark:shadow-black/20 border border-slate-100 dark:border-slate-700 overflow-hidden relative">
                        {/* Decorative Top Edge */}
                        <div className="h-2 w-full bg-gradient-to-r from-primary via-purple-500 to-accent"></div>

                        <div className="p-8 pb-10 flex flex-col items-center">
                            {/* 3D Illustration Area */}
                            <div className="mb-6 relative group">
                                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-full blur-2xl opacity-60 group-hover:opacity-80 transition-opacity"></div>
                                <div
                                    className="relative w-32 h-32 md:w-40 md:h-40 bg-center bg-contain bg-no-repeat z-10 drop-shadow-lg transform transition-transform duration-500 hover:scale-110 hover:-rotate-3"
                                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAOAcNUkmyzh4gWRADSx80-JQyKaL3AW2mCiE-p9i9UyMxdxlJBiOxoSzAwNeqdIl5wxOeeDLUoIUjG0cJlqgBz462FmwHAnjLxzkT6FtvMoAjeceH6W52QKw69dhX9qZ_8LXRYTgaD0KySHXEnmQ6L47ddlnp9Be6RZoDO6CwbI3WON2YwarJcJiQMTmk37lpVKTsJQyNdNpTbZ6NPc8NWI_An5Ijagn9hCE1bR5xxO2It8ibu4igZefEEBO9JWefNF6K0wHPHIns")' }}
                                >
                                    <div className="absolute -top-2 -right-2 text-accent animate-bounce duration-[2000ms]">
                                        <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
                                    </div>
                                    <div className="absolute bottom-0 -left-2 text-primary animate-pulse">
                                        <span className="material-symbols-outlined text-3xl">mark_email_unread</span>
                                    </div>
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="text-center space-y-3 mb-8">
                                <h1 className="text-slate-900 dark:text-white text-3xl md:text-[32px] font-extrabold tracking-tight leading-tight">
                                    It's a Match! <span className="text-primary/60 dark:text-primary/80 font-semibold text-2xl align-middle">(Almost)</span>
                                </h1>
                                <p className="text-slate-500 dark:text-slate-400 text-base font-medium leading-relaxed max-w-xs mx-auto">
                                    We sent a code to <span className="text-slate-900 dark:text-white font-bold">user@email.com</span>.<br />
                                    Enter it below to secure your profile.
                                </p>
                            </div>

                            {/* OTP Inputs */}
                            <div className="w-full mb-8">
                                <fieldset className="flex justify-center gap-2 sm:gap-3">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            ref={(el) => { if (el) inputRefs.current[index] = el; }}
                                            type="text"
                                            inputMode="numeric"
                                            maxLength={1}
                                            value={digit}
                                            autoFocus={index === 0}
                                            onChange={(e) => handleChange(e, index)}
                                            onKeyDown={(e) => handleKeyDown(e, index)}
                                            onPaste={handlePaste}
                                            aria-label={`Digit ${index + 1}`}
                                            className="flex size-12 sm:size-14 text-center rounded-2xl bg-slate-50 dark:bg-slate-700 border-2 border-transparent focus:border-primary focus:ring-0 focus:outline-none focus:bg-white dark:focus:bg-slate-600 text-slate-900 dark:text-white text-xl sm:text-2xl font-bold shadow-inner transition-all duration-200 caret-primary"
                                        />
                                    ))}
                                </fieldset>
                            </div>

                            {/* Primary Action */}
                            <button
                                onClick={handleSubmit}
                                disabled={isVerifying}
                                className="w-full h-14 bg-primary hover:bg-blue-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold text-lg rounded-full shadow-lg shadow-primary/30 active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group"
                            >
                                {isVerifying ? 'Verifying...' : 'Verify Email'}
                                {!isVerifying && <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>}
                            </button>

                            {/* Resend Option */}
                            <div className="mt-6 text-center">
                                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">
                                    Didn't get it?
                                    <button
                                        onClick={handleResend}
                                        disabled={!isResendActive}
                                        className={`ml-1 font-semibold transition-colors ${isResendActive
                                                ? 'text-primary hover:text-blue-600 font-bold hover:underline cursor-pointer'
                                                : 'text-slate-400 cursor-not-allowed'
                                            }`}
                                    >
                                        {isResendActive ? 'Resend now' : <>Resend code in <span className="font-mono text-slate-500 dark:text-slate-400">{formattedTimer}</span></>}
                                    </button>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Footer Support Link */}
                    <div className="text-center">
                        <a className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary font-medium transition-colors" href="#">
                            <span className="material-symbols-outlined text-[18px]">help</span>
                            Need help? Contact Support
                        </a>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default EmailVerification;
