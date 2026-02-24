// ========================================
// IMPORTAR PRODUCTOS
// ========================================
import productos from './productos.js';

// ========================================
// VARIABLES GLOBALES
// ========================================
let carritoCompras = [];

// ========================================
// REFERENCIAS A ELEMENTOS DEL DOM
// ========================================
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const messageDiv = document.getElementById('message');
const catalogList = document.getElementById('catalogList');
const ticketItems = document.getElementById('ticketItems');
const ticketTotal = document.getElementById('ticketTotal');
const ticketDate = document.getElementById('ticketDate');
const finishBtn = document.getElementById('finishBtn');
const clearBtn = document.getElementById('clearBtn');

// ========================================
// FUNCIÓN: MOSTRAR MENSAJE
// ========================================
function mostrarMensaje(texto, tipo) {
    messageDiv.innerHTML = `<div class="message message-${tipo}">${texto}</div>`;
    
    // Limpiar mensaje después de 3 segundos
    setTimeout(() => {
        messageDiv.innerHTML = '';
    }, 3000);
}

// ========================================
// FUNCIÓN: BUSCAR PRODUCTO EN EL ARREGLO
// Utiliza un ciclo FOR para recorrer el arreglo
// ========================================
function buscarProducto(nombreBuscado) {
    // Convertir a minúsculas para búsqueda insensible a mayúsculas
    const nombreLower = nombreBuscado.toLowerCase().trim();
    
    // Usar ciclo for para buscar el producto
    for (let i = 0; i < productos.length; i++) {
        const productoActual = productos[i];
        
        // Comparar nombres (insensible a mayúsculas)
        if (productoActual.nombre.toLowerCase() === nombreLower) {
            return productoActual; // Producto encontrado
        }
    }
    
    return null; // Producto no encontrado
}

// ========================================
// FUNCIÓN: CALCULAR PRECIO CON DESCUENTO
// Utiliza condicionales para determinar si aplica descuento
// ========================================
function calcularPrecioFinal(precio, descuento) {
    // Condicional: verificar si tiene descuento
    if (descuento > 0) {
        // Calcular el monto del descuento
        const montoDescuento = (precio * descuento) / 100;
        // Restar el descuento al precio original
        const precioFinal = precio - montoDescuento;
        return precioFinal;
    } else {
        // No tiene descuento, devolver precio original
        return precio;
    }
}

// ========================================
// FUNCIÓN: AGREGAR PRODUCTO AL CARRITO
// ========================================
function agregarAlCarrito() {
    const nombreBuscado = searchInput.value;
    
    // Validar que no esté vacío
    if (nombreBuscado.trim() === '') {
        mostrarMensaje('⚠️ Por favor escribe el nombre de un producto', 'error');
        return;
    }
    
    // Buscar el producto usando la función de búsqueda
    const productoEncontrado = buscarProducto(nombreBuscado);
    
    // Condicional: verificar si el producto existe
    if (productoEncontrado === null) {
        mostrarMensaje(`❌ Producto "${nombreBuscado}" no encontrado`, 'error');
    } else {
        // Calcular precio final con descuento si aplica
        const precioFinal = calcularPrecioFinal(
            productoEncontrado.precio, 
            productoEncontrado.descuento
        );
        
        // Crear objeto de compra con información completa
        const itemCarrito = {
            nombre: productoEncontrado.nombre,
            precioOriginal: productoEncontrado.precio,
            descuento: productoEncontrado.descuento,
            precioFinal: precioFinal
        };
        
        // Agregar al arreglo del carrito
        carritoCompras.push(itemCarrito);
        
        // Mostrar mensaje de éxito
        mostrarMensaje(`✅ ${productoEncontrado.nombre} agregado al carrito`, 'success');
        
        // Limpiar input
        searchInput.value = '';
        searchInput.focus();
        
        // Actualizar el ticket
        actualizarTicket();
    }
}

