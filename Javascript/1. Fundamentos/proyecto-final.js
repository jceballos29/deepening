// ╔══════════════════════════════════════════════════════════════════╗
// ║                                                                  ║
// ║            PROYECTO FINAL - MÓDULO FUNDAMENTOS                   ║
// ║                                                                  ║
// ║         SISTEMA AVANZADO DE GESTIÓN DE E-COMMERCE                ║
// ║                                                                  ║
// ║  Integra TODOS los temas del módulo:                            ║
// ║  • Variables y Tipos de Datos                                   ║
// ║  • Type System y Conversiones                                   ║
// ║  • Operadores y Condicionales                                   ║
// ║  • Loops e Iteraciones                                          ║
// ║  • Estructuras de Datos (Arrays, Objects, Map, Set)            ║
// ║  • Funciones (básicas y avanzadas)                             ║
// ║  • Closures, Higher-Order Functions, Currying                  ║
// ║  • Error Handling robusto                                       ║
// ║  • Built-in Objects (String, Number, Date, Math)               ║
// ║  • Scope y Execution Context                                    ║
// ║                                                                  ║
// ╚══════════════════════════════════════════════════════════════════╝

/*
🎯 OBJETIVO DEL PROYECTO:

Crear un sistema COMPLETO y PROFESIONAL de e-commerce que:
- Gestione catálogo de productos con búsqueda avanzada
- Maneje carritos de compra con validaciones robustas
- Implemente sistema de descuentos y promociones dinámicas
- Procese órdenes con error handling completo
- Genere facturas y reportes detallados
- Proporcione estadísticas y análisis de ventas
- Use closures para datos privados
- Implemente higher-order functions para filtros
- Utilice currying para configuraciones
- Maneje todos los errores apropiadamente
- Valide tipos de datos estrictamente
- Use Map y Set para optimización
- Implemente memoization para performance

📋 INSTRUCCIONES:
1. Lee cada sección cuidadosamente
2. Implementa TODAS las funciones solicitadas
3. Usa las mejores prácticas aprendidas en TODOS los temas
4. Implementa error handling robusto
5. Usa estructuras de datos apropiadas
6. Aplica funciones avanzadas (closures, currying, composition)
7. Valida tipos de datos estrictamente
8. Prueba cada función antes de continuar
9. El código debe ser limpio, comentado y profesional

⏱️ TIEMPO ESTIMADO: 8-12 horas (proyecto completo e integrador)

🎓 NIVEL: Finalización del Módulo Fundamentos
*/

console.log(
	'╔══════════════════════════════════════════════════════════════════╗',
);
console.log(
	'║                    🛒 TECHSTORE E-COMMERCE PRO 🛒                ║',
);
console.log(
	'║             Sistema de Gestión Integral Avanzado                 ║',
);
console.log(
	'║                        Versión 2.0.0                             ║',
);
console.log(
	'║          Con Error Handling y Funciones Avanzadas                ║',
);
console.log(
	'╚══════════════════════════════════════════════════════════════════╝\n',
);

// ══════════════════════════════════════════════════════════════════
// 🎯 PARTE 0: ERRORES PERSONALIZADOS Y CONFIGURACIÓN AVANZADA
// ══════════════════════════════════════════════════════════════════
console.log('═══════════════════════════════════════');
console.log('  PARTE 0: ERRORES PERSONALIZADOS');
console.log('═══════════════════════════════════════\n');

/*
0.1 Crea clases de error personalizadas para el sistema:

- ProductoNoEncontradoError(productoId)
  * message: "Producto {id} no encontrado"
  * productoId: number

- StockInsuficienteError(productoId, stockActual, cantidadSolicitada)
  * message: "Stock insuficiente para producto {id}"
  * stockActual, cantidadSolicitada

- CarritoVacioError(usuarioId)
  * message: "El carrito del usuario {id} está vacío"

- PagoRechazadoError(razon, monto)
  * message: "Pago rechazado: {razon}"
  * monto

- DescuentoInvalidoError(codigoCupon)
  * message: "Cupón {codigo} inválido o expirado"

Todas deben:
- Extender Error
- Tener name apropiado
- Incluir timestamp (new Date())
- Método getDetails() que retorne objeto con toda la info

Pista: class MiError extends Error {
  constructor(param) {
    super(mensaje);
    this.name = 'MiError';
    this.param = param;
    this.timestamp = new Date();
  }
  getDetails() { return {...}; }
}
*/

// TODO: Implementa las 5 clases de error aquí

/* 0.2 Crea ErrorLogger (singleton con IIFE):
- Registra todos los errores del sistema
- Métodos:
  * log(error, contexto)
  * getErrors()
  * getByType(tipo)
  * generateReport()
  * clear()
*/

// TODO: Implementa ErrorLogger

