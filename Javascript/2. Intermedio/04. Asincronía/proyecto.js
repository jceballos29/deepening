/*
 * =====================================================
 * PROYECTO: Sistema de Gestión Asíncrona y API Client
 * =====================================================
 *
 * Este proyecto implementa un sistema completo de gestión asíncrona
 * incluyendo un cliente HTTP con cache, sistema de tareas concurrentes,
 * rate limiting y sincronización bidireccional.
 *
 * COMPONENTES A IMPLEMENTAR:
 *
 * 1. UTILIDADES ASYNC:
 *    - Delay programable
 *    - Timeout con cancelación
 *    - Retry con backoff exponencial
 *
 * 2. API CLIENT:
 *    - Cliente HTTP completo (GET, POST, PUT, DELETE)
 *    - Sistema de cache
 *    - Retry automático
 *    - Interceptors (request/response)
 *    - Manejo de errores
 *
 * 3. TASK MANAGER:
 *    - Cola de tareas con prioridades
 *    - Control de concurrencia
 *    - Cancelación de tareas
 *    - Métricas de ejecución
 *
 * 4. RATE LIMITER:
 *    - Token bucket algorithm
 *    - Limitación de requests
 *
 * 5. TASK SCHEDULER:
 *    - Tareas programadas (cron-like)
 *    - Tareas one-time y recurrentes
 *
 * 6. SISTEMA DE SINCRONIZACIÓN:
 *    - Sincronización offline-first
 *    - Queue de operaciones pendientes
 *    - Resolución de conflictos
 *
 * INSTRUCCIONES:
 * 1. Lee cuidadosamente cada TODO
 * 2. Implementa usando async/await correctamente
 * 3. Maneja errores apropiadamente
 * 4. Prueba con los casos al final
 */

// =====================================================
// 1. UTILIDADES ASYNC
// =====================================================

/**
 * TODO 1: Implementar función delay
 *
 * Debe:
 * - Esperar `ms` milisegundos
 * - Retornar una Promise que se resuelve después del tiempo
 * - Ser cancelable (opcional)
 *
 * Pista: return new Promise(resolve => setTimeout(resolve, ms))
 */
function delay(ms) {
	// TODO: Implementar delay
}

/**
 * TODO 2: Implementar función timeout
 *
 * Debe:
 * - Ejecutar una Promise con timeout máximo
 * - Si la Promise no se resuelve en `ms`, rechazarla con error
 * - Retornar el resultado de la Promise si se completa a tiempo
 *
 * Pista: Promise.race([promesa, delay(ms).then(() => { throw new Error('Timeout') })])
 */
async function timeout(promesa, ms, mensajeError = 'Timeout') {
	// TODO: Implementar timeout
}

/**
 * TODO 3: Implementar retry con backoff exponencial
 *
 * Debe:
 * - Intentar ejecutar `fn` hasta `maxIntentos` veces
 * - Esperar entre intentos con backoff exponencial
 * - Backoff: retrasoInicial * (2 ^ intento)
 * - Si todos fallan, lanzar el último error
 *
 * Pista:
 * - Usar un loop for
 * - En cada iteración, ejecutar fn() con try/catch
 * - Si falla y quedan intentos, hacer await delay(backoff)
 * - Backoff = retrasoInicial * Math.pow(2, intento)
 */
async function retryConBackoff(
	fn,
	maxIntentos = 3,
	retrasoInicial = 1000,
) {
	// TODO: Implementar retry con backoff exponencial
}

// =====================================================
// 2. API CLIENT
// =====================================================

class APIClient {
	constructor(config = {}) {
		this.baseURL = config.baseURL || '';
		this.headers = config.headers || {
			'Content-Type': 'application/json',
		};
		this.timeout = config.timeout || 30000; // 30 segundos
		this.cache = new Map();
		this.cacheExpiracion = config.cacheExpiracion || 60000; // 1 minuto
		this.maxRetries = config.maxRetries || 3;
		this.retryDelay = config.retryDelay || 1000;

		// Interceptors
		this.requestInterceptors = [];
		this.responseInterceptors = [];

		// Estadísticas
		this.stats = {
			requests: 0,
			exitosos: 0,
			fallidos: 0,
			cacheHits: 0,
			cacheMisses: 0,
		};
	}

