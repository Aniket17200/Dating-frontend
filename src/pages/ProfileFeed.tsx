import React from 'react';
import Sidebar from '../components/profile_feed/Sidebar';
import FilterHeader from '../components/profile_feed/FilterHeader';
import ProfileCard from '../components/profile_feed/ProfileCard';
import { useCardStack } from '../hooks/useCardStack';

const ProfileFeed: React.FC = () => {
    const { currentProfile, handlePass, handleConnect, handleSuperLike } = useCardStack();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex">
            <Sidebar />

            <main className="flex-1 flex flex-col relative h-full overflow-hidden bg-background-light dark:bg-background-dark">
                <FilterHeader />

                <div className="flex-1 w-full flex flex-col items-center justify-center p-4 relative">
                    {/* Background Decorative Blobs */}
                    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                        <div className="absolute top-10 left-10 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-overlay"></div>
                        <div className="absolute bottom-10 right-10 w-96 h-96 bg-pink-200/30 rounded-full blur-3xl mix-blend-multiply dark:mix-blend-overlay"></div>
                    </div>

                    {currentProfile ? (
                        <ProfileCard
                            profile={currentProfile}
                            onPass={handlePass}
                            onConnect={handleConnect}
                            onSuperLike={handleSuperLike}
                        />
                    ) : (
                        <div className="z-10 text-center">
                            <h3 className="text-xl font-bold mb-2">That's everyone!</h3>
                            <p className="text-gray-500">Check back later for more profiles.</p>
                        </div>
                    )}

                    {/* Keyboard Hint */}
                    <div className="mt-12 hidden lg:flex items-center gap-6 opacity-40 text-sm font-semibold z-0">
                        <div className="flex items-center gap-2">
                            <span className="size-6 border border-gray-400 rounded flex items-center justify-center text-xs">←</span>
                            <span>Pass</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="size-6 border border-gray-400 rounded flex items-center justify-center text-xs">→</span>
                            <span>Connect</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProfileFeed;
