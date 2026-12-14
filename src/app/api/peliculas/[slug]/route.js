import { NextResponse } from 'next/server';
import { peliculas } from '@/lib/datos';

// GET /api/peliculas/[slug]
export async function GET(request, { params }) {
  const { slug } = await params;
  const pelicula = peliculas.find((p) => p.slug === slug);

  if (!pelicula) {
    return NextResponse.json(
      { error: 'Película no encontrada' },
      { status: 404 }
    );
  }

  return NextResponse.json(pelicula);
}