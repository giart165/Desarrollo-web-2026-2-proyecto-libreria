import { Producto, Venta } from "./models.js";

const CLAVE_PRODUCTOS = "papelYLuna.productos";
const CLAVE_VENTAS = "papelYLuna.ventas";

const semillaProductos = [
  ["Cuaderno rayado 100 hojas", "Cuadernos y papel", 12500, 7600, true, 18, "Argollado, tamaño carta", "cuaderno.svg"],
  ["Cuaderno cuadriculado 50 hojas", "Cuadernos y papel", 7800, 4400, true, 12, "Cosido, tamaño media carta", "cuaderno.svg"],
  ["Resma papel carta 500 hojas", "Cuadernos y papel", 23500, 17000, true, 8, "Papel blanco de 75 g", "papel.svg"],
  ["Lápiz negro HB", "Útiles escolares", 1800, 900, true, 35, "Grafito para escritura", "lapiz.svg"],
  ["Colores x12", "Útiles escolares", 9800, 6200, true, 15, "Colores de madera", "lapiz.svg"],
  ["Cartulina plana amarilla", "Útiles escolares", 1500, 700, true, 27, "50 x 65 centímetros", "papel.svg"],
  ["Impresión blanco y negro carta", "Impresiones", 500, 120, false, 0, "Una cara, tamaño carta", "impresion.svg"],
  ["Impresión a color carta", "Impresiones", 1200, 380, false, 0, "Una cara, tamaño carta", "impresion.svg"],
  ["Chocolate de leche", "Dulces", 2500, 1400, true, 20, "Barra individual de 30 g", "dulce.svg"],
  ["SIM card prepago", "Recargas y SIM", 8000, 5000, true, 7, "Tarjeta SIM nueva", "recarga.svg"],
  ["Jabón de manos", "Higiene personal", 4200, 2500, true, 10, "Presentación líquida 250 ml", "higiene.svg"],
  ["Toallas húmedas x20", "Higiene personal", 5800, 3500, true, 14, "Uso personal", "higiene.svg"]
];

function leer(clave, respaldo) { try { const valor = JSON.parse(localStorage.getItem(clave)); return Array.isArray(valor) ? valor : respaldo; } catch { return respaldo; } }
function guardar(clave, valor) { localStorage.setItem(clave, JSON.stringify(valor)); }

export const repositorio = {
  obtenerProductos() {
    const existentes = leer(CLAVE_PRODUCTOS, []);
    if (existentes.length) return existentes.map(producto => new Producto(producto));
    const productos = semillaProductos.map(([nombre, categoria, precio, costo, seguimientoInventario, stock, descripcion, imagen], indice) => new Producto({ id: `PROD-${indice + 1}`, nombre, categoria, precio, costo, codigo: `PYL-${String(indice + 1).padStart(3, "0")}`, seguimientoInventario, stock, descripcion, imagen: `assets/productos/${imagen}` }));
    guardar(CLAVE_PRODUCTOS, productos);
    return productos;
  },
  guardarProductos(productos) { guardar(CLAVE_PRODUCTOS, productos); },
  obtenerVentas() { return leer(CLAVE_VENTAS, []).map(venta => new Venta(venta)); },
  guardarVentas(ventas) { guardar(CLAVE_VENTAS, ventas); }
};
