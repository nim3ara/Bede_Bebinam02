"use client";

import { motion } from "framer-motion";

export default function LoadingSpinner() {
    const numbers = [3, 2, 1];

    return (
        <div className="flex flex-col items-center justify-center py-20">
            {/* Countdown circle */}
            <div className="relative w-28 h-28">
                {/* Glow ring */}
                <motion.div
                    className="absolute inset-0 rounded-full border-2 border-purple-500/40"
                    animate={{
                        boxShadow: [
                            "0 0 20px rgba(168, 85, 247, 0.2)",
                            "0 0 40px rgba(168, 85, 247, 0.4)",
                            "0 0 20px rgba(168, 85, 247, 0.2)",
                        ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                />

                {/* Spinning arc */}
                <motion.svg
                    className="absolute inset-0 w-full h-full"
                    viewBox="0 0 100 100"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                    <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="url(#gradient)"
                        strokeWidth="2"
                        strokeDasharray="70 200"
                        strokeLinecap="round"
                    />
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#a855f7" />
                            <stop offset="100%" stopColor="#22d3ee" />
                        </linearGradient>
                    </defs>
                </motion.svg>

                {/* Countdown numbers */}
                <div className="absolute inset-0 flex items-center justify-center">
                    {numbers.map((num, i) => (
                        <motion.span
                            key={num}
                            className="absolute text-4xl font-bold bg-gradient-to-b from-white to-white/50 
                         bg-clip-text text-transparent"
                            initial={{ opacity: 0, scale: 1.5 }}
                            animate={{
                                opacity: [0, 1, 1, 0],
                                scale: [1.5, 1, 1, 0.8],
                            }}
                            transition={{
                                duration: 1.5,
                                delay: i * 1.5,
                                repeat: Infinity,
                                repeatDelay: (numbers.length - 1) * 1.5,
                            }}
                        >
                            {num}
                        </motion.span>
                    ))}
                </div>
            </div>

            {/* Text */}
            <motion.p
                className="mt-8 text-white/50 text-sm"
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                در حال جستجو...
            </motion.p>

            {/* Film strip decoration */}
            <div className="flex gap-1.5 mt-6">
                {[...Array(7)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="w-2 h-3 rounded-sm bg-white/10"
                        animate={{
                            backgroundColor: [
                                "rgba(255,255,255,0.1)",
                                "rgba(168,85,247,0.4)",
                                "rgba(255,255,255,0.1)",
                            ],
                        }}
                        transition={{
                            duration: 1,
                            delay: i * 0.15,
                            repeat: Infinity,
                            repeatDelay: 0.5,
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