	/**
	 * TODO 4: Implementar método GET con cache
	 *
	 * Debe:
	 * - Verificar si existe en cache y no ha expirado
	 * - Si hay cache válido, retornarlo (stats.cacheHits++)
	 * - Si no, hacer request (stats.cacheMisses++)
	 * - Guardar respuesta en cache con timestamp
	 * - Aplicar interceptors
	 * - Manejar timeout
	 *
	 * Pista:
	 * const cacheKey = url + JSON.stringify(params);
	 * const cached = this.cache.get(cacheKey);
	 * if (cached && Date.now() - cached.timestamp < this.cacheExpiracion) {
	 *   return cached.data;
	 * }
	 */
	async get(endpoint, opciones = {}) {
		this.stats.requests++;
		// TODO: Implementar GET con cache
	}

	/**
	 * TODO 5: Implementar método POST
	 *
	 * Debe:
	 * - Hacer POST request
	 * - Invalidar cache relacionado (opcional)
	 * - Aplicar interceptors
	 * - Manejar errores con retry
	 */
	async post(endpoint, data, opciones = {}) {
		this.stats.requests++;
		// TODO: Implementar POST
	}

	/**
	 * TODO 6: Implementar método PUT
	 */
	async put(endpoint, data, opciones = {}) {
		this.stats.requests++;
		// TODO: Implementar PUT
	}

	/**
	 * TODO 7: Implementar método DELETE
	 */
	async delete(endpoint, opciones = {}) {
		this.stats.requests++;
		// TODO: Implementar DELETE
	}

	/**
	 * TODO 8: Implementar request genérico con interceptors
	 *
	 * Debe:
	 * - Construir URL completa (baseURL + endpoint)
	 * - Aplicar request interceptors
	 * - Hacer fetch con timeout
	 * - Aplicar response interceptors
	 * - Manejar errores HTTP (status >= 400)
	 * - Retornar data parseado
	 *
	 * Pista:
	 * const url = this.baseURL + endpoint;
	 * let config = { method, headers: this.headers, ...opciones };
	 *
	 * // Aplicar request interceptors
	 * for (const interceptor of this.requestInterceptors) {
	 *   config = await interceptor(config);
	 * }
	 *
	 * const response = await timeout(fetch(url, config), this.timeout);
	 */
	async request(endpoint, opciones = {}) {
		// TODO: Implementar request con interceptors
	}

	/**
	 * TODO 9: Implementar addRequestInterceptor
	 *
	 * Los interceptors reciben la config y retornan config modificada
	 * Ejemplo: agregar header de autenticación
	 */
	addRequestInterceptor(fn) {
		// TODO: Agregar a this.requestInterceptors
	}

	/**
	 * TODO 10: Implementar addResponseInterceptor
	 *
	 * Los interceptors reciben la response y retornan response modificada
	 * Ejemplo: logging, transformar datos
	 */
	addResponseInterceptor(fn) {
		// TODO: Agregar a this.responseInterceptors
	}

	/**
	 * Limpiar cache
	 */
	clearCache() {
		this.cache.clear();
	}

	/**
	 * Obtener estadísticas
	 */
	getStats() {
		return {
			...this.stats,
			tasaExito:
				this.stats.requests > 0
					? (
							(this.stats.exitosos / this.stats.requests) *
							100
					  ).toFixed(2) + '%'
					: '0%',
			tasaCacheHit:
				this.stats.requests > 0
					? (
							(this.stats.cacheHits / this.stats.requests) *
							100
					  ).toFixed(2) + '%'
					: '0%',
		};
	}
}

// =====================================================
// 3. TASK MANAGER (Cola con concurrencia)
// =====================================================

class TaskManager {
	constructor(maxConcurrencia = 3) {
		this.maxConcurrencia = maxConcurrencia;
		this.ejecutandose = 0;
		this.cola = [];
		this.resultados = new Map();
		this.tareasPorPrioridad = { alta: [], media: [], baja: [] };

		// Métricas
		this.stats = {
			total: 0,
			completadas: 0,
			fallidas: 0,
			canceladas: 0,
			enCola: 0,
		};
	}