const ErrorLogger = (function () {
	let errors = [];

	return {
		log: function (error, contexto = {}) {
			// TODO: Guardar error con timestamp y contexto
		},
		getErrors: function () {
			// TODO: Retornar copia de errors
		},
		getByType: function (tipo) {
			// TODO: Filtrar por error.name
		},
		generateReport: function () {
			// TODO: Generar estadísticas de errores
		},
		clear: function () {
			errors = [];
		},
	};
})();

// Pista: Usa IIFE para crear singleton, closure para datos privados

// ══════════════════════════════════════════════════════════════════
// 📦 PARTE 1: CONFIGURACIÓN Y DATOS INICIALES
// ══════════════════════════════════════════════════════════════════
console.log('═══════════════════════════════════════');
console.log('  PARTE 1: INICIALIZACIÓN DEL SISTEMA');
console.log('═══════════════════════════════════════\n');

/*
1.1 Configura las constantes globales del sistema:
- NOMBRE_TIENDA: "TechStore"
- IVA: 0.21 (21%)
- ENVIO_GRATIS_DESDE: 100
- COSTO_ENVIO_NACIONAL: 9.99
- COSTO_ENVIO_INTERNACIONAL: 29.99
- MAX_PRODUCTOS_CARRITO: 10
- DESCUENTO_MAYORISTA: 0.15 (15% para compras > 5 unidades mismo producto)
*/

// Tu código aquí

/*
1.2 Crea el catálogo de productos (array de objetos):
Mínimo 10 productos con: id, nombre, categoria, precio, stock, descripcion, valoracion

Categorías: "Computadoras", "Accesorios", "Componentes", "Audio", "Video"

Ejemplo de producto:
{
  id: 1,
  nombre: "Laptop Gaming Pro",
  categoria: "Computadoras",
  precio: 1299.99,
  stock: 15,
  descripcion: "Laptop de alto rendimiento",
  valoracion: 4.5
}
*/

// Tu código aquí

/*
1.3 Crea el registro de usuarios (array de objetos):
Mínimo 5 usuarios con: id, nombre, email, esVIP, historialCompras, carrito

Ejemplo:
{
  id: 1,
  nombre: "Ana García",
  email: "ana@email.com",
  esVIP: true,
  historialCompras: [],
  carrito: []
}
*/

// Tu código aquí

/*
1.4 Crea un array vacío para registrar todas las órdenes completadas
*/

// Tu código aquí

/*
1.5 NUEVO: Crea estructuras de datos optimizadas con Map y Set:

- productosMap: Map<id, producto> para búsquedas O(1)
- categoriasSet: Set<string> con categorías únicas
- usuariosMap: Map<id, usuario>
- cuponesActivos: Map<codigo, {descuento, vencimiento, usos}>

Pista: Convierte el array de productos a Map:
const productosMap = new Map(productos.map(p => [p.id, p]));
*/

// TODO: Crea las estructuras de datos optimizadas

/*
1.6 NUEVO: Crea funciones currificadas para logging:

const log = nivel => categoria => mensaje => {
  console.log(`[${nivel}] [${categoria}] ${mensaje}`);
};

Crea versiones especializadas:
- infoLog = log('INFO');
- errorLog = log('ERROR');
- debugLog = log('DEBUG');
- ordenLog = infoLog('ORDEN');
- carritoLog = infoLog('CARRITO');

Pista: Currying permite crear versiones especializadas de funciones
*/

// TODO: Implementa el logger currificado

// ══════════════════════════════════════════════════════════════════
// 🔧 PARTE 1.5: VALIDADORES Y TYPE CHECKING
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE 1.5: VALIDADORES ESTRICTOS');
console.log('═══════════════════════════════════════\n');

/*
Crea validadores que usen el Type System de JavaScript:

1. validarTipoProducto(producto)
   - Verifica que producto sea objeto
   - Verifica todas las propiedades requeridas existen
   - Verifica tipos: id (number), nombre (string), precio (number > 0), etc.
   - Lance TypeError si algo está mal
   - Retorne true si todo válido

2. validarTipoUsuario(usuario)
   - Similar para usuarios
   - email debe contener @
   - carrito debe ser array

3. validarNumero(valor, min, max, nombre)
   - Verifica que sea número
   - Verifica rango
   - Lance RangeError o TypeError apropiado

4. validarString(valor, minLength, maxLength, nombre)
   - Verifica que sea string
   - Verifica longitud
   - Lance TypeError apropiado

Pista: typeof, Number.isFinite(), Number.isInteger()
Pista: Lanza errores descriptivos con contexto
*/

// TODO: Implementa los 4 validadores

// ══════════════════════════════════════════════════════════════════
// 🔍 PARTE 2: FUNCIONES DE BÚSQUEDA Y FILTRADO
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE 2: BÚSQUEDA Y FILTRADO');
console.log('═══════════════════════════════════════\n');

/*
2.1 buscarProductoPorId(id)
- Busca y retorna un producto por su ID
- Si no existe, retorna null
*/

// Tu código aquí

