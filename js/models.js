export class Producto {
  constructor({ id, nombre, categoria, precio, costo, codigo, seguimientoInventario = false, stock = 0, descripcion = "", imagen = "assets/productos/papel.svg" }) {
    this.id = id;
    this.nombre = nombre;
    this.categoria = categoria;
    this.precio = Number(precio);
    this.costo = Number(costo);
    this.codigo = codigo;
    this.seguimientoInventario = Boolean(seguimientoInventario);
    this.stock = this.seguimientoInventario ? Number(stock) : 0;
    this.descripcion = descripcion;
    this.imagen = imagen;
  }

  puedeVender(cantidad) { return !this.seguimientoInventario || this.stock >= cantidad; }
}

export class Venta {
  constructor({ id = crypto.randomUUID(), fecha = new Date().toISOString(), estado = "abierta", items = [], metodoPago = "Efectivo", valorRecibido = 0, cambio = 0 } = {}) {
    this.id = id;
    this.fecha = fecha;
    this.estado = estado;
    this.items = items;
    this.metodoPago = metodoPago;
    this.valorRecibido = Number(valorRecibido);
    this.cambio = Number(cambio);
  }

  agregarProducto(producto) {
    const item = this.items.find(linea => linea.productoId === producto.id);
    if (item) item.cantidad += 1;
    else this.items.push({ productoId: producto.id, nombre: producto.nombre, precioUnitario: producto.precio, cantidad: 1 });
  }

  cambiarCantidad(productoId, cantidad) {
    const item = this.items.find(linea => linea.productoId === productoId);
    if (!item) return;
    if (cantidad <= 0) this.items = this.items.filter(linea => linea.productoId !== productoId);
    else item.cantidad = Number(cantidad);
  }

  eliminarProducto(productoId) { this.items = this.items.filter(linea => linea.productoId !== productoId); }
  subtotal() { return this.items.reduce((total, item) => total + item.precioUnitario * item.cantidad, 0); }
  total() { return this.subtotal()*0.19 + this.subtotal(); }
  totalUnidades() { return this.items.reduce((total, item) => total + item.cantidad, 0); }
}
