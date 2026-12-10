/* Datos de demostración de BodegaControl.
   Todo es ficticio. No hay nombres de negocios, teléfonos ni cifras reales. */

var DEMO = {
  resumen: {
    ventasMes: 148700,
    operaciones: 312,
    utilidad: 36200,
    margen: 24.4,
    inventarioVenta: 212400,
    inventarioCosto: 161900,
    productos: 10,
    porReponer: 3
  },
  dias: [
    { fecha: "26/11", total: 7200 },
    { fecha: "27/11", total: 9100 },
    { fecha: "28/11", total: 6400 },
    { fecha: "29/11", total: 11800 },
    { fecha: "30/11", total: 13500 },
    { fecha: "01/12", total: 10300 },
    { fecha: "02/12", total: 8600 },
    { fecha: "03/12", total: 12400 },
    { fecha: "04/12", total: 15200 },
    { fecha: "05/12", total: 14100 },
    { fecha: "06/12", total: 9800 },
    { fecha: "07/12", total: 12700 },
    { fecha: "08/12", total: 6100 },
    { fecha: "09/12", total: 9500 }
  ],
  topUtilidad: [
    { producto: "Café molido 250 g", unidades: 84, utilidad: 8400 },
    { producto: "Aceite de girasol 1 L", unidades: 62, utilidad: 6350 },
    { producto: "Sardinas en lata 400 g", unidades: 130, utilidad: 4100 }
  ],
  porCategoria: [
    { categoria: "Alimentos", unidades: 486, ingresos: 96400 },
    { categoria: "Bebidas", unidades: 214, ingresos: 38200 },
    { categoria: "Aseo", unidades: 118, ingresos: 14100 }
  ],
  stockBajo: [
    { nombre: "Azúcar refino 1 kg", stock: 5, unidad: "kg", minimo: 10 },
    { nombre: "Jabón de lavar 250 g", stock: 3, unidad: "unidad", minimo: 8 },
    { nombre: "Sardinas en lata 400 g", stock: 2, unidad: "unidad", minimo: 6 }
  ],
  agotados: [
    { nombre: "Refresco de cola 1,5 L", vendidos: 96 },
    { nombre: "Pasta dental 90 g", vendidos: 41 }
  ],
  sinPrecio: [],
  recientes: [
    { fecha: "09/12 17:42", producto: "Arroz grano largo 1 kg", cantidad: 3, precio: 250, total: 750 },
    { fecha: "09/12 17:20", producto: "Aceite de girasol 1 L", cantidad: 1, precio: 1200, total: 1200 },
    { fecha: "09/12 16:55", producto: "Café molido 250 g", cantidad: 2, precio: 1100, total: 2200 },
    { fecha: "09/12 16:31", producto: "Agua mineral 500 ml", cantidad: 6, precio: 150, total: 900 },
    { fecha: "09/12 15:58", producto: "Frijol negro 1 kg", cantidad: 1, precio: 380, total: 380 },
    { fecha: "09/12 15:12", producto: "Arroz grano largo 1 kg", cantidad: 2, precio: 250, total: 500 }
  ],
  categorias: ["Alimentos", "Bebidas", "Aseo"],
  catalogo: [
    { nombre: "Arroz grano largo 1 kg", categoria: "Alimentos", precio: 250, precioTransferencia: 280, stock: 42, unidad: "unidad" },
    { nombre: "Frijol negro 1 kg", categoria: "Alimentos", precio: 380, precioTransferencia: 420, stock: 26, unidad: "unidad" },
    { nombre: "Azúcar refino 1 kg", categoria: "Alimentos", precio: 300, precioTransferencia: 330, stock: 5, unidad: "kg" },
    { nombre: "Aceite de girasol 1 L", categoria: "Alimentos", precio: 1200, precioTransferencia: 1350, stock: 18, unidad: "L" },
    { nombre: "Café molido 250 g", categoria: "Alimentos", precio: 1100, precioTransferencia: 1250, stock: 11, unidad: "unidad" },
    { nombre: "Sardinas en lata 400 g", categoria: "Alimentos", precio: 900, precioTransferencia: 1000, stock: 2, unidad: "unidad" },
    { nombre: "Refresco de cola 1,5 L", categoria: "Bebidas", precio: 450, precioTransferencia: 500, stock: 0, unidad: "unidad" },
    { nombre: "Agua mineral 500 ml", categoria: "Bebidas", precio: 150, precioTransferencia: 170, stock: 96, unidad: "unidad" },
    { nombre: "Jabón de lavar 250 g", categoria: "Aseo", precio: 220, precioTransferencia: 250, stock: 3, unidad: "unidad" },
    { nombre: "Pasta dental 90 g", categoria: "Aseo", precio: 640, precioTransferencia: 720, stock: 0, unidad: "unidad" }
  ]
};
