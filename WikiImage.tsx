'use client';

import { useEffect, useState } from 'react';
import { localCover } from '@/lib/covers';
import { filmSearchQueries, pickFilmPage, pickPersonPage, WikiPage } from '@/lib/wikiMatch';

type Props = {
  query: string;
  kind: 'movie' | 'person';
  className?: string;
  alt?: string;
  /** Año de estreno de la película (año de ceremonia - 1). */
  year?: number;
  /** Director/a: junto con el año, desambigua remakes y títulos repetidos. */
  director?: string;
};

// Caché en memoria (clave -> URL de la imagen, o null si no existe): solo guardamos
// resultados definitivos, nunca fallos de red, para que se reintenten.
const imageCache = new Map();

// Cola sencilla: la web lanza decenas de búsquedas a la vez y Wikipedia
// responde con 429 si se le satura, que era una causa de portadas que no cargaban.
const MAX_CONCURRENT = 4;
let running = 0;
const waiting: (() => void)[] = [];

async function searchWikipedia(search: string, attempt = 0) {
  const params = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    generator: 'search',
    gsrsearch: search,
    gsrlimit: '10',
    prop: 'pageimages|categories|extracts',
    piprop: 'thumbnail',
    pithumbsize: '800',
    cllimit: 'max',
    exintro: '1',
    explaintext: '1',
    exlimit: 'max',
    exchars: '600',
  });
  const response = await fetch(`https://en.wikipedia.org/w/api.php?${params.toString()}`);
  if (response.status === 429 || response.status >= 500) {
    if (attempt < 2) {
      await new Promise((resolve) => setTimeout(resolve, 600 * (attempt + 1)));
      return searchWikipedia(search, attempt + 1);
    }
  }
  if (!response.ok) throw new Error('Wikipedia image search failed');
  const data = await response.json();
  const pages: WikiPage[] = Object.values(data.query?.pages ?? {});
  return pages;
}

// Igual que searchWikipedia, pero como mucho MAX_CONCURRENT búsquedas a la vez.
async function limitedSearch(search: string) {
  if (running >= MAX_CONCURRENT) await new Promise<void>((resolve) => waiting.push(resolve));
  running++;
  try {
    return await searchWikipedia(search);
  } finally {
    running--;
    const next = waiting.shift();
    if (next) next();
  }
}

async function findImage(kind: 'movie' | 'person', query: string, year?: number, director?: string) {
  // (el JSON local ya se consulta en el componente; aquí solo se llega si no hay portada local o ha fallado)
  if (kind === 'person') {
    const pages = await limitedSearch(query);
    return pickPersonPage(pages, query)?.thumbnail?.source ?? null;
  }
  // Película: título + año + director, de más a menos específico.
  for (const search of filmSearchQueries({ title: query, year, director })) {
    const pages = await limitedSearch(search);
    const match = pickFilmPage(pages, { title: query, year, director });
    if (match?.thumbnail?.source) return match.thumbnail.source;
  }
  return null;
}

export default function WikiImage({ query, kind, className = '', alt, year, director }: Props) {
  const key = `${kind}:${query}:${year ?? ''}:${director ?? ''}`;
  // 1.º covers.json (instantáneo, sin red a Wikipedia); 2.º caché; 3.º búsqueda en Wikipedia.
  const local = localCover(kind, query, year);
  const [failedLocal, setFailedLocal] = useState<string | null>(null);
  const usableLocal = local && local !== failedLocal ? local : null;
  const [src, setSrc] = useState<string | null>(usableLocal ?? imageCache.get(key) ?? null);
  const [loaded, setLoaded] = useState(Boolean(usableLocal) || imageCache.has(key));

  useEffect(() => {
    let active = true;
    if (usableLocal) {
      setSrc(usableLocal);
      setLoaded(true);
      return;
    }
    if (imageCache.has(key)) {
      setSrc(imageCache.get(key) ?? null);
      setLoaded(true);
      return;
    }

    setSrc(null);
    setLoaded(false);
    findImage(kind, query, year, director)
      .then((image) => {
        imageCache.set(key, image);
        if (active) setSrc(image);
      })
      .catch(() => { if (active) setSrc(null); }) // fallo de red: sin caché, se reintenta al volver a montar
      .finally(() => { if (active) setLoaded(true); });
    return () => { active = false; };
  }, [key, kind, query, year, director, usableLocal]);

  return (
    <div className={`${className} wiki-image ${src ? 'has-image' : ''}`} aria-label={alt ?? query}>
      {src && (
        <img
          src={src}
          alt={alt ?? query}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => {
            // Si la URL local falla, se prueba con Wikipedia.
            if (usableLocal) { setFailedLocal(usableLocal); return; }
            imageCache.set(key, null); setSrc(null);
          }}
        />
      )}
      {!src && <span className="wiki-image-fallback" aria-hidden="true">{kind === 'movie' ? 'OSCARFLIX' : query.split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span>}
      {!loaded && <span className="wiki-image-loading" aria-hidden="true" />}
    </div>
  );
}
