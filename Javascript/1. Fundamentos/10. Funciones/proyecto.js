// ========================================
// PROYECTO: SISTEMA DE GESTIÓN DE BIBLIOTECA AVANZADO
// ========================================
// Objetivo: Crear un sistema completo de biblioteca usando funciones avanzadas
// (closures, higher-order functions, currying, composición, recursión)
// para gestionar libros, usuarios, préstamos y análisis de datos.

console.log(
	'╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║      SISTEMA DE GESTIÓN DE BIBLIOTECA AVANZADO      ║',
);
console.log(
	'║            BiblioTech Pro v2.0                       ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝\n',
);

// ==========================================
// PARTE 1: FACTORY FUNCTIONS CON CLOSURES
// ==========================================
/*
Crea crearBiblioteca() que retorne un objeto con métodos para:
gestionar libros, usuarios y préstamos usando CLOSURES para datos privados.

La función debe:
1. Mantener arrays privados de:
   - libros: [{ id, titulo, autor, año, genero, disponible, prestamos }]
   - usuarios: [{ id, nombre, email, librosPrestados, activo }]
   - historialPrestamos: [{ fecha, usuarioId, libroId, accion: 'prestar'/'devolver' }]

2. Retornar objeto con métodos públicos:
   - agregarLibro(titulo, autor, año, genero)
   - agregarUsuario(nombre, email)
   - prestarLibro(usuarioId, libroId)
   - devolverLibro(usuarioId, libroId)
   - obtenerEstadisticas()
   - obtenerHistorial()

Datos iniciales para los arrays:
libros: [
  { id: 1, titulo: "Cien años de soledad", autor: "García Márquez", año: 1967, genero: "Ficción", disponible: true, prestamos: 45 },
  { id: 2, titulo: "Don Quijote", autor: "Cervantes", año: 1605, genero: "Clásico", disponible: true, prestamos: 120 },
  { id: 3, titulo: "1984", autor: "Orwell", año: 1949, genero: "Ficción", disponible: false, prestamos: 89 },
  { id: 4, titulo: "El Principito", autor: "Saint-Exupéry", año: 1943, genero: "Infantil", disponible: true, prestamos: 200 },
  { id: 5, titulo: "Crónica de una muerte anunciada", autor: "García Márquez", año: 1981, genero: "Ficción", disponible: true, prestamos: 34 }
]

usuarios: [
  { id: 1, nombre: "Ana García", email: "ana@email.com", librosPrestados: 2, activo: true },
  { id: 2, nombre: "Juan Pérez", email: "juan@email.com", librosPrestados: 0, activo: true },
  { id: 3, nombre: "María López", email: "maria@email.com", librosPrestados: 3, activo: false }
]

historialPrestamos: []
*/

console.log('═══ 1. FACTORY FUNCTION CON CLOSURES ===\n');

// TODO: Implementa crearBiblioteca() aquí
function crearBiblioteca() {
	// Variables privadas (closure)
	let libros = [
		// TODO: Copia datos iniciales aquí
	];

	let usuarios = [
		// TODO: Copia datos iniciales aquí
	];

	let historialPrestamos = [];
	let contadorLibros = 6; // Para IDs autoincrementales
	let contadorUsuarios = 4;

	// Funciones privadas (helpers)
	function buscarLibro(id) {
		// TODO: Buscar libro por ID
	}

	function buscarUsuario(id) {
		// TODO: Buscar usuario por ID
	}

	function validarPrestamo(usuarioId, libroId) {
		// TODO: Validar que:
		// - Usuario existe y está activo
		// - Libro existe y está disponible
		// - Usuario tiene menos de 3 libros prestados
		// Retorna { valido: boolean, mensaje: string }
	}

	function registrarEnHistorial(usuarioId, libroId, accion) {
		// TODO: Agregar entrada al historial con fecha actual
	}

	// Métodos públicos
	return {
		agregarLibro: function (titulo, autor, año, genero) {
			// TODO: Crear nuevo libro con ID autoincrementado
			// Agregarlo al array de libros
		},

		agregarUsuario: function (nombre, email) {
			// TODO: Crear nuevo usuario
		},

		prestarLibro: function (usuarioId, libroId) {
			// TODO:
			// 1. Validar préstamo
			// 2. Si válido: actualizar libro y usuario
			// 3. Registrar en historial
			// 4. Retornar resultado
		},

		devolverLibro: function (usuarioId, libroId) {
			// TODO:
			// 1. Actualizar disponibilidad del libro
			// 2. Decrementar librosPrestados del usuario
			// 3. Registrar en historial
		},

		obtenerEstadisticas: function () {
			// TODO: Retornar objeto con:
			// - totalLibros
			// - librosDisponibles
			// - librosPrestados
			// - totalUsuarios
			// - usuariosActivos
			// - totalPrestamosRealizados (del historial)
		},

		obtenerHistorial: function () {
			// TODO: Retornar copia del historial (no el original)
		},

		buscarLibroPorTitulo: function (titulo) {
			// TODO: Buscar libros que contengan el título (case-insensitive)
		},

		listarLibrosDisponibles: function () {
			// TODO: Retornar array de libros con disponible: true
		},

		obtenerReporteCompleto: function () {
			// TODO: Generar reporte completo con todas las métricas
		},
	};
}

