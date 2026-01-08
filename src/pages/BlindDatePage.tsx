import React from 'react';
import Sidebar from '../components/blind_date/Sidebar';
import DateSelector from '../components/blind_date/DateSelector';
import TimeSelector from '../components/blind_date/TimeSelector';
import LocationPanel from '../components/blind_date/LocationPanel';
import { useBlindDateForm } from '../hooks/useBlindDateForm';

const BlindDatePage: React.FC = () => {
    const { dates, locations, formState, setters, handleSubmit } = useBlindDateForm();

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-[#111318] dark:text-white h-screen overflow-hidden flex selection:bg-primary/20">
            <Sidebar />

            <main className="flex-1 flex flex-col relative h-full overflow-hidden bg-background-light dark:bg-background-dark">
                {/* Background Animation Layers */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute -top-[20%] right-[10%] w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-70 animate-pulse" style={{ animationDuration: '4s' }}></div>
                    <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-pink-100/40 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-overlay opacity-60 animate-pulse" style={{ animationDuration: '6s' }}></div>
                </div>

                {/* Header */}
                <div className="flex flex-col w-full z-10 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 sticky top-0">
                    <header className="flex items-center justify-between px-6 py-5 lg:px-10">
                        <div className="flex flex-col gap-0.5">
                            <div className="flex items-center gap-3">
                                <button className="xl:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300">
                                    <span className="material-symbols-outlined">menu</span>
                                </button>
                                <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white tracking-tight">Blind Date Setup</h2>
                                <span className="bg-gradient-to-r from-primary to-purple-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wide shadow-sm flex items-center gap-1">
                                    <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                                    Beta AI
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 font-medium hidden md:block">Configure your ideal date and let our AI handle the matchmaking.</p>
                        </div>
                        {/* ... Notification icons ... */}
                    </header>
                </div>

                {/* Scrollable Content */}
                <div className="flex-1 overflow-y-auto p-6 lg:p-10 relative z-0">
                    <div className="max-w-[1600px] mx-auto pb-20">

                        {/* Hero Banner */}
                        <div className="w-full bg-gradient-to-br from-[#135bec] to-[#438eff] rounded-[2.5rem] p-8 lg:p-12 text-white shadow-3d hover:shadow-3d-hover transition-all duration-500 mb-8 relative overflow-hidden group">
                            {/* ... decorative background elements ... */}
                            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
                                <div className="max-w-2xl">
                                    <h2 className="text-3xl lg:text-4xl font-extrabold mb-4 tracking-tight leading-tight">Curate your perfect<br />moment, blindly.</h2>
                                    <p className="text-blue-100 text-lg font-medium leading-relaxed">Our AI analyzes 50+ compatibility points to find your match.</p>
                                </div>
                                {/* ... Matches found badge ... */}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8">

                            {/* Left Column: Form Inputs */}
                            <div className="xl:col-span-8 flex flex-col gap-6 lg:gap-8">

                                {/* Date & Time Section */}
                                <section className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-700 shadow-3d relative">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="size-14 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/40 dark:to-blue-800/20 flex items-center justify-center text-primary shadow-sm border border-blue-100 dark:border-blue-800">
                                            <span className="material-symbols-outlined text-2xl">calendar_clock</span>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">When are you free?</h3>
                                            <p className="text-sm text-gray-500 font-medium">Select your availability for the next 7 days.</p>
                                        </div>
                                    </div>

                                    <DateSelector dates={dates} selected={formState.selectedDate} onSelect={setters.setSelectedDate} />
                                    <TimeSelector selected={formState.selectedTime} onSelect={setters.setSelectedTime} />
                                </section>

                                {/* Preferences Section */}
                                <section className="bg-white dark:bg-surface-dark rounded-[2.5rem] p-8 border border-gray-100 dark:border-gray-700 shadow-3d">
                                    <div className="flex items-center gap-4 mb-8">
                                        <div className="size-14 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/40 dark:to-purple-800/20 flex items-center justify-center text-purple-500 shadow-sm border border-purple-100 dark:border-purple-800">
                                            <span className="material-symbols-outlined text-2xl">favorite</span>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">Vibe Check</h3>
                                            <p className="text-sm text-gray-500 font-medium">What kind of date are you looking for?</p>
                                        </div>
                                    </div>

                                    {/* Vibes Selection */}
                                    <div className="flex flex-wrap gap-3 mb-8">
                                        {['☕ Casual Coffee', '🍷 Drinks', '🍽️ Dinner', '🎬 Movie', '🎨 Art Gallery', '🚶 Walk in Park', '🎳 Bowling', '🎤 Karaoke'].map((vibe) => {
                                            const isSelected = formState.selectedVibes.includes(vibe);
                                            return (
                                                <button
                                                    key={vibe}
                                                    onClick={() => setters.toggleVibe(vibe)}
                                                    className={`px-4 py-2 rounded-xl text-sm font-bold border transition-all ${isSelected
                                                        ? 'bg-purple-500 text-white border-purple-500 shadow-lg shadow-purple-500/30'
                                                        : 'bg-gray-50 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-transparent hover:border-purple-200'
                                                        }`}
                                                >
                                                    {vibe}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    {/* Budget Selection */}
                                    <div>
                                        <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                                            <span className="material-symbols-outlined text-gray-400">attach_money</span> Budget Range
                                        </h4>
                                        <div className="flex gap-4">
                                            {['$', '$$', '$$$', '$$$$'].map((budget) => {
                                                const isSelected = formState.selectedBudget === budget;
                                                return (
                                                    <button
                                                        key={budget}
                                                        onClick={() => setters.setSelectedBudget(budget)}
                                                        className={`flex-1 py-3 rounded-2xl font-black text-sm border-2 transition-all ${isSelected
                                                            ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 shadow-lg shadow-green-500/10'
                                                            : 'border-gray-100 dark:border-gray-700 bg-white dark:bg-surface-dark text-gray-400 hover:border-green-200'
                                                            }`}
                                                    >
                                                        {budget}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </section>
                            </div>

                            {/* Right Column: Location Panel */}
                            <div className="xl:col-span-4 flex flex-col gap-6 lg:gap-8">
                                <LocationPanel
                                    locations={locations}
                                    selected={formState.selectedLocation}
                                    onSelect={setters.setSelectedLocation}
                                    onSubmit={handleSubmit}
                                />
                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default BlindDatePage;
