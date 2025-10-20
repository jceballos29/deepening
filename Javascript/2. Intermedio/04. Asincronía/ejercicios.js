/*
 * ========================================
 * EJERCICIOS: Asincronía en JavaScript
 * ========================================
 *
 * Temas cubiertos:
 * - Callbacks
 * - Promises
 * - async/await
 * - Promise.all, Promise.race, Promise.allSettled
 * - Fetch API
 * - Timers (setTimeout, setInterval)
 * - Manejo de errores asíncronos
 * - Ejecución paralela vs secuencial
 * - Patrones avanzados (debounce, throttle, retry)
 *
 * Instrucciones:
 * 1. Lee cada ejercicio cuidadosamente
 * 2. Implementa la solución debajo del comentario "// Tu código aquí"
 * 3. Verifica tu solución con los casos de prueba
 * 4. No mires la pista a menos que estés atascado
 */

// ============================================
// NIVEL BÁSICO - Callbacks y Timers
// ============================================

/**
 * Ejercicio 1: Delay con Callback
 *
 * Crea una función 'delayCallback' que ejecute un callback
 * después de cierto tiempo usando setTimeout.
 *
 * Ejemplo:
 * delayCallback(1000, () => console.log('Hola'))
 * // Después de 1 segundo: 'Hola'
 */

function delayCallback(ms, callback) {
	// Tu código aquí
}

// Pista: setTimeout(callback, ms)

// Pruebas
console.log('--- Ejercicio 1 ---');
// delayCallback(1000, () => console.log('Ejecutado después de 1 segundo'));
// console.log('Esto se ejecuta primero');

/**
 * Ejercicio 2: Contador Regresivo
 *
 * Crea una función 'contadorRegresivo' que cuente hacia atrás
 * desde un número hasta 0, imprimiendo cada segundo.
 * Ejecuta un callback al terminar.
 *
 * Ejemplo:
 * contadorRegresivo(5, () => console.log('¡Despegue!'))
 * // 5... 4... 3... 2... 1... ¡Despegue!
 */

function contadorRegresivo(desde, callback) {
	// Tu código aquí
}

// Pista: setInterval con clearInterval cuando llegue a 0

// Pruebas
console.log('\n--- Ejercicio 2 ---');
// contadorRegresivo(5, () => console.log('¡Despegue!'));

/**
 * Ejercicio 3: Operación Asíncrona con Callback
 *
 * Crea una función 'obtenerUsuario' que simule obtener datos
 * de un usuario después de 1 segundo usando callbacks.
 * Debe seguir el patrón error-first callback.
 *
 * Ejemplo:
 * obtenerUsuario(1, (error, usuario) => {
 *   if (error) console.error(error);
 *   else console.log(usuario);
 * })
 */

function obtenerUsuario(id, callback) {
	// Tu código aquí
	// Simula una llamada a API con setTimeout
	// Si id <= 0, llama callback con error
	// Si id > 0, llama callback con usuario
}

// Pista: setTimeout(() => { if (id <= 0) callback(new Error(...)) else callback(null, {...}) }, 1000)

// Pruebas
console.log('\n--- Ejercicio 3 ---');
// obtenerUsuario(1, (error, usuario) => {
//   if (error) console.error('Error:', error.message);
//   else console.log('Usuario:', usuario);
// });

// obtenerUsuario(-1, (error, usuario) => {
//   if (error) console.error('Error:', error.message);
//   else console.log('Usuario:', usuario);
// });

/**
 * Ejercicio 4: Callback Hell Refactorizado
 *
 * Refactoriza el siguiente código de callback hell usando
 * funciones nombradas para mejorar la legibilidad.
 */

// ❌ Código original (no modificar)
/*
function obtenerDatosCompletos(userId, callback) {
	obtenerUsuario(userId, (error1, usuario) => {
		if (error1) {
			callback(error1);
		} else {
			obtenerPosts(usuario.id, (error2, posts) => {
				if (error2) {
					callback(error2);
				} else {
					obtenerComentarios(posts[0].id, (error3, comentarios) => {
						if (error3) {
							callback(error3);
						} else {
							callback(null, { usuario, posts, comentarios });
						}
					});
				}
			});
		}
	});
}
*/