/*
2.2 buscarProductosPorNombre(termino)
- Busca productos cuyo nombre contenga el término (case-insensitive)
- Retorna array de productos encontrados
*/

// Tu código aquí

/*
2.3 filtrarPorCategoria(categoria)
- Retorna todos los productos de una categoría específica
*/

// Tu código aquí

/*
2.4 filtrarPorRangoPrecio(min, max)
- Retorna productos en ese rango de precio
*/

// Tu código aquí

/*
2.5 filtrarPorStock(minimo)
- Retorna productos con stock >= minimo
*/

// Tu código aquí

/*
2.6 buscarUsuarioPorEmail(email)
- Busca y retorna usuario por email
*/

// Tu código aquí

/*
2.7 obtenerProductosDestacados(minValoracion)
- Retorna productos con valoración >= minValoracion
- Ordenados de mayor a menor valoración
*/

// Tu código aquí

// Prueba las funciones de búsqueda
console.log('Probando funciones de búsqueda...');
// Tu código aquí para probar

// ══════════════════════════════════════════════════════════════════
// 🛒 PARTE 3: GESTIÓN DE CARRITO
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE 3: GESTIÓN DE CARRITO');
console.log('═══════════════════════════════════════\n');

/*
3.1 agregarAlCarrito(usuarioId, productoId, cantidad)
- Valida que el producto existe y tiene stock suficiente
- Valida que el usuario no exceda MAX_PRODUCTOS_CARRITO (items diferentes)
- Si el producto ya está en el carrito, aumenta la cantidad
- Si no está, lo agrega
- Retorna objeto: { exito: boolean, mensaje: string }

Estructura del item en carrito:
{ productoId: X, cantidad: Y, precioUnitario: Z }
*/

// Tu código aquí

/*
3.2 eliminarDelCarrito(usuarioId, productoId)
- Elimina un producto del carrito del usuario
- Retorna { exito: boolean, mensaje: string }
*/

// Tu código aquí

/*
3.3 modificarCantidadCarrito(usuarioId, productoId, nuevaCantidad)
- Modifica la cantidad de un producto en el carrito
- Valida stock disponible
- Si nuevaCantidad es 0, elimina el producto
*/

// Tu código aquí

/*
3.4 vaciarCarrito(usuarioId)
- Elimina todos los productos del carrito
*/

// Tu código aquí

/*
3.5 obtenerCarrito(usuarioId)
- Retorna el carrito completo con información detallada:
  - Array de items con info completa del producto
  - Subtotal por item
  - Cantidad de items diferentes
  - Total de productos (suma de cantidades)
*/

// Tu código aquí

// Prueba las funciones de carrito
console.log('Probando funciones de carrito...');
// Tu código aquí

// ══════════════════════════════════════════════════════════════════
// 💰 PARTE 4: CÁLCULOS Y DESCUENTOS
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE 4: CÁLCULOS Y DESCUENTOS');
console.log('═══════════════════════════════════════\n');

/*
4.1 calcularSubtotalCarrito(usuarioId)
- Calcula el subtotal del carrito (sin descuentos ni envío)
*/

// Tu código aquí

/*
4.2 calcularDescuentoMayorista(carrito)
- Por cada producto con cantidad > 5, aplica DESCUENTO_MAYORISTA
- Retorna el total de descuento en valor monetario
*/

// Tu código aquí

/*
4.3 calcularDescuentoVIP(usuarioId, subtotal)
- Si el usuario es VIP, aplica 10% de descuento adicional
- Retorna el descuento en valor monetario
*/

// Tu código aquí

/*
4.4 calcularCostoEnvio(usuarioId, destino)
- destino: "nacional" o "internacional"
- Si subtotal >= ENVIO_GRATIS_DESDE, envío gratis
- Si usuario es VIP, envío gratis
- Sino, aplica costo según destino
*/

// Tu código aquí

/*
4.5 calcularIVA(subtotalConDescuentos)
- Calcula el IVA sobre el subtotal con descuentos
*/

// Tu código aquí

/*
4.6 calcularTotalOrden(usuarioId, destino)
- Calcula el total completo:
  1. Subtotal
  2. Descuento mayorista
  3. Descuento VIP
  4. Costo de envío
  5. IVA
  6. Total final

- Retorna objeto con desglose completo
*/

// Tu código aquí

// Prueba los cálculos
console.log('Probando funciones de cálculo...');
// Tu código aquí

// ══════════════════════════════════════════════════════════════════
// ✅ PARTE 5: VALIDACIONES
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE 5: VALIDACIONES');
console.log('═══════════════════════════════════════\n');

/*
5.1 validarStock(productoId, cantidad)
- Verifica si hay stock suficiente
*/

// Tu código aquí

/*
5.2 validarCarritoNoVacio(usuarioId)
- Verifica que el carrito tenga al menos un producto
*/

// Tu código aquí

