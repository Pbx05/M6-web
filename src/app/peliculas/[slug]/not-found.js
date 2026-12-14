import Link from 'next/link';

export default function PeliculaNotFound() {
  return (
    <div className="space-y-4 rounded-lg border bg-white p-6">
      <h2 className="text-xl font-bold text-gray-800">Película no encontrada</h2>
      <p className="text-gray-600">
        No existe ninguna película con ese identificador en el catálogo.
      </p>
      <Link href="/peliculas" className="text-blue-600 hover:underline">
        Volver al listado
      </Link>
    </div>
  );
}