	/**
	 * TODO 11: Implementar agregar tarea a la cola
	 *
	 * Debe:
	 * - Crear objeto de tarea con id único, fn, prioridad, estado
	 * - Agregar a cola según prioridad
	 * - Retornar Promise que se resuelve cuando la tarea termine
	 * - Iniciar procesamiento si hay espacio (this.procesarCola())
	 *
	 * Pista:
	 * const tarea = {
	 *   id: Date.now() + Math.random(),
	 *   fn,
	 *   prioridad,
	 *   estado: 'pendiente',
	 *   promise: null,
	 *   resolve: null,
	 *   reject: null
	 * };
	 *
	 * tarea.promise = new Promise((resolve, reject) => {
	 *   tarea.resolve = resolve;
	 *   tarea.reject = reject;
	 * });
	 */
	async add(fn, prioridad = 'media') {
		this.stats.total++;
		this.stats.enCola++;

		// TODO: Implementar agregar tarea
	}

	/**
	 * TODO 12: Implementar procesar cola
	 *
	 * Debe:
	 * - Mientras haya tareas y espacio (ejecutandose < maxConcurrencia)
	 * - Sacar tarea de mayor prioridad (alta > media > baja)
	 * - Ejecutar tarea (this.ejecutarTarea(tarea))
	 *
	 * Pista:
	 * while (this.ejecutandose < this.maxConcurrencia && this.hayTareasPendientes()) {
	 *   const tarea = this.obtenerSiguienteTarea();
	 *   this.ejecutarTarea(tarea);
	 * }
	 */
	async procesarCola() {
		// TODO: Implementar procesamiento
	}

	/**
	 * TODO 13: Implementar ejecutar tarea
	 *
	 * Debe:
	 * - Incrementar this.ejecutandose
	 * - Cambiar estado a 'ejecutando'
	 * - Ejecutar fn con try/catch
	 * - Guardar resultado
	 * - Resolver/rechazar promise de la tarea
	 * - Decrementar this.ejecutandose
	 * - Actualizar stats
	 * - Llamar procesarCola() de nuevo
	 */
	async ejecutarTarea(tarea) {
		// TODO: Implementar ejecución
	}

	/**
	 * Obtener siguiente tarea (por prioridad)
	 */
	obtenerSiguienteTarea() {
		if (this.tareasPorPrioridad.alta.length > 0) {
			return this.tareasPorPrioridad.alta.shift();
		}
		if (this.tareasPorPrioridad.media.length > 0) {
			return this.tareasPorPrioridad.media.shift();
		}
		if (this.tareasPorPrioridad.baja.length > 0) {
			return this.tareasPorPrioridad.baja.shift();
		}
		return null;
	}

	/**
	 * Verificar si hay tareas pendientes
	 */
	hayTareasPendientes() {
		return (
			this.tareasPorPrioridad.alta.length > 0 ||
			this.tareasPorPrioridad.media.length > 0 ||
			this.tareasPorPrioridad.baja.length > 0
		);
	}

	/**
	 * Obtener estadísticas
	 */
	getStats() {
		return { ...this.stats };
	}
}

// =====================================================
// 4. RATE LIMITER (Token Bucket)
// =====================================================

class RateLimiter {
	constructor(maxTokens = 10, refillRate = 1) {
		this.maxTokens = maxTokens; // Máximo de tokens
		this.tokens = maxTokens; // Tokens actuales
		this.refillRate = refillRate; // Tokens por segundo
		this.ultimoRefill = Date.now();
		this.cola = []; // Cola de requests esperando
	}

	/**
	 * TODO 14: Implementar acquire (obtener permiso)
	 *
	 * Debe:
	 * - Refill tokens según tiempo transcurrido
	 * - Si hay tokens disponibles, decrementar y retornar inmediatamente
	 * - Si no, agregar a cola y esperar hasta que haya tokens
	 *
	 * Pista:
	 * await this.refill();
	 *
	 * if (this.tokens > 0) {
	 *   this.tokens--;
	 *   return;
	 * }
	 *
	 * // Esperar en cola
	 * return new Promise(resolve => {
	 *   this.cola.push(resolve);
	 * });
	 */
	async acquire() {
		// TODO: Implementar acquire
	}