/*
5.3 validarDatosOrden(usuarioId, metodoPago, direccion)
- Valida que todos los datos necesarios estén completos
- metodoPago: "tarjeta", "paypal", "transferencia"
- direccion: objeto con calle, ciudad, pais, codigoPostal
*/

// Tu código aquí

/*
5.4 validarDisponibilidadTotal(usuarioId)
- Verifica que todos los productos del carrito tengan stock
- Retorna { valido: boolean, productosNoDisponibles: [] }
*/

// Tu código aquí

// ══════════════════════════════════════════════════════════════════
// 📋 PARTE 6: PROCESAMIENTO DE ÓRDENES
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE 6: PROCESAMIENTO DE ÓRDENES');
console.log('═══════════════════════════════════════\n');

/*
6.1 actualizarInventario(carrito)
- Reduce el stock de cada producto según cantidad comprada
*/

// Tu código aquí

/*
6.2 generarNumeroOrden()
- Genera un número único de orden
- Formato: ORD-{timestamp}-{random}
*/

// Tu código aquí

/*
6.3 procesarOrden(usuarioId, metodoPago, direccion, destino)
- Valida todos los datos
- Calcula el total
- Actualiza el inventario
- Genera número de orden
- Guarda la orden en historial del usuario
- Guarda la orden en array de órdenes
- Vacía el carrito
- Retorna objeto con resultado completo

Estructura de orden:
{
  numeroOrden: string,
  fecha: Date,
  usuario: objeto usuario,
  items: array de productos con cantidad,
  subtotal: number,
  descuentos: object,
  envio: number,
  iva: number,
  total: number,
  metodoPago: string,
  direccion: object,
  estado: "pendiente" | "procesando" | "enviado" | "entregado"
}
*/

// Tu código aquí

// ══════════════════════════════════════════════════════════════════
// 🧾 PARTE 7: GENERACIÓN DE FACTURAS
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE 7: GENERACIÓN DE FACTURAS');
console.log('═══════════════════════════════════════\n');

/*
7.1 generarFactura(numeroOrden)
- Busca la orden por número
- Genera una factura en formato texto bien presentada
- Debe incluir:
  * Datos de la tienda
  * Número de orden y fecha
  * Datos del cliente
  * Lista de productos con precio y cantidad
  * Subtotal
  * Descuentos aplicados
  * Costo de envío
  * IVA
  * Total final
  * Método de pago
  * Dirección de envío
  * Términos y condiciones

- Usa caracteres especiales para hacerla visualmente atractiva
*/

// Tu código aquí

/*
7.2 enviarFacturaPorEmail(numeroOrden, email)
- Simula el envío de factura por email
- Imprime mensaje de confirmación
*/

// Tu código aquí

// ══════════════════════════════════════════════════════════════════
// 📊 PARTE 8: ESTADÍSTICAS Y REPORTES
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE 8: ESTADÍSTICAS Y REPORTES');
console.log('═══════════════════════════════════════\n');

/*
8.1 calcularVentasTotales()
- Suma el total de todas las órdenes
*/

// Tu código aquí

/*
8.2 obtenerProductoMasVendido()
- Analiza todas las órdenes
- Retorna el producto más vendido (por cantidad)
*/

// Tu código aquí

/*
8.3 obtenerCategoriaMasVendida()
- Retorna la categoría con más ventas
*/

// Tu código aquí

/*
8.4 obtenerTicketPromedio()
- Calcula el valor promedio de las órdenes
*/

// Tu código aquí

/*
8.5 generarReporteVentas()
- Genera un reporte completo con:
  * Total de ventas
  * Número de órdenes
  * Ticket promedio
  * Producto más vendido
  * Categoría más popular
  * Usuarios VIP vs regulares
  * Métodos de pago más usados
*/

// Tu código aquí

/*
8.6 generarReporteInventario()
- Lista productos con stock bajo (< 5)
- Valor total del inventario
- Producto con más stock
- Categoría con más productos
*/

// Tu código aquí

// ══════════════════════════════════════════════════════════════════
// 🎯 PARTE 9: FUNCIONES AUXILIARES
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE 9: FUNCIONES AUXILIARES');
console.log('═══════════════════════════════════════\n');

/*
9.1 formatearMoneda(cantidad)
- Formatea número como moneda: $1,234.56
*/

// Tu código aquí

/*
9.2 formatearFecha(fecha)
- Formatea fecha: "19/10/2025 14:30"
*/

// Tu código aquí

/*
9.3 generarResumenProducto(producto)
- Genera string con resumen del producto
*/

// Tu código aquí

/*
9.4 calcularPorcentaje(valor, total)
- Calcula porcentaje y retorna string: "25.5%"
*/

// Tu código aquí

// ══════════════════════════════════════════════════════════════════
// 🚀 PARTE AVANZADA 6: FACTORY FUNCTIONS Y CLOSURES
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE AVANZADA 6: CLOSURES Y FACTORY FUNCTIONS');
console.log('═══════════════════════════════════════\n');

