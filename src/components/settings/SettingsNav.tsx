import React from 'react';
import { Link } from 'react-router-dom';

const SettingsNav = () => {
    return (
        <div className="bg-white dark:bg-surface-dark rounded-[2rem] p-4 shadow-3d border border-gray-100 dark:border-gray-700 sticky top-6">
            <nav className="flex flex-col gap-1">
                <Link to="/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors font-medium">
                    <span className="material-symbols-outlined">person</span>
                    Account
                </Link>
                <Link to="/settings/privacy" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors font-medium">
                    <span className="material-symbols-outlined">lock</span>
                    Privacy
                </Link>
                <Link to="/settings/notifications" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-bold">
                    <span className="material-symbols-outlined">notifications</span>
                    Notifications
                </Link>
                <Link to="/settings/subscription" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white transition-colors font-medium">
                    <span className="material-symbols-outlined">payments</span>
                    Subscription
                </Link>
                <div className="h-px bg-gray-100 dark:bg-gray-700 my-2"></div>
                <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors font-bold" href="#">
                    <span className="material-symbols-outlined">logout</span>
                    Log Out
                </a>
            </nav>
        </div>
    );
};

export default SettingsNav;
