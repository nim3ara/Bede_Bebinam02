"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { EnrichedMovie } from "@/lib/types";
import { getImageUrl } from "@/lib/tmdb";
import { useWatchlist } from "@/lib/context/WatchlistContext";

interface WatchlistModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function WatchlistModal({ isOpen, onClose }: WatchlistModalProps) {
    const [movies, setMovies] = useState<EnrichedMovie[]>([]);
    const [loading, setLoading] = useState(true);
    const { removeFromWatchlist } = useWatchlist();
    const supabase = createClient();

    const fetchWatchlist = async () => {
        setLoading(true);
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
            const { data, error } = await supabase
                .from("watchlist")
                .select("*")
                .eq("user_id", user.id)
                .order("created_at", { ascending: false });

            if (!error && data) {
                // Map DB schema to EnrichedMovie-like structure for display
                const mapped: EnrichedMovie[] = data.map((item: any) => ({
                    id: item.movie_id,
                    title: item.title,
                    poster_path: item.poster_path,
                    vote_average: item.vote_average,
                    // Minimal fields for the modal list
                    reason_fa: "",
                    overview: "",
                    original_title: "",
                    year: "",
                    release_date: "",
                    backdrop_path: null,
                    trailer_key: null,
                    genre_ids: []
                }));
                setMovies(mapped);
            }
        } else {
            const localData = localStorage.getItem("guest_watchlist");
            if (localData) {
                setMovies(JSON.parse(localData));
            } else {
                setMovies([]);
            }
        }
        setLoading(false);
    };

    useEffect(() => {
        if (isOpen) {
            fetchWatchlist();
        }

        const handleSynced = () => fetchWatchlist();
        window.addEventListener("watchlist-synced", handleSynced);
        return () => window.removeEventListener("watchlist-synced", handleSynced);
    }, [isOpen]);

    const handleRemove = async (id: number) => {
        await removeFromWatchlist(id);
        setMovies(prev => prev.filter(m => m.id !== id));
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-md"
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-2xl max-h-[80vh] overflow-hidden rounded-3xl
                                   bg-[#0a0a0a] border border-white/10 shadow-2xl flex flex-col"
                    >
                        <div className="p-6 border-b border-white/5 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-white">لیست ذخیره شده</h2>
                            <button
                                onClick={onClose}
                                className="p-2 rounded-full hover:bg-white/5 text-white/50 hover:text-white"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                            {loading ? (
                                <div className="flex justify-center py-20">
                                    <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
                                </div>
                            ) : movies.length === 0 ? (
                                <div className="text-center py-20">
                                    <p className="text-white/30 text-sm">لیستت خالیه!</p>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {movies.map((movie) => (
                                        <div
                                            key={movie.id}
                                            className="flex gap-4 p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors group"
                                        >
                                            <div className="w-16 h-24 rounded-lg overflow-hidden flex-shrink-0">
                                                <img
                                                    src={getImageUrl(movie.poster_path, 'w200')}
                                                    alt={movie.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 flex flex-col justify-between py-1">
                                                <div>
                                                    <h3 className="text-sm font-bold text-white line-clamp-1">{movie.title}</h3>
                                                    <div className="flex items-center gap-1 mt-1">
                                                        <svg className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                        </svg>
                                                        <span className="text-white/40 text-[10px]">{movie.vote_average?.toFixed(1)}</span>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleRemove(movie.id)}
                                                    className="text-[10px] text-red-500/50 hover:text-red-400 text-right transition-colors"
                                                >
                                                    حذف از لیست
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
