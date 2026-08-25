# Ideas para una futura versión

## Modelo orientado a objetos

En una siguiente entrega se puede reorganizar la aplicación usando clases y objetos. Esto será útil cuando el sistema incluya más información y procesos, como inventario, clientes, proveedores y reportes.

Clases propuestas:

- `Producto`: datos del producto y cálculo de su subtotal según una cantidad.
- `DetalleFactura`: producto y cantidad de una línea de venta.
- `Factura`: agrega o elimina líneas, calcula subtotal, IVA y total.
- `Pago`: valida los medios de pago, incluido el pago mixto.
- `Cliente`: almacena datos e historial de compras.
- `Proveedor`: guarda catálogos, precios y permite comparar ofertas.

La versión actual usa objetos simples y funciones porque corresponde a un reto de JavaScript básico y es más fácil de explicar. La migración a clases se hará cuando sea necesario ampliar la aplicación.
