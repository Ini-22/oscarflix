import Link from 'next/link';
export default function NotFound() {
  return <main className="not-found"><p className="eyebrow gold">FUERA DE CARTELERA</p><h1>Esta película<br /><em>no existe.</em></h1><p>No hemos encontrado la ficha que buscas.</p><Link className="primary-button" href="/">VOLVER A OSCARFLIX ↗</Link></main>;
}