// Pista 1: Los datos permanecen privados, solo accesibles por los métodos
// Pista 2: Usa .find() para búsquedas, .filter() para listas
// Pista 3: Usa new Date() para registrar fechas en el historial
// Pista 4: Spread operator [...array] para copias seguras

// Prueba tu implementación:
// const biblioteca = crearBiblioteca();
// console.log(biblioteca.obtenerEstadisticas());

// ==========================================
// PARTE 2: HIGHER-ORDER FUNCTIONS
// ==========================================
/*
Crea funciones de orden superior para procesar datos de la biblioteca:

1. crearFiltroLibros(criterio)
   - Retorna función que filtra libros según criterio
   - Ejemplo: const soloFiccion = crearFiltroLibros(libro => libro.genero === 'Ficción')

2. crearOrdenador(campo, orden = 'asc')
   - Retorna función comparadora para Array.sort()
   - Campos: 'titulo', 'año', 'prestamos', 'autor'
   - Ejemplo: libros.sort(crearOrdenador('año', 'desc'))

3. aplicarTransformacion(libros, ...transformadores)
   - Aplica múltiples funciones transformadoras en secuencia
   - Ejemplo: aplicarTransformacion(libros, filtrarPorGenero, ordenarPorAño)

4. crearBuscador(campo)
   - Retorna función que busca por campo específico
   - Ejemplo: const buscarPorAutor = crearBuscador('autor')
             buscarPorAutor(libros, 'García Márquez')

5. crearContador(condicion)
   - Retorna función que cuenta elementos que cumplen condición
   - Ejemplo: const contarDisponibles = crearContador(libro => libro.disponible)
*/

console.log('\n═══ 2. HIGHER-ORDER FUNCTIONS ===\n');

// TODO: Implementa las funciones de orden superior aquí

function crearFiltroLibros(criterio) {
	// TODO: Retorna función que filtra array de libros
}

function crearOrdenador(campo, orden = 'asc') {
	// TODO: Retorna función comparadora
	// Pista: return (a, b) => { ... }
}

function aplicarTransformacion(datos, ...transformadores) {
	// TODO: Aplica cada transformador secuencialmente
	// Pista: Usa reduce
}

function crearBuscador(campo) {
	// TODO: Retorna función de búsqueda
}

function crearContador(condicion) {
	// TODO: Retorna función que cuenta
}

// Pista 1: Higher-order function = función que retorna función
// Pista 2: Usa closures para "recordar" los parámetros
// Pista 3: reduce es perfecto para aplicar transformaciones en cadena

// Pruebas:
// const soloDisponibles = crearFiltroLibros(l => l.disponible);
// const ordenarPorPrestamos = crearOrdenador('prestamos', 'desc');

