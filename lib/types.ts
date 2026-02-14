export interface GeminiSuggestion {
  title: string;
  year: string;
  reason_fa: string;
}

export interface TMDBMovie {
  id: number;
  title: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids: number[];
}

export interface MovieVideo {
  key: string;
  site: string;
  type: string;
  name: string;
}

export interface EnrichedMovie {
  id: number;
  title: string;
  original_title: string;
  year: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string;
  reason_fa: string;
  trailer_key: string | null;
  genre_ids: number[];
}

export interface WatchlistItem {
  id: string;
  user_id: string;
  movie_id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  created_at: string;
}
