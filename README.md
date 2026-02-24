# 🛒 Sistema de Ticket de Compra

Sistema completo de generación de tickets de compra con búsqueda de productos, cálculo de descuentos y carrito de compras.

## 📁 Estructura del Proyecto

```
ticket-compra/
│
├── index.html        # Estructura HTML principal
├── styles.css        # Estilos y diseño visual
├── app.js            # Lógica principal del sistema
├── productos.js      # Base de datos de productos (50 productos)
└── README.md         # Este archivo
```

## 🚀 Cómo Usar

### Opción 1: Abrir Localmente

1. **Descarga todos los archivos** en la misma carpeta
2. **Abre el archivo `index.html`** en tu navegador
3. ¡Listo! El sistema está funcionando

### Opción 2: Servidor Local (Recomendado)

Debido a que el proyecto usa **módulos ES6** (`import/export`), es recomendable usar un servidor local:

#### Con Python:
```bash
# Si tienes Python 3
python -m http.server 8000

# Si tienes Python 2
python -m SimpleHTTPServer 8000
```

#### Con Node.js (http-server):
```bash
npx http-server
```

#### Con VS Code:
- Instala la extensión "Live Server"
- Clic derecho en `index.html` → "Open with Live Server"

Luego abre tu navegador en: `http://localhost:8000`

## 📋 Funcionalidades

### ✅ Implementadas según el planteamiento:

1. **Búsqueda de Productos**
   - Búsqueda por nombre (insensible a mayúsculas/minúsculas)
   - Validación de productos existentes
   - Mensajes de error/éxito

2. **Gestión del Carrito**
   - Agregar productos al carrito
   - Visualización en tiempo real
   - Vaciar carrito

3. **Cálculo de Descuentos**
   - Aplicación automática de descuentos
   - Muestra precio original y precio final
   - Indicador visual de descuentos

4. **Generación de Ticket**
   - Lista completa de productos
   - Desglose de precios
   - Total a pagar
   - Fecha y hora automática

### 💡 Funcionalidades Extra:

- Catálogo visual con 50 productos
- Click rápido en productos del catálogo
- Diseño responsive (móvil y escritorio)
- Animaciones y efectos visuales
- Búsqueda con Enter
- Confirmación de vaciado de carrito

## 🎨 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño moderno con variables CSS y animaciones
- **JavaScript ES6+**: Lógica con módulos, arreglos, ciclos y condicionales
- **Google Fonts**: Tipografía personalizada

## 📊 Estructura de Datos

### Producto:
```javascript
{
  nombre: 'Producto 1',
  precio: 11.5,
  descuento: 10  // 0 = sin descuento
}
```

### Item del Carrito:
```javascript
{
  nombre: 'Producto 1',
  precioOriginal: 11.5,
  descuento: 10,
  precioFinal: 10.35  // Calculado automáticamente
}
```

## 🔧 Conceptos de Programación Utilizados

### ✅ Según el Ejercicio:

1. **Arreglos**:
   - `productos[]` - Lista de productos disponibles
   - `carritoCompras[]` - Productos agregados al carrito

2. **Ciclos FOR**:
   - Búsqueda de productos en el arreglo
   - Generación del catálogo
   - Construcción del ticket
   - Cálculo del total

3. **Condicionales IF/ELSE**:
   - Validación de entrada vacía
   - Verificación de producto encontrado/no encontrado
   - Aplicación de descuentos
   - Estado del carrito

4. **Operaciones Aritméticas**:
   - Cálculo de descuentos: `(precio * descuento) / 100`
   - Precio final: `precio - descuento`
   - Total de compra: suma acumulativa

5. **Búsqueda en Arreglos**:
   - Comparación de nombres
   - Búsqueda insensible a mayúsculas

## 🎯 Casos de Uso

### Agregar Producto:
1. Escribe el nombre exacto del producto (ej: "Producto 1")
2. Click en "Agregar al Carrito" o presiona Enter
3. El producto aparece en el ticket

### Usar el Catálogo:
1. Haz clic en cualquier producto del catálogo
2. Se autocompletará en el campo de búsqueda
3. Click en "Agregar al Carrito"

### Finalizar Compra:
1. Agrega todos los productos deseados
2. Verifica el ticket y el total
3. Click en "Finalizar Compra"
4. Aparecerá un resumen de la compra

## 🔐 Archivo de Productos

El archivo `productos.js` contiene 50 productos:
- **Productos 3, 6, 9, 12, 15...**: Tienen 10% de descuento
- **Resto de productos**: Sin descuento (descuento = 0)
- **Precios**: Van desde $11.50 hasta $85.00

### Modificar Productos:

Edita el archivo `productos.js`:

```javascript
const productos = [
  { nombre: 'Mi Producto', precio: 99.99, descuento: 15 },
  // ... más productos
];

export default productos;
```

## 📱 Responsive Design

El sistema se adapta a diferentes tamaños de pantalla:
- **Desktop**: Vista en dos columnas
- **Tablet**: Vista en dos columnas ajustadas
- **Móvil**: Vista en una columna

## 🎨 Personalización

### Cambiar Colores:

Edita las variables CSS en `styles.css`:

```css
:root {
    --color-paper: #f5f1e8;     /* Fondo de tarjetas */
    --color-ink: #2d2a23;       /* Texto principal */
    --color-accent: #ff6b35;    /* Color de énfasis */
    --color-success: #4ecdc4;   /* Color de éxito */
    --color-error: #ff4757;     /* Color de error */
}
```

### Cambiar Nombre de la Tienda:

En `index.html`, busca:
```html
<div class="store-name">TIENDA LA ESQUINA</div>
```

## ⚠️ Notas Importantes

1. **Nombres Exactos**: La búsqueda requiere el nombre exacto del producto
2. **Módulos ES6**: Se requiere servidor local o navegador compatible
3. **Sin Backend**: Todo funciona en el navegador (cliente)
4. **Sin Base de Datos**: Los datos se pierden al recargar la página

## 🐛 Solución de Problemas

### "No se puede usar import fuera de un módulo"
- Usa un servidor local (ver sección "Cómo Usar")
- Verifica que `<script type="module">` esté en el HTML

### "Los productos no aparecen"
- Verifica que todos los archivos estén en la misma carpeta
- Revisa la consola del navegador (F12)
- Confirma que `productos.js` tenga el export correcto

### "El diseño se ve mal"
- Verifica que `styles.css` esté en la misma carpeta
- Revisa la ruta en el `<link>` del HTML

## 📄 Licencia

Proyecto educativo - Libre uso para aprendizaje

## ✨ Créditos

Sistema desarrollado como ejercicio de programación usando:
- Arreglos
- Ciclos
- Condicionales
- Búsquedas
- Operaciones aritméticas

---

**¡Disfruta usando el sistema de ticket de compra! 🎉**