// ==========================================
// PARTE 3: CURRYING Y PARTIAL APPLICATION
// ==========================================
/*
Implementa funciones currificadas para operaciones comunes:

1. log(nivel)(categoria)(mensaje)
   - Logger currificado
   - Ejemplo: log('INFO')('PRESTAMO')('Libro prestado exitosamente')

2. crearValidador(tipo)(valor)
   - tipo: 'email', 'nombre', 'año'
   - Ejemplo: const validarEmail = crearValidador('email')
             validarEmail('test@email.com') // true

3. calcularMulta(diasRetraso)(tarifaDiaria)
   - Calcula multa por retraso
   - Ejemplo: const multaPorDia = calcularMulta(5)
             multaPorDia(2) // 10

4. crearURL(protocolo)(host)(ruta)(params)
   - Construye URLs para API
   - Ejemplo: crearURL('https')('api.biblioteca.com')('/libros')({ genero: 'Ficción' })

5. aplicarDescuento(precio)(porcentaje)
   - Para eventual tienda de libros
*/

console.log('\n═══ 3. CURRYING Y PARTIAL APPLICATION ===\n');

// TODO: Implementa funciones currificadas

const log = (nivel) => (categoria) => (mensaje) => {
	// TODO: Imprime log formateado
	// Formato: [NIVEL] [CATEGORIA] mensaje
};

const crearValidador = (tipo) => (valor) => {
	// TODO: Implementa validaciones según tipo
	// email: contiene @ y .
	// nombre: mínimo 3 caracteres
	// año: entre 1000 y año actual
};

const calcularMulta = (diasRetraso) => (tarifaDiaria) => {
	// TODO: Multiplica días por tarifa
};

const crearURL = (protocolo) => (host) => (ruta) => (params) => {
	// TODO: Construye URL completa
	// Convierte params en query string
};

const aplicarDescuento = (precio) => (porcentaje) => {
	// TODO: Calcula precio con descuento
};

// Pista 1: Currying = función que retorna función que retorna función...
// Pista 2: Cada arrow (=>) representa un nivel de currificación
// Pista 3: Útil para crear versiones especializadas de funciones

// Pruebas:
// const infoLog = log('INFO');
// const prestamoLog = infoLog('PRESTAMO');
// prestamoLog('Libro prestado');

// ==========================================
// PARTE 4: COMPOSICIÓN DE FUNCIONES
// ==========================================
/*
Implementa utilidades de composición para procesar pipelines de datos:

1. compose(...funciones)
   - Ejecuta funciones de derecha a izquierda
   - Ejemplo: compose(f, g, h)(x) = f(g(h(x)))

2. pipe(...funciones)
   - Ejecuta funciones de izquierda a derecha
   - Ejemplo: pipe(h, g, f)(x) = f(g(h(x)))

3. Crea pipeline de procesamiento de libros:
   procesarLibros = pipe(
       filtrarDisponibles,
       ordenarPorPopularidad,
       limitarResultados(10),
       formatearParaAPI
   )
*/

console.log('\n═══ 4. COMPOSICIÓN DE FUNCIONES ===\n');

// TODO: Implementa compose y pipe

function compose(...funciones) {
	// TODO: Retorna función que ejecuta funciones de derecha a izquierda
	// Pista: Usa reduceRight
}

function pipe(...funciones) {
	// TODO: Retorna función que ejecuta funciones de izquierda a derecha
	// Pista: Usa reduce
}

// Funciones auxiliares para el pipeline
const filtrarDisponibles = (libros) => {
	// TODO: Filtra libros disponibles
};

const ordenarPorPopularidad = (libros) => {
	// TODO: Ordena por número de préstamos (descendente)
};

const limitarResultados = (n) => (libros) => {
	// TODO: Retorna solo primeros n libros
	// Pista: Esta es una función currificada
};

const formatearParaAPI = (libros) => {
	// TODO: Transforma a formato API: { id, titulo, autor }
	// Pista: Usa .map()
};

// TODO: Crea el pipeline completo
const procesarLibros =
	pipe();
	// TODO: Encadena las funciones aquí

// Pista 1: compose y pipe son opuestos en orden de ejecución
// Pista 2: reduce va de izquierda a derecha, reduceRight al revés
// Pista 3: Cada función recibe resultado de la anterior

