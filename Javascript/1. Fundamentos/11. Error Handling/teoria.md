# 🔴 Error Handling en JavaScript

## 📋 Índice

1. [Introducción a los Errores](#introducción)
2. [Tipos de Errores](#tipos-de-errores)
3. [try...catch](#try-catch)
4. [throw - Lanzar Errores](#throw)
5. [finally](#finally)
6. [Errores Personalizados](#errores-personalizados)
7. [Propagación de Errores](#propagación)
8. [Error Handling con Promises](#promises)
9. [async/await Error Handling](#async-await)
10. [Mejores Prácticas](#mejores-prácticas)

---

## 1. Introducción a los Errores

### ¿Qué son los errores?

Los **errores** son situaciones excepcionales que interrumpen el flujo normal del programa.

```javascript
// Ejemplo de error común
console.log(variableNoExiste); // ReferenceError: variableNoExiste is not defined

// El código posterior NO se ejecuta
console.log('Este mensaje no se verá');
```

### ¿Por qué manejar errores?

1. **Prevenir crashes** - El programa sigue funcionando
2. **Mejor experiencia de usuario** - Mensajes claros en lugar de errores técnicos
3. **Debugging más fácil** - Información útil sobre qué falló
4. **Código robusto** - Anticipa problemas y los maneja

---

## 2. Tipos de Errores

JavaScript tiene varios tipos de errores incorporados:

### Error (Genérico)

```javascript
// Error base - todos los otros heredan de este
const error = new Error('Algo salió mal');
console.log(error.message); // "Algo salió mal"
console.log(error.name); // "Error"
```

### SyntaxError

Error de sintaxis en el código.

```javascript
// Estos errores ocurren al parsear el código
// eval('const x = ;'); // SyntaxError: Unexpected token ';'

// JSON inválido
try {
	JSON.parse('{ nombre: "Ana" }'); // Falta comillas en nombre
} catch (error) {
	console.log(error.name); // SyntaxError
}
```

### ReferenceError

Intento de acceder a variable no declarada.

```javascript
try {
	console.log(variableNoDeclarada);
} catch (error) {
	console.log(error.name); // ReferenceError
	console.log(error.message); // variableNoDeclarada is not defined
}
```

### TypeError

Operación sobre tipo incorrecto.

```javascript
try {
	const numero = 42;
	numero.toUpperCase(); // Los números no tienen este método
} catch (error) {
	console.log(error.name); // TypeError
	console.log(error.message); // numero.toUpperCase is not a function
}

try {
	null.propiedad; // No se puede acceder a propiedades de null
} catch (error) {
	console.log(error.name); // TypeError
}
```

### RangeError

Valor fuera del rango permitido.

```javascript
try {
	const array = new Array(-1); // Tamaño negativo no válido
} catch (error) {
	console.log(error.name); // RangeError
	console.log(error.message); // Invalid array length
}

try {
	const numero = 1.23;
	numero.toFixed(101); // Máximo 100 decimales
} catch (error) {
	console.log(error.name); // RangeError
}
```

### URIError

Error en funciones de codificación URI.

```javascript
try {
	decodeURIComponent('%'); // % incompleto
} catch (error) {
	console.log(error.name); // URIError
	console.log(error.message); // URI malformed
}
```

---

## 3. try...catch

### Sintaxis Básica

```javascript
try {
	// Código que puede fallar
	const resultado = operacionRiesgosa();
	console.log(resultado);
} catch (error) {
	// Manejo del error
	console.error('Ocurrió un error:', error.message);
}
```

### Ejemplo Práctico: Parsear JSON

```javascript
function parsearJSON(texto) {
	try {
		const datos = JSON.parse(texto);
		console.log('JSON parseado correctamente:', datos);
		return datos;
	} catch (error) {
		console.error('Error al parsear JSON:', error.message);
		return null;
	}
}

parsearJSON('{"nombre": "Ana"}'); // ✅ Funciona
parsearJSON('{ nombre: "Ana" }'); // ❌ Error manejado
parsearJSON('texto no válido'); // ❌ Error manejado
```

### Capturar Información del Error

```javascript
try {
	const usuario = null;
	usuario.nombre; // TypeError
} catch (error) {
	console.log('Nombre del error:', error.name);
	console.log('Mensaje:', error.message);
	console.log('Stack trace:', error.stack);
}
```

### try...catch NO Captura Errores de Sintaxis

```javascript
try {
	// Esto NO se puede capturar porque es error de sintaxis
	// const x = ; // SyntaxError - el código ni siquiera se ejecuta
} catch (error) {
	console.log('No llegará aquí');
}
```

### try...catch es Síncrono

```javascript
// ❌ NO funciona con código asíncrono
try {
	setTimeout(() => {
		throw new Error('Error asíncrono');
	}, 1000);
} catch (error) {
	console.log('No captura este error');
}

// ✅ Solución: try-catch dentro del callback
setTimeout(() => {
	try {
		throw new Error('Error asíncrono');
	} catch (error) {
		console.log('Ahora sí lo captura:', error.message);
	}
}, 1000);
```

---

## 4. throw - Lanzar Errores

### Lanzar Errores Personalizados

```javascript
function dividir(a, b) {
	if (b === 0) {
		throw new Error('No se puede dividir por cero');
	}
	return a / b;
}

try {
	console.log(dividir(10, 2)); // 5
	console.log(dividir(10, 0)); // Lanza error
} catch (error) {
	console.error('Error:', error.message);
}
```

### Lanzar Diferentes Tipos de Errores

```javascript
function procesarEdad(edad) {
	if (typeof edad !== 'number') {
		throw new TypeError('La edad debe ser un número');
	}

	if (edad < 0 || edad > 150) {
		throw new RangeError('Edad fuera del rango válido (0-150)');
	}

	return `Edad válida: ${edad}`;
}

try {
	console.log(procesarEdad(25)); // ✅
	console.log(procesarEdad('25')); // TypeError
	console.log(procesarEdad(200)); // RangeError
} catch (error) {
	console.error(`${error.name}: ${error.message}`);
}
```

### Lanzar Valores No-Error

```javascript
// Puedes lanzar cualquier valor (no recomendado)
try {
	throw 'Error simple';
	// throw 42;
	// throw { codigo: 404, mensaje: 'No encontrado' };
} catch (error) {
	console.log(error); // 'Error simple'
}

// Mejor práctica: siempre lanzar objetos Error
try {
	throw new Error('Error adecuado');
} catch (error) {
	console.log(error.message);
	console.log(error.stack); // Tiene stack trace
}
```

---

## 5. finally

El bloque `finally` se ejecuta **siempre**, haya error o no.

### Sintaxis

```javascript
try {
	console.log('Intentando operación...');
	// código que puede fallar
} catch (error) {
	console.log('Manejando error...');
} finally {
	console.log('Esto SIEMPRE se ejecuta');
}
```

### Uso Práctico: Limpieza de Recursos

```javascript
function leerArchivo(ruta) {
	let archivo = null;

	try {
		console.log('Abriendo archivo...');
		archivo = abrirArchivo(ruta); // Función simulada

		// Procesar archivo
		const contenido = archivo.leer();
		return contenido;
	} catch (error) {
		console.error('Error al leer archivo:', error.message);
		return null;
	} finally {
		// Siempre cerrar el archivo
		if (archivo) {
			console.log('Cerrando archivo...');
			archivo.cerrar();
		}
	}
}
```

### finally con return

```javascript
function ejemplo() {
	try {
		return 'try';
	} catch (error) {
		return 'catch';
	} finally {
		console.log('finally se ejecuta antes del return');
		// Si finally tiene return, sobrescribe el return de try/catch
		// return 'finally'; // NO recomendado
	}
}

console.log(ejemplo());
// Output:
// finally se ejecuta antes del return
// try
```

---

## 6. Errores Personalizados

### Crear Clases de Error Personalizadas

```javascript
class ValidacionError extends Error {
	constructor(mensaje) {
		super(mensaje);
		this.name = 'ValidacionError';
	}
}

class AutenticacionError extends Error {
	constructor(mensaje) {
		super(mensaje);
		this.name = 'AutenticacionError';
	}
}

class PermisoError extends Error {
	constructor(mensaje) {
		super(mensaje);
		this.name = 'PermisoError';
	}
}
```

### Usar Errores Personalizados

```javascript
function validarUsuario(usuario) {
	if (!usuario.nombre) {
		throw new ValidacionError('El nombre es obligatorio');
	}

	if (!usuario.email || !usuario.email.includes('@')) {
		throw new ValidacionError('Email inválido');
	}

	if (usuario.edad < 18) {
		throw new ValidacionError('Debe ser mayor de 18 años');
	}

	return true;
}

try {
	validarUsuario({ nombre: 'Ana' });
} catch (error) {
	if (error instanceof ValidacionError) {
		console.log('Error de validación:', error.message);
	} else {
		console.log('Error desconocido:', error);
	}
}
```

### Error con Información Adicional

```javascript
class APIError extends Error {
	constructor(mensaje, statusCode, endpoint) {
		super(mensaje);
		this.name = 'APIError';
		this.statusCode = statusCode;
		this.endpoint = endpoint;
		this.timestamp = new Date();
	}

	getDetails() {
		return {
			error: this.name,
			mensaje: this.message,
			codigo: this.statusCode,
			endpoint: this.endpoint,
			fecha: this.timestamp,
		};
	}
}

try {
	throw new APIError(
		'Usuario no encontrado',
		404,
		'/api/usuarios/999',
	);
} catch (error) {
	if (error instanceof APIError) {
		console.log(error.getDetails());
		/*
		{
			error: 'APIError',
			mensaje: 'Usuario no encontrado',
			codigo: 404,
			endpoint: '/api/usuarios/999',
			fecha: 2025-10-19T...
		}
		*/
	}
}
```

---

## 7. Propagación de Errores

### Re-lanzar Errores

```javascript
function operacionNivel1() {
	throw new Error('Error en nivel 1');
}

function operacionNivel2() {
	try {
		operacionNivel1();
	} catch (error) {
		console.log('Capturado en nivel 2');
		throw error; // Re-lanzar el error
	}
}

function operacionNivel3() {
	try {
		operacionNivel2();
	} catch (error) {
		console.log('Capturado en nivel 3:', error.message);
	}
}

operacionNivel3();
// Output:
// Capturado en nivel 2
// Capturado en nivel 3: Error en nivel 1
```

### Wrapping Errors (Envolver Errores)

```javascript
class ErrorBaseDatos extends Error {
	constructor(mensaje, errorOriginal) {
		super(mensaje);
		this.name = 'ErrorBaseDatos';
		this.errorOriginal = errorOriginal;
	}
}

function consultarBaseDatos(query) {
	try {
		// Simular error de base de datos
		throw new Error('Conexión perdida');
	} catch (error) {
		// Envolver error original con más contexto
		throw new ErrorBaseDatos(
			`Fallo al ejecutar query: ${query}`,
			error,
		);
	}
}

try {
	consultarBaseDatos('SELECT * FROM usuarios');
} catch (error) {
	console.log('Error:', error.message);
	console.log('Error original:', error.errorOriginal.message);
}
```

### Manejo Selectivo de Errores

```javascript
try {
	// Código que puede generar diferentes errores
	operacionCompleja();
} catch (error) {
	if (error instanceof ValidacionError) {
		console.log('Error de validación - mostrar al usuario');
		mostrarMensajeUsuario(error.message);
	} else if (error instanceof AutenticacionError) {
		console.log('Error de autenticación - redirigir a login');
		redirigirALogin();
	} else if (error instanceof PermisoError) {
		console.log('Error de permisos - mostrar página 403');
		mostrarPagina403();
	} else {
		console.error('Error desconocido - reportar a logs');
		reportarError(error);
		throw error; // Re-lanzar si no sabemos manejarlo
	}
}
```

---

## 8. Error Handling con Promises

### then/catch con Promises

```javascript
// Promise que puede fallar
function obtenerUsuario(id) {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (id > 0) {
				resolve({ id, nombre: 'Ana' });
			} else {
				reject(new Error('ID inválido'));
			}
		}, 1000);
	});
}

// Manejo con .catch()
obtenerUsuario(1)
	.then((usuario) => {
		console.log('Usuario:', usuario);
	})
	.catch((error) => {
		console.error('Error:', error.message);
	});

obtenerUsuario(-1)
	.then((usuario) => {
		console.log('Usuario:', usuario);
	})
	.catch((error) => {
		console.error('Error:', error.message); // ID inválido
	});
```

### Encadenar Errores en Promises

```javascript
obtenerUsuario(1)
	.then((usuario) => {
		console.log('Usuario obtenido:', usuario.nombre);
		return obtenerPedidos(usuario.id); // Siguiente operación
	})
	.then((pedidos) => {
		console.log('Pedidos:', pedidos);
		return procesarPedidos(pedidos);
	})
	.then((resultado) => {
		console.log('Procesado:', resultado);
	})
	.catch((error) => {
		// Captura errores de CUALQUIER paso
		console.error('Error en la cadena:', error.message);
	})
	.finally(() => {
		console.log('Operación finalizada');
	});
```

### Promise.allSettled() - Manejar Múltiples Promises

```javascript
const promesas = [
	fetch('/api/usuarios'),
	fetch('/api/productos'),
	fetch('/api/pedidos-invalido'), // Esta falla
];

// Promise.all() - falla si UNA falla
Promise.all(promesas)
	.then((resultados) => {
		console.log('Todas exitosas'); // No se ejecuta
	})
	.catch((error) => {
		console.log('Una falló:', error); // Se ejecuta
	});

// Promise.allSettled() - espera a todas
Promise.allSettled(promesas).then((resultados) => {
	resultados.forEach((resultado, index) => {
		if (resultado.status === 'fulfilled') {
			console.log(`Promesa ${index} exitosa:`, resultado.value);
		} else {
			console.log(`Promesa ${index} falló:`, resultado.reason);
		}
	});
});
```

---

## 9. async/await Error Handling

### try...catch con async/await

```javascript
async function obtenerDatosUsuario(id) {
	try {
		const usuario = await obtenerUsuario(id);
		console.log('Usuario:', usuario);

		const pedidos = await obtenerPedidos(usuario.id);
		console.log('Pedidos:', pedidos);

		return { usuario, pedidos };
	} catch (error) {
		console.error('Error al obtener datos:', error.message);
		return null;
	}
}

// Uso
obtenerDatosUsuario(1);
```

### Múltiples try...catch

```javascript
async function procesarCompleto(id) {
	let usuario;
	let pedidos;

	// Intentar obtener usuario
	try {
		usuario = await obtenerUsuario(id);
	} catch (error) {
		console.error('Error al obtener usuario:', error.message);
		return { exito: false, error: 'Usuario no encontrado' };
	}

	// Intentar obtener pedidos
	try {
		pedidos = await obtenerPedidos(usuario.id);
	} catch (error) {
		console.error('Error al obtener pedidos:', error.message);
		// Continuar sin pedidos
		pedidos = [];
	}

	return { exito: true, usuario, pedidos };
}
```

### Wrapper para async/await

```javascript
// Función helper para evitar try-catch repetitivos
async function manejar(promesa) {
	try {
		const datos = await promesa;
		return [null, datos]; // [error, resultado]
	} catch (error) {
		return [error, null];
	}
}

// Uso
async function obtenerDatos(id) {
	const [errorUsuario, usuario] = await manejar(obtenerUsuario(id));

	if (errorUsuario) {
		console.error('Error:', errorUsuario.message);
		return null;
	}

	const [errorPedidos, pedidos] = await manejar(
		obtenerPedidos(usuario.id),
	);

	if (errorPedidos) {
		console.log('Sin pedidos');
	}

	return { usuario, pedidos: pedidos || [] };
}
```

---

## 10. Mejores Prácticas

### ✅ DO - Buenas Prácticas

#### 1. Ser Específico con los Errores

```javascript
// ❌ Malo - error genérico
throw new Error('Error');

// ✅ Bueno - mensaje descriptivo
throw new Error(
	'No se pudo conectar a la base de datos: timeout después de 5s',
);
```

#### 2. Usar Tipos de Error Apropiados

```javascript
// ❌ Malo - siempre Error genérico
if (edad < 0) throw new Error('Edad inválida');

// ✅ Bueno - tipo específico
if (edad < 0) throw new RangeError('La edad no puede ser negativa');
if (typeof edad !== 'number')
	throw new TypeError('La edad debe ser un número');
```

#### 3. No Silenciar Errores

```javascript
// ❌ Malo - tragar errores
try {
	operacionRiesgosa();
} catch (error) {
	// No hacer nada - error silenciado
}

// ✅ Bueno - al menos loguear
try {
	operacionRiesgosa();
} catch (error) {
	console.error('Error en operación:', error);
	// O reportar a servicio de logs
}
```

#### 4. Validar Early, Fallar Fast

```javascript
// ✅ Validar al inicio
function procesarPedido(pedido) {
	// Validaciones primero
	if (!pedido) {
		throw new Error('Pedido es requerido');
	}
	if (!pedido.usuario) {
		throw new Error('Usuario es requerido');
	}
	if (pedido.items.length === 0) {
		throw new Error('El pedido debe tener items');
	}

	// Luego procesar
	return procesarItems(pedido.items);
}
```

#### 5. Proporcionar Contexto

```javascript
// ✅ Error con contexto útil
class ErrorProcesamiento extends Error {
	constructor(mensaje, datos) {
		super(mensaje);
		this.name = 'ErrorProcesamiento';
		this.datos = datos;
		this.fecha = new Date();
	}
}

function procesarArchivo(ruta, opciones) {
	try {
		// procesar...
	} catch (error) {
		throw new ErrorProcesamiento(
			`Fallo al procesar archivo: ${error.message}`,
			{ ruta, opciones, errorOriginal: error },
		);
	}
}
```

### ❌ DON'T - Malas Prácticas

#### 1. No Capturar Todo con try...catch Genérico

```javascript
// ❌ Malo - captura TODO
try {
	// Muchas operaciones diferentes
	operacion1();
	operacion2();
	operacion3();
} catch (error) {
	console.log('Algo falló'); // ¿Qué falló exactamente?
}

// ✅ Mejor - try-catch específicos
try {
	operacion1();
} catch (error) {
	console.log('Error en operación 1:', error);
}

try {
	operacion2();
} catch (error) {
	console.log('Error en operación 2:', error);
}
```

#### 2. No Lanzar Strings

```javascript
// ❌ Malo
throw 'Error';

// ✅ Bueno
throw new Error('Descripción del error');
```

#### 3. No Modificar Errores Nativos

```javascript
// ❌ Malo - modificar prototype de Error
Error.prototype.mostrar = function () {
	console.log(this.message);
};

// ✅ Bueno - crear clase propia
class MiError extends Error {
	mostrar() {
		console.log(this.message);
	}
}
```

---

## ✅ Resumen

### Conceptos Clave

1. **Tipos de Errores**: Error, SyntaxError, ReferenceError, TypeError, RangeError, URIError
2. **try...catch**: Capturar y manejar errores
3. **throw**: Lanzar errores personalizados
4. **finally**: Código que siempre se ejecuta
5. **Errores Personalizados**: Crear clases de error propias
6. **Propagación**: Re-lanzar y envolver errores
7. **Promises**: .catch() y .finally()
8. **async/await**: try...catch en funciones asíncronas
9. **Mejores Prácticas**: Mensajes claros, tipos apropiados, no silenciar

### Cuándo Usar Cada Técnica

| Situación                   | Técnica                      |
| --------------------------- | ---------------------------- |
| Operación síncrona riesgosa | `try...catch`                |
| Limpiar recursos            | `try...catch...finally`      |
| Validación de datos         | `throw` con error específico |
| Múltiples tipos de error    | `instanceof` en catch        |
| Promises                    | `.catch()`                   |
| async/await                 | `try...catch`                |
| Error con contexto extra    | Clase de error personalizada |

---

## 🎯 Siguiente Paso

Practica con los ejercicios en `ejercicios.js` y desarrolla el proyecto en `proyecto.js` para dominar el manejo de errores en JavaScript.