// ✅ Tu versión refactorizada aquí
function obtenerDatosCompletosRefactorizado(userId, callback) {
	// Tu código aquí
}

// Pista: Crea funciones nombradas: manejarUsuario, manejarPosts, manejarComentarios

// Pruebas
console.log('\n--- Ejercicio 4 ---');
// obtenerDatosCompletosRefactorizado(1, (error, datos) => {
//   if (error) console.error('Error:', error);
//   else console.log('Datos:', datos);
// });

// ============================================
// NIVEL INTERMEDIO - Promises
// ============================================

/**
 * Ejercicio 5: Crear Promise Básica
 *
 * Crea una función 'delayPromise' que retorne una Promise
 * que se resuelve después de cierto tiempo.
 *
 * Ejemplo:
 * delayPromise(1000).then(() => console.log('Listo'))
 */

function delayPromise(ms) {
	// Tu código aquí
}

// Pista: return new Promise(resolve => setTimeout(resolve, ms))

// Pruebas
console.log('\n--- Ejercicio 5 ---');
// console.log('Inicio');
// delayPromise(2000).then(() => console.log('Después de 2 segundos'));
// console.log('Fin');

/**
 * Ejercicio 6: Convertir Callback a Promise
 *
 * Convierte la función 'obtenerUsuario' (del ejercicio 3)
 * para que retorne una Promise en lugar de usar callback.
 *
 * Ejemplo:
 * obtenerUsuarioPromise(1)
 *   .then(usuario => console.log(usuario))
 *   .catch(error => console.error(error))
 */

function obtenerUsuarioPromise(id) {
	// Tu código aquí
}

// Pista: return new Promise((resolve, reject) => { setTimeout(() => { if (...) reject(...) else resolve(...) }) })

// Pruebas
console.log('\n--- Ejercicio 6 ---');
// obtenerUsuarioPromise(1)
//   .then(usuario => console.log('Usuario:', usuario))
//   .catch(error => console.error('Error:', error.message));

/**
 * Ejercicio 7: Encadenar Promises
 *
 * Crea una función 'procesarNumero' que:
 * 1. Multiplique por 2 (después de 1s)
 * 2. Sume 10 (después de 1s)
 * 3. Divida entre 2 (después de 1s)
 * Usa encadenamiento de Promises.
 *
 * Ejemplo:
 * procesarNumero(5) → ((5 * 2) + 10) / 2 = 10
 */

function procesarNumero(num) {
	// Tu código aquí
}

// Pista: delayPromise().then(() => num * 2).then(...).then(...)

// Pruebas
console.log('\n--- Ejercicio 7 ---');
// procesarNumero(5)
//   .then(resultado => console.log('Resultado:', resultado)) // 10
//   .catch(error => console.error('Error:', error));

/**
 * Ejercicio 8: Promise.all() Básico
 *
 * Crea una función 'obtenerTodosLosUsuarios' que obtenga
 * múltiples usuarios en paralelo usando Promise.all().
 *
 * Ejemplo:
 * obtenerTodosLosUsuarios([1, 2, 3])
 *   .then(usuarios => console.log(usuarios))
 */

function obtenerTodosLosUsuarios(ids) {
	// Tu código aquí
	// Usa obtenerUsuarioPromise del ejercicio 6
}

// Pista: Promise.all(ids.map(id => obtenerUsuarioPromise(id)))

// Pruebas
console.log('\n--- Ejercicio 8 ---');
// obtenerTodosLosUsuarios([1, 2, 3])
//   .then(usuarios => console.log('Usuarios:', usuarios))
//   .catch(error => console.error('Error:', error));

/**
 * Ejercicio 9: Promise.race() - Timeout
 *
 * Crea una función 'fetchConTimeout' que haga una petición
 * pero falle si tarda más de X milisegundos.
 * Usa Promise.race().
 *
 * Ejemplo:
 * fetchConTimeout(operacionLenta, 2000)
 *   .then(resultado => console.log(resultado))
 *   .catch(error => console.error('Timeout'))
 */

