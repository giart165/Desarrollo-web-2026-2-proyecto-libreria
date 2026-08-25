const IVA = 0.19;

const productos = [
  { id: 1, nombre: "Cuaderno rayado 100 hojas", categoria: "Cuadernos y papel", precio: 12500, descripcion: "Argollado, tamaño carta", imagen: "assets/productos/cuaderno.svg" },
  { id: 2, nombre: "Cuaderno cuadriculado 50 hojas", categoria: "Cuadernos y papel", precio: 7800, descripcion: "Cosido, tamaño media carta", imagen: "assets/productos/cuaderno.svg" },
  { id: 3, nombre: "Resma papel carta 500 hojas", categoria: "Cuadernos y papel", precio: 23500, descripcion: "Papel blanco de 75 g", imagen: "assets/productos/papel.svg" },
  { id: 4, nombre: "Lápiz negro HB", categoria: "Útiles escolares", precio: 1800, descripcion: "Grafito para escritura", imagen: "assets/productos/lapiz.svg" },
  { id: 5, nombre: "Colores x12", categoria: "Útiles escolares", precio: 9800, descripcion: "Colores de madera", imagen: "assets/productos/lapiz.svg" },
  { id: 6, nombre: "Cartulina plana amarilla", categoria: "Útiles escolares", precio: 1500, descripcion: "50 x 65 centímetros", imagen: "assets/productos/papel.svg" },
  { id: 7, nombre: "Impresión blanco y negro carta", categoria: "Impresiones", precio: 500, descripcion: "Una cara, tamaño carta", imagen: "assets/productos/impresion.svg" },
  { id: 8, nombre: "Impresión a color carta", categoria: "Impresiones", precio: 1200, descripcion: "Una cara, tamaño carta", imagen: "assets/productos/impresion.svg" },
  { id: 9, nombre: "Impresión a color oficio", categoria: "Impresiones", precio: 1600, descripcion: "Una cara, tamaño oficio", imagen: "assets/productos/impresion.svg" },
  { id: 10, nombre: "Chocolate de leche", categoria: "Dulces", precio: 2500, descripcion: "Barra individual de 30 g", imagen: "assets/productos/dulce.svg" },
  { id: 11, nombre: "Gomitas surtidas", categoria: "Dulces", precio: 2000, descripcion: "Bolsa individual", imagen: "assets/productos/dulce.svg" },
  { id: 12, nombre: "Recarga celular", categoria: "Recargas y SIM", precio: 5000, descripcion: "Valor mínimo de recarga", imagen: "assets/productos/recarga.svg" },
  { id: 13, nombre: "SIM card prepago", categoria: "Recargas y SIM", precio: 8000, descripcion: "Tarjeta SIM nueva", imagen: "assets/productos/recarga.svg" },
  { id: 14, nombre: "Jabón de manos", categoria: "Higiene personal", precio: 4200, descripcion: "Presentación líquida 250 ml", imagen: "assets/productos/higiene.svg" },
  { id: 15, nombre: "Toallas húmedas x20", categoria: "Higiene personal", precio: 5800, descripcion: "Uso personal", imagen: "assets/productos/higiene.svg" }
];

let factura = [];
let categoriaActiva = "Todos";

const formatoCOP = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });
const elementos = {
  productGrid: document.querySelector("#product-grid"), categoryFilters: document.querySelector("#category-filters"), search: document.querySelector("#search-input"), productCount: document.querySelector("#product-count"), invoiceLines: document.querySelector("#invoice-lines"), invoiceEmpty: document.querySelector("#invoice-empty"), invoiceCount: document.querySelector("#invoice-items-count"), subtotal: document.querySelector("#subtotal"), tax: document.querySelector("#tax"), total: document.querySelector("#total"), paymentMethod: document.querySelector("#payment-method"), mixedPayment: document.querySelector("#mixed-payment"), finish: document.querySelector("#finish-sale"), dialog: document.querySelector("#sale-dialog"), saleMessage: document.querySelector("#sale-message")
};

function obtenerProductosFiltrados() {
  const texto = elementos.search.value.trim().toLowerCase();
  return productos.filter(producto => (categoriaActiva === "Todos" || producto.categoria === categoriaActiva) && producto.nombre.toLowerCase().includes(texto));
}

function renderizarFiltros() {
  const categorias = ["Todos", ...new Set(productos.map(producto => producto.categoria))];
  elementos.categoryFilters.innerHTML = categorias.map(categoria => `<button type="button" data-category="${categoria}" aria-pressed="${categoria === categoriaActiva}">${categoria}</button>`).join("");
}

function renderizarCatalogo() {
  const visibles = obtenerProductosFiltrados();
  elementos.productCount.textContent = `${visibles.length} productos`;
  elementos.productGrid.innerHTML = "";
  if (!visibles.length) { elementos.productGrid.innerHTML = '<p class="no-results">No encontramos productos con esa búsqueda.</p>'; return; }
  const template = document.querySelector("#product-template");
  visibles.forEach(producto => {
    const tarjeta = template.content.cloneNode(true);
    const imagen = tarjeta.querySelector("img");
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    tarjeta.querySelector(".product-card__category").textContent = producto.categoria;
    tarjeta.querySelector("h3").textContent = producto.nombre;
    tarjeta.querySelector(".product-card__description").textContent = producto.descripcion;
    tarjeta.querySelector("strong").textContent = formatoCOP.format(producto.precio);
    const boton = tarjeta.querySelector(".add-product");
    boton.dataset.id = producto.id;
    elementos.productGrid.append(tarjeta);
  });
}

function agregarProducto(id, cantidad = 1) {
  const producto = productos.find(item => item.id === id);
  const linea = factura.find(item => item.id === id);
  if (linea) linea.cantidad += cantidad;
  else factura.push({ ...producto, cantidad });
  renderizarFactura();
}