// ==========================================
// PARTE 5: RECURSIÓN AVANZADA
// ==========================================
/*
Implementa funciones recursivas para análisis de datos:

1. buscarEnProfundidad(objeto, clave)
   - Busca clave en objeto anidado recursivamente
   - Útil para configuraciones complejas

2. contarLibrosPorAutor(libros, acumulador = {})
   - Cuenta libros por autor usando recursión
   - Retorna: { "García Márquez": 2, "Cervantes": 1, ... }

3. generarArbolCategorias(libros)
   - Organiza libros en árbol por género
   - Usa recursión para crear estructura anidada

4. calcularEstadisticasRecursivas(array, stats = {})
   - Calcula suma, promedio, max, min usando recursión
   - Sin usar métodos de array como reduce

5. clonarProfundo(objeto)
   - Clona objeto con anidación profunda
   - Maneja arrays y objetos recursivamente
*/

console.log('\n═══ 5. RECURSIÓN AVANZADA ===\n');

// TODO: Implementa funciones recursivas

function buscarEnProfundidad(objeto, clave) {
	// TODO: Busca clave recursivamente
	// Caso base: objeto no es objeto o es null
	// Caso recursivo: buscar en propiedades
}

function contarLibrosPorAutor(libros, index = 0, acumulador = {}) {
	// TODO: Usa recursión en lugar de loop
	// Caso base: index >= libros.length
	// Caso recursivo: procesar libro actual y llamar con index+1
}

function generarArbolCategorias(libros, index = 0, arbol = {}) {
	// TODO: Organiza libros por género recursivamente
	// Estructura: { Ficción: [...libros], Clásico: [...libros] }
}

function calcularEstadisticasRecursivas(
	numeros,
	index = 0,
	stats = { suma: 0, count: 0, max: -Infinity, min: Infinity },
) {
	// TODO: Calcula estadísticas sin loops ni métodos de array
	// Retorna: { suma, promedio, max, min }
}

function clonarProfundo(objeto) {
	// TODO: Clona con recursión
	// Caso base: tipo primitivo
	// Caso recursivo: objeto o array
	// Pista: Array.isArray() para detectar arrays
}

// Pista 1: Toda recursión necesita caso base (condición de parada)
// Pista 2: Caso recursivo llama a la función con datos "más pequeños"
// Pista 3: Acumuladores son útiles para mantener estado entre llamadas

// ==========================================
// PARTE 6: MEMOIZATION PARA OPTIMIZACIÓN
// ==========================================
/*
Implementa memoization para optimizar cálculos costosos:

1. memoizar(funcion)
   - Wrapper genérico para memoizar cualquier función
   - Cachea resultados por argumentos

2. buscarLibroMemoizado
   - Versión memoizada de búsqueda de libros
   - Útil si se busca el mismo libro múltiples veces

3. calcularRecomendacionesMemoizadas(usuarioId)
   - Sistema de recomendaciones con caché
   - Calcula una vez, retorna caché después

4. Contador de hits/misses de caché
   - Estadísticas de uso de caché
*/

console.log('\n═══ 6. MEMOIZATION ===\n');

// TODO: Implementa memoization

function memoizar(funcion) {
	const cache = new Map();
	let hits = 0;
	let misses = 0;

	const funcionMemoizada = function (...args) {
		// TODO:
		// 1. Crear clave del caché (JSON.stringify de args)
		// 2. Si está en caché: incrementar hits y retornar
		// 3. Si no: incrementar misses, calcular, guardar, retornar
	};

	funcionMemoizada.estadisticas = () => {
		// TODO: Retorna { hits, misses, tamañoCache: cache.size }
	};

	funcionMemoizada.limpiarCache = () => {
		// TODO: Limpia el caché
	};

	return funcionMemoizada;
}

// Función costosa de ejemplo (simula búsqueda lenta)
function buscarLibrosComplejo(criterio, genero, añoMin, añoMax) {
	// Simula operación costosa
	console.log('Calculando búsqueda compleja...');
	// TODO: Implementa búsqueda real aquí
	return []; // placeholder
}

// TODO: Crea versión memoizada
const buscarLibrosComplejoMemoizado = memoizar(buscarLibrosComplejo);

