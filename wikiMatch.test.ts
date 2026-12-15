import { describe, expect, it } from 'vitest';
import { directorSurnames, filmSearchQueries, normalize, pickFilmPage, pickPersonPage, scoreFilmPage, WikiPage } from './wikiMatch';

const thumb = { source: 'https://upload.wikimedia.org/x.jpg' };
const dune2021: WikiPage = {
  title: 'Dune (2021 film)',
  extract: 'Dune is a 2021 American epic science fiction film directed by Denis Villeneuve.',
  thumbnail: thumb,
  categories: [{ title: 'Category:2021 science fiction films' }],
};
const dune1984: WikiPage = {
  title: 'Dune (1984 film)',
  extract: 'Dune is a 1984 American epic science fiction film written and directed by David Lynch.',
  thumbnail: thumb,
  categories: [{ title: 'Category:1984 science fiction films' }],
};
const duneNovel: WikiPage = { title: 'Dune (novel)', extract: 'Dune is a 1965 science fiction novel by Frank Herbert.', thumbnail: thumb };

describe('pickFilmPage', () => {
  it('elige el remake correcto usando año y director', () => {
    const page = pickFilmPage([dune1984, duneNovel, dune2021], { title: 'Dune', year: 2021, director: 'Denis Villeneuve' });
    expect(page?.title).toBe('Dune (2021 film)');
  });

  it('rechaza una película del mismo título con otro año y otro director', () => {
    expect(pickFilmPage([dune1984], { title: 'Dune', year: 2021, director: 'Denis Villeneuve' })).toBeUndefined();
  });

  it('acepta títulos sin paréntesis (Anora) si el año encaja', () => {
    const anora: WikiPage = { title: 'Anora', extract: 'Anora is a 2024 American comedy-drama film written and directed by Sean Baker.', thumbnail: thumb };
    expect(pickFilmPage([anora], { title: 'Anora', year: 2024, director: 'Sean Baker' })).toBe(anora);
  });

  it('tolera ±1 año de desfase (estrenos de festival)', () => {
    expect(scoreFilmPage(dune2021, { title: 'Dune', year: 2022 })).toBeGreaterThan(0);
    expect(scoreFilmPage(dune2021, { title: 'Dune', year: 2023 })).toBe(-1);
  });

  it('ignora páginas sin imagen y libros homónimos', () => {
    expect(pickFilmPage([duneNovel], { title: 'Dune', year: 2021, director: 'Denis Villeneuve' })).toBeUndefined();
    expect(pickFilmPage([{ ...dune2021, thumbnail: undefined }], { title: 'Dune', year: 2021 })).toBeUndefined();
  });

  it('reconoce el año por las categorías cuando el texto no lo dice', () => {
    const page: WikiPage = { title: 'Tár', extract: 'Tár is a drama film.', thumbnail: thumb, categories: [{ title: 'Category:2022 drama films' }] };
    expect(scoreFilmPage(page, { title: 'Tár', year: 2022 })).toBe(3);
  });

  it('reconoce el año que va entre paréntesis en el título de la página', () => {
    const page: WikiPage = { title: 'Flow (2024 film)', extract: 'Flow is an animated adventure.', thumbnail: thumb };
    expect(scoreFilmPage(page, { title: 'Flow', year: 2024 })).toBe(3);
  });

  it('el director solo basta cuando el año falla', () => {
    expect(scoreFilmPage(dune2021, { title: 'Dune', year: 1999, director: 'Denis Villeneuve' })).toBeGreaterThan(0);
  });
});

describe('directorSurnames', () => {
  it('separa codirectores y normaliza tildes', () => {
    expect(directorSurnames('Daniel Kwan, Daniel Scheinert')).toEqual(['KWAN', 'SCHEINERT']);
    expect(directorSurnames('Daniel Kwan y Daniel Scheinert')).toEqual(['KWAN', 'SCHEINERT']);
    expect(directorSurnames('Ruben Östlund')).toEqual(['OSTLUND']);
    expect(directorSurnames('Ryusuke Hamaguchi')).toEqual(['HAMAGUCHI']);
    expect(directorSurnames(undefined)).toEqual([]);
  });
});

describe('normalize', () => {
  it('quita tildes y signos, pasa a mayúsculas y deja un solo espacio entre palabras', () => {
    expect(normalize('Emilia Pérez')).toBe('EMILIA PEREZ');
    expect(normalize('  Dune:  Part   Two! ')).toBe('DUNE PART TWO');
    expect(normalize("I'm Still Here")).toBe('I M STILL HERE');
    expect(normalize('')).toBe('');
  });
});

describe('pickPersonPage', () => {
  it('elige la página cuyo título coincide con el nombre aunque cambien tildes y mayúsculas', () => {
    const cruz: WikiPage = { title: 'Penélope Cruz', thumbnail: thumb };
    const other: WikiPage = { title: 'Penélope Cruz filmography', thumbnail: thumb };
    expect(pickPersonPage([other, cruz], 'PENELOPE CRUZ')).toBe(cruz);
    expect(pickPersonPage([{ title: 'Penélope Cruz' }], 'Penélope Cruz')).toBeUndefined();
  });
});

describe('filmSearchQueries', () => {
  it('va de más a menos específica e incluye año y director', () => {
    const queries = filmSearchQueries({ title: 'CODA', year: 2021, director: 'Sian Heder' });
    expect(queries[0]).toBe('"CODA" 2021 film directed by Sian Heder');
    expect(queries).toHaveLength(3);
  });
});
