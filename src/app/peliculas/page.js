import Link from 'next/link';
import BotonFavorito from '@/components/BotonFavorito';
import FormularioPelicula from '@/components/FormularioPelicula';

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
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Listado de Películas</h1>
        <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold text-slate-700">
          {peliculas.length} títulos
        </span>
      </div>

      <FormularioPelicula />

      <ul className="space-y-3">
        {peliculas.map((pelicula) => (
          <li
            key={pelicula.slug}
            className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-indigo-300"
          >
            <div>
              <div className="flex items-center gap-2">
                <Link
                  href={`/peliculas/${pelicula.slug}`}
                  className="text-lg font-semibold text-indigo-600 hover:underline"
                >
                  {pelicula.titulo}
                </Link>
                <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                  {pelicula.anio}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-600">{pelicula.descripcion}</p>
            </div>
            <BotonFavorito />
          </li>
        ))}
      </ul>
    </main>
  );
}