/*
Implementa crearGestorCarrito() usando closures (datos privados):

Ver instrucciones completas en sección anterior del código.
Esta función debe usar Map, Set, try-catch, error logging,
y todas las técnicas avanzadas aprendidas.

Pista importante: Los métodos NO deben exponer variables privadas directamente.
Siempre retornar copias o valores calculados.
*/

// TODO: Implementa crearGestorCarrito aquí (ver instrucciones detalladas arriba)

// ══════════════════════════════════════════════════════════════════
// 🎓 PARTE AVANZADA 7: HIGHER-ORDER FUNCTIONS Y COMPOSICIÓN
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE AVANZADA 7: HIGHER-ORDER FUNCTIONS');
console.log('═══════════════════════════════════════\n');

/*
Implementa funciones de orden superior y composición:

Ver instrucciones completas en sección anterior.
Incluye: crearFiltro, crearOrdenador, componerFiltros,
crearBuscador, memoizar, pipe, compose.

Ejemplo de uso completo:
const procesarBusqueda = pipe(
  crearFiltro(p => p.stock > 0),
  crearBuscador(['nombre', 'descripcion'])('laptop'),
  crearOrdenador('precio', 'asc')
);

const resultados = procesarBusqueda(productos);
*/

// TODO: Implementa funciones de orden superior aquí

// ══════════════════════════════════════════════════════════════════
// 💎 PARTE AVANZADA 8: BUILT-IN OBJECTS
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE AVANZADA 8: BUILT-IN OBJECTS');
console.log('═══════════════════════════════════════\n');

/*
Implementa funciones usando Built-in Objects:

formatearMoneda, formatearFecha, generarNumeroOrden,
validarEmail, normalizarTexto, calcularDescuentoCompuesto,
generarResumenProducto, parsearBusqueda.

Ver instrucciones detalladas arriba.

Pista: Usa Intl, Date, Math, String, Number apropiadamente.
*/

// TODO: Implementa funciones con Built-in Objects

// ══════════════════════════════════════════════════════════════════
// 🔐 PARTE AVANZADA 9: ERROR HANDLING INTEGRADO
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE AVANZADA 9: ERROR HANDLING COMPLETO');
console.log('═══════════════════════════════════════\n');

/*
Implementa error handling robusto:

procesarOrdenSeguro (con rollback),
validarOrdenCompleta (acumula errores),
intentarConReintentos (retry automático),
manejarErrorPorTipo (instanceof),
generarReporteErrores.

IMPORTANTE: TODO el sistema debe usar estas funciones.
Cada operación debe estar envuelta en try-catch apropiado.
Todos los errores deben loguearse con ErrorLogger.

Ver instrucciones completas arriba.
*/

// TODO: Implementa funciones de error handling

// ══════════════════════════════════════════════════════════════════
// 📊 PARTE AVANZADA 10: ANÁLISIS DE DATOS
// ══════════════════════════════════════════════════════════════════
console.log('\n═══════════════════════════════════════');
console.log('  PARTE AVANZADA 10: ANÁLISIS Y ESTADÍSTICAS');
console.log('═══════════════════════════════════════\n');

/*
Implementa funciones de análisis avanzado:

analizarVentasPorCategoria (Map, reduce),
obtenerTop10Productos (sort, slice),
calcularEstadisticasUsuario (filter, reduce),
detectarTendencias (Date, análisis temporal),
generarRecomendaciones (Set, filtros),
calcularInventarioOptimo (Math, predicción).

Usa métodos de Array: map, filter, reduce, sort, find, some, every.
Usa métodos de Object: entries, values, keys, assign.
Usa estructuras: Map, Set para optimización.

Ver instrucciones completas arriba.
*/

// TODO: Implementa funciones de análisis

// ══════════════════════════════════════════════════════════════════
// 🚀 PARTE 11: SIMULACIÓN COMPLETA AVANZADA
// ══════════════════════════════════════════════════════════════════
console.log(
	'\n╔══════════════════════════════════════════════════════════════════╗',
);
console.log(
	'║           SIMULACIÓN COMPLETA DEL SISTEMA AVANZADO               ║',
);
console.log(
	'╚══════════════════════════════════════════════════════════════════╝\n',
);

