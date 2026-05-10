export interface Movie {
  id: number;
  title?: string;
  original_title?: string;
  overview?: string;
  poster_path?: string | null;
  release_date?: string;
  vote_average?: number;
}

export interface MovieSearchResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

export interface CreditPerson {
  id: number;
  name: string;
  original_name?: string;
  character?: string;
  job?: string;
  department?: string;
  known_for_department?: string;
  profile_path?: string | null;
  order?: number;
}

export interface MovieCreditsResponse {
  id: number;
  cast: CreditPerson[];
  crew: CreditPerson[];
}

export interface PersonDetails {
  id: number;
  name: string;
  profile_path?: string | null;
  also_known_as?: string[];
  birthday?: string | null;
  deathday?: string | null;
  place_of_birth?: string | null;
  biography?: string;
}

export interface PersonMovieCreditsResponse {
  cast: Movie[];
  crew: Movie[];
}
