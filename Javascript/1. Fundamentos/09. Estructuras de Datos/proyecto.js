// ══════════════════════════════════════════════════════════════════════════════
// 🎯 PROYECTO: SISTEMA DE GESTIÓN DE TIENDA ONLINE
// ══════════════════════════════════════════════════════════════════════════════

/*
📋 DESCRIPCIÓN DEL PROYECTO:
Crear un sistema completo de gestión de una tienda online que permita:
- Gestionar catálogo de productos (agregar, buscar, filtrar, ordenar)
- Gestionar inventario y stock
- Procesar pedidos y carritos de compra
- Gestionar clientes y sus compras
- Generar reportes y estadísticas
- Usar todas las estructuras de datos: Arrays, Objects, Map, Set

🎯 OBJETIVOS DE APRENDIZAJE:
- Dominar métodos de arrays (map, filter, reduce, sort, find)
- Trabajar con objetos complejos y anidados
- Usar Map para asociaciones clave-valor eficientes
- Usar Set para valores únicos (categorías, tags)
- Aplicar destructuring y spread operators
- Combinar todas las estructuras en un sistema real

💼 CASO DE USO REAL:
Sistema de e-commerce que gestiona productos, inventario, pedidos,
clientes, categorías, y genera análisis de ventas y reportes.

📚 ESTRUCTURA DEL PROYECTO:
1. Clase Producto - Representa un producto
2. Clase Tienda - Sistema principal de gestión
3. Gestión de Inventario
4. Sistema de Pedidos
5. Gestión de Clientes
6. Reportes y Estadísticas
7. Demostración completa

⏱️ TIEMPO ESTIMADO: 4-5 horas
🔧 DIFICULTAD: Intermedia-Avanzada
*/

'use strict';

console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('🛒 SISTEMA DE GESTIÓN DE TIENDA ONLINE');
console.log(
	'═══════════════════════════════════════════════════════════\n',
);

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 1: CLASE PRODUCTO
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 1:

📌 OBJETIVO: Crear clase Producto con todas sus propiedades y métodos

🏗️ ESTRUCTURA DEL PRODUCTO:
{
	id: "PROD-001",
	nombre: "Laptop HP",
	descripcion: "Laptop HP 15 pulgadas...",
	precio: 899.99,
	categoria: "Electrónica",
	stock: 15,
	tags: Set(['laptop', 'computadora', 'hp']),
	activo: true,
	fechaCreacion: Date,
	imagenes: ['url1.jpg', 'url2.jpg']
}

🔧 MÉTODOS A IMPLEMENTAR:

1. constructor(id, nombre, descripcion, precio, categoria, stock)
   💡 PISTA:
   - Inicializa todas las propiedades
   - tags debe ser un Set vacío
   - activo = true por defecto
   - fechaCreacion = new Date()
   - imagenes = []

2. agregarTag(tag)
   💡 PISTA:
   - Agrega tag al Set (se asegura que sea único)
   - Convierte a minúsculas para consistencia
   - Retorna true si se agregó, false si ya existía

3. eliminarTag(tag)
   💡 PISTA:
   - Elimina tag del Set
   - Retorna true si se eliminó, false si no existía

4. tieneTag(tag)
   💡 PISTA:
   - Verifica si el Set contiene el tag
   - Case-insensitive

5. getTags()
   💡 PISTA:
   - Convierte Set a Array
   - Retorna copia del array (no referencia directa)

6. actualizarPrecio(nuevoPrecio)
   💡 PISTA:
   - Valida que nuevoPrecio sea número positivo
   - Actualiza this.precio
   - Retorna true/false según éxito

7. agregarStock(cantidad)
   💡 PISTA:
   - Suma cantidad al stock actual
   - Valida que cantidad sea positiva
   - Retorna nuevo stock

8. reducirStock(cantidad)
   💡 PISTA:
   - Resta cantidad del stock
   - Valida que haya suficiente stock
   - Retorna true/false según éxito

9. estaDisponible()
   💡 PISTA:
   - Retorna true si activo === true && stock > 0

10. toJSON()
    💡 PISTA:
    - Convierte producto a objeto plano
    - Convierte Set de tags a Array
    - Convierte Date a string ISO