/*
11.1 Simula el siguiente escenario COMPLETO con conceptos avanzados:

FASE 1: INICIALIZACIÓN (Closures y Estructuras de Datos)
1. Crea gestores de carrito para 3 usuarios usando crearGestorCarrito()
2. Inicializa Map de productos y Set de categorías
3. Configura ErrorLogger
4. Muestra estado inicial del sistema

FASE 2: OPERACIONES BÁSICAS (Arrays, Objects, Functions)
5. Usuario 1 busca productos con crearBuscador()
6. Filtra productos con crearFiltro()
7. Ordena resultados con crearOrdenador()
8. Demuestra composición de funciones con pipe()

FASE 3: GESTIÓN DE CARRITO (Closures, Error Handling)
9. Usuario 1 agrega productos al carrito (debe manejar errores)
10. Intenta agregar producto sin stock (capturar StockInsuficienteError)
11. Aplica cupón de descuento (validar con try-catch)
12. Usuario 2 intenta agregar 11 productos (debe fallar por MAX_PRODUCTOS)
13. Muestra historial de cambios del carrito (closure privado)

FASE 4: VALIDACIONES (Type System, Error Handling)
14. Valida datos de productos con validarTipoProducto()
15. Valida email de usuario con validarEmail()
16. Intenta procesar orden con datos inválidos (acumular errores)
17. Valida orden completa con validarOrdenCompleta()

FASE 5: PROCESAMIENTO (Error Handling, Rollback)
18. Procesa orden exitosa con procesarOrdenSeguro()
19. Simula fallo en procesamiento (debe hacer rollback)
20. Usa intentarConReintentos() para operación inestable
21. Maneja diferentes tipos de errores con manejarErrorPorTipo()

FASE 6: BUILT-IN OBJECTS
22. Genera número de orden con generarNumeroOrden()
23. Formatea totales con formatearMoneda()
24. Formatea fechas con formatearFecha()
25. Genera resumen de productos con generarResumenProducto()
26. Parsea búsqueda avanzada con parsearBusqueda()

FASE 7: HIGHER-ORDER FUNCTIONS
27. Usa memoizar() para optimizar búsquedas repetidas
28. Demuestra diferencia de performance con/sin memoización
29. Usa componerFiltros() para búsqueda compleja
30. Crea pipeline personalizado con pipe()

FASE 8: ANÁLISIS DE DATOS
31. Analiza ventas por categoría con analizarVentasPorCategoria()
32. Obtiene top 10 productos con obtenerTop10Productos()
33. Calcula estadísticas por usuario con calcularEstadisticasUsuario()
34. Detecta tendencias con detectarTendencias()
35. Genera recomendaciones con generarRecomendaciones()
36. Calcula inventario óptimo con calcularInventarioOptimo()

FASE 9: REPORTES Y ESTADÍSTICAS
37. Genera reporte de errores con generarReporteErrores()
38. Muestra errores por tipo del ErrorLogger
39. Genera factura completa formateada
40. Muestra reporte de ventas del día
41. Estadísticas de usuarios VIP vs regulares
42. Reporte de inventario

FASE 10: DEMOSTRACIÓN DE CONCEPTOS AVANZADOS
43. Demuestra closure: intenta acceder a variable privada (debe fallar)
44. Demuestra higher-order: crea filtro personalizado dinámicamente
45. Demuestra currying: usa logger currificado
46. Demuestra composición: pipeline de 5 funciones
47. Demuestra memoization: llama función memoizada 10 veces (solo calcula una vez)
48. Demuestra error handling: lanza y captura cada tipo de error
49. Demuestra Map vs Object: compara performance
50. Demuestra Set: elimina duplicados automáticamente

RESUMEN FINAL:
51. Cuenta total de productos procesados
52. Total de errores capturados y logueados
53. Performance metrics (si usaste console.time())
54. Validación: todas las operaciones críticas usaron error handling
55. Validación: todos los datos privados permanecen inaccesibles

Cada operación debe:
- Tener console.log descriptivo antes y después
- Usar try-catch cuando aplique
- Loguear errores con ErrorLogger
- Mostrar resultado (éxito/fallo) claramente
- Demostrar el concepto específico del módulo
*/

console.log('🎬 INICIANDO SIMULACIÓN AVANZADA DEL SISTEMA...\n');
console.log(
	'📚 Esta simulación demuestra TODOS los conceptos del módulo Fundamentos\n',
);

// TODO: Implementa la simulación completa en 10 fases

// FASE 1: INICIALIZACIÓN
console.log('═══ FASE 1: INICIALIZACIÓN ===\n');
// TODO: Tu código aquí

// FASE 2: OPERACIONES BÁSICAS
console.log('\n═══ FASE 2: OPERACIONES BÁSICAS ===\n');
// TODO: Tu código aquí

// FASE 3: GESTIÓN DE CARRITO
console.log('\n═══ FASE 3: GESTIÓN DE CARRITO ===\n');
// TODO: Tu código aquí

// FASE 4: VALIDACIONES
console.log('\n═══ FASE 4: VALIDACIONES ===\n');
// TODO: Tu código aquí

// FASE 5: PROCESAMIENTO
console.log('\n═══ FASE 5: PROCESAMIENTO CON ERROR HANDLING ===\n');
// TODO: Tu código aquí

// FASE 6: BUILT-IN OBJECTS
console.log('\n═══ FASE 6: BUILT-IN OBJECTS ===\n');
// TODO: Tu código aquí

// FASE 7: HIGHER-ORDER FUNCTIONS
console.log('\n═══ FASE 7: HIGHER-ORDER FUNCTIONS ===\n');
// TODO: Tu código aquí

