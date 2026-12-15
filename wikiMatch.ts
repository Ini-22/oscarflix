// Lógica pura (sin red ni React) para elegir la página de Wikipedia correcta
// de una película. Se separa de WikiImage para poder testearla.

export type WikiPage = {
  title: string;
  extract?: string;
  thumbnail?: { source?: string };
  categories?: { title: string }[];
};

export type FilmQuery = { title: string; year?: number; director?: string };

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';

// Letras con tilde y la letra "limpia" que les corresponde, en el mismo orden:
// la 1.ª de ACCENTED se convierte en la 1.ª de PLAIN, y así sucesivamente.
const ACCENTED = 'ÀÁÂÃÄÅÇÈÉÊËÌÍÎÏÑÒÓÔÕÖÙÚÛÜÝĀĂĄĆĈĊČĎĒĔĖĘĚĜĞĠĢĤĨĪĬĮİĴĶĹĻĽŃŅŇŌŎŐŔŖŘŚŜŞŠŢŤŨŪŬŮŰŲŴŶŸŹŻŽ';
const PLAIN = 'AAAAAACEEEEIIIINOOOOOUUUUYAAACCCCDEEEEEGGGGHIIIIIJKLLLNNNOOORRRSSSSTTUUUUUUWYYZZZ';

function removeAccent(letter: string) {
  for (let i = 0; i < ACCENTED.length; i++) {
    if (ACCENTED[i] === letter) return PLAIN[i];
  }
  return letter;
}

function isDigits(text: string) {
  if (text === '') return false;
  for (const character of text) {
    if (!DIGITS.includes(character)) return false;
  }
  return true;
}

function isLetters(text: string) {
  for (const character of text.toUpperCase()) {
    if (!LETTERS.includes(character)) return false;
  }
  return true;
}

const isYear = (text: string) => text.length === 4 && isDigits(text);

/**
 * Deja solo letras y números sin tildes, en MAYÚSCULAS y separados por un único espacio:
 * "Emilia Pérez (2024 film)" -> "EMILIA PEREZ 2024 FILM"
 */
export function normalize(value: string) {
  let result = '';
  let pendingSpace = false;
  for (const character of value.toUpperCase()) {
    const letter = removeAccent(character);
    if (LETTERS.includes(letter) || DIGITS.includes(letter)) {
      if (pendingSpace && result !== '') result += ' ';
      result += letter;
      pendingSpace = false;
    } else {
      pendingSpace = true;
    }
  }
  return result;
}

/** Quita el paréntesis final del título: "Dune (2021 film)" -> "DUNE" */
function baseTitle(title: string) {
  const parts = title.split('(');
  const pieces = parts[parts.length - 1].split(')');
  // Solo se quita el último paréntesis si el título termina justo en él.
  if (parts.length > 1 && pieces.length === 2 && pieces[1].trim() === '') parts.pop();
  return normalize(parts.join('('));
}

/** ¿Aparece la palabra completa en el texto? ("film" sí está en "a 2021 film.", pero no en "films") */
function hasWord(text: string, word: string) {
  return normalize(text).split(' ').some((item) => item === word);
}

const DIRECTOR_SEPARATORS = [',', '&', '/', ' Y ', ' AND '];

/** Apellidos de uno o varios directores: "Daniel Kwan, Daniel Scheinert" -> ["KWAN","SCHEINERT"] */
export function directorSurnames(director?: string) {
  if (!director) return [];
  let names = [director.toUpperCase()];
  for (const separator of DIRECTOR_SEPARATORS) {
    names = names.flatMap((name) => name.split(separator));
  }
  const surnames: string[] = [];
  for (const name of names) {
    const surname = normalize(name).split(' ').pop();
    if (surname && surname.length > 2) surnames.push(surname);
  }
  return surnames;
}

/** Categorías tipo "Category:2021 science fiction films" -> 2021 */
function yearOfCategory(title: string) {
  for (const part of title.split(':')) {
    const words = normalize(part).split(' ');
    for (let i = 0; i < words.length; i++) {
      const later = words.slice(i + 1);
      if (isYear(words[i]) && later.some((word) => word === 'FILM' || word === 'FILMS')) {
        return Number(words[i]);
      }
    }
  }
  return undefined;
}