✅ EJEMPLO DE USO:
let producto = new Producto('PROD-001', 'Laptop HP', 'Laptop 15"', 899.99, 'Electrónica', 10);
producto.agregarTag('laptop');
producto.agregarTag('hp');
console.log(producto.getTags());  // ['laptop', 'hp']
*/

class Producto {
	constructor(id, nombre, descripcion, precio, categoria, stock) {
		// TODO: Implementa constructor
		// Inicializa todas las propiedades
		// tags = new Set()
		// activo = true
		// fechaCreacion = new Date()
		// imagenes = []
	}

	agregarTag(tag) {
		// TODO: Agrega tag al Set
		// Convierte a minúsculas
		// Retorna true si se agregó (no existía), false si ya existía
	}

	eliminarTag(tag) {
		// TODO: Elimina tag del Set
		// Retorna true si se eliminó, false si no existía
	}

	tieneTag(tag) {
		// TODO: Verifica si tag existe (case-insensitive)
	}

	getTags() {
		// TODO: Convierte Set a Array y devuelve copia
	}

	actualizarPrecio(nuevoPrecio) {
		// TODO: Valida y actualiza precio
		// Retorna true/false
	}

	agregarStock(cantidad) {
		// TODO: Valida y suma al stock
		// Retorna nuevo stock o false si error
	}

	reducirStock(cantidad) {
		// TODO: Valida stock suficiente y resta
		// Retorna true/false
	}

	estaDisponible() {
		// TODO: Verifica activo && stock > 0
	}

	toJSON() {
		// TODO: Convierte a objeto plano
		// Convierte Set tags a Array
		// Convierte Date a ISO string
	}
}

// 🧪 Prueba la clase Producto
console.log('--- PARTE 1: Clase Producto ---');
// Descomenta para probar:
// let producto = new Producto('PROD-001', 'Laptop HP', 'Laptop 15 pulgadas', 899.99, 'Electrónica', 10);
// producto.agregarTag('laptop');
// producto.agregarTag('computadora');
// console.log(producto.getTags());
// console.log(producto.toJSON());
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 2: CLASE TIENDA - GESTIÓN DE PRODUCTOS
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 2:

📌 OBJETIVO: Crear sistema de gestión usando Map para productos

🏗️ ESTRUCTURA DE LA TIENDA:
class Tienda {
	constructor(nombre) {
		this.nombre = nombre;
		this.productos = new Map();  // id => Producto
		this.categorias = new Set();  // Set de categorías únicas
		this.pedidos = [];
		this.clientes = new Map();  // email => Cliente
	}
}

🔧 MÉTODOS DE GESTIÓN DE PRODUCTOS:

1. agregarProducto(producto)
   💡 PISTA:
   - Valida que sea instancia de Producto
   - Verifica que ID no exista ya
   - Agrega a Map: this.productos.set(producto.id, producto)
   - Agrega categoría a Set: this.categorias.add(producto.categoria)
   - Retorna {exito: true, producto} o {exito: false, mensaje}

2. obtenerProducto(id)
   💡 PISTA:
   - Usa this.productos.get(id)
   - Retorna producto o undefined

3. eliminarProducto(id)
   💡 PISTA:
   - Usa this.productos.delete(id)
   - Retorna true/false

4. buscarProductos(termino)
   💡 PISTA:
   - Convierte Map.values() a Array
   - Filtra por nombre o descripción que contenga termino
   - Case-insensitive
   - Retorna array de productos

5. filtrarPorCategoria(categoria)
   💡 PISTA:
   - Convierte productos a Array
   - Filtra por categoría (case-insensitive)
   - Retorna array de productos

6. filtrarPorPrecio(precioMin, precioMax)
   💡 PISTA:
   - Filtra productos donde precio esté entre min y max
   - Retorna array de productos

7. filtrarPorTag(tag)
   💡 PISTA:
   - Filtra productos que tengan ese tag
   - Usa producto.tieneTag(tag)
   - Retorna array de productos

8. ordenarProductos(criterio, orden = 'asc')
   💡 PISTA:
   - criterio puede ser: 'precio', 'nombre', 'stock'
   - orden: 'asc' o 'desc'
   - Usa .sort() con función comparadora
   - Retorna array ordenado

