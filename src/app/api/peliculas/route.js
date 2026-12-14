import { NextResponse } from 'next/server';
import { peliculas } from '@/lib/datos';

// GET /api/peliculas
export async function GET() {
  return NextResponse.json(peliculas);
}

// POST /api/peliculas
export async function POST(request) {
  const body = await request.json();
  const titulo = body.titulo?.trim();

  if (!titulo) {
    return NextResponse.json(
      { error: 'El título es obligatorio' },
      { status: 400 }
    );
  }

  const slug = titulo
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');

  const nueva = {
    slug: slug || `pelicula-${Date.now()}`,
    titulo,
    anio: Number(body.anio) || 2026,
    descripcion: body.descripcion?.trim() || 'Sin descripción.',
  };

  peliculas.push(nueva);
  return NextResponse.json(nueva, { status: 201 });
}