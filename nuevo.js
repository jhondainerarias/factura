/* =======================================================
   FACTURADOR WEB PROFESIONAL – by ChatGPT Engineer Edition
   ======================================================= */

let carrito = [];

const $ = id => document.getElementById(id);

/* -------------------------------
   FORMATEO DE MONEDA COP
--------------------------------- */
function formatCOP(n) {
    return new Intl.NumberFormat("es-CO", {
        style: "currency",
        currency: "COP",
        minimumFractionDigits: 0
    }).format(n);
}

/* -------------------------------
   SONIDO DE AGREGAR (tipo POS)
--------------------------------- */
function beep() {
    const audio = new Audio("https://cdn.freesound.org/previews/341/341695_5260877-lq.mp3");
    audio.volume = 0.3;
    audio.play();
}

/* -------------------------------
   AGREGAR PRODUCTO AL CARRITO
--------------------------------- */
function agregarProducto() {
    const producto = $("producto").value.trim();
    const cantidad = parseInt($("cantidad").value);
    const precio = parseInt($("precio").value);

    // VALIDACIONES PROFESIONALES
    if (!producto) return alert("Ingrese el nombre del producto.");
    if (!cantidad || cantidad <= 0) return alert("Ingrese una cantidad válida.");
    if (!precio || precio <= 0) return alert("Ingrese un precio válido.");

    carrito.push({ producto, cantidad, precio });

    renderCarrito();
    beep();

    // LIMPIAR INPUTS
    $("producto").value = "";
    $("cantidad").value = "";
    $("precio").value = "";

    // FOCO AL PRIMER CAMPO
    $("producto").focus();
}

/* -------------------------------
   ELIMINAR PRODUCTO DE CARRITO
--------------------------------- */
function eliminarProducto(index) {
    carrito.splice(index, 1);
    renderCarrito();
}

/* -------------------------------
   MOSTRAR CARRITO EN LA TABLA
--------------------------------- */
function renderCarrito() {
    const tbody = $("tablaCarrito");
    tbody.innerHTML = "";

    let total = 0;

    carrito.forEach((item, i) => {
        const subtotal = item.cantidad * item.precio;
        total += subtotal;

        tbody.innerHTML += `
            <tr>
                <td>${item.producto}</td>
                <td>${item.cantidad}</td>
                <td>${formatCOP(item.precio)}</td>
                <td>${formatCOP(subtotal)}</td>
                <td>
                    <button onclick="eliminarProducto(${i})"
                        class="text-red-600 font-bold">X</button>
                </td>
            </tr>
        `;
    });

    $("totalVenta").innerText = formatCOP(total);
}

/* -------------------------------
   MODAL DE PAGO
--------------------------------- */
function abrirModalPago() {
    if (carrito.length === 0) return alert("No hay productos en el carrito.");
    $("modalPago").classList.remove("hidden");
    $("pagoCliente").focus();
}

function cerrarModalPago() {
    $("modalPago").classList.add("hidden");
}

/* -------------------------------
   GENERAR FACTURA E IMPRIMIR
--------------------------------- */
function generarFactura() {
    const pago = parseInt($("pagoCliente").value);
    const total = carrito.reduce((t, item) => t + item.cantidad * item.precio, 0);

    if (!pago || pago < total) {
        return alert("El pago es insuficiente.");
    }

    const cambio = pago - total;

    // HTML de la factura
    const detalle = carrito.map(item => `
        <div class="producto-linea">
            <span>${item.producto} x${item.cantidad}</span>
            <span>${formatCOP(item.precio)}</span>
        </div>
    `).join("");

    const html = `
        <p><strong>${$("negocio").value}</strong><br>
        NIT: ${$("nit").value}</p>

        <p><strong>Cajero:</strong> ${$("vendedor").value}</p>

        <hr>

        <p><strong>Cliente:</strong> ${$("cliente").value}<br>
        Cédula: ${$("cedula").value}<br>
        Tel: ${$("telefono").value}</p>

        <hr>

        <h3 class="font-bold">Detalle de compra</h3>
        ${detalle}

        <hr>

        <p><strong>Total:</strong> ${formatCOP(total)}</p>
        <p><strong>Paga con:</strong> ${formatCOP(pago)}</p>
        <p><strong>Cambio:</strong> ${formatCOP(cambio)}</p>

        <p class="gracias">¡Gracias por su compra!</p>
    `;

    $("facturaContenido").innerHTML = html;

    // Imprimir
    window.print();

    // RESET DESPUÉS DE IMPRIMIR
    resetearTodo();
}

/* -------------------------------
   REINICIAR APLICACIÓN DESPUÉS DE IMPRIMIR
--------------------------------- */
function resetearTodo() {
    carrito = [];
    renderCarrito();

    $("pagoCliente").value = "";

    $("cliente").value = "";
    $("cedula").value = "";
    $("telefono").value = "";

    cerrarModalPago();
    $("producto").focus();
}
