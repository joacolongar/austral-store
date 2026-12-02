/** Rutas del panel que comparten el menú, el selector de sección y los botones. */
export const listaProductos = (mundo: 'bijouterie' | 'deportes') =>
  `/admin/collections/productos?where%5Bmundo%5D%5Bequals%5D=${mundo}`

export const nuevoProducto = (mundo: 'bijouterie' | 'deportes') =>
  `/admin/collections/productos/create?mundo=${mundo}`