// Pista 1: Map es mejor que objeto para caché (cualquier tipo de clave)
// Pista 2: JSON.stringify para crear clave única de múltiples argumentos
// Pista 3: Estadísticas ayudan a ver efectividad del caché

// ==========================================
// PARTE 7: DECORADORES DE FUNCIONES
// ==========================================
/*
Implementa decoradores para añadir funcionalidad a funciones existentes:

1. medirTiempo(funcion)
   - Mide tiempo de ejecución
   - Imprime resultado en consola

2. intentarDeNuevo(funcion, intentos, delay)
   - Reintenta función si falla
   - Espera delay ms entre intentos

3. validarArgumentos(funcion, validadores)
   - Valida argumentos antes de ejecutar
   - validadores = array de funciones validadoras

4. limitarLlamadas(funcion, maxLlamadas)
   - Solo permite N llamadas a la función
   - Después lanza error o retorna null

5. cachearPor(funcion, tiempo)
   - Caché con expiración temporal
   - Borra caché después de X ms
*/

console.log('\n═══ 7. DECORADORES DE FUNCIONES ===\n');

// TODO: Implementa decoradores

function medirTiempo(funcion) {
	return function (...args) {
		// TODO:
		// 1. Guardar tiempo inicial
		// 2. Ejecutar función
		// 3. Calcular tiempo transcurrido
		// 4. Imprimir resultado
		// 5. Retornar resultado de función
	};
}

function intentarDeNuevo(funcion, intentos = 3, delay = 1000) {
	return async function (...args) {
		// TODO:
		// 1. Intentar ejecutar función
		// 2. Si falla y quedan intentos: esperar delay y reintentar
		// 3. Si agota intentos: lanzar último error
		// Pista: Usa try-catch y recursión o loop
	};
}

function validarArgumentos(funcion, validadores) {
	return function (...args) {
		// TODO:
		// 1. Validar cada argumento con su validador
		// 2. Si todos válidos: ejecutar función
		// 3. Si alguno inválido: lanzar error
	};
}

function limitarLlamadas(funcion, maxLlamadas) {
	let llamadas = 0;

	return function (...args) {
		// TODO:
		// 1. Verificar si llamadas < maxLlamadas
		// 2. Si sí: incrementar contador y ejecutar
		// 3. Si no: retornar null o lanzar error
	};
}

function cachearPor(funcion, tiempoMS) {
	let cache = null;
	let timestampCache = 0;

	return function (...args) {
		// TODO:
		// 1. Verificar si caché es válido (timestamp actual - timestampCache < tiempoMS)
		// 2. Si válido: retornar caché
		// 3. Si no: ejecutar función, guardar en caché con timestamp, retornar
	};
}

// Pista 1: Decorador = función que recibe función y retorna función mejorada
// Pista 2: Mantén estado en closure (variables fuera de función retornada)
// Pista 3: Usa performance.now() para mediciones precisas de tiempo

// ==========================================
// PARTE 8: SISTEMA DE EVENTOS CON CLOSURES
// ==========================================
/*
Implementa un sistema de eventos para la biblioteca:

crearSistemaEventos() retorna:
  - on(evento, callback): Suscribe callback a evento
  - off(evento, callback): Cancela suscripción
  - emit(evento, datos): Dispara evento con datos
  - once(evento, callback): Suscribe callback que se ejecuta solo una vez

Eventos a implementar:
- 'libro:prestado' - { libroId, usuarioId, fecha }
- 'libro:devuelto' - { libroId, usuarioId, fecha }
- 'usuario:creado' - { usuario }
- 'multa:generada' - { usuarioId, monto, motivo }
*/

console.log('\n═══ 8. SISTEMA DE EVENTOS ===\n');

// TODO: Implementa sistema de eventos

