"use client";

import { motion, AnimatePresence } from "framer-motion";

interface TrailerModalProps {
    youtubeKey: string | null;
    isOpen: boolean;
    onClose: () => void;
    title?: string;
}

export default function TrailerModal({
    youtubeKey,
    isOpen,
    onClose,
    title,
}: TrailerModalProps) {
    if (!youtubeKey) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center p-4"
                    onClick={onClose}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-lg" />

                    {/* Modal */}
                    <motion.div
                        initial={{ scale: 0.85, opacity: 0, y: 30 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.85, opacity: 0, y: 30 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-4xl z-10"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute -top-12 left-1/2 -translate-x-1/2 
                         text-white/60 hover:text-white transition-colors duration-300
                         flex items-center gap-2 text-sm"
                        >
                            <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                            بستن
                        </button>

                        {/* Title */}
                        {title && (
                            <div className="text-center mb-4">
                                <h3 className="text-white/90 text-lg font-medium">{title}</h3>
                            </div>
                        )}

                        {/* Video container */}
                        <div
                            className="relative overflow-hidden rounded-2xl border border-white/10 
                            shadow-2xl shadow-purple-900/20"
                            style={{ paddingBottom: "56.25%" }}
                        >
                            <iframe
                                className="absolute inset-0 w-full h-full"
                                src={`https://www.youtube.com/embed/${youtubeKey}?autoplay=1&rel=0`}
                                title={title || "Trailer"}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
