'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function FormularioPelicula() {
  const router = useRouter();
  const [titulo, setTitulo] = useState('');
  const [anio, setAnio] = useState('2026');
  const [descripcion, setDescripcion] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function manejarEnvio(e) {
    e.preventDefault();
    setError('');
    setEnviando(true);

    const res = await fetch('/api/peliculas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, anio, descripcion }),
    });

    setEnviando(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || 'No se pudo guardar la película');
      return;
    }

    setTitulo('');
    setAnio('2026');
    setDescripcion('');
    router.refresh();
  }

  return (
    <form
      onSubmit={manejarEnvio}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
    >
      <h2 className="text-sm font-bold text-slate-800">Añadir nueva película</h2>
      <div className="grid gap-3 sm:grid-cols-3">
        <input
          type="text"
          placeholder="Título (ej. Dune)"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          required
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm sm:col-span-2"
        />
        <input
          type="number"
          placeholder="Año"
          value={anio}
          onChange={(e) => setAnio(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>
      <input
        type="text"
        placeholder="Sinopsis breve"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={enviando}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {enviando ? 'Guardando...' : 'Guardar película'}
      </button>
    </form>
  );
}