function fetchConTimeout(promesa, timeout) {
	// Tu código aquí
}

// Pista: Promise.race([promesa, new Promise((_, reject) => setTimeout(() => reject(...), timeout))])

// Pruebas
console.log('\n--- Ejercicio 9 ---');
// const operacionLenta = delayPromise(3000).then(() => 'Datos');
// const operacionRapida = delayPromise(1000).then(() => 'Datos');

// fetchConTimeout(operacionLenta, 2000)
//   .then(console.log)
//   .catch(error => console.error('Error:', error.message)); // Timeout

// fetchConTimeout(operacionRapida, 2000)
//   .then(console.log) // 'Datos'
//   .catch(console.error);

/**
 * Ejercicio 10: Promise.allSettled()
 *
 * Crea una función 'procesarMultiples' que intente procesar
 * múltiples operaciones y retorne el estado de todas,
 * incluso las que fallen. Usa Promise.allSettled().
 *
 * Ejemplo:
 * procesarMultiples([op1, op2, op3])
 *   .then(resultados => console.log(resultados))
 */

function procesarMultiples(operaciones) {
	// Tu código aquí
}

// Pista: Promise.allSettled(operaciones)

// Pruebas
console.log('\n--- Ejercicio 10 ---');
// const ops = [
//   Promise.resolve('Éxito 1'),
//   Promise.reject('Error 1'),
//   Promise.resolve('Éxito 2'),
//   Promise.reject('Error 2')
// ];

// procesarMultiples(ops)
//   .then(resultados => {
//     resultados.forEach((r, i) => {
//       console.log(`Operación ${i}:`, r.status, r.value || r.reason);
//     });
//   });

// ============================================
// NIVEL AVANZADO - async/await
// ============================================

/**
 * Ejercicio 11: async/await Básico
 *
 * Convierte la función 'procesarNumero' del ejercicio 7
 * para usar async/await en lugar de .then().
 *
 * Ejemplo:
 * const resultado = await procesarNumeroAsync(5)
 */

async function procesarNumeroAsync(num) {
	// Tu código aquí
}

// Pista: await delayPromise(1000); num = num * 2; ...

// Pruebas
console.log('\n--- Ejercicio 11 ---');
// procesarNumeroAsync(5)
//   .then(resultado => console.log('Resultado:', resultado))
//   .catch(error => console.error('Error:', error));

/**
 * Ejercicio 12: Manejo de Errores con try/catch
 *
 * Crea una función async 'obtenerDatosSeguro' que intente
 * obtener datos de una API y maneje errores con try/catch.
 * Si falla, retorna un objeto con error: true.
 *
 * Ejemplo:
 * const datos = await obtenerDatosSeguro(id)
 */

async function obtenerDatosSeguro(id) {
	// Tu código aquí
}

// Pista: try { const datos = await obtenerUsuarioPromise(id); return datos; } catch { return { error: true } }

// Pruebas
console.log('\n--- Ejercicio 12 ---');
// obtenerDatosSeguro(1).then(console.log);
// obtenerDatosSeguro(-1).then(console.log); // { error: true, ... }

/**
 * Ejercicio 13: Ejecución Secuencial
 *
 * Crea una función 'procesarSecuencialmente' que procese
 * un array de números uno por uno (secuencialmente),
 * aplicando una operación asíncrona a cada uno.
 *
 * Ejemplo:
 * procesarSecuencialmente([1, 2, 3], async n => n * 2)
 * → [2, 4, 6]
 */

async function procesarSecuencialmente(array, operacion) {
	// Tu código aquí
}

// Pista: const resultados = []; for (const item of array) { const res = await operacion(item); resultados.push(res); } return resultados;

// Pruebas
console.log('\n--- Ejercicio 13 ---');
// procesarSecuencialmente([1, 2, 3], async (n) => {
//   await delayPromise(500);
//   return n * 2;
// }).then(console.log); // [2, 4, 6]

