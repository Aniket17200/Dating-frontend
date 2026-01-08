
import { Link } from 'react-router-dom';
import Header from "../components/reset-password/Header";
import VisualSide from "../components/reset-password/VisualSide";
import PasswordInput from "../components/reset-password/PasswordInput";
import CriteriaItem from "../components/reset-password/CriteriaItem";
import { usePasswordReset } from "../hooks/usePasswordReset";

const ResetPasswordPage = () => {
    const {
        formData,
        showPassword,
        showConfirmPassword,
        criteria,
        isLoading,
        handleChange,
        toggleVisibility,
        handleSubmit,
    } = usePasswordReset();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased overflow-x-hidden min-h-screen flex flex-col relative transition-colors duration-200">
            {/* Background Blobs */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-lighten animate-blob"></div>
                <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-lighten animate-blob animation-delay-2000"></div>
            </div>

            <Header />

            <main className="relative z-10 flex flex-1 items-center justify-center px-4 py-10 w-full">
                <div className="layout-content-container flex flex-col md:flex-row max-w-[1000px] w-full gap-8 items-center justify-center">

                    <VisualSide />

                    {/* Form Side */}
                    <div className="flex-1 w-full max-w-[480px]">
                        <div className="glass-card w-full rounded-2xl shadow-soft p-6 sm:p-8 md:p-10 border border-white/50 dark:border-slate-700 bg-white dark:bg-slate-900/80 backdrop-blur-xl">

                            {/* Mobile Heading */}
                            <div className="md:hidden mb-8 text-center">
                                <div className="mx-auto size-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-4">
                                    <span className="material-symbols-outlined text-[32px]">lock_reset</span>
                                </div>
                                <h1 className="text-2xl font-black text-slate-900 dark:text-white">Reset Password</h1>
                                <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm">Create a strong password you won't forget.</p>
                            </div>

                            {/* Desktop Heading */}
                            <div className="hidden md:block mb-8">
                                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">New Password</h2>
                                <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Please enter your new details below.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                <PasswordInput
                                    label="New Password"
                                    name="password"
                                    value={formData.password}
                                    placeholder="Enter new password"
                                    showPassword={showPassword}
                                    onChange={handleChange}
                                    onToggle={() => toggleVisibility("password")}
                                    icon="lock"
                                />

                                <PasswordInput
                                    label="Confirm New Password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    placeholder="Repeat new password"
                                    showPassword={showConfirmPassword}
                                    onChange={handleChange}
                                    onToggle={() => toggleVisibility("confirm")}
                                    icon="lock_clock"
                                />

                                {/* Requirements */}
                                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 mt-2">
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Password must contain:</p>
                                    <div className="space-y-3">
                                        <CriteriaItem label="At least 8 characters" isValid={criteria.minLength} />
                                        <CriteriaItem label="One uppercase letter" isValid={criteria.hasUppercase} />
                                        <CriteriaItem label="One special character" isValid={criteria.hasSpecialChar} />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="mt-4 w-full h-12 bg-primary hover:bg-primary/90 text-white font-bold rounded-xl shadow-lg shadow-primary/30 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 text-base disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    <span>{isLoading ? "Resetting..." : "Reset Password"}</span>
                                    {!isLoading && <span className="material-symbols-outlined text-[20px]">arrow_forward</span>}
                                </button>
                            </form>

                            <div className="mt-6 text-center">
                                <p className="text-sm text-slate-500 dark:text-slate-400">
                                    Don't need to reset?{" "}
                                    <Link to="/login" className="text-primary font-bold hover:underline decoration-2 underline-offset-2">Log In</Link>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ResetPasswordPage;
