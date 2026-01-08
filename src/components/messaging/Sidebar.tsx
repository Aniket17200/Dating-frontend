import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar: React.FC = () => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <aside className="w-20 lg:w-80 h-full flex flex-col bg-surface-light dark:bg-surface-dark border-r border-[#f0f2f4] dark:border-[#2a3441] p-4 lg:p-6 z-30 transition-all duration-300">
            <div className="flex items-center gap-3 mb-10 px-2 justify-center lg:justify-start">
                <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shrink-0">
                    <span className="material-symbols-outlined text-2xl">favorite</span>
                </div>
                <div className="hidden lg:flex flex-col">
                    <h1 className="text-xl font-extrabold tracking-tight">Spark</h1>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Premium Dating</p>
                </div>
            </div>

            <nav className="flex flex-col gap-2 flex-1">
                <Link to="/profile-feed" className={`flex items-center gap-4 px-3 lg:px-4 py-3 lg:py-4 rounded-2xl transition-all justify-center lg:justify-start group ${isActive('/profile-feed') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform">style</span>
                    <span className="font-bold text-sm hidden lg:block">Discover</span>
                </Link>

                <Link to="/messages" className={`flex items-center gap-4 px-3 lg:px-4 py-3 lg:py-4 rounded-2xl transition-all justify-center lg:justify-start group ${isActive('/messages') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform">chat_bubble</span>
                    <span className="font-bold text-sm hidden lg:block">Messages</span>
                    <span className="hidden lg:block ml-auto bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">3</span>
                </Link>

                <Link to="/blind-date" className={`flex items-center gap-4 px-3 lg:px-4 py-3 lg:py-4 rounded-2xl transition-all justify-center lg:justify-start group ${isActive('/blind-date') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>visibility_off</span>
                    <span className="font-bold text-sm hidden lg:block">Blind Dates</span>
                </Link>

                <a href="#" className={`flex items-center gap-4 px-3 lg:px-4 py-3 lg:py-4 rounded-2xl transition-all justify-center lg:justify-start group hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform">favorite_border</span>
                    <span className="font-bold text-sm hidden lg:block">Matches</span>
                </a>
            </nav>

            <div className="mt-auto">
                <Link to="/my-profile" className="p-2 lg:p-4 rounded-3xl bg-background-light dark:bg-background-dark border border-gray-100 dark:border-gray-800 flex items-center gap-3 cursor-pointer hover:shadow-md transition-shadow justify-center lg:justify-start">
                    <div className="size-10 lg:size-12 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm shrink-0" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0maLNY1UzH7B7m4b1CSx6Y7z7P9_6Kh_cM3LNiXXF8lHp25dEEFXoqSzQb-F4tcZUJyrGOkfjpGOqbehM4QG74Q0WzwLTJwZ6SDMuTXs-YFmBe2qI2pZd3xX__n5OYzhsocrYUfTQT1xRVzQzcaA0v-eLSqZkmB6xdm-6I8Zc5lQY-ntwTt5YblvhOtoFaelTj_R2P4PoHvb6C6Q9m3QYk5nCynUOwiKHXBX8Zn6OooX8DF1JpAkp8aTajaevyIr2LtQI_L8VLVE")' }}></div>
                    <div className="hidden lg:flex flex-col">
                        <p className="font-bold text-sm">My Profile</p>
                        <p className="text-xs text-primary font-medium">85% Complete</p>
                    </div>
                </Link>
            </div>
        </aside>
    );
};

export default Sidebar;
