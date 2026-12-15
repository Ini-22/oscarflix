import { movies } from './data';
import { Movie } from './types';

// data.ts ya está escrito en el orden en que se muestra el catálogo (edición más
// reciente primero y, dentro de cada edición, por título), así que solo hace falta
// ordenar por edición. toSorted devuelve un array nuevo y es estable: no mueve
// el orden que ya tienen las películas de una misma edición.
export function getMovies(): Movie[] {
  return movies.toSorted((a, b) => b.ceremony - a.ceremony);
}

export function getMovieBySlug(slug: string): Movie | undefined {
  return movies.find((movie) => movie.slug === slug);
}

export function filterMovies(options: { year?: number; search?: string } = {}): Movie[] {
  // Pasamos todo a mayúsculas para que la búsqueda no distinga mayúsculas de minúsculas.
  const query = (options.search ?? '').trim().toUpperCase();
  return getMovies().filter((movie) => {
    const matchesYear = options.year === undefined || movie.ceremony === options.year;
    const matchesSearch = query === ''
      || movie.title.toUpperCase().includes(query)
      || movie.director.toUpperCase().includes(query)
      || movie.genre.toUpperCase().includes(query);
    return matchesYear && matchesSearch;
  });
}
