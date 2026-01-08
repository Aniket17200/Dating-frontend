import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
    const navigate = useNavigate();

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-[#f0f2f4] glass-nav">
            <div className="px-4 md:px-10 py-4 flex items-center justify-between max-w-7xl mx-auto">
                <Link to="/" className="flex items-center gap-2 cursor-pointer">
                    <span className="material-symbols-outlined text-4xl text-primary font-variation-FILL">favorite</span>
                    <h2 className="text-[#111318] text-xl font-extrabold tracking-tight">DateGenZ</h2>
                </Link>

                <div className="hidden md:flex items-center gap-8">
                    <Link to="/" className="text-sm font-semibold text-[#111318]/70 hover:text-primary transition-colors">Home</Link>
                    <Link to="/about" className="text-sm font-semibold text-[#111318]/70 hover:text-primary transition-colors">About</Link>
                    <Link to="/pricing" className="text-sm font-semibold text-[#111318]/70 hover:text-primary transition-colors">Pricing</Link>
                    <Link to="/contact" className="text-sm font-semibold text-[#111318]/70 hover:text-primary transition-colors">Contact</Link>
                </div>

                <div className="flex items-center gap-4">
                    <button onClick={() => navigate('/login')} className="hidden sm:flex text-sm font-bold text-[#111318] hover:text-primary transition-colors">
                        Log In
                    </button>
                    <button onClick={() => navigate('/signup')} className="flex items-center justify-center rounded-full h-10 px-6 bg-primary hover:bg-blue-600 transition-all text-white text-sm font-bold shadow-glow transform hover:scale-105 active:scale-95">
                        Get Started
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
