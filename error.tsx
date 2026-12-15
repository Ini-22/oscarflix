'use client';
export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main className="not-found"><p className="eyebrow gold">ERROR DE PROYECCIÓN</p><h1>Algo ha salido<br /><em>mal.</em></h1><p>No se ha podido cargar esta página.</p><button className="primary-button" onClick={() => reset()}>INTENTAR DE NUEVO ↗</button></main>;
}
