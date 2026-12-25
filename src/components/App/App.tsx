import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import ReactPaginateModule from 'react-paginate';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import type { Movie } from '../../types/movie';
import { fetchMovies } from '../../services/movieService';

import SearchBar from '../SearchBar/SearchBar';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieGrid from '../MovieGrid/MovieGrid';
import MovieModal from '../MovieModal/MovieModal';

import css from './App.module.css';

// Workaround for ReactPaginate default export issue
const ReactPaginate =
  (ReactPaginateModule as typeof ReactPaginateModule & { default?: typeof ReactPaginateModule })
    .default ?? ReactPaginateModule;

function App() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ['movies', searchQuery, page],
    queryFn: () => fetchMovies(searchQuery, page),
    enabled: !!searchQuery,
    placeholderData: keepPreviousData,
  });

  const totalPages = data?.totalPages || 0;
  const movies = data?.movies || [];

  useEffect(() => {
    if (movies.length === 0 && searchQuery && !isLoading && !isError) {
      toast.error('No movies found for your request.');
    }
  }, [movies.length, searchQuery, isLoading, isError]);

  const handleSubmit = async (formData: FormData) => {
    const query = formData.get('query') as string;
    setSearchQuery(query);
    setPage(1);
  };

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const closeModal = () => setSelectedMovie(null);

  return (
    <div className={css.app}>
      <SearchBar onSubmit={handleSubmit} />

      <Toaster position="top-center" reverseOrder={false} />

      {isLoading && <Loader />}
      {isError && <ErrorMessage />}

      {totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={5}
          marginPagesDisplayed={1}
          onPageChange={({ selected }) => setPage(selected + 1)}
          forcePage={page - 1}
          containerClassName={css.pagination}
          activeClassName={css.active}
          nextLabel="→"
          previousLabel="←"
        />
      )}

      {movies.length > 0 && <MovieGrid onSelect={handleSelectMovie} movies={movies} />}

      {selectedMovie && <MovieModal movie={selectedMovie} onClose={closeModal} />}
    </div>
  );
}

export default App;
