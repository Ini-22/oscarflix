import { NextRequest, NextResponse } from 'next/server';
import { filterMovies } from '@/lib/movies';

const validYears = [2022, 2023, 2024, 2025, 2026];

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get('search') ?? '';
  const yearParam = request.nextUrl.searchParams.get('year');
  let year: number | undefined;

  if (yearParam) {
    year = Number(yearParam);
    // Si no es un número o no es una de las ediciones del catálogo, no coincide con ninguna.
    if (!validYears.some((valid) => valid === year)) {
      return NextResponse.json({ error: 'El año debe ser 2022, 2023, 2024, 2025 o 2026.' }, { status: 400 });
    }
  }

  const result = filterMovies({ search, year });
  return NextResponse.json({ total: result.length, movies: result }, { status: 200 });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body || typeof body.title !== 'string' || !body.title.trim()) {
      return NextResponse.json({ error: 'El campo title es obligatorio.' }, { status: 400 });
    }
    return NextResponse.json({
      message: 'Endpoint de demostración: el catálogo es de solo lectura y no guarda películas nuevas.',
      received: { title: body.title.trim() }
    }, { status: 501 });
  } catch (error) {
    // request.json() lanza un error si el cuerpo no es JSON válido.
    console.error('Cuerpo no válido en POST /api/peliculas:', error);
    return NextResponse.json({ error: 'El cuerpo de la petición debe contener JSON válido.' }, { status: 400 });
  }
}
