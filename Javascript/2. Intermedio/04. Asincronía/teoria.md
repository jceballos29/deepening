# Asincronía en JavaScript

## Índice

1. [Introducción a la Asincronía](#introducción-a-la-asincronía)
2. [Event Loop y Call Stack](#event-loop-y-call-stack)
3. [Callbacks](#callbacks)
4. [Promises (Promesas)](#promises-promesas)
5. [Async/Await](#asyncawait)
6. [Manejo de Errores](#manejo-de-errores)
7. [Ejecución en Paralelo](#ejecución-en-paralelo)
8. [Ejecución Secuencial](#ejecución-secuencial)
9. [Promise.all, Promise.race, Promise.allSettled](#promiseall-promiserace-promiseallsettled)
10. [Fetch API](#fetch-api)
11. [Timers (setTimeout, setInterval)](#timers-settimeout-setinterval)
12. [Patrones Avanzados](#patrones-avanzados)
13. [Best Practices](#best-practices)

---

## Introducción a la Asincronía

### ¿Qué es la programación asíncrona?

La **programación asíncrona** permite que el código continúe ejecutándose mientras espera operaciones que toman tiempo (como llamadas a APIs, lectura de archivos, timers, etc.), sin bloquear el hilo de ejecución principal.

### ¿Por qué es importante?

JavaScript es **single-threaded** (un solo hilo de ejecución). Sin asincronía, cualquier operación lenta bloquearía toda la aplicación.

```javascript
// ❌ Operación síncrona bloqueante (ejemplo conceptual)
function obtenerDatos() {
	const datos = esperarRespuestaDelServidor(); // Bloquea todo
	return datos;
}

// ✅ Operación asíncrona no bloqueante
async function obtenerDatos() {
	const datos = await fetch('/api/datos'); // No bloquea
	return datos;
}
```

### Operaciones asíncronas comunes:

1. **Llamadas HTTP/AJAX** (fetch, axios)
2. **Timers** (setTimeout, setInterval)
3. **Lectura/escritura de archivos** (Node.js)
4. **Operaciones de base de datos**
5. **WebSockets y eventos del DOM**
6. **Animaciones y requestAnimationFrame**

---

## Event Loop y Call Stack

### Call Stack (Pila de Llamadas)

El **Call Stack** es donde JavaScript rastrea la ejecución de funciones.

```javascript
function tercera() {
	console.log('3. Tercera función');
}

function segunda() {
	console.log('2. Segunda función');
	tercera();
	console.log('4. Después de tercera');
}

function primera() {
	console.log('1. Primera función');
	segunda();
	console.log('5. Después de segunda');
}

primera();
console.log('6. Fin');

/*
Call Stack en acción:
1. primera() entra
2. segunda() entra
3. tercera() entra
4. tercera() sale
5. segunda() sale
6. primera() sale
7. programa termina

Output:
1. Primera función
2. Segunda función
3. Tercera función
4. Después de tercera
5. Después de segunda
6. Fin
*/
```

### Event Loop

El **Event Loop** es el mecanismo que permite a JavaScript ejecutar código asíncrono.

**Componentes:**

- **Call Stack**: Funciones síncronas
- **Web APIs**: setTimeout, fetch, DOM events (navegador)
- **Callback Queue**: Cola de callbacks listos para ejecutar
- **Microtask Queue**: Cola de promesas (mayor prioridad)

```javascript
console.log('1. Inicio');

setTimeout(() => {
	console.log('2. Timeout');
}, 0);

Promise.resolve().then(() => {
	console.log('3. Promise');
});

console.log('4. Fin');

/*
Output:
1. Inicio
4. Fin
3. Promise    ← Microtask Queue (prioridad alta)
2. Timeout    ← Callback Queue (prioridad baja)

¿Por qué?
1. Código síncrono ejecuta primero (1, 4)
2. Microtask Queue ejecuta después (3)
3. Callback Queue ejecuta al final (2)
*/
```

### Visualización del Event Loop

```
┌───────────────────────────┐
│      Call Stack           │
│  (Código síncrono)        │
└───────────┬───────────────┘
            │
            ↓
┌───────────────────────────┐
│   Microtask Queue         │
│   (Promises, queueMicrotask) │
└───────────┬───────────────┘
            │
            ↓
┌───────────────────────────┐
│   Callback Queue          │
│   (setTimeout, setInterval) │
└───────────┬───────────────┘
            │
            ↓
         Event Loop
         (chequea y ejecuta)
```

---

## Callbacks

### ¿Qué es un callback?

Un **callback** es una función que se pasa como argumento a otra función y se ejecuta después de que una operación asíncrona se complete.

```javascript
// Callback simple
function saludar(nombre, callback) {
	console.log(`Hola, ${nombre}`);
	callback();
}

saludar('Juan', function () {
	console.log('Callback ejecutado');
});

// Output:
// Hola, Juan
// Callback ejecutado
```

### Callbacks asíncronos

```javascript
// setTimeout con callback
console.log('1. Inicio');

setTimeout(function () {
	console.log('2. Dentro del timeout');
}, 2000);

console.log('3. Fin');

// Output:
// 1. Inicio
// 3. Fin
// (2 segundos después)
// 2. Dentro del timeout
```

### Callbacks con errores (patrón Node.js)

```javascript
// Patrón error-first callback
function leerArchivo(ruta, callback) {
	// Simulación
	setTimeout(() => {
		if (!ruta) {
			callback(new Error('Ruta no especificada'), null);
		} else {
			callback(null, 'Contenido del archivo');
		}
	}, 1000);
}

// Uso
leerArchivo('archivo.txt', (error, datos) => {
	if (error) {
		console.error('Error:', error.message);
		return;
	}
	console.log('Datos:', datos);
});
```

### ❌ Callback Hell (Infierno de callbacks)

Cuando anidamos múltiples callbacks, el código se vuelve difícil de leer y mantener.

```javascript
// ❌ Callback Hell
obtenerUsuario(userId, (error, usuario) => {
	if (error) {
		console.error(error);
	} else {
		obtenerPosts(usuario.id, (error, posts) => {
			if (error) {
				console.error(error);
			} else {
				obtenerComentarios(posts[0].id, (error, comentarios) => {
					if (error) {
						console.error(error);
					} else {
						// ... más anidación
						console.log(comentarios);
					}
				});
			}
		});
	}
});

// Este patrón se conoce como "Pyramid of Doom" 🔺
```

### Solución: Named Functions

```javascript
// ✅ Mejor: Funciones nombradas
function manejarComentarios(error, comentarios) {
	if (error) {
		console.error(error);
		return;
	}
	console.log(comentarios);
}

function manejarPosts(error, posts) {
	if (error) {
		console.error(error);
		return;
	}
	obtenerComentarios(posts[0].id, manejarComentarios);
}

function manejarUsuario(error, usuario) {
	if (error) {
		console.error(error);
		return;
	}
	obtenerPosts(usuario.id, manejarPosts);
}

obtenerUsuario(userId, manejarUsuario);
```

---

## Promises (Promesas)

### ¿Qué es una Promise?

Una **Promise** es un objeto que representa el eventual resultado (o error) de una operación asíncrona.

**Estados de una Promise:**

1. **Pending** (Pendiente): Estado inicial
2. **Fulfilled** (Cumplida): Operación completada exitosamente
3. **Rejected** (Rechazada): Operación falló

```javascript
// Crear una Promise
const miPromesa = new Promise((resolve, reject) => {
	const exito = true;

	setTimeout(() => {
		if (exito) {
			resolve('¡Operación exitosa!'); // Cumplida
		} else {
			reject('Error en la operación'); // Rechazada
		}
	}, 1000);
});

// Estados:
// 1. Creada: Pending
// 2. setTimeout ejecuta después de 1s
// 3. Si exito: Fulfilled
// 4. Si !exito: Rejected
```

### Consumir Promises con .then() y .catch()

```javascript
// .then() para manejar éxito
// .catch() para manejar errores
// .finally() ejecuta siempre

miPromesa
	.then((resultado) => {
		console.log('Éxito:', resultado);
		return 'Siguiente paso';
	})
	.then((siguiente) => {
		console.log(siguiente);
	})
	.catch((error) => {
		console.error('Error:', error);
	})
	.finally(() => {
		console.log('Operación finalizada');
	});

/*
Output (si exito = true):
Éxito: ¡Operación exitosa!
Siguiente paso
Operación finalizada
*/
```

### Encadenamiento de Promises

```javascript
// Promesas que retornan promesas
function obtenerUsuario(id) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve({ id, nombre: 'Juan', edad: 30 });
		}, 1000);
	});
}

function obtenerPosts(userId) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve([
				{ id: 1, titulo: 'Post 1', userId },
				{ id: 2, titulo: 'Post 2', userId },
			]);
		}, 1000);
	});
}

function obtenerComentarios(postId) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			resolve([
				{ id: 1, texto: 'Comentario 1', postId },
				{ id: 2, texto: 'Comentario 2', postId },
			]);
		}, 1000);
	});
}

// ✅ Encadenamiento limpio (sin callback hell)
obtenerUsuario(1)
	.then((usuario) => {
		console.log('Usuario:', usuario);
		return obtenerPosts(usuario.id);
	})
	.then((posts) => {
		console.log('Posts:', posts);
		return obtenerComentarios(posts[0].id);
	})
	.then((comentarios) => {
		console.log('Comentarios:', comentarios);
	})
	.catch((error) => {
		console.error('Error en algún punto:', error);
	});

/*
Output (después de 3 segundos):
Usuario: { id: 1, nombre: 'Juan', edad: 30 }
Posts: [{ id: 1, titulo: 'Post 1', userId: 1 }, ...]
Comentarios: [{ id: 1, texto: 'Comentario 1', postId: 1 }, ...]
*/
```

### Promise.resolve() y Promise.reject()

```javascript
// Crear promesas ya resueltas/rechazadas

// Promise resuelta inmediatamente
const promesaResuelta = Promise.resolve('Valor inmediato');
promesaResuelta.then(console.log); // 'Valor inmediato'

// Promise rechazada inmediatamente
const promesaRechazada = Promise.reject('Error inmediato');
promesaRechazada.catch(console.error); // 'Error inmediato'

// Uso común: convertir valores en promesas
function obtenerDatos(cache) {
	if (cache) {
		return Promise.resolve(cache); // Retorna valor inmediatamente
	}
	return fetch('/api/datos'); // Retorna promesa
}
```

### Manejo de errores en Promises

```javascript
// Error propagation
function paso1() {
	return Promise.resolve('Paso 1 OK');
}

function paso2() {
	return Promise.reject('Error en paso 2');
}

function paso3() {
	return Promise.resolve('Paso 3 OK');
}

paso1()
	.then((resultado) => {
		console.log(resultado);
		return paso2(); // Este falla
	})
	.then((resultado) => {
		console.log(resultado); // No se ejecuta
		return paso3();
	})
	.catch((error) => {
		console.error('Atrapado:', error); // Atrapa el error del paso2
		// Puede retornar un valor para continuar la cadena
		return 'Recuperado del error';
	})
	.then((resultado) => {
		console.log('Continúa:', resultado);
	});

/*
Output:
Paso 1 OK
Atrapado: Error en paso 2
Continúa: Recuperado del error
*/
```

### .finally() - Cleanup

```javascript
// .finally() ejecuta siempre, con éxito o error
let isLoading = true;

fetch('/api/datos')
	.then((response) => response.json())
	.then((datos) => {
		console.log('Datos:', datos);
	})
	.catch((error) => {
		console.error('Error:', error);
	})
	.finally(() => {
		isLoading = false; // Siempre ejecuta
		console.log('Limpieza completada');
	});
```

---

## Async/Await

### ¿Qué es async/await?

**async/await** es syntactic sugar sobre Promises que hace que el código asíncrono se vea y comporte de manera más síncrona.

```javascript
// Con Promises (.then)
function obtenerDatosPromise() {
	return fetch('/api/usuario')
		.then((response) => response.json())
		.then((usuario) => {
			console.log(usuario);
			return usuario;
		})
		.catch((error) => {
			console.error(error);
		});
}

// ✅ Con async/await (más legible)
async function obtenerDatosAsync() {
	try {
		const response = await fetch('/api/usuario');
		const usuario = await response.json();
		console.log(usuario);
		return usuario;
	} catch (error) {
		console.error(error);
	}
}
```

### Palabra clave `async`

- Una función `async` **siempre retorna una Promise**
- Si retornas un valor, se envuelve automáticamente en `Promise.resolve()`
- Si lanzas un error, se envuelve en `Promise.reject()`

```javascript
// Función async
async function saludar() {
	return 'Hola';
}

// Equivalente a:
function saludar() {
	return Promise.resolve('Hola');
}

// Uso
saludar().then(console.log); // 'Hola'

// Async con valor directo
async function obtenerNumero() {
	return 42;
}

obtenerNumero().then((num) => console.log(num)); // 42

// Async con error
async function lanzarError() {
	throw new Error('Algo salió mal');
}

lanzarError().catch((error) => console.error(error.message));
// 'Algo salió mal'
```

### Palabra clave `await`

- **await** pausa la ejecución de la función async hasta que la Promise se resuelva
- Solo puede usarse dentro de funciones async
- Retorna el valor resuelto de la Promise

```javascript
async function ejemplo() {
	console.log('1. Inicio');

	const resultado = await Promise.resolve('2. Resuelto');
	console.log(resultado);

	console.log('3. Fin');
}

ejemplo();

/*
Output:
1. Inicio
2. Resuelto
3. Fin
*/
```

### Ejemplo completo: async/await

```javascript
// Simular API calls
function obtenerUsuario(id) {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve({ id, nombre: 'Ana', edad: 25 });
		}, 1000);
	});
}

function obtenerPosts(userId) {
	return new Promise((resolve) => {
		setTimeout(() => {
			resolve([
				{ id: 1, titulo: 'Mi primer post' },
				{ id: 2, titulo: 'Segundo post' },
			]);
		}, 1000);
	});
}

// ✅ Versión con async/await
async function mostrarDatosUsuario(userId) {
	try {
		console.log('Obteniendo usuario...');
		const usuario = await obtenerUsuario(userId);
		console.log('Usuario:', usuario);

		console.log('Obteniendo posts...');
		const posts = await obtenerPosts(usuario.id);
		console.log('Posts:', posts);

		return { usuario, posts };
	} catch (error) {
		console.error('Error:', error);
		throw error; // Re-lanzar para que el llamador pueda manejarlo
	}
}

// Uso
mostrarDatosUsuario(1)
	.then((datos) => {
		console.log('Datos completos:', datos);
	})
	.catch((error) => {
		console.error('Error final:', error);
	});

/*
Output (después de 2 segundos):
Obteniendo usuario...
Usuario: { id: 1, nombre: 'Ana', edad: 25 }
Obteniendo posts...
Posts: [{ id: 1, titulo: 'Mi primer post' }, ...]
Datos completos: { usuario: {...}, posts: [...] }
*/
```

### await con expresiones

```javascript
async function ejemplos() {
	// await con Promise.resolve
	const valor1 = await Promise.resolve(42);
	console.log(valor1); // 42

	// await con función que retorna Promise
	const valor2 = await obtenerDatos();

	// await con múltiples pasos
	const datos = await fetch('/api/datos').then((r) => r.json());

	// await en expresiones
	const resultado = (await obtenerNumero()) * 2;

	// await en condicionales
	if (await verificarPermiso()) {
		console.log('Permiso concedido');
	}
}
```

### Top-level await (ES2022)

En módulos ES6, puedes usar `await` en el nivel superior (sin función async).

```javascript
// archivo.mjs (módulo ES6)

// ✅ Top-level await
const response = await fetch('/api/config');
const config = await response.json();

console.log(config);

export default config;
```

---

## Manejo de Errores

### try/catch con async/await

```javascript
async function obtenerDatos() {
	try {
		const response = await fetch('/api/datos');

		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}

		const datos = await response.json();
		return datos;
	} catch (error) {
		console.error('Error capturado:', error.message);

		// Opciones de manejo:
		// 1. Re-lanzar el error
		// throw error;

		// 2. Retornar valor por defecto
		return { error: true, mensaje: error.message };

		// 3. Registrar y continuar
		// return null;
	}
}
```

### try/catch anidados

```javascript
async function operacionCompleja() {
	try {
		const usuario = await obtenerUsuario(1);

		try {
			const posts = await obtenerPosts(usuario.id);
			console.log('Posts:', posts);
		} catch (error) {
			console.error('Error obteniendo posts:', error);
			// Continuar con datos parciales
		}

		return usuario;
	} catch (error) {
		console.error('Error crítico obteniendo usuario:', error);
		throw error;
	}
}
```

### finally con async/await

```javascript
async function operacionConLimpieza() {
	let recurso = null;

	try {
		recurso = await abrirRecurso();
		await procesarRecurso(recurso);
	} catch (error) {
		console.error('Error:', error);
	} finally {
		// Siempre ejecuta, con éxito o error
		if (recurso) {
			await cerrarRecurso(recurso);
		}
		console.log('Limpieza completada');
	}
}
```

### Errores múltiples

```javascript
async function validarFormulario(datos) {
	const errores = [];

	try {
		await validarEmail(datos.email);
	} catch (error) {
		errores.push({ campo: 'email', error: error.message });
	}

	try {
		await validarPassword(datos.password);
	} catch (error) {
		errores.push({ campo: 'password', error: error.message });
	}

	if (errores.length > 0) {
		throw new Error(
			'Errores de validación: ' + JSON.stringify(errores),
		);
	}

	return true;
}
```

---

## Ejecución en Paralelo

### Promise.all()

Ejecuta múltiples promesas **en paralelo** y espera a que **todas** se completen.

```javascript
// Operaciones independientes en paralelo
async function obtenerTodoEnParalelo() {
	try {
		const [usuarios, posts, comentarios] = await Promise.all([
			fetch('/api/usuarios').then((r) => r.json()),
			fetch('/api/posts').then((r) => r.json()),
			fetch('/api/comentarios').then((r) => r.json()),
		]);

		console.log('Usuarios:', usuarios);
		console.log('Posts:', posts);
		console.log('Comentarios:', comentarios);

		return { usuarios, posts, comentarios };
	} catch (error) {
		// Si UNA falla, Promise.all falla
		console.error('Error en alguna promesa:', error);
	}
}

// Las 3 llamadas se hacen simultáneamente
// Tiempo total: ~1 segundo (no 3 segundos)
```

### Comparación: Secuencial vs Paralelo

```javascript
// ❌ Secuencial (lento)
async function obtenerSecuencial() {
	const inicio = Date.now();

	const usuarios = await fetch('/api/usuarios').then((r) => r.json()); // 1s
	const posts = await fetch('/api/posts').then((r) => r.json()); // 1s
	const comentarios = await fetch('/api/comentarios').then((r) =>
		r.json(),
	); // 1s

	const tiempo = Date.now() - inicio;
	console.log(`Tiempo: ${tiempo}ms`); // ~3000ms

	return { usuarios, posts, comentarios };
}

// ✅ Paralelo (rápido)
async function obtenerParalelo() {
	const inicio = Date.now();

	const [usuarios, posts, comentarios] = await Promise.all([
		fetch('/api/usuarios').then((r) => r.json()),
		fetch('/api/posts').then((r) => r.json()),
		fetch('/api/comentarios').then((r) => r.json()),
	]);

	const tiempo = Date.now() - inicio;
	console.log(`Tiempo: ${tiempo}ms`); // ~1000ms

	return { usuarios, posts, comentarios };
}
```

### Ejecución paralela con map()

```javascript
// Procesar array de IDs en paralelo
async function obtenerMultiplesUsuarios(ids) {
	const promesas = ids.map((id) => obtenerUsuario(id));

	try {
		const usuarios = await Promise.all(promesas);
		return usuarios;
	} catch (error) {
		console.error('Error obteniendo usuarios:', error);
	}
}

// Uso
const usuarios = await obtenerMultiplesUsuarios([1, 2, 3, 4, 5]);
console.log(usuarios);
```

### Ejecución paralela limitada (throttling)

```javascript
// Procesar en grupos para no sobrecargar
async function procesarEnGrupos(items, batchSize = 3) {
	const resultados = [];

	for (let i = 0; i < items.length; i += batchSize) {
		const grupo = items.slice(i, i + batchSize);
		const resultadosGrupo = await Promise.all(
			grupo.map((item) => procesarItem(item)),
		);
		resultados.push(...resultadosGrupo);
	}

	return resultados;
}

// Uso
const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const resultados = await procesarEnGrupos(items, 3);
// Procesa: [1,2,3], espera, [4,5,6], espera, [7,8,9], espera, [10]
```

---

## Ejecución Secuencial

### For loop con await

```javascript
// Procesar items uno por uno (secuencialmente)
async function procesarSecuencialmente(items) {
	const resultados = [];

	for (const item of items) {
		const resultado = await procesarItem(item);
		resultados.push(resultado);
		console.log(`Procesado: ${item}`);
	}

	return resultados;
}

// Cada item espera a que el anterior termine
const items = [1, 2, 3, 4, 5];
const resultados = await procesarSecuencialmente(items);
```

### reduce() para encadenar promesas

```javascript
// Encadenar operaciones secuencialmente
async function encadenarOperaciones(operaciones) {
	return operaciones.reduce(
		async (promesaAnterior, operacionActual) => {
			const resultadoAnterior = await promesaAnterior;
			const resultadoActual = await operacionActual(
				resultadoAnterior,
			);
			return resultadoActual;
		},
		Promise.resolve(valorInicial),
	);
}

// Ejemplo: Pipeline de transformaciones
async function pipeline(valor) {
	const transformaciones = [
		async (v) => v * 2,
		async (v) => v + 10,
		async (v) => v / 2,
		async (v) => Math.round(v),
	];

	return transformaciones.reduce(
		async (acc, fn) => fn(await acc),
		Promise.resolve(valor),
	);
}

const resultado = await pipeline(5);
console.log(resultado); // ((5 * 2) + 10) / 2 = 10
```

---

## Promise.all, Promise.race, Promise.allSettled

### Promise.all()

Espera a que **todas** las promesas se resuelvan. Si **una falla**, toda la operación falla.

```javascript
const promesa1 = Promise.resolve(1);
const promesa2 = Promise.resolve(2);
const promesa3 = Promise.resolve(3);

Promise.all([promesa1, promesa2, promesa3]).then((resultados) => {
	console.log(resultados); // [1, 2, 3]
});

// Con una que falla
const promesa4 = Promise.reject('Error');

Promise.all([promesa1, promesa2, promesa4])
	.then((resultados) => {
		console.log('No se ejecuta');
	})
	.catch((error) => {
		console.error('Error:', error); // 'Error'
	});
```

### Promise.race()

Retorna la **primera** promesa que se resuelva (o rechace).

```javascript
const lenta = new Promise((resolve) =>
	setTimeout(() => resolve('Lenta'), 3000),
);

const rapida = new Promise((resolve) =>
	setTimeout(() => resolve('Rápida'), 1000),
);

Promise.race([lenta, rapida]).then((ganadora) => {
	console.log(ganadora); // 'Rápida' (después de 1s)
});

// Uso común: timeout
function conTimeout(promesa, ms) {
	const timeout = new Promise((_, reject) =>
		setTimeout(() => reject(new Error('Timeout')), ms),
	);

	return Promise.race([promesa, timeout]);
}

// Uso
try {
	const datos = await conTimeout(fetch('/api/lenta'), 5000);
	console.log(datos);
} catch (error) {
	console.error('La operación tardó más de 5 segundos');
}
```

### Promise.allSettled()

Espera a que **todas** las promesas se completen (resueltas o rechazadas).

```javascript
const promesas = [
	Promise.resolve(1),
	Promise.reject('Error'),
	Promise.resolve(3),
	Promise.reject('Otro error'),
];

Promise.allSettled(promesas).then((resultados) => {
	console.log(resultados);
	/*
		[
			{ status: 'fulfilled', value: 1 },
			{ status: 'rejected', reason: 'Error' },
			{ status: 'fulfilled', value: 3 },
			{ status: 'rejected', reason: 'Otro error' }
		]
		*/

	resultados.forEach((resultado, index) => {
		if (resultado.status === 'fulfilled') {
			console.log(`Promesa ${index} exitosa:`, resultado.value);
		} else {
			console.error(`Promesa ${index} falló:`, resultado.reason);
		}
	});
});
```

### Promise.any() (ES2021)

Retorna la **primera promesa que se resuelva exitosamente**. Ignora rechazos.

```javascript
const promesas = [
	Promise.reject('Error 1'),
	Promise.resolve('Éxito'),
	Promise.reject('Error 2'),
];

Promise.any(promesas)
	.then((resultado) => {
		console.log(resultado); // 'Éxito'
	})
	.catch((error) => {
		// Solo si TODAS fallan
		console.error('Todas las promesas fallaron:', error);
	});

// Uso común: Múltiples fuentes de datos
async function obtenerDeDiversasFuentes() {
	const fuentes = [
		fetch('https://api1.com/datos'),
		fetch('https://api2.com/datos'),
		fetch('https://api3.com/datos'),
	];

	try {
		const respuesta = await Promise.any(fuentes);
		const datos = await respuesta.json();
		return datos;
	} catch {
		throw new Error('Todas las APIs fallaron');
	}
}
```

### Comparación de métodos

| Método                 | Retorna cuando      | Falla cuando             |
| ---------------------- | ------------------- | ------------------------ |
| `Promise.all()`        | Todas resuelven     | Una falla                |
| `Promise.race()`       | Primera se completa | Primera falla            |
| `Promise.allSettled()` | Todas se completan  | Nunca (siempre resuelve) |
| `Promise.any()`        | Primera resuelve    | Todas fallan             |

---

## Fetch API

### fetch() básico

```javascript
// GET request
async function obtenerDatos() {
	try {
		const response = await fetch('https://api.example.com/datos');

		// Verificar si la respuesta es exitosa
		if (!response.ok) {
			throw new Error(`HTTP error! status: ${response.status}`);
		}

		const datos = await response.json();
		return datos;
	} catch (error) {
		console.error('Error:', error);
		throw error;
	}
}
```

### fetch() con opciones

```javascript
// POST request
async function crearUsuario(usuario) {
	const response = await fetch('https://api.example.com/usuarios', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Authorization: 'Bearer token123',
		},
		body: JSON.stringify(usuario),
	});

	if (!response.ok) {
		throw new Error(`Error: ${response.status}`);
	}

	return await response.json();
}

// Uso
const nuevoUsuario = await crearUsuario({
	nombre: 'Juan',
	email: 'juan@example.com',
});
```

### Métodos HTTP con fetch

```javascript
// GET
const obtener = () => fetch('/api/usuarios');

// POST
const crear = (datos) =>
	fetch('/api/usuarios', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(datos),
	});

// PUT (actualizar completo)
const actualizar = (id, datos) =>
	fetch(`/api/usuarios/${id}`, {
		method: 'PUT',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(datos),
	});

// PATCH (actualizar parcial)
const actualizarParcial = (id, datos) =>
	fetch(`/api/usuarios/${id}`, {
		method: 'PATCH',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(datos),
	});

// DELETE
const eliminar = (id) =>
	fetch(`/api/usuarios/${id}`, {
		method: 'DELETE',
	});
```

### Manejo de diferentes tipos de respuesta

```javascript
async function obtenerDatos(url) {
	const response = await fetch(url);

	if (!response.ok) {
		throw new Error(`HTTP error! status: ${response.status}`);
	}

	const contentType = response.headers.get('content-type');

	if (contentType.includes('application/json')) {
		return await response.json();
	} else if (contentType.includes('text/html')) {
		return await response.text();
	} else if (contentType.includes('image')) {
		return await response.blob();
	} else {
		return await response.arrayBuffer();
	}
}
```

### Timeout con fetch

```javascript
// fetch no tiene timeout nativo
function fetchConTimeout(url, opciones = {}, timeout = 5000) {
	return Promise.race([
		fetch(url, opciones),
		new Promise((_, reject) =>
			setTimeout(() => reject(new Error('Timeout')), timeout),
		),
	]);
}

// Uso
try {
	const response = await fetchConTimeout('/api/lenta', {}, 3000);
	const datos = await response.json();
} catch (error) {
	console.error('Error o timeout:', error);
}
```

### Retry con fetch

```javascript
async function fetchConReintentos(url, opciones = {}, intentos = 3) {
	for (let i = 0; i < intentos; i++) {
		try {
			const response = await fetch(url, opciones);
			if (response.ok) {
				return response;
			}
			throw new Error(`HTTP error! status: ${response.status}`);
		} catch (error) {
			if (i === intentos - 1) throw error;
			console.log(`Intento ${i + 1} falló, reintentando...`);
			await new Promise((resolve) =>
				setTimeout(resolve, 1000 * (i + 1)),
			);
		}
	}
}
```

---

## Timers (setTimeout, setInterval)

### setTimeout()

Ejecuta una función **una vez** después de un delay.

```javascript
// Sintaxis básica
setTimeout(() => {
	console.log('Ejecutado después de 2 segundos');
}, 2000);

// Con parámetros
function saludar(nombre, edad) {
	console.log(`Hola ${nombre}, tienes ${edad} años`);
}

setTimeout(saludar, 1000, 'Juan', 25);
// Después de 1s: "Hola Juan, tienes 25 años"

// Cancelar timeout
const timeoutId = setTimeout(() => {
	console.log('No se ejecutará');
}, 5000);

clearTimeout(timeoutId); // Cancela antes de que se ejecute
```

### setTimeout con Promises

```javascript
// Crear una función de delay
function delay(ms) {
	return new Promise((resolve) => setTimeout(resolve, ms));
}

// Uso con async/await
async function ejemplo() {
	console.log('Inicio');
	await delay(2000);
	console.log('Después de 2 segundos');
	await delay(1000);
	console.log('Después de 3 segundos total');
}

ejemplo();
```

### setInterval()

Ejecuta una función **repetidamente** en intervalos regulares.

```javascript
// Ejecutar cada segundo
const intervalId = setInterval(() => {
	console.log('Tick cada segundo');
}, 1000);

// Detener después de 5 segundos
setTimeout(() => {
	clearInterval(intervalId);
	console.log('Intervalo detenido');
}, 5000);
```

### Contador con setInterval

```javascript
function iniciarContador() {
	let contador = 0;

	const intervalId = setInterval(() => {
		contador++;
		console.log(`Contador: ${contador}`);

		if (contador >= 10) {
			clearInterval(intervalId);
			console.log('Contador terminado');
		}
	}, 1000);

	return intervalId;
}

const id = iniciarContador();
// Opcional: detener antes de tiempo
// clearInterval(id);
```

### Reloj con setInterval

```javascript
function mostrarReloj() {
	function actualizarHora() {
		const ahora = new Date();
		const hora = ahora.toLocaleTimeString();
		console.log(hora);
	}

	// Mostrar inmediatamente
	actualizarHora();

	// Actualizar cada segundo
	const intervalId = setInterval(actualizarHora, 1000);

	return intervalId;
}

const reloj = mostrarReloj();
// Para detener: clearInterval(reloj);
```

### ⚠️ Problema: setInterval no espera a que termine la función

```javascript
// ❌ Problema: si la función tarda más que el intervalo
setInterval(async () => {
	await operacionLenta(); // Tarda 3 segundos
}, 1000); // Intervalo de 1 segundo

// Solución: setTimeout recursivo
async function ejecutarConIntervalo() {
	await operacionLenta();
	setTimeout(ejecutarConIntervalo, 1000);
}

ejecutarConIntervalo();
```

### requestAnimationFrame (para animaciones)

```javascript
// Mejor que setInterval para animaciones (60 FPS)
function animar() {
	// Lógica de animación
	console.log('Frame');

	requestAnimationFrame(animar);
}

animar();

// Detener
let animacionId;
function animarConControl() {
	console.log('Frame');
	animacionId = requestAnimationFrame(animarConControl);
}

animarConControl();
// Para detener:
cancelAnimationFrame(animacionId);
```

---

## Patrones Avanzados

### 1. Debounce (Rebote)

Ejecuta una función solo después de que haya pasado cierto tiempo sin que se llame nuevamente.

```javascript
function debounce(func, delay) {
	let timeoutId;

	return function (...args) {
		clearTimeout(timeoutId);

		timeoutId = setTimeout(() => {
			func.apply(this, args);
		}, delay);
	};
}

// Uso: búsqueda mientras escribes
const buscar = debounce((query) => {
	console.log('Buscando:', query);
	// fetch(`/api/buscar?q=${query}`)
}, 500);

// Simular escritura
buscar('h'); // No ejecuta
buscar('ho'); // No ejecuta
buscar('hol'); // No ejecuta
buscar('hola'); // Ejecuta después de 500ms
```

### 2. Throttle (Regulación)

Ejecuta una función como máximo una vez cada cierto tiempo.

```javascript
function throttle(func, delay) {
	let ultimaEjecucion = 0;

	return function (...args) {
		const ahora = Date.now();

		if (ahora - ultimaEjecucion >= delay) {
			func.apply(this, args);
			ultimaEjecucion = ahora;
		}
	};
}

// Uso: scroll events
const manejarScroll = throttle(() => {
	console.log('Scroll position:', window.scrollY);
}, 1000);

window.addEventListener('scroll', manejarScroll);
// Se ejecuta máximo 1 vez por segundo, sin importar cuánto hagas scroll
```

### 3. Retry con backoff exponencial

```javascript
async function retryConBackoff(
	fn,
	maxIntentos = 3,
	delayInicial = 1000,
) {
	for (let i = 0; i < maxIntentos; i++) {
		try {
			return await fn();
		} catch (error) {
			if (i === maxIntentos - 1) throw error;

			const delay = delayInicial * Math.pow(2, i);
			console.log(
				`Intento ${i + 1} falló, reintentando en ${delay}ms`,
			);
			await new Promise((resolve) => setTimeout(resolve, delay));
		}
	}
}

// Uso
const datos = await retryConBackoff(
	() => fetch('/api/inestable').then((r) => r.json()),
	5,
	1000,
);
// Intentos con delays: 1s, 2s, 4s, 8s, 16s
```

### 4. Queue (Cola de tareas)

```javascript
class TaskQueue {
	constructor(concurrencia = 1) {
		this.concurrencia = concurrencia;
		this.enEjecucion = 0;
		this.cola = [];
	}

	async agregar(tarea) {
		return new Promise((resolve, reject) => {
			this.cola.push({ tarea, resolve, reject });
			this.ejecutarSiguiente();
		});
	}

	async ejecutarSiguiente() {
		if (
			this.enEjecucion >= this.concurrencia ||
			this.cola.length === 0
		) {
			return;
		}

		const { tarea, resolve, reject } = this.cola.shift();
		this.enEjecucion++;

		try {
			const resultado = await tarea();
			resolve(resultado);
		} catch (error) {
			reject(error);
		} finally {
			this.enEjecucion--;
			this.ejecutarSiguiente();
		}
	}
}

// Uso
const queue = new TaskQueue(2); // Máximo 2 tareas simultáneas

const tareas = [1, 2, 3, 4, 5].map(
	(n) => () =>
		delay(1000).then(() => console.log(`Tarea ${n} completada`)),
);

tareas.forEach((tarea) => queue.agregar(tarea));
```

### 5. Memoización asíncrona

```javascript
function memoizeAsync(fn) {
	const cache = new Map();

	return async function (...args) {
		const key = JSON.stringify(args);

		if (cache.has(key)) {
			console.log('Retornando desde caché');
			return cache.get(key);
		}

		const resultado = await fn(...args);
		cache.set(key, resultado);
		return resultado;
	};
}

// Uso
const obtenerUsuario = memoizeAsync(async (id) => {
	console.log('Llamando a la API...');
	const response = await fetch(`/api/usuarios/${id}`);
	return response.json();
});

await obtenerUsuario(1); // Llamada a la API
await obtenerUsuario(1); // Desde caché
await obtenerUsuario(2); // Llamada a la API
```

### 6. Circuit Breaker

```javascript
class CircuitBreaker {
	constructor(fn, umbralFallas = 5, timeout = 60000) {
		this.fn = fn;
		this.umbralFallas = umbralFallas;
		this.timeout = timeout;
		this.fallas = 0;
		this.estado = 'CERRADO'; // CERRADO, ABIERTO, SEMI_ABIERTO
		this.proximoIntento = Date.now();
	}

	async ejecutar(...args) {
		if (this.estado === 'ABIERTO') {
			if (Date.now() < this.proximoIntento) {
				throw new Error('Circuit breaker está ABIERTO');
			}
			this.estado = 'SEMI_ABIERTO';
		}

		try {
			const resultado = await this.fn(...args);
			this.onExito();
			return resultado;
		} catch (error) {
			this.onFalla();
			throw error;
		}
	}

	onExito() {
		this.fallas = 0;
		this.estado = 'CERRADO';
	}

	onFalla() {
		this.fallas++;
		if (this.fallas >= this.umbralFallas) {
			this.estado = 'ABIERTO';
			this.proximoIntento = Date.now() + this.timeout;
			console.log(
				`Circuit breaker ABIERTO hasta ${new Date(
					this.proximoIntento,
				)}`,
			);
		}
	}
}

// Uso
const apiConCircuitBreaker = new CircuitBreaker(
	(id) => fetch(`/api/usuarios/${id}`).then((r) => r.json()),
	3,
	10000,
);

// Después de 3 fallas, el circuit breaker se abre por 10 segundos
```

---

## Best Practices

### ✅ DO

1. **Usar async/await en lugar de .then() cuando sea posible**

```javascript
// ✅ Bueno
async function obtenerDatos() {
	const datos = await fetch('/api/datos').then((r) => r.json());
	return datos;
}

// ❌ Evitar
function obtenerDatos() {
	return fetch('/api/datos')
		.then((r) => r.json())
		.then((datos) => datos);
}
```

2. **Siempre manejar errores**

```javascript
// ✅ Bueno
async function obtenerDatos() {
	try {
		const datos = await fetch('/api/datos').then((r) => r.json());
		return datos;
	} catch (error) {
		console.error('Error:', error);
		throw error;
	}
}
```

3. **Usar Promise.all() para operaciones paralelas**

```javascript
// ✅ Bueno (paralelo)
const [usuarios, posts] = await Promise.all([
	obtenerUsuarios(),
	obtenerPosts(),
]);

// ❌ Malo (secuencial)
const usuarios = await obtenerUsuarios();
const posts = await obtenerPosts();
```

4. **Validar respuestas de fetch**

```javascript
// ✅ Bueno
const response = await fetch('/api/datos');
if (!response.ok) {
	throw new Error(`HTTP error! status: ${response.status}`);
}
const datos = await response.json();
```

5. **Usar Promise.allSettled() cuando necesites todos los resultados**

```javascript
// ✅ Bueno
const resultados = await Promise.allSettled([
	fetch('/api/1'),
	fetch('/api/2'),
	fetch('/api/3'),
]);

resultados.forEach((resultado, i) => {
	if (resultado.status === 'fulfilled') {
		console.log(`API ${i} exitosa:`, resultado.value);
	} else {
		console.error(`API ${i} falló:`, resultado.reason);
	}
});
```

6. **Evitar crear promesas innecesarias**

```javascript
// ✅ Bueno
async function obtenerDatos() {
	return await fetch('/api/datos').then((r) => r.json());
}

// ❌ Innecesario
async function obtenerDatos() {
	return new Promise(async (resolve) => {
		const datos = await fetch('/api/datos').then((r) => r.json());
		resolve(datos);
	});
}
```

### ❌ DON'T

1. **No olvides await**

```javascript
// ❌ Mal - olvida await
async function obtenerDatos() {
	const datos = fetch('/api/datos'); // Retorna Promise, no datos
	console.log(datos); // Promise { <pending> }
}

// ✅ Bueno
async function obtenerDatos() {
	const datos = await fetch('/api/datos').then((r) => r.json());
	console.log(datos); // Datos reales
}
```

2. **No uses async sin await o retorno de Promise**

```javascript
// ❌ Innecesario
async function sumar(a, b) {
	return a + b;
}

// ✅ Bueno
function sumar(a, b) {
	return a + b;
}
```

3. **No mezcles callbacks con Promises sin necesidad**

```javascript
// ❌ Mal
async function ejemplo() {
	fetch('/api/datos').then((response) => {
		response.json().then((datos) => {
			console.log(datos);
		});
	});
}

// ✅ Bueno
async function ejemplo() {
	const response = await fetch('/api/datos');
	const datos = await response.json();
	console.log(datos);
}
```

4. **No ignores errores**

```javascript
// ❌ Muy mal
async function obtenerDatos() {
	await fetch('/api/datos'); // Error no manejado
}

// ✅ Bueno
async function obtenerDatos() {
	try {
		await fetch('/api/datos');
	} catch (error) {
		console.error('Error:', error);
	}
}
```

5. **No uses await en loops cuando puedas paralelizar**

```javascript
// ❌ Malo - secuencial
async function obtenerTodos(ids) {
	const resultados = [];
	for (const id of ids) {
		const datos = await obtenerDatos(id); // Espera uno por uno
		resultados.push(datos);
	}
	return resultados;
}

// ✅ Bueno - paralelo
async function obtenerTodos(ids) {
	return await Promise.all(ids.map((id) => obtenerDatos(id)));
}
```

### Tabla de referencia rápida

| Situación                                    | Usar                            |
| -------------------------------------------- | ------------------------------- |
| Operaciones independientes                   | `Promise.all()`                 |
| Primera que termine                          | `Promise.race()`                |
| Necesitas todos los resultados (con errores) | `Promise.allSettled()`          |
| Primera que tenga éxito                      | `Promise.any()`                 |
| Operaciones secuenciales                     | `await` en loop                 |
| Timeout                                      | `Promise.race()` con timeout    |
| Reintentos                                   | Loop con try/catch              |
| Debounce                                     | `setTimeout` con `clearTimeout` |
| Throttle                                     | Timestamp comparison            |

---

## 🎯 Resumen

### Conceptos clave dominados:

✅ **Event Loop**: Cómo JavaScript maneja asincronía  
✅ **Callbacks**: Funciones que se ejecutan después  
✅ **Promises**: Objetos que representan operaciones asíncronas  
✅ **async/await**: Sintaxis moderna para trabajar con Promises  
✅ **Manejo de errores**: try/catch, .catch(), .finally()  
✅ **Ejecución paralela**: Promise.all(), Promise.race()  
✅ **Ejecución secuencial**: await en loops  
✅ **Fetch API**: Llamadas HTTP  
✅ **Timers**: setTimeout, setInterval  
✅ **Patrones avanzados**: Debounce, throttle, retry, queues

### Siguiente paso:

- Practica con los ejercicios
- Implementa el proyecto
- Continúa con: **DOM y Browser APIs**

---

**Recursos adicionales:**

- MDN: [Asynchronous JavaScript](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous)
- JavaScript.info: [Promises, async/await](https://javascript.info/async)
- Video: [What the heck is the event loop anyway?](https://www.youtube.com/watch?v=8aGhZQkoFbQ)
