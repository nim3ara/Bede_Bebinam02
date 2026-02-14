"use client";

import AuthButton from "./AuthButton";

export default function Header() {
    return (
        <header
            className="fixed top-0 left-0 right-0 z-50 
                    flex items-center justify-between 
                    px-6 py-4
                    bg-black/30 backdrop-blur-xl border-b border-white/5"
        >
            <div className="flex items-center gap-3">
                <div
                    className="text-xl font-bold bg-gradient-to-l from-purple-400 to-cyan-400 
                        bg-clip-text text-transparent"
                >
                    بده ببینم
                </div>
            </div>
            <AuthButton />
        </header>
    );
}
