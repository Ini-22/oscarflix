import { describe, expect, it } from 'vitest';
import { localCover } from './covers';
import { movies } from './data';

describe('localCover', () => {
  it('encuentra películas por título y año de estreno', () => {
    expect(localCover('movie', 'Dune', 2021)).toContain('Dune_%282021_film%29');
  });
  it('maneja títulos con dos puntos', () => {
    expect(localCover('movie', 'Dune: Part Two', 2024)).toContain('Dune_Part_Two');
    expect(localCover('movie', 'Avatar: The Way of Water', 2022)).toContain('Avatar_The_Way_of_Water');
  });
  it('encuentra personas, con tildes y apóstrofos', () => {
    expect(localCover('person', 'Timothée Chalamet')).toContain('Chalamet');
    expect(localCover('person', 'Da’Vine Joy Randolph')).toContain('Randolph');
  });
  it('devuelve null si no existe', () => {
    expect(localCover('movie', 'Película Inventada', 2020)).toBeNull();
    expect(localCover('person', 'Nadie Conocido')).toBeNull();
  });
  it('cubre el catálogo salvo las que se buscan en Wikipedia', () => {
    // Faltan en covers.json (se resuelven en directo con WikiImage): conviene añadirlas.
    const missing = movies.filter((m) => !localCover('movie', m.title, m.ceremony - 1)).map((m) => `${m.title} (${m.ceremony})`);
    expect(missing).toEqual(['One Battle after Another (2026)']);
  });
});