function cambiarCantidad(id, cambio) {
  const linea = factura.find(item => item.id === id);
  if (!linea) return;
  linea.cantidad += cambio;
  if (linea.cantidad <= 0) factura = factura.filter(item => item.id !== id);
  renderizarFactura();
}

function eliminarProducto(id) { factura = factura.filter(item => item.id !== id); renderizarFactura(); }

function calcularTotales() {
  const subtotal = factura.reduce((acumulado, item) => acumulado + item.precio * item.cantidad, 0);
  return { subtotal, iva: Math.round(subtotal * IVA), total: Math.round(subtotal * (1 + IVA)) };
}

function renderizarFactura() {
  const { subtotal, iva, total } = calcularTotales();
  const unidades = factura.reduce((acumulado, item) => acumulado + item.cantidad, 0);
  elementos.invoiceLines.innerHTML = factura.map(item => `<article class="invoice-line"><div><h3>${item.nombre}</h3><p>${formatoCOP.format(item.precio)} c/u</p><div class="line-controls"><button type="button" data-action="decrease" data-id="${item.id}" aria-label="Restar una unidad de ${item.nombre}">−</button><strong>${item.cantidad}</strong><button type="button" data-action="increase" data-id="${item.id}" aria-label="Sumar una unidad de ${item.nombre}">+</button><button type="button" class="remove-line" data-action="remove" data-id="${item.id}" aria-label="Eliminar ${item.nombre}">×</button></div></div><p class="invoice-line__price">${formatoCOP.format(item.precio * item.cantidad)}</p></article>`).join("");
  elementos.invoiceEmpty.hidden = factura.length > 0;
  elementos.invoiceCount.textContent = `${unidades} ${unidades === 1 ? "artículo" : "artículos"}`;
  elementos.subtotal.textContent = formatoCOP.format(subtotal);
  elementos.tax.textContent = formatoCOP.format(iva);
  elementos.total.textContent = formatoCOP.format(total);
  validarPagoMixto();
}

function renderizarPagoMixto() {
  const activo = elementos.paymentMethod.value === "Mixto";
  elementos.mixedPayment.hidden = !activo;
  if (activo && !elementos.mixedPayment.children.length) elementos.mixedPayment.innerHTML = `<label>Primer pago<input id="first-payment" type="number" min="0" placeholder="Ej. 10000" inputmode="numeric" /></label><label>Segundo pago<input id="second-payment" type="number" min="0" placeholder="Ej. 5000" inputmode="numeric" /></label><p class="payment-note" id="payment-note"></p>`;
  validarPagoMixto();
}

function validarPagoMixto() {
  const { total } = calcularTotales();
  const esMixto = elementos.paymentMethod.value === "Mixto";
  let pagoValido = true;
  if (esMixto) {
    const primero = Number(document.querySelector("#first-payment")?.value || 0);
    const segundo = Number(document.querySelector("#second-payment")?.value || 0);
    pagoValido = total > 0 && primero >= 0 && segundo >= 0 && primero + segundo === total;
    const nota = document.querySelector("#payment-note");
    if (nota) { nota.textContent = pagoValido ? "El pago mixto coincide con el total." : `Faltan o sobran ${formatoCOP.format(Math.abs(total - primero - segundo))}.`; nota.classList.toggle("is-error", !pagoValido); }
  }
  elementos.finish.disabled = factura.length === 0 || !pagoValido;
}

function finalizarVenta() {
  const { total } = calcularTotales();
  elementos.saleMessage.textContent = `Venta por ${formatoCOP.format(total)} recibida por ${elementos.paymentMethod.value.toLowerCase()}. La factura de demostración se ha limpiado.`;
  elementos.dialog.showModal();
  factura = [];
  elementos.paymentMethod.value = "Efectivo";
  elementos.mixedPayment.innerHTML = "";
  elementos.mixedPayment.hidden = true;
  renderizarFactura();
}

elementos.search.addEventListener("input", renderizarCatalogo);
elementos.categoryFilters.addEventListener("click", event => { const boton = event.target.closest("button"); if (!boton) return; categoriaActiva = boton.dataset.category; renderizarFiltros(); renderizarCatalogo(); });
elementos.productGrid.addEventListener("click", event => {
  const boton = event.target.closest("button");
  if (!boton) return;
  if (boton.classList.contains("change-card-quantity")) {
    const selector = boton.closest(".card-quantity");
    const cantidad = selector.querySelector("output");
    cantidad.value = Math.max(1, Number(cantidad.value) + Number(boton.dataset.change));
    return;
  }
  if (boton.classList.contains("add-product")) {
    const tarjeta = boton.closest(".product-card");
    const cantidad = Number(tarjeta.querySelector("output").value);
    agregarProducto(Number(boton.dataset.id), cantidad);
    tarjeta.querySelector("output").value = 1;
  }
});
elementos.invoiceLines.addEventListener("click", event => { const boton = event.target.closest("button[data-action]"); if (!boton) return; const id = Number(boton.dataset.id); if (boton.dataset.action === "increase") cambiarCantidad(id, 1); if (boton.dataset.action === "decrease") cambiarCantidad(id, -1); if (boton.dataset.action === "remove") eliminarProducto(id); });
elementos.paymentMethod.addEventListener("change", renderizarPagoMixto);
elementos.mixedPayment.addEventListener("input", validarPagoMixto);
elementos.finish.addEventListener("click", finalizarVenta);
document.querySelector("#close-dialog").addEventListener("click", () => elementos.dialog.close());

renderizarFiltros();
renderizarCatalogo();
renderizarFactura();