	/**
	 * TODO 15: Implementar refill (rellenar tokens)
	 *
	 * Debe:
	 * - Calcular tiempo transcurrido desde ultimoRefill
	 * - Agregar tokens según refillRate
	 * - No exceder maxTokens
	 * - Procesar cola si hay tokens disponibles
	 *
	 * Pista:
	 * const ahora = Date.now();
	 * const transcurrido = (ahora - this.ultimoRefill) / 1000;
	 * const tokensNuevos = transcurrido * this.refillRate;
	 * this.tokens = Math.min(this.maxTokens, this.tokens + tokensNuevos);
	 * this.ultimoRefill = ahora;
	 */
	async refill() {
		// TODO: Implementar refill
	}

	/**
	 * Procesar cola (dar tokens a requests en espera)
	 */
	procesarCola() {
		while (this.cola.length > 0 && this.tokens > 0) {
			const resolve = this.cola.shift();
			this.tokens--;
			resolve();
		}
	}
}

// =====================================================
// 5. TASK SCHEDULER (Tareas programadas)
// =====================================================

class TaskScheduler {
	constructor() {
		this.tareas = new Map();
		this.intervalos = new Map();
	}

	/**
	 * TODO 16: Implementar programar tarea única
	 *
	 * Debe:
	 * - Ejecutar `fn` después de `delay` ms
	 * - Retornar un id para poder cancelarla
	 *
	 * Pista:
	 * const id = Date.now() + Math.random();
	 * const timeout = setTimeout(() => {
	 *   fn();
	 *   this.tareas.delete(id);
	 * }, delay);
	 * this.tareas.set(id, timeout);
	 * return id;
	 */
	schedule(fn, delay) {
		// TODO: Implementar schedule
	}

	/**
	 * TODO 17: Implementar tarea recurrente
	 *
	 * Debe:
	 * - Ejecutar `fn` cada `intervalo` ms
	 * - Retornar id para cancelación
	 *
	 * Pista: Similar a schedule pero con setInterval
	 */
	scheduleRecurring(fn, intervalo) {
		// TODO: Implementar scheduleRecurring
	}

	/**
	 * TODO 18: Implementar cancelar tarea
	 *
	 * Debe:
	 * - Cancelar tarea por id (clearTimeout o clearInterval)
	 * - Eliminar de this.tareas o this.intervalos
	 */
	cancel(id) {
		// TODO: Implementar cancel
	}

	/**
	 * Cancelar todas las tareas
	 */
	cancelAll() {
		this.tareas.forEach((timeout) => clearTimeout(timeout));
		this.intervalos.forEach((interval) => clearInterval(interval));
		this.tareas.clear();
		this.intervalos.clear();
	}
}

// =====================================================
// 6. SISTEMA DE SINCRONIZACIÓN
// =====================================================

class SistemaSync {
	constructor(apiClient) {
		this.api = apiClient;
		this.operacionesPendientes = [];
		this.online = navigator.onLine;
		this.sincronizando = false;

		// Escuchar cambios de conectividad
		window.addEventListener('online', () => this.handleOnline());
		window.addEventListener('offline', () => this.handleOffline());
	}

	/**
	 * TODO 19: Implementar operación con sync automático
	 *
	 * Debe:
	 * - Si estamos online, ejecutar operación inmediatamente
	 * - Si estamos offline, agregar a cola de pendientes
	 * - Retornar Promise que se resuelve cuando se sincronice
	 *
	 * Pista:
	 * const operacion = {
	 *   id: Date.now(),
	 *   tipo: 'create' | 'update' | 'delete',
	 *   endpoint,
	 *   data,
	 *   timestamp: Date.now(),
	 *   promise: null,
	 *   resolve: null,
	 *   reject: null
	 * };
	 */
	async ejecutarConSync(tipo, endpoint, data) {
		// TODO: Implementar ejecutarConSync
	}

	/**
	 * TODO 20: Implementar sincronizar pendientes
	 *
	 * Debe:
	 * - Verificar que estemos online
	 * - Procesar operacionesPendientes en orden
	 * - Ejecutar cada operación (POST/PUT/DELETE)
	 * - Resolver Promise de cada operación
	 * - Manejar conflictos (opcional)
	 */
	async sincronizar() {
		// TODO: Implementar sincronización
	}