9. obtenerCategorias()
   💡 PISTA:
   - Convierte Set categorias a Array
   - Retorna array ordenado alfabéticamente

10. contarProductos()
    💡 PISTA:
    - Retorna this.productos.size

11. obtenerProductosDisponibles()
    💡 PISTA:
    - Filtra productos donde estaDisponible() === true
    - Retorna array

12. obtenerProductosSinStock()
    💡 PISTA:
    - Filtra productos donde stock === 0
    - Retorna array

✅ EJEMPLO DE USO:
let tienda = new Tienda('TechStore');
tienda.agregarProducto(producto1);
tienda.agregarProducto(producto2);
let resultados = tienda.buscarProductos('laptop');
let porCategoria = tienda.filtrarPorCategoria('Electrónica');
*/

class Tienda {
	constructor(nombre) {
		// TODO: Implementa constructor
		// this.nombre = nombre
		// this.productos = new Map()
		// this.categorias = new Set()
		// this.pedidos = []
		// this.clientes = new Map()
	}

	// ═══════════════════════════════════════════════════════════
	// GESTIÓN DE PRODUCTOS
	// ═══════════════════════════════════════════════════════════

	agregarProducto(producto) {
		// TODO: Valida, agrega a Map, agrega categoría a Set
	}

	obtenerProducto(id) {
		// TODO: Obtiene producto del Map por ID
	}

	eliminarProducto(id) {
		// TODO: Elimina producto del Map
	}

	buscarProductos(termino) {
		// TODO: Busca por nombre o descripción
		// Convierte Map a Array, filtra, retorna resultados
	}

	filtrarPorCategoria(categoria) {
		// TODO: Filtra productos por categoría
	}

	filtrarPorPrecio(precioMin, precioMax) {
		// TODO: Filtra productos por rango de precio
	}

	filtrarPorTag(tag) {
		// TODO: Filtra productos que tengan el tag
	}

	ordenarProductos(criterio, orden = 'asc') {
		// TODO: Ordena productos por criterio (precio, nombre, stock)
		// orden: 'asc' o 'desc'
	}

	obtenerCategorias() {
		// TODO: Convierte Set a Array ordenado
	}

	contarProductos() {
		// TODO: Retorna cantidad total de productos
	}

	obtenerProductosDisponibles() {
		// TODO: Filtra productos disponibles (activo y con stock)
	}

	obtenerProductosSinStock() {
		// TODO: Filtra productos con stock === 0
	}

	// ═══════════════════════════════════════════════════════════
	// GESTIÓN DE PEDIDOS
	// ═══════════════════════════════════════════════════════════

	/*
	💡 PISTAS GESTIÓN DE PEDIDOS:
	
	ESTRUCTURA DE PEDIDO:
	{
		id: "PED-001",
		cliente: emailCliente,
		items: [
			{productoId, cantidad, precioUnitario},
			...
		],
		total: 1250.50,
		estado: 'pendiente',  // pendiente, procesando, enviado, entregado
		fecha: Date
	}
	*/

	crearPedido(emailCliente, items) {
		// TODO: Crea pedido
		// items = [{productoId, cantidad}, ...]
		// 1. Valida que cliente exista
		// 2. Valida que productos existan y tengan stock
		// 3. Crea estructura de pedido
		// 4. Calcula total (suma de cantidad * precio de cada item)
		// 5. Reduce stock de cada producto
		// 6. Agrega pedido a this.pedidos
		// 7. Retorna {exito: true, pedido} o error
	}

	obtenerPedido(idPedido) {
		// TODO: Busca pedido por ID en array this.pedidos
	}

	actualizarEstadoPedido(idPedido, nuevoEstado) {
		// TODO: Actualiza estado del pedido
		// Estados válidos: pendiente, procesando, enviado, entregado
	}

	obtenerPedidosPorCliente(emailCliente) {
		// TODO: Filtra pedidos de un cliente específico
	}

	obtenerPedidosPorEstado(estado) {
		// TODO: Filtra pedidos por estado
	}

	// ═══════════════════════════════════════════════════════════
	// GESTIÓN DE CLIENTES
	// ═══════════════════════════════════════════════════════════

