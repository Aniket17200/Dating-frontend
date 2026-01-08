import React from 'react';
import type { ChatThread } from '../../types/chat';

interface ChatListProps {
    chats: ChatThread[];
    activeChatId: number | null;
    onSelectChat: (id: number) => void;
}

const ChatList: React.FC<ChatListProps> = ({ chats, activeChatId, onSelectChat }) => {
    return (
        <div className={`w-full md:w-[380px] xl:w-[420px] bg-surface-light/80 dark:bg-surface-dark/80 backdrop-blur-xl border-r border-gray-200 dark:border-gray-800 flex flex-col z-10 h-full ${activeChatId ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-6 pb-2">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">Messages</h2>
                    <button className="size-10 rounded-full bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 flex items-center justify-center text-gray-500 transition-colors">
                        <span className="material-symbols-outlined">edit_square</span>
                    </button>
                </div>
                <div className="relative group">
                    <span className="material-symbols-outlined absolute left-4 top-3.5 text-gray-400 group-focus-within:text-primary transition-colors">search</span>
                    <input className="w-full bg-gray-100 dark:bg-gray-800/50 border-none rounded-2xl py-3.5 pl-12 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 focus:bg-white dark:focus:bg-gray-800 transition-all placeholder-gray-400 dark:text-white" placeholder="Search matches..." type="text" />
                </div>
            </div>

            {/* New Matches Row */}
            <div className="pt-4 pb-2">
                <div className="px-6 flex justify-between items-center mb-3">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">New Matches</h3>
                    <span className="bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">2</span>
                </div>
                <div className="flex gap-4 overflow-x-auto no-scrollbar px-6 pb-4">
                    {[30, 32, 33].map((imgId, idx) => (
                        <div key={idx} className="flex flex-col items-center gap-2 cursor-pointer group min-w-[72px]">
                            <div className="relative">
                                <div className={`size-[72px] rounded-full p-[3px] ${idx < 2 ? 'bg-gradient-to-tr from-secondary to-purple-500' : 'bg-gray-100 dark:bg-gray-800'}`}>
                                    <div className={`w-full h-full rounded-full border-2 border-white dark:border-surface-dark bg-cover bg-center ${idx === 2 ? 'grayscale group-hover:grayscale-0' : ''}`} style={{ backgroundImage: `url("https://randomuser.me/api/portraits/women/${imgId}.jpg")` }}></div>
                                </div>
                                {idx === 0 && (
                                    <div className="absolute bottom-0 right-0 bg-primary border-2 border-white dark:border-surface-dark rounded-full p-1 shadow-sm">
                                        <span className="material-symbols-outlined text-white text-[10px] font-bold block">favorite</span>
                                    </div>
                                )}
                            </div>
                            <span className="text-xs font-bold text-gray-700 dark:text-gray-300 group-hover:text-primary transition-colors">User {idx + 1}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Recent Messages List */}
            <div className="flex-1 overflow-y-auto no-scrollbar px-3 pb-4 space-y-1">
                <div className="px-3 mb-2 mt-2">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Recent</h3>
                </div>

                {chats.map(chat => (
                    <div
                        key={chat.id}
                        onClick={() => onSelectChat(chat.id)}
                        className={`group flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition-all border ${activeChatId === chat.id ? 'bg-white dark:bg-gray-800 shadow-card-soft border-gray-100 dark:border-gray-700' : 'hover:bg-white/60 dark:hover:bg-gray-800/60 border-transparent hover:border-gray-100 dark:hover:border-gray-700'}`}
                    >
                        {activeChatId === chat.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-l-2xl"></div>}

                        <div className="relative">
                            <div className="size-14 rounded-full bg-cover bg-center shadow-sm" style={{ backgroundImage: `url('${chat.user.avatar}')` }}></div>
                            {chat.user.isOnline && <span className="absolute bottom-0 right-0 size-3.5 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></span>}
                        </div>

                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline mb-1">
                                <h4 className="font-bold text-gray-900 dark:text-white truncate">{chat.user.name}</h4>
                                <span className={`text-xs ${activeChatId === chat.id ? 'font-semibold text-primary' : 'text-gray-400'}`}>{chat.lastMessageTime}</span>
                            </div>
                            <p className={`text-sm truncate ${activeChatId === chat.id ? 'text-gray-600 dark:text-gray-300 font-medium' : 'text-gray-500 dark:text-gray-400'}`}>
                                {chat.lastMessage}
                            </p>
                        </div>

                        {chat.unreadCount > 0 && (
                            <div className="size-2 rounded-full bg-secondary shrink-0"></div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ChatList;