	/**
	 * Manejar evento online
	 */
	handleOnline() {
		console.log('Conexión restaurada');
		this.online = true;
		this.sincronizar();
	}

	/**
	 * Manejar evento offline
	 */
	handleOffline() {
		console.log('Conexión perdida');
		this.online = false;
	}

	/**
	 * Obtener operaciones pendientes
	 */
	getPendientes() {
		return this.operacionesPendientes.length;
	}
}

// =====================================================
// CASOS DE PRUEBA
// =====================================================

console.log('='.repeat(60));
console.log('SISTEMA DE GESTIÓN ASÍNCRONA - PROYECTO');
console.log('='.repeat(60));

/**
 * Prueba 1: Utilidades Async
 */
async function probarUtilidades() {
	console.log('\n--- PRUEBA 1: UTILIDADES ASYNC ---\n');

	// TODO: Descomentar cuando implementes
	/*
	// Delay
	console.log('Esperando 1 segundo...');
	await delay(1000);
	console.log('¡Listo!');

	// Timeout
	try {
		const resultado = await timeout(
			new Promise((resolve) => setTimeout(() => resolve('Completado'), 500)),
			1000
		);
		console.log('Timeout exitoso:', resultado);
	} catch (error) {
		console.error('Error:', error.message);
	}

	// Retry con backoff
	let intentos = 0;
	const fnFallida = async () => {
		intentos++;
		console.log(`Intento ${intentos}...`);
		if (intentos < 3) throw new Error('Falló');
		return '¡Éxito!';
	};

	const resultado = await retryConBackoff(fnFallida, 5, 500);
	console.log('Resultado retry:', resultado);
	*/
}

/**
 * Prueba 2: API Client
 */
async function probarAPIClient() {
	console.log('\n--- PRUEBA 2: API CLIENT ---\n');

	// TODO: Descomentar cuando implementes
	/*
	const api = new APIClient({
		baseURL: 'https://jsonplaceholder.typicode.com',
		cacheExpiracion: 30000,
	});

	// Interceptor de logging
	api.addRequestInterceptor(async (config) => {
		console.log('Request:', config.method, config.url);
		return config;
	});

	api.addResponseInterceptor(async (response) => {
		console.log('Response:', response.status);
		return response;
	});

	// GET con cache
	console.log('Primera llamada (sin cache):');
	const post1 = await api.get('/posts/1');
	console.log('Post:', post1.title);

	console.log('\nSegunda llamada (con cache):');
	const post2 = await api.get('/posts/1');
	console.log('Post:', post2.title);

	// POST
	console.log('\nCreando nuevo post:');
	const nuevoPost = await api.post('/posts', {
		title: 'Nuevo Post',
		body: 'Contenido del post',
		userId: 1,
	});
	console.log('Creado:', nuevoPost);

	// Estadísticas
	console.log('\nEstadísticas:', api.getStats());
	*/
}

/**
 * Prueba 3: Task Manager
 */
async function probarTaskManager() {
	console.log('\n--- PRUEBA 3: TASK MANAGER ---\n');

	// TODO: Descomentar cuando implementes
	/*
	const manager = new TaskManager(2); // Máximo 2 tareas concurrentes

	// Crear tareas de prueba
	const crearTarea = (id, duracion, prioridad) => {
		return async () => {
			console.log(`Tarea ${id} (${prioridad}) iniciada`);
			await delay(duracion);
			console.log(`Tarea ${id} (${prioridad}) completada`);
			return `Resultado ${id}`;
		};
	};

	// Agregar tareas
	const promesas = [
		manager.add(crearTarea(1, 1000, 'baja'), 'baja'),
		manager.add(crearTarea(2, 500, 'alta'), 'alta'),
		manager.add(crearTarea(3, 800, 'media'), 'media'),
		manager.add(crearTarea(4, 300, 'alta'), 'alta'),
		manager.add(crearTarea(5, 600, 'baja'), 'baja'),
	];

	// Esperar todas
	const resultados = await Promise.all(promesas);
	console.log('\nResultados:', resultados);
	console.log('Estadísticas:', manager.getStats());
	*/
}