// FASE 8: ANÁLISIS DE DATOS
console.log('\n═══ FASE 8: ANÁLISIS DE DATOS ===\n');
// TODO: Tu código aquí

// FASE 9: REPORTES
console.log('\n═══ FASE 9: REPORTES Y ESTADÍSTICAS ===\n');
// TODO: Tu código aquí

// FASE 10: DEMOSTRACIÓN DE CONCEPTOS
console.log(
	'\n═══ FASE 10: DEMOSTRACIÓN DE CONCEPTOS AVANZADOS ===\n',
);
// TODO: Tu código aquí

console.log('\n═══ RESUMEN FINAL DE LA SIMULACIÓN ===\n');
// TODO: Muestra métricas finales

// ══════════════════════════════════════════════════════════════════
// 🎊 FINALIZACIÓN
// ══════════════════════════════════════════════════════════════════
console.log(
	'\n╔══════════════════════════════════════════════════════════════════╗',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║         ✅ PROYECTO FINAL COMPLETADO EXITOSAMENTE ✅             ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║   ¡Felicitaciones! Has completado el proyecto final del         ║',
);
console.log(
	'║   módulo de Fundamentos de JavaScript COMPLETO.                 ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║   Has demostrado dominio de TODOS los conceptos:                ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║   📚 CONCEPTOS BÁSICOS:                                         ║',
);
console.log(
	'║   ✓ Variables (const, let) y constantes                         ║',
);
console.log(
	'║   ✓ Tipos de datos primitivos y referencia                      ║',
);
console.log(
	'║   ✓ Type System y conversiones de tipos                         ║',
);
console.log(
	'║   ✓ Operadores aritméticos, lógicos y de comparación            ║',
);
console.log(
	'║   ✓ Estructuras condicionales (if, switch, ternario)            ║',
);
console.log(
	'║   ✓ Loops (for, while, for...of, for...in)                     ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║   🚀 ESTRUCTURAS DE DATOS:                                      ║',
);
console.log(
	'║   ✓ Arrays y métodos (map, filter, reduce, sort, etc.)         ║',
);
console.log(
	'║   ✓ Objects y manipulación de propiedades                       ║',
);
console.log(
	'║   ✓ Map y Set para optimización                                 ║',
);
console.log(
	'║   ✓ Destructuring de arrays y objects                           ║',
);
console.log(
	'║   ✓ Spread y Rest operators                                     ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║   💡 FUNCIONES:                                                 ║',
);
console.log(
	'║   ✓ Function declarations y expressions                         ║',
);
console.log(
	'║   ✓ Arrow functions                                             ║',
);
console.log(
	'║   ✓ Closures y datos privados                                   ║',
);
console.log(
	'║   ✓ Higher-order functions                                      ║',
);
console.log(
	'║   ✓ Callbacks y async patterns                                  ║',
);
console.log(
	'║   ✓ Currying y partial application                              ║',
);
console.log(
	'║   ✓ Composición de funciones (pipe, compose)                    ║',
);
console.log(
	'║   ✓ Recursión y optimización                                    ║',
);
console.log(
	'║   ✓ Memoization para performance                                ║',
);
console.log(
	'║   ✓ IIFE y module pattern                                       ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║   🔐 ERROR HANDLING:                                            ║',
);
console.log(
	'║   ✓ try...catch...finally                                       ║',
);
console.log(
	'║   ✓ throw y errores personalizados                              ║',
);
console.log(
	'║   ✓ Tipos de errores (TypeError, RangeError, etc.)             ║',
);
console.log(
	'║   ✓ Propagación y wrapping de errores                           ║',
);
console.log(
	'║   ✓ Error logging y debugging                                   ║',
);
console.log(
	'║   ✓ Rollback y recuperación de errores                          ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║   🛠️ BUILT-IN OBJECTS:                                          ║',
);
console.log(
	'║   ✓ String methods y manipulación                               ║',
);
console.log(
	'║   ✓ Number methods y Math                                       ║',
);
console.log(
	'║   ✓ Date y manejo de fechas                                     ║',
);
console.log(
	'║   ✓ Array methods avanzados                                     ║',
);
console.log(
	'║   ✓ Object methods (keys, values, entries)                     ║',
);
console.log(
	'║   ✓ JSON parsing y serialización                                ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║   🎯 CONCEPTOS AVANZADOS:                                       ║',
);
console.log(
	'║   ✓ Scope y Execution Context                                   ║',
);
console.log(
	'║   ✓ Hoisting y Temporal Dead Zone                               ║',
);
console.log(
	'║   ✓ this y contexto de ejecución                                ║',
);
console.log(
	'║   ✓ call, apply, bind                                           ║',
);
console.log(
	'║   ✓ Factory functions con closures                              ║',
);
console.log(
	'║   ✓ Inmutabilidad y programación funcional                      ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'║   🎯 Siguiente nivel: JavaScript Intermedio                     ║',
);
console.log(
	'║   • Programación Orientada a Objetos (Clases, Herencia)        ║',
);
console.log(
	'║   • Programación Asíncrona (Promises, async/await)             ║',
);
console.log(
	'║   • Módulos ES6 (import/export)                                 ║',
);
console.log(
	'║   • DOM Manipulation                                             ║',
);
console.log(
	'║   • Eventos y Event Loop                                         ║',
);
console.log(
	'║                                                                  ║',
);
console.log(
	'╚══════════════════════════════════════════════════════════════════╝',
);

