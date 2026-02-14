"use server";

import { getMovieSuggestions } from "@/lib/gemini";
import { searchMovie, getMovieDetails, getMovieVideos } from "@/lib/tmdb";
import { EnrichedMovie } from "@/lib/types";

export async function getSuggestions(
    userPrompt: string
): Promise<EnrichedMovie[]> {
    // Step 1: Ask Gemini for suggestions
    const suggestions = await getMovieSuggestions(userPrompt);

    // Step 2: Enrich each suggestion with TMDB data
    const enrichedMovies = await Promise.all(
        suggestions.map(async (suggestion) => {
            try {
                // Search TMDB for the movie
                const searchResult = await searchMovie(
                    suggestion.title,
                    suggestion.year
                );

                if (!searchResult) {
                    // Return a partial result if TMDB can't find it
                    return {
                        id: 0,
                        title: suggestion.title,
                        original_title: suggestion.title,
                        year: suggestion.year,
                        overview: "",
                        poster_path: null,
                        backdrop_path: null,
                        vote_average: 0,
                        release_date: suggestion.year,
                        reason_fa: suggestion.reason_fa,
                        trailer_key: null,
                        genre_ids: [],
                    } satisfies EnrichedMovie;
                }

                // Fetch detailed info (Persian overview fallback)
                const details = await getMovieDetails(searchResult.id);
                const overview = details?.overview || searchResult.overview || "";

                // Fetch trailer
                const trailerKey = await getMovieVideos(searchResult.id);

                return {
                    id: searchResult.id,
                    title: suggestion.title,
                    original_title: searchResult.original_title,
                    year: suggestion.year,
                    overview,
                    poster_path: searchResult.poster_path,
                    backdrop_path: searchResult.backdrop_path,
                    vote_average: searchResult.vote_average,
                    release_date: searchResult.release_date,
                    reason_fa: suggestion.reason_fa,
                    trailer_key: trailerKey,
                    genre_ids: searchResult.genre_ids || [],
                } satisfies EnrichedMovie;
            } catch (error) {
                console.error(
                    `Error enriching movie ${suggestion.title}:`,
                    error
                );
                return {
                    id: 0,
                    title: suggestion.title,
                    original_title: suggestion.title,
                    year: suggestion.year,
                    overview: "",
                    poster_path: null,
                    backdrop_path: null,
                    vote_average: 0,
                    release_date: suggestion.year,
                    reason_fa: suggestion.reason_fa,
                    trailer_key: null,
                    genre_ids: [],
                } satisfies EnrichedMovie;
            }
        })
    );

    // Step 3: Return enriched movies
    return enrichedMovies;
}