	/*
	💡 PISTAS GESTIÓN DE CLIENTES:
	
	ESTRUCTURA DE CLIENTE:
	{
		nombre: "Ana García",
		email: "ana@email.com",
		direccion: {...},
		historialCompras: [],  // IDs de pedidos
		fechaRegistro: Date
	}
	*/

	registrarCliente(nombre, email, direccion) {
		// TODO: Registra cliente
		// 1. Valida que email no exista
		// 2. Crea estructura de cliente
		// 3. Agrega a Map: this.clientes.set(email, cliente)
		// 4. Retorna {exito: true, cliente}
	}

	obtenerCliente(email) {
		// TODO: Obtiene cliente del Map
	}

	actualizarCliente(email, datos) {
		// TODO: Actualiza datos del cliente
		// Usa destructuring y spread para fusionar datos
	}

	// ═══════════════════════════════════════════════════════════
	// REPORTES Y ESTADÍSTICAS
	// ═══════════════════════════════════════════════════════════

	obtenerEstadisticas() {
		// TODO: Genera estadísticas completas
		// - Total de productos
		// - Total de categorías
		// - Total de clientes
		// - Total de pedidos
		// - Pedidos por estado
		// - Valor total en inventario (suma de precio * stock de todos)
		// - Producto más caro
		// - Producto más barato
		// - Productos sin stock
		// Usa reduce, filter, map según necesites
	}

	obtenerProductosMasVendidos(limite = 5) {
		// TODO: Analiza pedidos y cuenta ventas por producto
		// 1. Recorre todos los pedidos
		// 2. Cuenta cantidad vendida de cada producto
		// 3. Ordena por cantidad (mayor a menor)
		// 4. Retorna top N productos
		// Usa Map para contar, luego convierte a Array y ordena
	}

	calcularIngresosTotales() {
		// TODO: Suma total de todos los pedidos completados
		// Filtra pedidos con estado 'entregado'
		// Suma todos los totales
		// Usa filter + reduce
	}

	obtenerClientesTop(limite = 5) {
		// TODO: Clientes que más han comprado
		// 1. Para cada cliente, cuenta sus pedidos
		// 2. Ordena por cantidad de pedidos (mayor a menor)
		// 3. Retorna top N
	}

	generarReporteMensual(mes, año) {
		// TODO: Genera reporte de un mes específico
		// - Total de ventas del mes
		// - Cantidad de pedidos
		// - Productos más vendidos del mes
		// - Nuevos clientes registrados
		// Filtra por fecha
	}

	// ═══════════════════════════════════════════════════════════
	// UTILIDADES
	// ═══════════════════════════════════════════════════════════

	exportarCatalogo() {
		// TODO: Exporta catálogo completo
		// Convierte Map de productos a Array
		// Usa toJSON() de cada producto
		// Retorna array de objetos planos
	}

	importarCatalogo(productosData) {
		// TODO: Importa productos desde array
		// Valida estructura
		// Crea instancias de Producto
		// Agrega a la tienda
	}

	buscarAvanzada({
		categoria,
		precioMin,
		precioMax,
		tag,
		disponible,
	}) {
		// TODO: Búsqueda con múltiples filtros
		// Usa destructuring para parámetros
		// Aplica filtros encadenados
		// Retorna array de productos que cumplan TODOS los criterios
	}
}

// 🧪 Prueba la clase Tienda
console.log('--- PARTE 2: Clase Tienda ---');
// Descomenta para probar:
// let tienda = new Tienda('TechStore');
// ... agrega productos, crea pedidos, etc.
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 3: DEMOSTRACIÓN COMPLETA
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARA LA DEMOSTRACIÓN:

Crea un flujo completo que demuestre todas las funcionalidades:

1. SETUP INICIAL
   - Crear tienda
   - Crear varios productos (al menos 10 de diferentes categorías)
   - Agregar tags a productos
   - Agregar productos a la tienda

2. GESTIÓN DE PRODUCTOS
   - Buscar productos por término
   - Filtrar por categoría
   - Filtrar por rango de precio
   - Filtrar por tag
   - Ordenar por diferentes criterios

3. GESTIÓN DE CLIENTES
   - Registrar varios clientes
   - Actualizar datos de cliente

4. PROCESAR PEDIDOS
   - Crear varios pedidos para diferentes clientes
   - Actualizar estados de pedidos
   - Verificar reducción de stock

