"use client";

import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
        // Return a mock client during build/prerender when env vars aren't available
        return {
            auth: {
                getUser: async () => ({ data: { user: null }, error: null }),
                onAuthStateChange: () => ({
                    data: { subscription: { unsubscribe: () => { } } },
                }),
                signInWithOAuth: async () => ({ data: null, error: null }),
                signOut: async () => ({ error: null }),
            },
            from: () => ({
                insert: async () => ({ data: null, error: null }),
                select: async () => ({ data: [], error: null }),
                delete: async () => ({ data: null, error: null }),
            }),
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any;
    }

    return createBrowserClient(supabaseUrl, supabaseKey);
}
