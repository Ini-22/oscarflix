// Portadas y fotos locales (src/lib/covers.json). Se consultan ANTES que Wikipedia.
// Claves del JSON: "movie:Título:año-de-estreno" y "person:Nombre".
import coversData from './covers.json';
import { normalize } from './wikiMatch';

type Kind = 'movie' | 'person';

function buildIndex(data: Record<string, string>) {
  const exact = new Map<string, string>();   // movie|TITULO|2021, person|NOMBRE
  const byTitle = new Map<string, string[]>(); // movie|TITULO -> urls (para ignorar el año si es único)
  for (const [rawKey, url] of Object.entries(data)) {
    const sep = rawKey.indexOf(':');
    const kind = rawKey.slice(0, sep);
    const rest = rawKey.slice(sep + 1);
    if (!url || (kind !== 'movie' && kind !== 'person')) continue;
    if (kind === 'person') {
      exact.set(`person|${normalize(rest)}`, url);
      continue;
    }
    // El título puede contener ":" ("Dune: Part Two:2024"): el año es lo que hay tras el último ":".
    const last = rest.lastIndexOf(':');
    const year = rest.slice(last + 1);
    const hasYear = /^\d{4}$/.test(year);
    const title = normalize(hasYear ? rest.slice(0, last) : rest);
    exact.set(`movie|${title}|${hasYear ? year : ''}`, url);
    byTitle.set(`movie|${title}`, [...(byTitle.get(`movie|${title}`) ?? []), url]);
  }
  return { exact, byTitle };
}

const index = buildIndex(coversData as Record<string, string>);

/** URL local de la portada/foto, o null si no está en covers.json. */
export function localCover(kind: Kind, query: string, year?: number): string | null {
  const name = normalize(query);
  if (kind === 'person') return index.exact.get(`person|${name}`) ?? null;
  const exact = index.exact.get(`movie|${name}|${year ?? ''}`);
  if (exact) return exact;
  // Sin coincidencia de año: vale si ese título solo aparece una vez en el JSON.
  const same = index.byTitle.get(`movie|${name}`);
  return same && same.length === 1 ? same[0] : null;
}
