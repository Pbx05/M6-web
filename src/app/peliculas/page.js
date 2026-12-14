import Link from 'next/link';

async function getPeliculas() {
  const baseUrl = process.env.NEXT_PUBLIC_URL_API || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/peliculas`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    throw new Error('No se pudieron cargar las películas');
  }

  return res.json();
}

export default async function PeliculasPage() {
  const peliculas = await getPeliculas();

  return (
    <main className="space-y-6">
      <h1 className="text-2xl font-bold">Listado de Películas</h1>

      <ul className="space-y-4">
        {peliculas.map((pelicula) => (
          <li
            key={pelicula.slug}
            className="rounded-lg border bg-white p-4 shadow-sm"
          >
            <Link
              href={`/peliculas/${pelicula.slug}`}
              className="text-lg font-semibold text-blue-600 hover:underline"
            >
              {pelicula.titulo} ({pelicula.anio})
            </Link>
            <p className="mt-1 text-sm text-gray-600">{pelicula.descripcion}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}