import Link from 'next/link';
import { Movie } from '@/lib/types';
import WikiImage from './WikiImage';

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link className="movie-card" href={`/peliculas/${movie.slug}`}>
      <div className="poster poster-image" style={{ background: `linear-gradient(145deg, ${movie.posterColor}, #10121b)` }}>
        <WikiImage query={movie.title} kind="movie" year={movie.ceremony - 1} director={movie.director} className="poster-wiki-image" alt={`Portada de ${movie.title}`} />
        <span className="poster-kicker">OSCARFLIX · {movie.ceremony}</span>
        {movie.winner && <span className="winner-stamp">GANADORA</span>}
      </div>
      <div className="movie-card-info">
        <div><h3>{movie.title}</h3><p>{movie.director}</p></div>
        <span className="year-pill">{movie.ceremony}</span>
      </div>
    </Link>
  );
}
