import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();

    const isActive = (path: string) => location.pathname === path;

    return (
        <aside className="w-80 h-full hidden xl:flex flex-col bg-surface-light dark:bg-surface-dark border-r border-[#f0f2f4] dark:border-[#2a3441] p-6 z-20">
            <div className="flex items-center gap-3 mb-10 px-2 cursor-pointer group">
                <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-2xl">favorite</span>
                </div>
                <div className="flex flex-col">
                    <h1 className="text-xl font-extrabold tracking-tight">Spark</h1>
                    <p className="text-xs font-medium text-gray-400 uppercase tracking-wider">Premium Dating</p>
                </div>
            </div>

            <nav className="flex flex-col gap-2 flex-1">
                <Link to="/profile-feed" className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group ${isActive('/profile-feed') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform">style</span>
                    <span className="font-bold text-sm">Discover</span>
                </Link>

                <Link to="/messages" className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group ${isActive('/messages') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform">chat_bubble</span>
                    <span className="font-bold text-sm">Messages</span>
                    <span className="ml-auto bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">3</span>
                </Link>

                <Link to="/blind-date" className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group ${isActive('/blind-date') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>visibility_off</span>
                    <span className="font-bold text-sm">Blind Dates</span>
                </Link>

                <Link to="/matches" className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group ${isActive('/matches') ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}>
                    <span className="material-symbols-outlined group-hover:scale-110 transition-transform" style={isActive('/matches') ? { fontVariationSettings: "'FILL' 1" } : {}}>favorite_border</span>
                    <span className="font-bold text-sm">Matches</span>
                    {isActive('/matches') && <span className="ml-auto bg-white/20 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">12</span>}
                </Link>
            </nav>

            <div className="mt-auto">
                <div className="p-4 rounded-3xl bg-background-light dark:bg-background-dark border border-gray-100 dark:border-gray-800 flex items-center gap-3 cursor-pointer hover:shadow-md transition-all hover:-translate-y-1">
                    <div className="size-12 rounded-full bg-cover bg-center border-2 border-white dark:border-gray-700 shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0maLNY1UzH7B7m4b1CSx6Y7z7P9_6Kh_cM3LNiXXF8lHp25dEEFXoqSzQb-F4tcZUJyrGOkfjpGOqbehM4QG74Q0WzwLTJwZ6SDMuTXs-YFmBe2qI2pZd3xX__n5OYzhsocrYUfTQT1xRVzQzcaA0v-eLSqZkmB6xdm-6I8Zc5lQY-ntwTt5YblvhOtoFaelTj_R2P4PoHvb6C6Q9m3QYk5nCynUOwiKHXBX8Zn6OooX8DF1JpAkp8aTajaevyIr2LtQI_L8VLVE")' }}></div>
                    <div className="flex flex-col">
                        <p className="font-bold text-sm">My Profile</p>
                        <div className="flex items-center gap-1.5">
                            <div className="h-1.5 w-12 bg-gray-200 rounded-full overflow-hidden">
                                <div className="h-full w-[85%] bg-primary"></div>
                            </div>
                            <p className="text-[10px] text-primary font-bold">85%</p>
                        </div>
                    </div>
                    <span className="material-symbols-outlined ml-auto text-gray-400">chevron_right</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
