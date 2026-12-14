import Link from 'next/link';
import { notFound } from 'next/navigation';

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
  const res = await fetch(`${baseUrl}/api/peliculas/${slug}`);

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
    <article className="max-w-xl space-y-4 rounded-lg border bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold">
        {pelicula.titulo} ({pelicula.anio})
      </h1>
      <p className="text-gray-700">{pelicula.descripcion}</p>
      <Link
        href="/peliculas"
        className="inline-block text-sm text-blue-600 hover:underline"
      >
        ← Volver al listado
      </Link>
    </article>
  );
}