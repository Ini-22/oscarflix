import { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  title: 'OscarFlix | Catálogo de películas nominadas',
  description: 'Explora películas, nominados y ganadores de siete categorías principales de los premios Óscar entre 2022 y 2026.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <header className="site-header">
          <Link href="/" className="brand"><span className="brand-mark">✦</span> OSCAR<span>FLIX</span></Link>
          <nav><Link href="/#catalogo">Catálogo</Link><Link href="/#premios">Premios</Link><Link href="/#sobre">Sobre el proyecto</Link></nav>
          <span className="header-note">THE ACADEMY COLLECTION</span>
        </header>
        {children}
        <footer className="site-footer"><Link href="/" className="brand small">✦ OSCAR<span>FLIX</span></Link><p>Una colección para amantes del cine · 2022—2026</p><p className="footer-small">Proyecto académico desarrollado con Next.js</p></footer>
      </body>
    </html>
  );
}
