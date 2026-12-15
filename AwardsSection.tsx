'use client';

import { useMemo, useState } from 'react';
import { awardEditions } from '@/lib/awards';
import { movies } from '@/lib/data';
import WikiImage from './WikiImage';

// El director sale del catálogo (solo cubre Mejor película); en el resto es undefined
// y la búsqueda se apoya únicamente en título + año.
function directorOf(film: string, ceremony: number) {
  return movies.find((movie) => movie.title === film && movie.ceremony === ceremony)?.director;
}

export default function AwardsSection() {
  const [year, setYear] = useState(2026);
  const [categoryId, setCategoryId] = useState('all');
  const edition = useMemo(() => awardEditions.find((item) => item.year === year) ?? awardEditions[0], [year]);
  const categories = categoryId === 'all'
    ? edition.categories
    : edition.categories.filter((item) => item.id === categoryId);

  function changeYear(value: number) {
    setYear(value);
    setCategoryId('all');
  }

  return (
    <section className="awards-section" id="premios">
      <div className="awards-heading">
        <p className="eyebrow gold">GANADORES Y NOMINADOS</p>
        <h2>Los premios<br /><em>Óscar.</em></h2>
        <p>Selecciona una edición y consulta las nominaciones y sus ganadores por categoría.</p>
      </div>

      <div className="awards-controls awards-controls-top">
        <div className="award-filter">
          <label htmlFor="award-year">AÑO DE LA CEREMONIA</label>
          <select id="award-year" value={year} onChange={(event) => changeYear(Number(event.target.value))}>
            {awardEditions.map((item) => <option key={item.year} value={item.year}>Óscar {item.year}</option>)}
          </select>
        </div>
        <div className="award-filter">
          <label htmlFor="award-category">CATEGORÍA</label>
          <select id="award-category" value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
            <option value="all">Todas las categorías</option>
            {edition.categories.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
          </select>
        </div>
      </div>

      <div className={`award-results ${categoryId === 'all' ? 'award-results-all' : ''}`}>
        {categories.map((category) => {
          // Mejor película y película internacional se ilustran con la portada del título;
          // en el resto de categorías se muestra la foto de la persona nominada.
          const isFilmCategory = category.id === 'picture' || category.id === 'international';
          // La etiqueta de ganador va en femenino en las películas y en las categorías de actriz.
          const isFeminine = isFilmCategory || category.id === 'actress' || category.id === 'supporting-actress';

          return (
            <article className="award-category-card" key={`${year}-${category.id}`}>
              <div className="award-results-title"><span>{category.name}</span><small>ÓSCAR {year}</small></div>
              <div className="nominee-list">
                {category.nominees.map((nominee) => (
                  <div className={`nominee ${nominee.winner ? 'is-winner' : ''}`} key={`${category.id}-${nominee.name}-${nominee.film}`}>
                    <WikiImage
                      query={isFilmCategory ? nominee.film : nominee.name}
                      kind={isFilmCategory ? 'movie' : 'person'}
                      year={year - 1}
                      director={isFilmCategory ? directorOf(nominee.film, year) : undefined}
                      className="nominee-image"
                      alt={isFilmCategory ? `Portada de ${nominee.film}` : `Fotografía de ${nominee.name}`}
                    />
                    <div className="nominee-copy"><strong>{nominee.name}</strong><span>{nominee.film}</span></div>
                    {nominee.winner && <span className="winner-tag">{isFeminine ? 'GANADORA' : 'GANADOR'}</span>}
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
      <p className="awards-note">El año indicado corresponde al año de la ceremonia. La selección «Todas las categorías» muestra todas las categorías incorporadas para esa edición.</p>
    </section>
  );
}
