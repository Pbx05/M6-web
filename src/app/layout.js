// src/app/layout.js
import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Catálogo de Películas',
  description: 'Mini catálogo de películas con Next.js 16',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 text-gray-900">
        <nav className="flex gap-6 border-b bg-white p-4 font-medium">
          <Link href="/" className="hover:underline">Inicio</Link>
          <Link href="/peliculas" className="hover:underline">Películas</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}