/**
 * Ejercicio 14: Ejecución en Paralelo
 *
 * Crea una función 'procesarEnParalelo' que procese
 * un array en paralelo (todas al mismo tiempo).
 *
 * Ejemplo:
 * procesarEnParalelo([1, 2, 3], async n => n * 2)
 * → [2, 4, 6]
 */

async function procesarEnParalelo(array, operacion) {
	// Tu código aquí
}

// Pista: Promise.all(array.map(item => operacion(item)))

// Pruebas
console.log('\n--- Ejercicio 14 ---');
// console.time('paralelo');
// procesarEnParalelo([1, 2, 3], async (n) => {
//   await delayPromise(1000);
//   return n * 2;
// }).then(resultado => {
//   console.log(resultado); // [2, 4, 6]
//   console.timeEnd('paralelo'); // ~1000ms (no 3000ms)
// });

/**
 * Ejercicio 15: Retry con Backoff
 *
 * Crea una función 'retryConBackoff' que reintente una
 * operación asíncrona con delays exponenciales.
 *
 * Ejemplo:
 * retryConBackoff(operacion, 3, 1000)
 * // Intenta 3 veces con delays: 1s, 2s, 4s
 */

async function retryConBackoff(operacion, maxIntentos, delayInicial) {
	// Tu código aquí
}

// Pista: for (let i = 0; i < maxIntentos; i++) { try { return await operacion(); } catch (error) { if (i === maxIntentos - 1) throw error; await delayPromise(delayInicial * Math.pow(2, i)); } }

// Pruebas
console.log('\n--- Ejercicio 15 ---');
// let intentos = 0;
// const operacionInestable = async () => {
//   intentos++;
//   console.log(`Intento ${intentos}`);
//   if (intentos < 3) throw new Error('Fallo');
//   return 'Éxito';
// };

// retryConBackoff(operacionInestable, 5, 500)
//   .then(console.log) // 'Éxito'
//   .catch(console.error);

/**
 * Ejercicio 16: Fetch Simulado
 *
 * Crea una función 'fetchSimulado' que simule una llamada
 * fetch con posibilidad de éxito o error aleatorio.
 *
 * Ejemplo:
 * const datos = await fetchSimulado('/api/usuarios')
 */

async function fetchSimulado(url) {
	// Tu código aquí
	// Simula un delay de 1 segundo
	// Retorna éxito o falla aleatoriamente
}

// Pista: await delayPromise(1000); if (Math.random() > 0.5) return { ok: true, json: async () => ({...}) }; else throw new Error(...)

// Pruebas
console.log('\n--- Ejercicio 16 ---');
// fetchSimulado('/api/usuarios')
//   .then(response => response.json())
//   .then(datos => console.log('Datos:', datos))
//   .catch(error => console.error('Error:', error.message));

/**
 * Ejercicio 17: Cache con Promises
 *
 * Crea una función 'fetchConCache' que haga fetch de datos
 * pero los cachee. Si los datos ya están en caché, retorna
 * inmediatamente sin hacer la petición.
 *
 * Ejemplo:
 * const datos1 = await fetchConCache('/api/usuarios') // Hace fetch
 * const datos2 = await fetchConCache('/api/usuarios') // Desde caché
 */

const cache = new Map();

async function fetchConCache(url) {
	// Tu código aquí
}

// Pista: if (cache.has(url)) return cache.get(url); const datos = await fetchSimulado(url); cache.set(url, datos); return datos;

// Pruebas
console.log('\n--- Ejercicio 17 ---');
// console.log('Primera llamada:');
// fetchConCache('/api/usuarios')
//   .then(datos => console.log('Datos:', datos));

// setTimeout(() => {
//   console.log('Segunda llamada (desde caché):');
//   fetchConCache('/api/usuarios')
//     .then(datos => console.log('Datos:', datos));
// }, 2000);

/**
 * Ejercicio 18: Debounce Asíncrono
 *
 * Crea una función 'debounceAsync' que debounce llamadas
 * a una función asíncrona.
 *
 * Ejemplo:
 * const buscarDebounced = debounceAsync(buscar, 500)
 * buscarDebounced('h')
 * buscarDebounced('ho')
 * buscarDebounced('hola') // Solo esta se ejecuta
 */

