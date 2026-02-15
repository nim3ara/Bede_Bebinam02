"use client";

import { createClient } from "@/lib/supabase/client";
import { useEffect, useState } from "react";
import type { User, AuthChangeEvent, Session } from "@supabase/supabase-js";

export default function AuthButton() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const supabase = createClient();

    useEffect(() => {
        const getUser = async () => {
            const {
                data: { user },
            } = await supabase.auth.getUser();
            setUser(user);
            setLoading(false);
        };
        getUser();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(async (_event: AuthChangeEvent, session: Session | null) => {
            setUser(session?.user ?? null);

            if (session?.user) {
                // Sync guest watchlist to Supabase
                const localData = localStorage.getItem("guest_watchlist");
                if (localData) {
                    try {
                        const list = JSON.parse(localData);
                        if (list.length > 0) {
                            for (const movie of list) {
                                await supabase.from("watchlist").insert({
                                    user_id: session.user.id,
                                    movie_id: movie.id,
                                    title: movie.title,
                                    poster_path: movie.poster_path,
                                    vote_average: movie.vote_average,
                                });
                            }
                            localStorage.removeItem("guest_watchlist");
                            // Optionally refresh the page or state
                            window.dispatchEvent(new Event("watchlist-synced"));
                        }
                    } catch (e) {
                        console.error("Error syncing watchlist", e);
                    }
                }
            }
        });

        return () => subscription.unsubscribe();
    }, [supabase.auth]);

    const handleSignIn = async () => {
        await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
            },
        });
    };

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        setUser(null);
    };

    if (loading) {
        return (
            <div className="h-10 w-10 rounded-full bg-white/5 animate-pulse" />
        );
    }

    if (user) {
        return (
            <div className="flex items-center gap-3">
                <div className="relative group">
                    {user.user_metadata?.avatar_url ? (
                        <img
                            src={user.user_metadata.avatar_url}
                            alt="Avatar"
                            className="h-9 w-9 rounded-full border-2 border-purple-500/50 cursor-pointer 
                         transition-all duration-300 group-hover:border-purple-400"
                        />
                    ) : (
                        <div
                            className="h-9 w-9 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 
                          flex items-center justify-center text-white text-sm font-bold cursor-pointer"
                        >
                            {user.email?.charAt(0).toUpperCase()}
                        </div>
                    )}
                </div>
                <button
                    onClick={handleSignOut}
                    className="text-sm text-white/50 hover:text-white transition-colors duration-300"
                >
                    خروج
                </button>
            </div>
        );
    }

    return (
        <button
            onClick={handleSignIn}
            className="flex items-center gap-2 px-4 py-2 rounded-xl
                 bg-white/5 backdrop-blur-md border border-white/10
                 text-white/80 text-sm
                 hover:bg-white/10 hover:border-purple-500/30 hover:text-white
                 transition-all duration-300"
        >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                />
                <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
            </svg>
            ورود با گوگل
        </button>
    );
}
