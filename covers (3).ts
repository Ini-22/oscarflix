// Completa src/lib/covers.json con las portadas/fotos que falten, buscándolas en Wikipedia.
// Uso: npm run covers            (solo añade lo que falta; no toca lo que ya hay)
//      npm run covers -- --all   (vuelve a buscarlo todo)
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { awardEditions } from '../src/lib/awards';
import { movies } from '../src/lib/data';
import { filmSearchQueries, pickFilmPage, pickPersonPage, WikiPage } from '../src/lib/wikiMatch';

const FILE = resolve(process.cwd(), 'src/lib/covers.json'); // npm run se ejecuta en la raíz del proyecto
const refreshAll = process.argv.includes('--all');
const covers: Record<string, string> = refreshAll ? {} : JSON.parse(readFileSync(FILE, 'utf8'));

type Target = { key: string; kind: 'movie' | 'person'; query: string; year?: number; director?: string };
const targets = new Map<string, Target>();
const add = (target: Target) => { if (!targets.has(target.key)) targets.set(target.key, target); };

const directorOf = (film: string, ceremony: number) =>
  movies.find((movie) => movie.title === film && movie.ceremony === ceremony)?.director;

for (const movie of movies) {
  add({ key: `movie:${movie.title}:${movie.ceremony - 1}`, kind: 'movie', query: movie.title, year: movie.ceremony - 1, director: movie.director });
}
for (const edition of awardEditions) {
  for (const category of edition.categories) {
    const isFilmCategory = category.id === 'picture' || category.id === 'international';
    for (const nominee of category.nominees) {
      if (isFilmCategory) {
        add({ key: `movie:${nominee.film}:${edition.year - 1}`, kind: 'movie', query: nominee.film, year: edition.year - 1, director: directorOf(nominee.film, edition.year) });
      } else {
        add({ key: `person:${nominee.name}`, kind: 'person', query: nominee.name });
      }
    }
  }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function search(text: string, attempt = 0): Promise<WikiPage[]> {
  const params = new URLSearchParams({
    action: 'query', format: 'json', generator: 'search', gsrsearch: text, gsrlimit: '10',
    prop: 'pageimages|categories|extracts', piprop: 'thumbnail', pithumbsize: '800',
    cllimit: 'max', exintro: '1', explaintext: '1', exlimit: 'max', exchars: '600',
  });
  const response = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, {
    headers: { 'User-Agent': 'OscarFlix-covers-script/1.0 (proyecto academico)' },
  });
  if ((response.status === 429 || response.status >= 500) && attempt < 3) {
    await sleep(1000 * (attempt + 1));
    return search(text, attempt + 1);
  }
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  return Object.values(data.query?.pages ?? {}) as WikiPage[];
}

async function find(target: Target) {
  if (target.kind === 'person') {
    return pickPersonPage(await search(target.query), target.query)?.thumbnail?.source ?? null;
  }
  for (const text of filmSearchQueries({ title: target.query, year: target.year, director: target.director })) {
    const match = pickFilmPage(await search(text), { title: target.query, year: target.year, director: target.director });
    if (match?.thumbnail?.source) return match.thumbnail.source;
  }
  return null;
}

async function main() {
  const pending = [...targets.values()].filter((target) => !covers[target.key]);
  console.log(`${targets.size} imágenes necesarias, ${pending.length} por buscar.`);

  const notFound: string[] = [];
  for (const [i, target] of pending.entries()) {
    try {
      const url = await find(target);
      if (url) { covers[target.key] = url; console.log(`[${i + 1}/${pending.length}] OK   ${target.key}`); }
      else { notFound.push(target.key); console.log(`[${i + 1}/${pending.length}] ---  ${target.key} (no encontrada)`); }
    } catch (error) {
      notFound.push(target.key);
      console.log(`[${i + 1}/${pending.length}] ERR  ${target.key}: ${(error as Error).message}`);
    }
    await sleep(300);
  }

  writeFileSync(FILE, JSON.stringify(covers, null, 2) + '\n');
  console.log(`\ncovers.json guardado con ${Object.keys(covers).length} entradas.`);
  if (notFound.length) console.log('Sin imagen (se buscarán en directo o saldrá el marcador):\n  ' + notFound.join('\n  '));
}

main().catch((error) => { console.error(error); process.exit(1); });