function debounceAsync(fn, delay) {
	// Tu código aquí
}

// Pista: let timeoutId; return function(...args) { clearTimeout(timeoutId); return new Promise(resolve => { timeoutId = setTimeout(async () => { resolve(await fn(...args)); }, delay); }); };

// Pruebas
console.log('\n--- Ejercicio 18 ---');
// const buscar = async (query) => {
//   console.log('Buscando:', query);
//   await delayPromise(100);
//   return `Resultados para: ${query}`;
// };

// const buscarDebounced = debounceAsync(buscar, 500);

// buscarDebounced('h');
// buscarDebounced('ho');
// buscarDebounced('hol');
// buscarDebounced('hola').then(console.log); // Solo esta se ejecuta

/**
 * Ejercicio 19: Queue de Tareas
 *
 * Crea una clase 'TaskQueue' que ejecute tareas asíncronas
 * con concurrencia limitada.
 *
 * Ejemplo:
 * const queue = new TaskQueue(2) // Máximo 2 tareas simultáneas
 * queue.add(() => tarea1())
 * queue.add(() => tarea2())
 * queue.add(() => tarea3()) // Espera a que termine alguna
 */

class TaskQueue {
	constructor(concurrencia = 1) {
		// Tu código aquí
	}

	async add(tarea) {
		// Tu código aquí
	}

	async ejecutarSiguiente() {
		// Tu código aquí
	}
}

// Pista: Ver patrón en teoria.md

// Pruebas
console.log('\n--- Ejercicio 19 ---');
// const queue = new TaskQueue(2);

// [1, 2, 3, 4, 5].forEach(n => {
//   queue.add(async () => {
//     console.log(`Iniciando tarea ${n}`);
//     await delayPromise(1000);
//     console.log(`Completada tarea ${n}`);
//     return n;
//   });
// });

/**
 * Ejercicio 20: API Client con Retry y Cache
 *
 * Crea una clase 'APIClient' que:
 * - Haga peticiones HTTP simuladas
 * - Tenga sistema de caché
 * - Reintente automáticamente en caso de error
 * - Tenga timeout
 * - Maneje errores de red
 *
 * Métodos:
 * - get(url, opciones)
 * - post(url, datos, opciones)
 * - clearCache()
 */

class APIClient {
	constructor(opciones = {}) {
		// Tu código aquí
	}

	async get(url, opciones = {}) {
		// Tu código aquí
	}

	async post(url, datos, opciones = {}) {
		// Tu código aquí
	}

	async request(url, opciones = {}) {
		// Tu código aquí
		// Implementar: cache, retry, timeout
	}

	clearCache() {
		// Tu código aquí
	}
}

// Pruebas
console.log('\n--- Ejercicio 20 ---');
// const api = new APIClient({
//   baseURL: 'https://api.example.com',
//   timeout: 5000,
//   retries: 3,
//   cache: true
// });

// api.get('/usuarios')
//   .then(datos => console.log('Usuarios:', datos))
//   .catch(error => console.error('Error:', error));

// api.post('/usuarios', { nombre: 'Juan', edad: 30 })
//   .then(datos => console.log('Usuario creado:', datos))
//   .catch(error => console.error('Error:', error));

// ============================================
// 🎯 DESAFÍO FINAL - Sistema de Descargas
// ============================================

/**
 * Crea un sistema completo de gestión de descargas asíncronas.
 *
 * Requisitos:
 *
 * 1. CLASE DESCARGA:
 *    - Estado: pendiente, descargando, completada, error, pausada
 *    - Progreso (0-100%)
 *    - Tamaño total y descargado
 *    - Velocidad de descarga
 *    - Tiempo estimado restante
 *    - Métodos: iniciar, pausar, reanudar, cancelar
 *    - Eventos: onProgress, onComplete, onError
 *
 * 2. GESTOR DE DESCARGAS:
 *    - Cola de descargas
 *    - Descargas simultáneas (máximo N)
 *    - Prioridades
 *    - Reintentos automáticos
 *    - Persistencia (simular con localStorage)
 *    - Estadísticas globales
 *
 * 3. FUNCIONALIDADES AVANZADAS:
 *    - Descargas en paralelo por chunks
 *    - Verificación de integridad (checksum simulado)
 *    - Límite de ancho de banda
 *    - Programar descargas
 *    - Agrupar descargas relacionadas
 *
 * Bonus:
 * - Sistema de notificaciones
 * - Historial de descargas
 * - Exportar/importar configuración
 * - Comprimir descargadas
 */

