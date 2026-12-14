'use client';

import { useState } from 'react';

export default function BotonFavorito() {
  const [favorita, setFavorita] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFavorita(!favorita)}
      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
        favorita
          ? 'border-amber-300 bg-amber-50 text-amber-700'
          : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
      }`}
    >
      {favorita ? '★ En favoritas' : '☆ Favorita'}
    </button>
  );
}