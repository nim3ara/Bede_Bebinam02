"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { EnrichedMovie } from "@/lib/types";
import { getImageUrl } from "@/lib/tmdb";
import { createClient } from "@/lib/supabase/client";
import TrailerModal from "./TrailerModal";

interface MovieCardProps {
    movie: EnrichedMovie;
    index: number;
}

export default function MovieCard({ movie, index }: MovieCardProps) {
    const [trailerOpen, setTrailerOpen] = useState(false);
    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);

    const posterUrl = getImageUrl(movie.poster_path, "w500");
    const backdropUrl = getImageUrl(movie.backdrop_path, "w1280");

    const handleSaveToWatchlist = async () => {
        setSaving(true);
        try {
            const supabase = createClient();
            const {
                data: { user },
            } = await supabase.auth.getUser();

            if (!user) {
                alert("لطفاً ابتدا وارد شوید");
                setSaving(false);
                return;
            }

            const { error } = await supabase.from("watchlist").insert({
                user_id: user.id,
                movie_id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                vote_average: movie.vote_average,
            });

            if (error) {
                if (error.code === "23505") {
                    // Duplicate
                    setSaved(true);
                } else {
                    console.error("Error saving to watchlist:", error);
                }
            } else {
                setSaved(true);
            }
        } catch (err) {
            console.error("Error saving to watchlist:", err);
        }
        setSaving(false);
    };

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.6,
                    delay: index * 0.12,
                    ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="group relative overflow-hidden rounded-2xl
                   bg-white/[0.03] backdrop-blur-xl 
                   border border-white/[0.06]
                   hover:border-purple-500/20 hover:bg-white/[0.06]
                   transition-all duration-500
                   hover:shadow-xl hover:shadow-purple-900/10"
            >
                {/* Backdrop glow on hover */}
                {backdropUrl && (
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700"
                        style={{
                            backgroundImage: `url(${backdropUrl})`,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                            filter: "blur(30px)",
                        }}
                    />
                )}

                <div className="relative flex flex-col sm:flex-row">
                    {/* Poster */}
                    <div className="relative w-full sm:w-44 flex-shrink-0">
                        {posterUrl ? (
                            <div className="relative aspect-[2/3] sm:aspect-auto sm:h-full overflow-hidden">
                                <img
                                    src={posterUrl}
                                    alt={movie.title}
                                    className="w-full h-full object-cover 
                             transition-transform duration-700 
                             group-hover:scale-105"
                                />
                                {/* Gradient overlay */}
                                <div
                                    className="absolute inset-0 
                              bg-gradient-to-t from-black/60 via-transparent to-transparent 
                              sm:bg-gradient-to-l sm:from-[#050505] sm:via-transparent"
                                />
                            </div>
                        ) : (
                            <div
                                className="aspect-[2/3] sm:h-full bg-white/5 
                              flex items-center justify-center"
                            >
                                <svg
                                    className="w-12 h-12 text-white/10"
                                    fill="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z" />
                                </svg>
                            </div>
                        )}

                        {/* Rating badge */}
                        {movie.vote_average > 0 && (
                            <div
                                className="absolute top-3 right-3 sm:top-auto sm:bottom-3
                              flex items-center gap-1 px-2.5 py-1 rounded-lg
                              bg-black/60 backdrop-blur-md border border-white/10"
                            >
                                <svg
                                    className="w-3.5 h-3.5 text-yellow-400"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                >
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span className="text-white text-xs font-semibold">
                                    {movie.vote_average.toFixed(1)}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between min-h-0">
                        {/* Header */}
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1 leading-tight">
                                {movie.title}
                            </h3>
                            {movie.original_title !== movie.title && (
                                <p className="text-xs text-white/30 mb-3 font-light">
                                    {movie.original_title}
                                </p>
                            )}
                            <p className="text-xs text-white/30 mb-4">{movie.year}</p>

                            {/* Gemini reasoning */}
                            <div
                                className="relative pr-4 mb-4 border-r-2 border-purple-500/40"
                            >
                                <p className="text-sm text-white/70 leading-relaxed">
                                    {movie.reason_fa}
                                </p>
                            </div>

                            {/* Overview */}
                            {movie.overview && (
                                <p
                                    className="text-xs text-white/30 leading-relaxed line-clamp-2 mb-4"
                                >
                                    {movie.overview}
                                </p>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-3 mt-auto pt-2">
                            {/* Watch Trailer */}
                            {movie.trailer_key && (
                                <button
                                    onClick={() => setTrailerOpen(true)}
                                    className="flex items-center gap-2 px-4 py-2 rounded-xl
                             bg-purple-500/10 border border-purple-500/20
                             text-purple-300 text-xs font-medium
                             hover:bg-purple-500/20 hover:border-purple-500/40
                             hover:text-purple-200
                             transition-all duration-300"
                                >
                                    <svg
                                        className="w-4 h-4"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    تریلر
                                </button>
                            )}

                            {/* Save to Watchlist */}
                            <button
                                onClick={handleSaveToWatchlist}
                                disabled={saved || saving}
                                className={`flex items-center gap-2 px-4 py-2 rounded-xl
                           text-xs font-medium transition-all duration-300
                           ${saved
                                        ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                                        : "bg-white/5 border border-white/10 text-white/50 hover:bg-white/10 hover:text-white/80"
                                    }`}
                            >
                                {saved ? (
                                    <svg
                                        className="w-4 h-4"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                ) : (
                                    <svg
                                        className="w-4 h-4"
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                        />
                                    </svg>
                                )}
                                {saving ? "..." : saved ? "ذخیره شد" : "ذخیره"}
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Trailer Modal */}
            <TrailerModal
                youtubeKey={movie.trailer_key}
                isOpen={trailerOpen}
                onClose={() => setTrailerOpen(false)}
                title={movie.title}
            />
        </>
    );
}
