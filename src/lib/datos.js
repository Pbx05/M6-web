const iniciales = [
  {
    slug: 'matrix',
    titulo: 'Matrix',
    anio: 1999,
    descripcion: 'Un programador descubre que la realidad es una simulación.',
  },
  {
    slug: 'interstellar',
    titulo: 'Interstellar',
    anio: 2014,
    descripcion: 'Un grupo de exploradores viaja a través de un agujero de gusano.',
  },
  {
    slug: 'el-viaje-de-chihiro',
    titulo: 'El viaje de Chihiro',
    anio: 2001,
    descripcion: 'Una niña queda atrapada en un mundo mágico de espíritus.',
  },
];

const almacen = globalThis;
export const peliculas = (almacen._peliculas ??= [...iniciales]);