// ========================================
// FUNCIÓN: ACTUALIZAR TICKET
// Utiliza ciclo FOR para recorrer el carrito
// ========================================
function actualizarTicket() {
    // Si el carrito está vacío, mostrar mensaje
    if (carritoCompras.length === 0) {
        ticketItems.innerHTML = `
            <div class="empty-ticket">
                El carrito está vacío.<br>
                Agrega productos para comenzar.
            </div>
        `;
        ticketTotal.style.display = 'none';
        return;
    }
    
    // Construir el contenido del ticket
    let ticketHTML = '';
    let totalCompra = 0;
    
    // Usar ciclo for para recorrer todos los productos del carrito
    for (let i = 0; i < carritoCompras.length; i++) {
        const item = carritoCompras[i];
        
        // Acumular el total
        totalCompra += item.precioFinal;
        
        // Construir HTML del item
        ticketHTML += `
            <div class="ticket-item">
                <div class="item-name">${item.nombre}</div>
                <div class="item-details">
                    <span>Precio: $${item.precioOriginal.toFixed(2)}</span>
                    ${item.descuento > 0 ? `<span class="item-discount-badge">-${item.descuento}%</span>` : ''}
                </div>
                <div class="item-details">
                    <span style="color: var(--color-accent); font-weight: 700;">
                        Precio Final: $${item.precioFinal.toFixed(2)}
                    </span>
                </div>
            </div>
        `;
    }
    
    // Actualizar el contenido
    ticketItems.innerHTML = ticketHTML;
    
    // Mostrar el total
    ticketTotal.style.display = 'block';
    ticketTotal.innerHTML = `
        <div class="total-row">
            <span>Productos:</span>
            <span>${carritoCompras.length}</span>
        </div>
        <div class="total-row final">
            <span>TOTAL A PAGAR:</span>
            <span>$${totalCompra.toFixed(2)}</span>
        </div>
    `;
}

// ========================================
// FUNCIÓN: MOSTRAR CATÁLOGO DE PRODUCTOS
// Utiliza ciclo FOR para mostrar todos los productos
// ========================================
function mostrarCatalogo() {
    let catalogHTML = '';
    
    // Usar ciclo for para mostrar todos los productos
    for (let i = 0; i < productos.length; i++) {
        const producto = productos[i];
        
        catalogHTML += `
            <div class="product-item" onclick="seleccionarProducto('${producto.nombre}')">
                <div class="product-name">${producto.nombre}</div>
                <div>
                    <span class="product-price">$${producto.precio.toFixed(2)}</span>
                    ${producto.descuento > 0 ? `<span class="product-discount">-${producto.descuento}%</span>` : ''}
                </div>
            </div>
        `;
    }
    
    catalogList.innerHTML = catalogHTML;
}

// ========================================
// FUNCIÓN: SELECCIONAR PRODUCTO DEL CATÁLOGO
// ========================================
function seleccionarProducto(nombre) {
    searchInput.value = nombre;
    searchInput.focus();
}

// Hacer la función global para que pueda ser llamada desde el HTML
window.seleccionarProducto = seleccionarProducto;

// ========================================
// FUNCIÓN: FINALIZAR COMPRA
// Utiliza ciclo FOR para calcular el total
// ========================================
function finalizarCompra() {
    if (carritoCompras.length === 0) {
        mostrarMensaje('⚠️ El carrito está vacío', 'error');
        return;
    }
    
    // Calcular total usando ciclo
    let total = 0;
    for (let i = 0; i < carritoCompras.length; i++) {
        total += carritoCompras[i].precioFinal;
    }
    
    // Animación de celebración
    document.getElementById('ticket').classList.add('celebration');
    setTimeout(() => {
        document.getElementById('ticket').classList.remove('celebration');
    }, 600);
    
    // Mostrar mensaje de finalización
    alert(`🎉 ¡Compra finalizada!\n\nTotal de productos: ${carritoCompras.length}\nTotal a pagar: $${total.toFixed(2)}\n\n¡Gracias por tu compra!`);
    
    // Limpiar carrito
    carritoCompras = [];
    actualizarTicket();
}

// ========================================
// FUNCIÓN: VACIAR CARRITO
// ========================================
function vaciarCarrito() {
    if (carritoCompras.length === 0) {
        mostrarMensaje('⚠️ El carrito ya está vacío', 'error');
        return;
    }
    
    if (confirm('¿Estás seguro de vaciar el carrito?')) {
        carritoCompras = [];
        actualizarTicket();
        mostrarMensaje('🗑️ Carrito vaciado', 'success');
    }
}

// ========================================
// FUNCIÓN: ACTUALIZAR FECHA
// ========================================
function actualizarFecha() {
    const ahora = new Date();
    const opciones = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    ticketDate.textContent = ahora.toLocaleDateString('es-MX', opciones);
}

// ========================================
// EVENT LISTENERS
// ========================================
searchBtn.addEventListener('click', agregarAlCarrito);

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        agregarAlCarrito();
    }
});

finishBtn.addEventListener('click', finalizarCompra);
clearBtn.addEventListener('click', vaciarCarrito);

// ========================================
// INICIALIZACIÓN
// Se ejecuta cuando se carga la página
// ========================================
mostrarCatalogo();
actualizarFecha();

// Actualizar fecha cada minuto
setInterval(actualizarFecha, 60000);

console.log(`✅ Sistema iniciado con ${productos.length} productos disponibles`);