/** Primera frase tipo "Dune is a 2021 American epic science fiction film": año (1800-2099) seguido de "film". */
function yearOfIntro(intro: string) {
  for (const sentence of intro.split('.')) {
    const words = normalize(sentence).split(' ');
    for (let i = 0; i < words.length; i++) {
      if (isYear(words[i]) && Number(words[i]) >= 1800 && Number(words[i]) <= 2099) {
        // Solo cuenta si "film" aparece pronto (unas 80 letras) después del año.
        let length = 0;
        for (const word of words.slice(i + 1)) {
          length += word.length + 1;
          if (length > 80) break;
          if (word === 'FILM') return Number(words[i]);
        }
      }
    }
  }
  return undefined;
}

/** Título tipo "Dune (2021 film)" o "Flow (2024 French film)" -> 2021 */
function yearOfTitle(title: string) {
  for (const part of title.split('(').slice(1)) {
    const pieces = part.split(')');
    const words = pieces[0].split(' ');
    const last = words[words.length - 1].toUpperCase();
    const middle = words.slice(1, -1);
    if (pieces.length > 1 && words.length >= 2 && isYear(words[0]) && last === 'FILM' && middle.every(isLetters)) {
      return Number(words[0]);
    }
  }
  return undefined;
}

/** Años de película que aparecen en las categorías, en la 1.ª frase o entre paréntesis en el título. */
function filmYears(page: WikiPage) {
  const years = new Set<number>();
  for (const category of page.categories ?? []) {
    const year = yearOfCategory(category.title);
    if (year !== undefined) years.add(year);
  }
  const intro = (page.extract ?? '').split('\n')[0].slice(0, 400);
  const introYear = yearOfIntro(intro);
  if (introYear !== undefined) years.add(introYear);
  const titleYear = yearOfTitle(page.title);
  if (titleYear !== undefined) years.add(titleYear);
  return years;
}

function isFilm(page: WikiPage, years: Set<number>) {
  if (years.size > 0) return true;
  if (hasWord(page.title, 'FILM')) return true;
  const start = (page.extract ?? '').slice(0, 300);
  return hasWord(start, 'FILM') || hasWord(start, 'MOVIE');
}

export function scoreFilmPage(page: WikiPage, q: FilmQuery) {
  if (baseTitle(page.title) !== normalize(q.title)) return -1;
  const years = filmYears(page);
  if (!isFilm(page, years)) return -1;

  const intro = normalize((page.extract ?? '').slice(0, 600)).split(' ');
  const directorOk = directorSurnames(q.director).some((surname) => intro.some((word) => word === surname));
  const yearExact = q.year !== undefined && years.has(q.year);
  const yearNear = q.year !== undefined && (years.has(q.year - 1) || years.has(q.year + 1));

  // Hace falta al menos una prueba de que es LA película (año o director);
  // el título solo no basta (Dune 1984 vs Dune 2021, West Side Story 1961 vs 2021…).
  if (!directorOk && !yearExact && !yearNear) return -1;
  // Si el año no cuadra ni de lejos y el director tampoco, es otra versión.
  return (directorOk ? 4 : 0) + (yearExact ? 3 : 0) + (yearNear ? 1 : 0);
}

export function pickFilmPage(pages: WikiPage[], q: FilmQuery) {
  let best: WikiPage | undefined;
  let bestScore = -1;
  for (const page of pages) {
    if (page.thumbnail?.source) {
      const score = scoreFilmPage(page, q);
      if (score > bestScore) { best = page; bestScore = score; }
    }
  }
  return best;
}

export function pickPersonPage(pages: WikiPage[], name: string) {
  return pages.find((page) => page.thumbnail?.source && baseTitle(page.title) === normalize(name));
}

/** Consultas de búsqueda de más a menos precisa. */
export function filmSearchQueries({ title, year, director }: FilmQuery) {
  const queries = [
    `"${title}" ${year ?? ''} film directed by ${director ?? ''}`,
    `"${title}" ${year ?? ''} film`,
    `${title} (film)`,
  ];
  // Quita los espacios sobrantes que deja un año o director vacío.
  return queries.map((query) => query.split(' ').filter((word) => word !== '').join(' '));
}
