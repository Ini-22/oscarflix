import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getMovieBySlug, getMovies } from '@/lib/movies';
import WikiImage from '@/components/WikiImage';

export function generateStaticParams() {
  return getMovies().map((movie) => ({ slug: movie.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const movie = getMovieBySlug(slug);
  return { title: movie ? `${movie.title} | OscarFlix` : 'Película no encontrada' };
}

export default async function MovieDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const movie = getMovieBySlug(slug);
  if (!movie) notFound();

  return (
    <main className="detail-page">
      <Link href="/#catalogo" className="back-link">← VOLVER AL CATÁLOGO</Link>
      <div className="detail-grid">
        <div className="detail-poster" style={{ background: `linear-gradient(145deg, ${movie.posterColor}, #10121b)` }}>
          <WikiImage query={movie.title} kind="movie" year={movie.ceremony - 1} director={movie.director} className="detail-wiki-image" alt={`Portada de ${movie.title}`} />
          <span className="poster-kicker">OSCARFLIX · {movie.ceremony}</span>
          {movie.winner && <span className="winner-stamp">GANADORA</span>}
        </div>
        <article className="detail-copy">
          <p className="eyebrow gold">NOMINADA · {movie.ceremony}</p>
          <h1>{movie.title}</h1>
          {movie.winner && <span className="winner-label">✦ GANADORA DEL ÓSCAR A MEJOR PELÍCULA</span>}
          <div className="detail-facts"><div><span>EDICIÓN</span><strong>{movie.ceremony}</strong></div><div><span>DIRECCIÓN</span><strong>{movie.director}</strong></div><div><span>GÉNERO</span><strong>{movie.genre}</strong></div><div><span>CATEGORÍA</span><strong>{movie.category}</strong></div></div>
          <h2>Sinopsis</h2><p className="synopsis">{movie.synopsis}</p>
          <p className="detail-disclaimer">Ficha de catálogo académico. La sinopsis es una descripción editorial breve.</p>
          <Link href="/#catalogo" className="primary-button">DESCUBRIR MÁS PELÍCULAS <span>↗</span></Link>
        </article>
      </div>
    </main>
  );
}
