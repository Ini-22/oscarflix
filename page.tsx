import MovieCatalog from '@/components/MovieCatalog';
import AwardsSection from '@/components/AwardsSection';
import { getMovies } from '@/lib/movies';

export default async function HomePage() {
  const movies = getMovies();
  const winners = movies.filter((movie) => movie.winner).length;
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow gold">THE ACADEMY AWARDS · 2022—2026</p>
          <h1>Historias que<br /><em>merecen</em> un Óscar.</h1>
          <p className="hero-copy">Explora las nominaciones, los ganadores y las películas reconocidas por la Academia.</p>
          <a className="primary-button" href="#premios">EXPLORAR PREMIOS <span>↗</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div>
          <div className="trophy"><div className="trophy-head">✦</div><div className="trophy-cup"></div><div className="trophy-stem"></div><div className="trophy-base"></div></div>
          <span className="art-caption">AND THE OSCAR GOES TO…</span>
        </div>
        <div className="hero-meta"><span>01 / 05 EDICIONES</span><span>50 PELÍCULAS EN CATÁLOGO</span><span>{winners} GANADORAS INCLUIDAS</span></div>
      </section>

      <AwardsSection />
      <MovieCatalog initialMovies={movies} />
      <section className="about-section" id="sobre">
        <p className="eyebrow gold">SOBRE OSCARFLIX</p><h2>El cine, más allá<br />de la alfombra roja.</h2>
        <p>OscarFlix reúne un catálogo de películas nominadas y una sección de consulta de nominaciones y ganadores de los premios Óscar.</p>
        <div className="about-stats"><div><strong>05</strong><span>EDICIONES</span></div><div><strong>50</strong><span>PELÍCULAS</span></div><div><strong>07</strong><span>CATEGORÍAS ACTUALES</span></div></div>
      </section>
    </main>
  );
}