/*
🎓 EVALUACIÓN DEL PROYECTO COMPLETO:

Para considerar el proyecto completado exitosamente, debe:

✅ FUNDAMENTOS BÁSICOS:
   • Implementar TODAS las funciones solicitadas
   • Usar const/let apropiadamente (no var)
   • Naming conventions (camelCase)
   • Código comentado y organizado

✅ TYPE SYSTEM:
   • Validar tipos estrictamente
   • Conversiones explícitas cuando necesario
   • Usar typeof, instanceof apropiadamente

✅ ESTRUCTURAS DE DATOS:
   • Usar Map para búsquedas O(1)
   • Usar Set para evitar duplicados
   • Aplicar métodos de Array (map, filter, reduce)
   • Destructuring cuando apropiado

✅ FUNCIONES AVANZADAS:
   • Al menos una factory function con closures
   • Al menos 3 higher-order functions
   • Al menos una función currificada
   • Pipeline con pipe() o compose()
   • Una función memoizada
   • IIFE para módulos o singletons

✅ ERROR HANDLING:
   • 5 clases de error personalizadas
   • ErrorLogger implementado y usado
   • try-catch en TODAS las operaciones críticas
   • Al menos un ejemplo de rollback
   • Validación con acumulación de errores

✅ BUILT-IN OBJECTS:
   • formatearMoneda con Intl
   • Manipulación de fechas con Date
   • String methods (trim, toLowerCase, split, etc.)
   • Math para cálculos
   • Number validation

✅ SCOPE Y CONTEXT:
   • Demostrar closure con variable privada
   • Usar this apropiadamente
   • call/apply/bind si aplica

✅ CALIDAD DE CÓDIGO:
   • DRY (Don't Repeat Yourself)
   • Single Responsibility Principle
   • Funciones puras cuando posible
   • Código legible y mantenible
   • Output formateado profesionalmente

✅ TESTING:
   • La simulación debe ejecutarse sin errores
   • Todos los casos de error deben ser manejados
   • Output claro mostrando éxito/fallo de cada operación

📊 MÉTRICAS DE ÉXITO:
   • Líneas de código: 1000+ (incluyendo comentarios)
   • Funciones implementadas: 50+
   • Estructuras de datos usadas: Arrays, Objects, Map, Set
   • Clases de error: 5+
   • Higher-order functions: 3+
   • Closures: 2+
   • Error handling: 100% de operaciones críticas

🚀 DESAFÍOS ADICIONALES (OPCIONAL - NIVEL EXPERTO):

1. Sistema de cupones con validación temporal
2. Programa de puntos de fidelidad con cálculos complejos
3. Sistema de reseñas con análisis de sentimientos (string manipulation)
4. Historial de navegación con tracking de eventos
5. Recomendaciones basadas en algoritmo de similitud
6. Sistema de wishlist compartida (Map de Maps)
7. Comparador de productos con scoring
8. Alertas de restock con sistema de notificaciones
9. Sistema de devoluciones con estados y rollback completo
10. Panel de administración con métricas en tiempo real
11. Exportación de reportes en diferentes formatos (JSON, CSV, tabla ASCII)
12. Sistema de notificaciones con prioridades
13. Carrito compartido con sincronización
14. Checkout express con validación multi-nivel
15. Sistema de afiliados con comisiones
16. A/B testing de precios con estadísticas
17. Detección de fraude con patrones
18. Sistema de inventory forecasting
19. API RESTful simulation con mock data
20. Testing suite completo con assertions

💡 CONSEJOS FINALES:

1. **Empieza por lo básico**: Implementa las funciones simples primero
2. **Prueba constantemente**: Ejecuta código frecuentemente
3. **Lee los errores**: Los mensajes de error son tus amigos
4. **Usa console.log**: Para debugging y seguimiento
5. **Refactoriza**: Mejora el código después de que funcione
6. **Comenta tu código**: Explica decisiones complejas
7. **Divide y conquista**: Funciones pequeñas y enfocadas
8. **Reutiliza código**: DRY principle
9. **Valida temprano**: Fail fast
10. **Maneja errores**: Siempre

¡Mucha suerte y excelente trabajo! 🎉

Has completado exitosamente el Módulo de Fundamentos de JavaScript.
Estás listo para el siguiente nivel: JavaScript Intermedio.

Tu viaje en programación apenas comienza. ¡Sigue aprendiendo! 🚀
*/
