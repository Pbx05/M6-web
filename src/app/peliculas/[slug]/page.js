import Link from 'next/link';
import { notFound } from 'next/navigation';
import BotonFavorito from '@/components/BotonFavorito';

async function getPelicula(slug) {
  const baseUrl = process.env.NEXT_PUBLIC_URL_API || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/peliculas/${slug}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error('Error al cargar la película');
  }

  return res.json();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const baseUrl = process.env.NEXT_PUBLIC_URL_API || 'http://localhost:3000';
  const res = await fetch(`${baseUrl}/api/peliculas/${slug}`, {
    cache: 'no-store',
  });

  if (!res.ok) {
    return { title: 'Película no encontrada' };
  }

  const pelicula = await res.json();
  return {
    title: `${pelicula.titulo} (${pelicula.anio})`,
    description: pelicula.descripcion,
  };
}

export default async function PeliculaDetallePage({ params }) {
  const { slug } = await params;
  const pelicula = await getPelicula(slug);

  return (
    <article className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="inline-block rounded bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-600">
            Estreno {pelicula.anio}
          </span>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            {pelicula.titulo}
          </h1>
        </div>
        <BotonFavorito />
      </div>
      <p className="leading-relaxed text-slate-700">{pelicula.descripcion}</p>
      <div className="border-t border-slate-100 pt-4">
        <Link
          href="/peliculas"
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          ← Volver al listado
        </Link>
      </div>
    </article>
  );
}