function crearSistemaEventos() {
	// Variable privada para almacenar listeners
	const listeners = {};

	return {
		on: function (evento, callback) {
			// TODO:
			// 1. Si evento no existe en listeners, crear array
			// 2. Agregar callback al array de ese evento
		},

		off: function (evento, callback) {
			// TODO:
			// 1. Buscar callback en array de listeners del evento
			// 2. Eliminarlo del array
		},

		emit: function (evento, datos) {
			// TODO:
			// 1. Obtener listeners del evento
			// 2. Ejecutar cada callback con los datos
		},

		once: function (evento, callback) {
			// TODO:
			// 1. Crear wrapper que ejecuta callback y luego hace off
			// 2. Suscribir wrapper con on
		},
	};
}

// Pista 1: listeners = { 'evento': [callback1, callback2, ...] }
// Pista 2: once necesita crear función temporal que se elimina sola
// Pista 3: Usa .filter() para eliminar listeners en off

// Prueba:
// const eventos = crearSistemaEventos();
// eventos.on('libro:prestado', (datos) => console.log('Libro prestado:', datos));

// ==========================================
// PARTE 9: INTEGRACIÓN COMPLETA
// ==========================================
/*
Integra todos los conceptos en una biblioteca mejorada:

crearBibliotecaAvanzada() debe combinar:
1. Closures (datos privados)
2. Higher-order functions (filtros, búsquedas)
3. Currying (configuraciones)
4. Composición (pipelines de procesamiento)
5. Recursión (análisis profundo)
6. Memoization (optimización)
7. Decoradores (logging, validación)
8. Eventos (notificaciones)

Implementa:
- Todos los métodos de la biblioteca original (Parte 1)
- Sistema de eventos integrado
- Búsquedas y filtros memoizados
- Validaciones decoradas
- Reportes generados con composición
- Logging automático de operaciones
*/

console.log('\n═══ 9. INTEGRACIÓN COMPLETA ===\n');

// TODO: Implementa biblioteca avanzada completa

function crearBibliotecaAvanzada() {
	// Datos privados
	let libros = [
		{
			id: 1,
			titulo: 'Cien años de soledad',
			autor: 'García Márquez',
			año: 1967,
			genero: 'Ficción',
			disponible: true,
			prestamos: 45,
		},
		{
			id: 2,
			titulo: 'Don Quijote',
			autor: 'Cervantes',
			año: 1605,
			genero: 'Clásico',
			disponible: true,
			prestamos: 120,
		},
		{
			id: 3,
			titulo: '1984',
			autor: 'Orwell',
			año: 1949,
			genero: 'Ficción',
			disponible: false,
			prestamos: 89,
		},
		{
			id: 4,
			titulo: 'El Principito',
			autor: 'Saint-Exupéry',
			año: 1943,
			genero: 'Infantil',
			disponible: true,
			prestamos: 200,
		},
		{
			id: 5,
			titulo: 'Crónica de una muerte anunciada',
			autor: 'García Márquez',
			año: 1981,
			genero: 'Ficción',
			disponible: true,
			prestamos: 34,
		},
	];

	let usuarios = [
		{
			id: 1,
			nombre: 'Ana García',
			email: 'ana@email.com',
			librosPrestados: 2,
			activo: true,
		},
		{
			id: 2,
			nombre: 'Juan Pérez',
			email: 'juan@email.com',
			librosPrestados: 0,
			activo: true,
		},
		{
			id: 3,
			nombre: 'María López',
			email: 'maria@email.com',
			librosPrestados: 3,
			activo: false,
		},
	];

	let historial = [];

	// Sistema de eventos
	const eventos = crearSistemaEventos();

	// Logger currificado
	const log = (nivel) => (categoria) => (mensaje) => {
		console.log(`[${nivel}] [${categoria}] ${mensaje}`);
	};

	const infoLog = log('INFO');
	const errorLog = log('ERROR');

	// Funciones auxiliares privadas (con decoradores)

	// TODO: Implementa métodos con todas las técnicas:

	// Métodos públicos
	return {
		// TODO: Implementa todos los métodos
		prestarLibro: function (usuarioId, libroId) {
			// TODO:
			// 1. Validar (decorador)
			// 2. Procesar préstamo
			// 3. Emitir evento
			// 4. Log
			// 5. Retornar resultado
		},

		// ... más métodos

		obtenerReporteOptimizado:
			pipe(),
			// TODO: Crear pipeline de generación de reporte
			// obtenerDatos,
			// filtrarRelevantes,
			// calcularMetricas,
			// formatear

		// Exponer sistema de eventos
		eventos: eventos,
	};
}