class Descarga {
	constructor(url, opciones = {}) {
		// TODO: Implementar
	}

	async iniciar() {
		// TODO: Implementar
	}

	pausar() {
		// TODO: Implementar
	}

	reanudar() {
		// TODO: Implementar
	}

	cancelar() {
		// TODO: Implementar
	}

	async simularDescarga() {
		// TODO: Implementar simulación de descarga por chunks
	}

	calcularProgreso() {
		// TODO: Implementar
	}

	calcularVelocidad() {
		// TODO: Implementar
	}

	calcularTiempoRestante() {
		// TODO: Implementar
	}
}

class GestorDescargas {
	constructor(concurrenciaMaxima = 3) {
		// TODO: Implementar
	}

	async agregar(url, opciones = {}) {
		// TODO: Implementar
	}

	async iniciarSiguiente() {
		// TODO: Implementar
	}

	pausarTodas() {
		// TODO: Implementar
	}

	reanudarTodas() {
		// TODO: Implementar
	}

	cancelar(id) {
		// TODO: Implementar
	}

	obtenerEstadisticas() {
		// TODO: Implementar
		// Retornar: total descargas, activas, completadas, fallidas, velocidad total, etc.
	}

	async guardarEstado() {
		// TODO: Implementar persistencia simulada
	}

	async cargarEstado() {
		// TODO: Implementar
	}
}

// Pruebas del desafío
console.log('\n--- DESAFÍO FINAL ---');
// const gestor = new GestorDescargas(2);

// Agregar descargas
// gestor.agregar('https://example.com/archivo1.zip', {
//   prioridad: 1,
//   onProgress: (progreso) => console.log(`Descarga 1: ${progreso}%`),
//   onComplete: (descarga) => console.log('Descarga 1 completada:', descarga),
//   onError: (error) => console.error('Error en descarga 1:', error)
// });

// gestor.agregar('https://example.com/archivo2.zip', {
//   prioridad: 2,
//   onProgress: (progreso) => console.log(`Descarga 2: ${progreso}%`),
//   onComplete: (descarga) => console.log('Descarga 2 completada:', descarga)
// });

// gestor.agregar('https://example.com/archivo3.zip', {
//   prioridad: 3
// });

// Obtener estadísticas
// setInterval(() => {
//   const stats = gestor.obtenerEstadisticas();
//   console.log('Estadísticas:', stats);
// }, 2000);

// Pausar todas después de 5 segundos
// setTimeout(() => {
//   console.log('Pausando todas las descargas...');
//   gestor.pausarTodas();
// }, 5000);

// Reanudar después de 8 segundos
// setTimeout(() => {
//   console.log('Reanudando descargas...');
//   gestor.reanudarTodas();
// }, 8000);

// ============================================
// 🎉 ¡Felicitaciones!
// ============================================

/*
 * Has completado los ejercicios de Asincronía.
 *
 * Conceptos dominados:
 * ✅ Callbacks y error-first callbacks
 * ✅ Promises (creación, encadenamiento, manejo de errores)
 * ✅ async/await
 * ✅ Promise.all, Promise.race, Promise.allSettled, Promise.any
 * ✅ Fetch API simulado
 * ✅ Timers (setTimeout, setInterval)
 * ✅ Manejo de errores asíncronos
 * ✅ Ejecución paralela vs secuencial
 * ✅ Patrones avanzados (retry, debounce, queue, cache)
 * ✅ Sistemas complejos asíncronos
 *
 * Siguiente paso:
 * - Implementa el proyecto.js
 * - Practica con APIs reales
 * - Avanza al siguiente tema: DOM y Browser APIs
 */