5. REPORTES Y ANÁLISIS
   - Obtener estadísticas generales
   - Productos más vendidos
   - Clientes top
   - Ingresos totales

6. CASOS ESPECIALES
   - Intentar crear pedido sin stock suficiente
   - Buscar productos que no existen
   - Validar que Set mantiene valores únicos (categorías, tags)

Ejemplo de inicio:

let tienda = new Tienda('MegaStore Online');

// Crear productos
let laptop = new Producto('PROD-001', 'Laptop HP', 'Laptop HP 15"', 899.99, 'Electrónica', 10);
laptop.agregarTag('laptop');
laptop.agregarTag('computadora');
laptop.agregarTag('hp');

let mouse = new Producto('PROD-002', 'Mouse Logitech', 'Mouse inalámbrico', 25.99, 'Accesorios', 50);
mouse.agregarTag('mouse');
mouse.agregarTag('periférico');

// Agregar a tienda
tienda.agregarProducto(laptop);
tienda.agregarProducto(mouse);

// Registrar clientes
tienda.registrarCliente('Ana García', 'ana@email.com', {ciudad: 'Madrid', cp: '28001'});
tienda.registrarCliente('Carlos López', 'carlos@email.com', {ciudad: 'Barcelona', cp: '08001'});

// Crear pedido
let pedido1 = tienda.crearPedido('ana@email.com', [
	{productoId: 'PROD-001', cantidad: 1},
	{productoId: 'PROD-002', cantidad: 2}
]);

console.log('Pedido creado:', pedido1);

// Estadísticas
let stats = tienda.obtenerEstadisticas();
console.log('Estadísticas:', stats);
*/

console.log('--- PARTE 3: Demostración Completa ---');
console.log('Implementa un flujo completo de la tienda:\n');

// TODO: Implementa demostración completa aquí

// 1. Crear tienda

// 2. Crear y agregar productos (mínimo 10)

// 3. Registrar clientes

// 4. Crear pedidos

// 5. Probar búsquedas y filtros

// 6. Generar reportes

// 7. Mostrar estadísticas

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 4: FUNCIONES AUXILIARES
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS FUNCIONES AUXILIARES:

Implementa funciones útiles que usen estructuras de datos:

1. eliminarDuplicados(array)
   - Usa Set para eliminar duplicados
   - Retorna nuevo array

2. agruparPor(array, propiedad)
   - Agrupa objetos por valor de una propiedad
   - Retorna objeto: {valor: [objetos]}
   - Usa reduce

3. generarId(prefijo)
   - Genera ID único: "PREFIX-timestamp-random"
   - Usa Date.now() y Math.random()

4. formatearPrecio(numero)
   - Formatea número como moneda: "$899.99"
   - Usa .toFixed(2)

5. calcularDescuento(precio, porcentaje)
   - Calcula precio con descuento
   - Retorna {original, descuento, final}

6. validarEmail(email)
   - Valida formato de email con regex
   - Retorna true/false

7. fusionarObjetos(obj1, obj2, ...)
   - Fusiona múltiples objetos
   - Usa spread operator
   - El último objeto sobrescribe valores
*/

// TODO: Implementa funciones auxiliares

function eliminarDuplicados(array) {
	// TODO: Usa Set
}

function agruparPor(array, propiedad) {
	// TODO: Usa reduce
}

function generarId(prefijo) {
	// TODO: Genera ID único
}

function formatearPrecio(numero) {
	// TODO: Formatea como moneda
}

function calcularDescuento(precio, porcentaje) {
	// TODO: Calcula descuento
}

function validarEmail(email) {
	// TODO: Valida con regex
}

function fusionarObjetos(...objetos) {
	// TODO: Fusiona con spread
}

// ══════════════════════════════════════════════════════════════════════════════
console.log('\n✅ ¡Proyecto de Tienda Online Completo!');
console.log(
	'💡 Has trabajado con: Arrays, Objects, Map, Set, Destructuring',
);
console.log(
	'🎯 Este proyecto combina todas las estructuras de datos de JavaScript',
);
console.log(
	'🚀 Siguiente paso: Expandir con más funcionalidades (carrito, wishlists, reviews)',
);
// ══════════════════════════════════════════════════════════════════════════════