/**
 * Prueba 4: Rate Limiter
 */
async function probarRateLimiter() {
	console.log('\n--- PRUEBA 4: RATE LIMITER ---\n');

	// TODO: Descomentar cuando implementes
	/*
	const limiter = new RateLimiter(3, 1); // 3 tokens, refill 1 por segundo

	async function hacerRequest(id) {
		await limiter.acquire();
		console.log(`Request ${id} ejecutado en ${new Date().toISOString()}`);
	}

	// Hacer 10 requests (solo 3 se ejecutan inmediatamente)
	const promesas = [];
	for (let i = 1; i <= 10; i++) {
		promesas.push(hacerRequest(i));
	}

	await Promise.all(promesas);
	console.log('Todas las requests completadas');
	*/
}

/**
 * Prueba 5: Task Scheduler
 */
async function probarScheduler() {
	console.log('\n--- PRUEBA 5: TASK SCHEDULER ---\n');

	// TODO: Descomentar cuando implementes
	/*
	const scheduler = new TaskScheduler();

	// Tarea única en 2 segundos
	console.log('Programando tarea única...');
	const id1 = scheduler.schedule(() => {
		console.log('¡Tarea única ejecutada!');
	}, 2000);

	// Tarea recurrente cada segundo
	console.log('Programando tarea recurrente...');
	let contador = 0;
	const id2 = scheduler.scheduleRecurring(() => {
		contador++;
		console.log(`Tarea recurrente #${contador}`);
		if (contador >= 5) {
			scheduler.cancel(id2);
			console.log('Tarea recurrente cancelada');
		}
	}, 1000);

	// Esperar 7 segundos para ver los resultados
	await delay(7000);
	*/
}

/**
 * Prueba 6: Sistema de Sincronización
 */
async function probarSync() {
	console.log('\n--- PRUEBA 6: SISTEMA DE SINCRONIZACIÓN ---\n');

	// TODO: Descomentar cuando implementes
	/*
	const api = new APIClient({
		baseURL: 'https://jsonplaceholder.typicode.com',
	});

	const sync = new SistemaSync(api);

	// Simular operación offline
	console.log('Ejecutando operación (puede estar offline)...');
	const resultado = await sync.ejecutarConSync('create', '/posts', {
		title: 'Post offline',
		body: 'Creado sin conexión',
		userId: 1,
	});

	console.log('Resultado:', resultado);
	console.log('Operaciones pendientes:', sync.getPendientes());

	// Forzar sincronización
	await sync.sincronizar();
	console.log('Operaciones pendientes después de sync:', sync.getPendientes());
	*/
}

/**
 * Ejecutar todas las pruebas
 */
async function ejecutarPruebas() {
	try {
		await probarUtilidades();
		await probarAPIClient();
		await probarTaskManager();
		await probarRateLimiter();
		await probarScheduler();
		await probarSync();

		console.log('\n' + '='.repeat(60));
		console.log('¡TODAS LAS PRUEBAS COMPLETADAS!');
		console.log('='.repeat(60));
	} catch (error) {
		console.error('Error en pruebas:', error);
	}
}

// Descomentar para ejecutar las pruebas
// ejecutarPruebas();

console.log('\n' + '='.repeat(60));
console.log('INSTRUCCIONES:');
console.log('1. Implementa todos los TODOs (20 en total)');
console.log('2. Descomenta las pruebas y verifica que funcionen');
console.log('3. Experimenta con diferentes configuraciones');
console.log('4. Agrega tus propias mejoras');
console.log('='.repeat(60));

/*
 * 🎯 RETOS ADICIONALES (Opcional):
 *
 * 1. Implementar Promise.allSettled personalizado
 * 2. Crear un Debounce y Throttle asíncronos
 * 3. Implementar circuit breaker pattern
 * 4. Agregar métricas de performance
 * 5. Implementar request deduplication
 * 6. Crear un sistema de eventos asíncrono
 * 7. Implementar AbortController para cancelación
 * 8. Agregar soporte para GraphQL
 * 9. Implementar optimistic updates
 * 10. Crear un sistema de offline storage (IndexedDB)
 */
