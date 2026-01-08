
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();
    const isActive = (path: string) => location.pathname === path;
    const paths = ['/profile-feed', '/messages', '/blind-date', '/matches'];
    const icons = ['style', 'chat_bubble', 'visibility_off', 'favorite_border'];
    const labels = ['Discover', 'Messages', 'Blind Dates', 'Matches'];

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
                {labels.map((item, idx) => (
                    <Link
                        key={item}
                        to={paths[idx]}
                        className={`flex items-center gap-4 px-4 py-4 rounded-2xl transition-all group ${isActive(paths[idx]) ? 'bg-primary text-white shadow-lg shadow-primary/30' : 'hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-primary'}`}
                    >
                        <span className="material-symbols-outlined group-hover:scale-110 transition-transform">
                            {icons[idx]}
                        </span>
                        <span className="font-bold text-sm">{item}</span>
                        {item === 'Messages' && <span className="ml-auto bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">3</span>}
                        {item === 'Matches' && <span className="ml-auto bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 text-[10px] font-bold px-2 py-0.5 rounded-full">12</span>}
                    </Link>
                ))}
            </nav>

            <div className="mt-auto">
                <div className="p-4 rounded-3xl bg-white dark:bg-surface-dark border-2 border-primary shadow-lg shadow-primary/10 flex items-center gap-3 cursor-default">
                    <div className="size-12 rounded-full bg-cover bg-center border-2 border-primary shadow-sm" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA0maLNY1UzH7B7m4b1CSx6Y7z7P9_6Kh_cM3LNiXXF8lHp25dEEFXoqSzQb-F4tcZUJyrGOkfjpGOqbehM4QG74Q0WzwLTJwZ6SDMuTXs-YFmBe2qI2pZd3xX__n5OYzhsocrYUfTQT1xRVzQzcaA0v-eLSqZkmB6xdm-6I8Zc5lQY-ntwTt5YblvhOtoFaelTj_R2P4PoHvb6C6Q9m3QYk5nCynUOwiKHXBX8Zn6OooX8DF1JpAkp8aTajaevyIr2LtQI_L8VLVE")' }}></div>
                    <div className="flex flex-col">
                        <p className="font-bold text-sm text-primary">My Profile</p>
                        <div className="flex items-center gap-1.5">
                            <div className="h-1.5 w-12 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                <div className="h-full w-[85%] bg-primary"></div>
                            </div>
                            <p className="text-[10px] text-gray-400 font-bold">85%</p>
                        </div>
                    </div>
                    <span className="material-symbols-outlined ml-auto text-primary">edit</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
