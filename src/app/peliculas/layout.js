import Link from 'next/link';

export default function PeliculasLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 border-r bg-gray-100 p-4 space-y-3">
        <h2 className="font-bold text-gray-700">Sección Películas</h2>
        <nav className="flex flex-col gap-2 text-sm">
          <Link href="/peliculas" className="text-blue-600 hover:underline">
            Todas las películas
          </Link>
          <Link href="/peliculas/matrix" className="hover:underline">
            Destacada: Matrix
          </Link>
          <Link href="/peliculas/interstellar" className="hover:underline">
            Destacada: Interstellar
          </Link>
        </nav>
      </aside>
      <section className="flex-1 p-8">{children}</section>
    </div>
  );
}