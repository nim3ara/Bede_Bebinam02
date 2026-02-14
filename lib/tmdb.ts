const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";

function getApiKey(): string {
    return process.env.TMDB_API_KEY || "";
}

export function getImageUrl(
    path: string | null,
    size: string = "w500"
): string {
    if (!path) return "";
    return `${TMDB_IMAGE_BASE}/${size}${path}`;
}

export async function searchMovie(
    title: string,
    year?: string
): Promise<{ id: number; poster_path: string | null; backdrop_path: string | null; vote_average: number; release_date: string; overview: string; original_title: string; genre_ids: number[] } | null> {
    const params = new URLSearchParams({
        api_key: getApiKey(),
        query: title,
        language: "fa",
    });
    if (year) {
        params.append("year", year);
    }

    const res = await fetch(`${TMDB_BASE_URL}/search/movie?${params.toString()}`);
    const data = await res.json();

    if (!data.results || data.results.length === 0) {
        // Fallback: try English search
        const enParams = new URLSearchParams({
            api_key: getApiKey(),
            query: title,
        });
        if (year) {
            enParams.append("year", year);
        }
        const enRes = await fetch(`${TMDB_BASE_URL}/search/movie?${enParams.toString()}`);
        const enData = await enRes.json();

        if (!enData.results || enData.results.length === 0) {
            return null;
        }
        return enData.results[0];
    }

    return data.results[0];
}

export async function getMovieDetails(
    movieId: number
): Promise<{ overview: string; runtime: number; genres: { id: number; name: string }[] } | null> {
    const params = new URLSearchParams({
        api_key: getApiKey(),
        language: "fa",
    });

    const res = await fetch(`${TMDB_BASE_URL}/movie/${movieId}?${params.toString()}`);
    const data = await res.json();

    // If Persian overview is empty, fetch English
    if (!data.overview) {
        const enParams = new URLSearchParams({
            api_key: getApiKey(),
            language: "en-US",
        });
        const enRes = await fetch(`${TMDB_BASE_URL}/movie/${movieId}?${enParams.toString()}`);
        const enData = await enRes.json();
        return enData;
    }

    return data;
}

export async function getMovieVideos(movieId: number): Promise<string | null> {
    const params = new URLSearchParams({
        api_key: getApiKey(),
        language: "en-US",
    });

    const res = await fetch(
        `${TMDB_BASE_URL}/movie/${movieId}/videos?${params.toString()}`
    );
    const data = await res.json();

    if (!data.results || data.results.length === 0) return null;

    // Prefer official trailers
    const trailer = data.results.find(
        (v: { type: string; site: string }) =>
            v.type === "Trailer" && v.site === "YouTube"
    );

    if (trailer) return trailer.key;

    // Fallback to any YouTube video
    const anyYT = data.results.find(
        (v: { site: string }) => v.site === "YouTube"
    );
    return anyYT ? anyYT.key : null;
}
