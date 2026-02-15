"use client";

import { useState } from "react";
import AuthButton from "./AuthButton";
import WatchlistModal from "./WatchlistModal";

export default function Header() {
    const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);

    return (
        <>
            <header
                className="fixed top-0 left-0 right-0 z-50 
                        flex items-center justify-between 
                        px-6 py-4
                        bg-black/30 backdrop-blur-xl border-b border-white/5"
            >
                <div className="flex items-center gap-3">
                    <img src="/logo.svg" alt="Bede Bebinam Logo" className="w-10 h-10 object-contain" />
                    <div
                        className="text-xl font-bold bg-gradient-to-l from-purple-400 to-cyan-400 
                            bg-clip-text text-transparent"
                    >
                        بده ببینم
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsWatchlistOpen(true)}
                        className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/50 
                                 hover:bg-white/10 hover:text-white transition-all duration-300"
                        title="لیست من"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </button>
                    <AuthButton />
                </div>
            </header>

            <WatchlistModal
                isOpen={isWatchlistOpen}
                onClose={() => setIsWatchlistOpen(false)}
            />
        </>
    );
}