// ==========================================
// PARTE 10: PRUEBAS Y DEMOSTRACIÓN
// ==========================================
/*
Crea suite de pruebas completa que demuestre:

1. Closures: Datos privados inaccesibles
2. Higher-order: Filtros y transformaciones
3. Currying: Configuraciones parciales
4. Composición: Pipelines complejos
5. Recursión: Análisis profundo
6. Memoization: Mejora de performance
7. Decoradores: Funcionalidad añadida
8. Eventos: Comunicación reactiva
*/

console.log('\n═══ 10. SUITE DE PRUEBAS ===\n');

// TODO: Implementa pruebas completas

function ejecutarPruebas() {
	console.log('🧪 Iniciando pruebas...\n');

	// Prueba 1: Closures
	console.log('--- Prueba 1: Closures ---');
	// TODO: Demuestra que datos privados no son accesibles

	// Prueba 2: Higher-order functions
	console.log('\n--- Prueba 2: Higher-Order Functions ---');
	// TODO: Demuestra filtros y transformaciones

	// Prueba 3: Currying
	console.log('\n--- Prueba 3: Currying ---');
	// TODO: Demuestra aplicación parcial

	// Prueba 4: Composición
	console.log('\n--- Prueba 4: Composición ---');
	// TODO: Demuestra pipeline de procesamiento

	// Prueba 5: Recursión
	console.log('\n--- Prueba 5: Recursión ---');
	// TODO: Demuestra análisis recursivo

	// Prueba 6: Memoization
	console.log('\n--- Prueba 6: Memoization ---');
	// TODO: Demuestra mejora de performance

	// Prueba 7: Decoradores
	console.log('\n--- Prueba 7: Decoradores ---');
	// TODO: Demuestra medición de tiempo, validación, etc.

	// Prueba 8: Eventos
	console.log('\n--- Prueba 8: Sistema de Eventos ---');
	// TODO: Demuestra eventos y listeners

	console.log('\n✅ Todas las pruebas completadas\n');
}

// Ejecutar pruebas
// ejecutarPruebas();

console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║        SISTEMA AVANZADO COMPLETADO                  ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

/*
PISTAS GENERALES PARA TODO EL PROYECTO:

CLOSURES:
- Las variables dentro de una función no son accesibles desde fuera
- Los métodos retornados "recuerdan" las variables del scope padre
- Útil para encapsulación y privacidad de datos

HIGHER-ORDER FUNCTIONS:
- Funciones que reciben funciones como argumentos
- Funciones que retornan funciones
- Permiten código más reutilizable y componible

CURRYING:
- Transformar f(a, b, c) en f(a)(b)(c)
- Permite aplicación parcial de argumentos
- Útil para crear versiones especializadas de funciones

COMPOSICIÓN:
- pipe: ejecuta de izquierda a derecha
- compose: ejecuta de derecha a izquierda
- Útil para crear pipelines de transformación de datos

RECURSIÓN:
- Toda recursión necesita caso base (condición de parada)
- Caso recursivo procesa y llama con datos "más pequeños"
- Útil para estructuras anidadas o problemas dividibles

MEMOIZATION:
- Cachea resultados de funciones costosas
- Usa Map o objeto para almacenar resultados
- Clave del caché = argumentos de la función

DECORADORES:
- Añaden funcionalidad sin modificar función original
- Retornan versión "mejorada" de la función
- Útiles para logging, validación, medición, etc.

EVENTOS:
- Patrón pub-sub (publicador-suscriptor)
- Permite comunicación desacoplada entre componentes
- Listeners se ejecutan cuando ocurre evento

DEBUGGING:
- Usa console.log para verificar flujo
- Divide problema en partes pequeñas
- Prueba cada función individualmente antes de integrar

ORGANIZACIÓN:
- Agrupa funciones relacionadas
- Usa nombres descriptivos
- Comenta código complejo
- Mantén funciones cortas y enfocadas
*/
