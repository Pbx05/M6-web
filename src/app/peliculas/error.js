'use client';

export default function Error({ error, reset }) {
  return (
    <div className="space-y-3 rounded-lg border border-red-200 bg-red-50 p-6">
      <h2 className="text-lg font-bold text-red-700">Algo ha fallado</h2>
      <p className="text-sm text-red-600">{error.message}</p>
      <button
        onClick={reset}
        className="rounded bg-red-600 px-4 py-1.5 text-sm text-white hover:bg-red-700"
      >
        Reintentar
      </button>
    </div>
  );
}