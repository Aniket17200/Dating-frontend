import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
    return (
        <aside className="w-80 h-full hidden xl:flex flex-col bg-surface-light dark:bg-surface-dark border-r border-[#f0f2f4] dark:border-[#2a3441] p-6 z-20">
            {/* Logo Area */}
            <div className="flex items-center gap-3 mb-10 px-2">
                <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg">
                    <span className="material-symbols-outlined text-2xl">favorite</span>
                </div>
                <div className="flex flex-col">
                    <h1 className="text-xl font-extrabold tracking-tight">Spark</h1>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Premium Dating</p>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-2 flex-1">
                <a className="flex items-center gap-4 px-4 py-4 rounded-2xl bg-primary text-white shadow-lg shadow-primary/30 transition-all hover:scale-[1.02]" href="#">
                    <span className="material-symbols-outlined">style</span>
                    <span className="font-bold text-sm">Discover</span>
                </a>
                <Link className="flex items-center gap-4 px-4 py-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-gray-500 dark:text-gray-400 hover:text-primary" to="/messages">
                    <span className="material-symbols-outlined">chat_bubble</span>
                    <span className="font-bold text-sm">Messages</span>
                    <span className="ml-auto bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">3</span>
                </Link>
                <Link className="flex items-center gap-4 px-4 py-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-gray-500 dark:text-gray-400 hover:text-primary" to="/blind-date">
                    <span className="material-symbols-outlined w-6" style={{ fontVariationSettings: "'FILL' 1" }}>visibility_off</span>
                    <span className="font-bold text-sm">Blind Dates</span>
                </Link>
                <Link className="flex items-center gap-4 px-4 py-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all text-gray-500 dark:text-gray-400 hover:text-primary" to="/matches">
                    <span className="material-symbols-outlined">favorite_border</span>
                    <span className="font-bold text-sm">Matches</span>
                </Link>
            </nav>

            {/* User Profile Mini */}
            <div className="mt-auto">
                <Link to="/my-profile" className="p-4 rounded-3xl bg-background-light dark:bg-background-dark border border-gray-100 dark:border-gray-800 flex items-center gap-3 cursor-pointer hover:shadow-md transition-shadow">
                    <div className="size-12 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0maLNY1UzH7B7m4b1CSx6Y7z7P9_6Kh_cM3LNiXXF8lHp25dEEFXoqSzQb-F4tcZUJyrGOkfjpGOqbehM4QG74Q0WzwLTJwZ6SDMuTXs-YFmBe2qI2pZd3xX__n5OYzhsocrYUfTQT1xRVzQzcaA0v-eLSqZkmB6xdm-6I8Zc5lQY-ntwTt5YblvhOtoFaelTj_R2P4PoHvb6C6Q9m3QYk5nCynUOwiKHXBX8Zn6OooX8DF1JpAkp8aTajaevyIr2LtQI_L8VLVE")' }}></div>
                    <div className="flex flex-col">
                        <p className="font-bold text-sm">My Profile</p>
                        <p className="text-xs text-primary font-medium">85% Complete</p>
                    </div>
                    <span className="material-symbols-outlined ml-auto text-gray-400">chevron_right</span>
                </Link>
            </div>
        </aside>
    );
};

export default Sidebar;
