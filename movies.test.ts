import { describe, expect, it } from 'vitest';
import { filterMovies, getMovieBySlug, getMovies } from './movies';

describe('catálogo OscarFlix', () => {
  it('contiene 50 películas distribuidas en cinco ediciones', () => {
    expect(getMovies()).toHaveLength(50);
    expect(new Set(getMovies().map((movie) => movie.ceremony))).toEqual(new Set([2022, 2023, 2024, 2025, 2026]));
  });

  it('encuentra una película por su slug y devuelve undefined si no existe', () => {
    expect(getMovieBySlug('oppenheimer')?.title).toBe('Oppenheimer');
    expect(getMovieBySlug('pelicula-inventada')).toBeUndefined();
  });

  it('filtra por edición y búsqueda sin distinguir mayúsculas', () => {
    expect(filterMovies({ year: 2024 })).toHaveLength(10);
    expect(filterMovies({ search: 'OPPENHEIMER' })).toHaveLength(1);
    expect(filterMovies({ year: 2025, search: 'dune' })).toHaveLength(1);
  });

  it('no devuelve resultados cuando la búsqueda no coincide', () => {
    expect(filterMovies({ search: 'título inexistente' })).toHaveLength(0);
  });
});
