"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { EnrichedMovie } from "@/lib/types";

interface WatchlistContextType {
    watchlistIds: number[];
    addToWatchlist: (movie: EnrichedMovie) => Promise<boolean>;
    removeFromWatchlist: (movieId: number) => Promise<boolean>;
    refresh: () => Promise<void>;
}

const WatchlistContext = createContext<WatchlistContextType | undefined>(undefined);

export function WatchlistProvider({ children }: { children: React.ReactNode }) {
    const [watchlistIds, setWatchlistIds] = useState<number[]>([]);
    const supabase = createClient();

    const fetchWatchlist = async () => {
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
            const { data, error } = await supabase
                .from("watchlist")
                .select("movie_id")
                .eq("user_id", user.id);

            if (!error && data) {
                setWatchlistIds(data.map((item: any) => item.movie_id));
            }
        } else {
            const localData = localStorage.getItem("guest_watchlist");
            if (localData) {
                try {
                    const parsed = JSON.parse(localData);
                    setWatchlistIds(parsed.map((m: any) => m.id));
                } catch (e) {
                    console.error("Error parsing local watchlist", e);
                }
            } else {
                setWatchlistIds([]);
            }
        }
    };

    useEffect(() => {
        fetchWatchlist();

        // Listen for sync events or auth changes
        const handleSync = () => fetchWatchlist();
        window.addEventListener("watchlist-synced", handleSync);

        const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
            fetchWatchlist();
        });

        return () => {
            window.removeEventListener("watchlist-synced", handleSync);
            subscription.unsubscribe();
        };
    }, []);

    const addToWatchlist = async (movie: EnrichedMovie) => {
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
            const { error } = await supabase.from("watchlist").insert({
                user_id: user.id,
                movie_id: movie.id,
                title: movie.title,
                poster_path: movie.poster_path,
                vote_average: movie.vote_average,
            });
            if (!error || error?.code === "23505") {
                setWatchlistIds(prev => [...new Set([...prev, movie.id])]);
                return true;
            }
            return false;
        } else {
            const localData = localStorage.getItem("guest_watchlist");
            let list = localData ? JSON.parse(localData) : [];
            if (!list.find((m: any) => m.id === movie.id)) {
                list.push({
                    id: movie.id,
                    title: movie.title,
                    poster_path: movie.poster_path,
                    vote_average: movie.vote_average
                });
                localStorage.setItem("guest_watchlist", JSON.stringify(list));
                setWatchlistIds(prev => [...new Set([...prev, movie.id])]);
            }
            return true;
        }
    };

    const removeFromWatchlist = async (movieId: number) => {
        const { data: { user } } = await supabase.auth.getUser();

        if (user) {
            const { error } = await supabase
                .from("watchlist")
                .delete()
                .eq("user_id", user.id)
                .eq("movie_id", movieId);

            if (!error) {
                setWatchlistIds(prev => prev.filter(id => id !== movieId));
                return true;
            }
            return false;
        } else {
            const localData = localStorage.getItem("guest_watchlist");
            if (localData) {
                let list = JSON.parse(localData);
                list = list.filter((m: any) => m.id !== movieId);
                localStorage.setItem("guest_watchlist", JSON.stringify(list));
                setWatchlistIds(prev => prev.filter(id => id !== movieId));
            }
            return true;
        }
    };

    return (
        <WatchlistContext.Provider value={{ watchlistIds, addToWatchlist, removeFromWatchlist, refresh: fetchWatchlist }}>
            {children}
        </WatchlistContext.Provider>
    );
}

export function useWatchlist() {
    const context = useContext(WatchlistContext);
    if (context === undefined) {
        throw new Error("useWatchlist must be used within a WatchlistProvider");
    }
    return context;
}
