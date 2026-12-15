'use client';

import { useMemo, useState } from 'react';
import MovieCard from './MovieCard';
import { Movie } from '@/lib/types';

const years = [2026, 2025, 2024, 2023, 2022];

export default function MovieCatalog({ initialMovies }: { initialMovies: Movie[] }) {
  const [movies, setMovies] = useState(initialMovies);
  const [search, setSearch] = useState('');
  const [year, setYear] = useState('all');
  const [loading, setLoading] = useState(false);

  const countLabel = useMemo(() => `${movies.length} ${movies.length === 1 ? 'película' : 'películas'}`, [movies.length]);

  async function applyFilters(nextSearch = search, nextYear = year) {
    setLoading(true);
    const params = new URLSearchParams();
    if (nextSearch.trim()) params.set('search', nextSearch.trim());
    if (nextYear !== 'all') params.set('year', nextYear);
    try {
      const response = await fetch(`/api/peliculas?${params.toString()}`);
      if (!response.ok) throw new Error('No se pudo consultar el catálogo');
      const data: { movies: Movie[] } = await response.json();
      setMovies(data.movies);
    } catch {
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="catalog-section" id="catalogo">
      <div className="catalog-toolbar">
        <div>
          <p className="eyebrow">LA COLECCIÓN</p>
          <h2>Películas nominadas</h2>
          <p className="muted">{countLabel} · Categoría Mejor Película</p>
        </div>
        <div className="filters">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input value={search} onChange={(e) => { setSearch(e.target.value); applyFilters(e.target.value, year); }} placeholder="Buscar película, director..." aria-label="Buscar películas" />
          </label>
          <select aria-label="Filtrar por edición" value={year} onChange={(e) => { setYear(e.target.value); applyFilters(search, e.target.value); }}>
            <option value="all">Todas las ediciones</option>
            {years.map((item) => <option key={item} value={item}>Óscar {item}</option>)}
          </select>
        </div>
      </div>
      {loading && <p className="status">Actualizando catálogo…</p>}
      {!loading && movies.length === 0 && <div className="empty-state"><span>✦</span><h3>No hay resultados</h3><p>Prueba con otro título o selecciona otra edición.</p></div>}
      <div className="movie-grid">{movies.map((movie) => <MovieCard key={movie.slug} movie={movie} />)}</div>
    </section>
  );
}
