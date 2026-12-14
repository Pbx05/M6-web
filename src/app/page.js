// src/app/page.js
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="p-8 space-y-4">
      <h1 className="text-3xl font-bold">Catálogo de Películas</h1>
      <p className="text-gray-600">
        Explora nuestra colección o añade nuevas películas al catálogo.
      </p>
      <Link
        href="/peliculas"
        className="inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Ver películas
      </Link>
    </main>
  );
}