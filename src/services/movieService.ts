import axios from 'axios';
import type { Movie } from '../types/movie';

export async function fetchMovies(
  query: string,
  page: number,
): Promise<{ movies: Movie[]; totalPages: number }> {
  const response = await axios.get<{ results: Movie[]; total_pages: number }>(
    'https://api.themoviedb.org/3/search/movie',
    {
      params: { query, page },
      headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}` },
    },
  );

  return {
    movies: response.data.results,
    totalPages: response.data.total_pages,
  };
}
