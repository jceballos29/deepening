# 📦 Object Manipulation Avanzada en JavaScript

## 📑 Índice

1. [Object Methods Avanzados](#1-object-methods-avanzados)
2. [Property Descriptors](#2-property-descriptors)
3. [Object.defineProperty y defineProperties](#3-objectdefineproperty-y-defineproperties)
4. [Object.seal, freeze y preventExtensions](#4-objectseal-freeze-y-preventextensions)
5. [Prototipos Avanzados](#5-prototipos-avanzados)
6. [Proxy](#6-proxy)
7. [Reflect API](#7-reflect-api)
8. [Symbol](#8-symbol)
9. [WeakMap y WeakSet](#9-weakmap-y-weakset)
10. [Iteration Protocols](#10-iteration-protocols)
11. [Mejores Prácticas](#11-mejores-prácticas)

---

## 1. Object Methods Avanzados

### 1.1 Object.assign()

Copia propiedades enumerables de uno o más objetos fuente a un objeto destino.

```javascript
// Sintaxis básica
const target = { a: 1 };
const source1 = { b: 2 };
const source2 = { c: 3 };

const result = Object.assign(target, source1, source2);
console.log(result); // { a: 1, b: 2, c: 3 }
console.log(target === result); // true (modifica el target)

// Clonar objeto (shallow copy)
const original = {
	name: 'Ana',
	age: 25,
	address: { city: 'Madrid' },
};

const clone = Object.assign({}, original);
console.log(clone); // { name: 'Ana', age: 25, address: { city: 'Madrid' } }

// ⚠️ IMPORTANTE: Es shallow copy
clone.address.city = 'Barcelona';
console.log(original.address.city); // 'Barcelona' (¡afecta al original!)

// Mergear configuraciones
const defaults = {
	timeout: 5000,
	retries: 3,
	cache: true,
};

const userConfig = {
	timeout: 10000,
	debug: true,
};

const config = Object.assign({}, defaults, userConfig);
console.log(config);
// { timeout: 10000, retries: 3, cache: true, debug: true }
```

### 1.2 Object.entries(), keys() y values()

```javascript
const persona = {
	nombre: 'Carlos',
	edad: 30,
	profesion: 'Developer',
};

// Object.keys() - Array de claves
const keys = Object.keys(persona);
console.log(keys); // ['nombre', 'edad', 'profesion']

// Object.values() - Array de valores
const values = Object.values(persona);
console.log(values); // ['Carlos', 30, 'Developer']

// Object.entries() - Array de pares [clave, valor]
const entries = Object.entries(persona);
console.log(entries);
// [['nombre', 'Carlos'], ['edad', 30], ['profesion', 'Developer']]

// Iterar con for...of
for (const [key, value] of Object.entries(persona)) {
	console.log(`${key}: ${value}`);
}

// Transformar objeto
const doubled = Object.fromEntries(
	Object.entries({ a: 1, b: 2, c: 3 }).map(([key, val]) => [
		key,
		val * 2,
	]),
);
console.log(doubled); // { a: 2, b: 4, c: 6 }
```

### 1.3 Object.fromEntries()

Convierte un array de pares clave-valor en un objeto.

```javascript
// Desde array de arrays
const entries = [
	['name', 'Ana'],
	['age', 25],
	['city', 'Madrid'],
];

const obj = Object.fromEntries(entries);
console.log(obj); // { name: 'Ana', age: 25, city: 'Madrid' }

// Desde Map
const map = new Map([
	['a', 1],
	['b', 2],
	['c', 3],
]);

const objFromMap = Object.fromEntries(map);
console.log(objFromMap); // { a: 1, b: 2, c: 3 }

// Filtrar propiedades de objeto
const usuario = {
	id: 1,
	nombre: 'Juan',
	password: 'secret123',
	email: 'juan@mail.com',
	role: 'admin',
};

// Remover propiedades sensibles
const usuarioSafe = Object.fromEntries(
	Object.entries(usuario).filter(([key]) => key !== 'password'),
);
console.log(usuarioSafe);
// { id: 1, nombre: 'Juan', email: 'juan@mail.com', role: 'admin' }
```

### 1.4 Object.groupBy() (ES2024)

Agrupa elementos de un array según una función.

```javascript
// Agrupar personas por edad
const personas = [
	{ nombre: 'Ana', edad: 25 },
	{ nombre: 'Carlos', edad: 30 },
	{ nombre: 'María', edad: 25 },
	{ nombre: 'Juan', edad: 30 },
];

const porEdad = Object.groupBy(personas, (persona) => persona.edad);
console.log(porEdad);
/*
{
  25: [
    { nombre: 'Ana', edad: 25 },
    { nombre: 'María', edad: 25 }
  ],
  30: [
    { nombre: 'Carlos', edad: 30 },
    { nombre: 'Juan', edad: 30 }
  ]
}
*/

// Agrupar productos por categoría
const productos = [
	{ nombre: 'Laptop', categoria: 'Electrónica', precio: 1000 },
	{ nombre: 'Mouse', categoria: 'Electrónica', precio: 20 },
	{ nombre: 'Silla', categoria: 'Muebles', precio: 150 },
];

const porCategoria = Object.groupBy(productos, (p) => p.categoria);
```

---

## 2. Property Descriptors

Los descriptores definen el comportamiento de las propiedades de un objeto.

### 2.1 Estructura de un Descriptor

```javascript
// Obtener descriptor de una propiedad
const obj = { nombre: 'Ana' };
const descriptor = Object.getOwnPropertyDescriptor(obj, 'nombre');

console.log(descriptor);
/*
{
  value: 'Ana',              // Valor de la propiedad
  writable: true,            // ¿Se puede modificar?
  enumerable: true,          // ¿Aparece en for...in y Object.keys()?
  configurable: true         // ¿Se puede eliminar o modificar el descriptor?
}
*/

// Obtener todos los descriptores
const todosDescriptores = Object.getOwnPropertyDescriptors(obj);
console.log(todosDescriptores);
```

### 2.2 Atributos de los Descriptors

```javascript
const persona = {};

// Propiedad con valor (data descriptor)
Object.defineProperty(persona, 'nombre', {
	value: 'Carlos',
	writable: false, // No se puede modificar
	enumerable: true, // Aparece en iteraciones
	configurable: false, // No se puede eliminar ni reconfigurar
});

persona.nombre = 'Juan'; // ❌ No cambia (modo estricto: error)
console.log(persona.nombre); // 'Carlos'

delete persona.nombre; // ❌ No se puede eliminar
console.log(persona.nombre); // 'Carlos'

// Propiedad no enumerable
Object.defineProperty(persona, 'password', {
	value: 'secret123',
	writable: true,
	enumerable: false, // ¡No aparece en Object.keys()!
	configurable: true,
});

console.log(Object.keys(persona)); // ['nombre'] (password no aparece)
console.log(persona.password); // 'secret123' (pero existe)
```

### 2.3 Getters y Setters en Descriptors

```javascript
const cuenta = {
	_saldo: 1000, // Convención: _ indica "privado"
};

Object.defineProperty(cuenta, 'saldo', {
	get() {
		console.log('Obteniendo saldo...');
		return this._saldo;
	},
	set(nuevoSaldo) {
		if (nuevoSaldo < 0) {
			throw new Error('El saldo no puede ser negativo');
		}
		console.log('Actualizando saldo...');
		this._saldo = nuevoSaldo;
	},
	enumerable: true,
	configurable: true,
});

console.log(cuenta.saldo); // Getter: 'Obteniendo saldo...' → 1000
cuenta.saldo = 2000; // Setter: 'Actualizando saldo...'
// cuenta.saldo = -100;     // Error: El saldo no puede ser negativo
```

---

## 3. Object.defineProperty y defineProperties

### 3.1 Definir Propiedades Individuales

```javascript
const libro = {};

// Definir propiedad de solo lectura
Object.defineProperty(libro, 'isbn', {
	value: '978-3-16-148410-0',
	writable: false,
	enumerable: true,
	configurable: false,
});

// Propiedad calculada (getter)
Object.defineProperty(libro, 'descripcion', {
	get() {
		return `${this.titulo} por ${this.autor}`;
	},
	enumerable: true,
});

libro.titulo = '1984';
libro.autor = 'George Orwell';

console.log(libro.descripcion); // '1984 por George Orwell'
console.log(libro.isbn); // '978-3-16-148410-0'
libro.isbn = 'otro'; // ❌ No cambia
```

### 3.2 Definir Múltiples Propiedades

```javascript
const producto = {};

Object.defineProperties(producto, {
	nombre: {
		value: 'Laptop',
		writable: true,
		enumerable: true,
	},
	precio: {
		value: 1000,
		writable: true,
		enumerable: true,
	},
	precioConIVA: {
		get() {
			return this.precio * 1.21;
		},
		enumerable: true,
	},
	id: {
		value: 'PROD-001',
		writable: false,
		enumerable: false, // No aparece en Object.keys()
	},
});

console.log(producto.precioConIVA); // 1210
console.log(Object.keys(producto)); // ['nombre', 'precio', 'precioConIVA']
```

### 3.3 Crear Propiedades Privadas (Patrón)

```javascript
function crearContador() {
	const obj = {};
	let contador = 0; // Variable privada en closure

	Object.defineProperties(obj, {
		valor: {
			get() {
				return contador;
			},
			enumerable: true,
		},
		incrementar: {
			value() {
				contador++;
				return this;
			},
			writable: false,
		},
		decrementar: {
			value() {
				contador--;
				return this;
			},
			writable: false,
		},
		reset: {
			value() {
				contador = 0;
				return this;
			},
			writable: false,
		},
	});

	return obj;
}

const contador = crearContador();
contador.incrementar().incrementar().incrementar();
console.log(contador.valor); // 3
contador.reset();
console.log(contador.valor); // 0
// No se puede acceder directamente a 'contador'
```

---

## 4. Object.seal, freeze y preventExtensions

### 4.1 Object.preventExtensions()

Evita que se agreguen nuevas propiedades al objeto.

```javascript
const obj = { a: 1 };

Object.preventExtensions(obj);

obj.b = 2; // ❌ No se agrega (modo estricto: error)
obj.a = 100; // ✅ Se puede modificar
delete obj.a; // ✅ Se puede eliminar

console.log(obj); // { a: 100 }
console.log(Object.isExtensible(obj)); // false
```

### 4.2 Object.seal()

Evita agregar o eliminar propiedades, pero permite modificar las existentes.

```javascript
const persona = {
	nombre: 'Ana',
	edad: 25,
};

Object.seal(persona);

persona.nombre = 'María'; // ✅ Permitido
persona.ciudad = 'Madrid'; // ❌ No se agrega
delete persona.edad; // ❌ No se elimina

console.log(persona); // { nombre: 'María', edad: 25 }
console.log(Object.isSealed(persona)); // true
console.log(Object.isExtensible(persona)); // false
```

### 4.3 Object.freeze()

Hace el objeto completamente inmutable (no se puede modificar, agregar ni eliminar).

```javascript
const config = {
	apiUrl: 'https://api.example.com',
	timeout: 5000,
	opciones: {
		cache: true,
	},
};

Object.freeze(config);

config.apiUrl = 'otro-url'; // ❌ No cambia
config.nuevo = 'valor'; // ❌ No se agrega
delete config.timeout; // ❌ No se elimina

console.log(Object.isFrozen(config)); // true

// ⚠️ IMPORTANTE: freeze es shallow (superficial)
config.opciones.cache = false; // ✅ ¡Sí cambia! (objeto anidado)
console.log(config.opciones.cache); // false
```

### 4.4 Deep Freeze (Congelar Profundo)

```javascript
function deepFreeze(obj) {
	// Congelar el objeto actual
	Object.freeze(obj);

	// Congelar recursivamente todas las propiedades que sean objetos
	Object.getOwnPropertyNames(obj).forEach((prop) => {
		if (
			obj[prop] !== null &&
			(typeof obj[prop] === 'object' ||
				typeof obj[prop] === 'function') &&
			!Object.isFrozen(obj[prop])
		) {
			deepFreeze(obj[prop]);
		}
	});

	return obj;
}

const config = {
	database: {
		host: 'localhost',
		credentials: {
			user: 'admin',
			password: 'secret',
		},
	},
};

deepFreeze(config);

config.database.host = 'otro'; // ❌ No cambia
config.database.credentials.password = 'nuevo'; // ❌ No cambia
console.log(config.database.credentials.password); // 'secret'
```

### 4.5 Comparación

| Método                | Agregar | Eliminar | Modificar | Reconfigurar |
| --------------------- | ------- | -------- | --------- | ------------ |
| **preventExtensions** | ❌      | ✅       | ✅        | ✅           |
| **seal**              | ❌      | ❌       | ✅        | ❌           |
| **freeze**            | ❌      | ❌       | ❌        | ❌           |

```javascript
const obj1 = { a: 1 };
Object.preventExtensions(obj1);
// Puede: modificar, eliminar
// No puede: agregar

const obj2 = { a: 1 };
Object.seal(obj2);
// Puede: modificar
// No puede: agregar, eliminar

const obj3 = { a: 1 };
Object.freeze(obj3);
// Puede: nada
// No puede: agregar, eliminar, modificar
```

---

## 5. Prototipos Avanzados

### 5.1 Object.setPrototypeOf() y Object.getPrototypeOf()

```javascript
const animal = {
	comer() {
		console.log('Comiendo...');
	},
};

const perro = {
	ladrar() {
		console.log('Guau!');
	},
};

// Establecer prototipo
Object.setPrototypeOf(perro, animal);

perro.ladrar(); // 'Guau!'
perro.comer(); // 'Comiendo...' (heredado de animal)

// Obtener prototipo
const proto = Object.getPrototypeOf(perro);
console.log(proto === animal); // true

// ⚠️ setPrototypeOf es lento, mejor usar Object.create()
```

### 5.2 Object.create() Avanzado

```javascript
// Crear objeto con prototipo y propiedades
const personaPrototipo = {
	saludar() {
		return `Hola, soy ${this.nombre}`;
	},
};

const ana = Object.create(personaPrototipo, {
	nombre: {
		value: 'Ana',
		writable: true,
		enumerable: true,
	},
	edad: {
		value: 25,
		writable: true,
		enumerable: true,
	},
	id: {
		value: 'P001',
		writable: false,
		enumerable: false,
	},
});

console.log(ana.saludar()); // 'Hola, soy Ana'
console.log(Object.keys(ana)); // ['nombre', 'edad']
```

### 5.3 Cadena de Prototipos Personalizada

```javascript
// Nivel 1: SerVivo
const serVivo = {
	estaVivo: true,
	respirar() {
		console.log('Respirando...');
	},
};

// Nivel 2: Animal
const animal = Object.create(serVivo);
animal.moverse = function () {
	console.log('Moviéndose...');
};

// Nivel 3: Mamifero
const mamifero = Object.create(animal);
mamifero.amamantar = function () {
	console.log('Amamantando...');
};

// Nivel 4: Perro
const perro = Object.create(mamifero);
perro.ladrar = function () {
	console.log('Guau!');
};

// Usar toda la cadena
perro.ladrar(); // Nivel 4
perro.amamantar(); // Nivel 3
perro.moverse(); // Nivel 2
perro.respirar(); // Nivel 1

// Verificar cadena
console.log(Object.getPrototypeOf(perro) === mamifero); // true
console.log(Object.getPrototypeOf(mamifero) === animal); // true
console.log(Object.getPrototypeOf(animal) === serVivo); // true
```

### 5.4 hasOwnProperty vs in

```javascript
const padre = { a: 1 };
const hijo = Object.create(padre);
hijo.b = 2;

console.log('a' in hijo); // true (busca en la cadena)
console.log('b' in hijo); // true

console.log(hijo.hasOwnProperty('a')); // false (no es propia)
console.log(hijo.hasOwnProperty('b')); // true (es propia)

// Iterar solo propiedades propias
for (let key in hijo) {
	if (hijo.hasOwnProperty(key)) {
		console.log(key); // Solo 'b'
	}
}
```

---

## 6. Proxy

Los Proxies permiten interceptar y personalizar operaciones fundamentales en objetos.

### 6.1 Sintaxis Básica

```javascript
const target = {
	nombre: 'Ana',
	edad: 25,
};

const handler = {
	get(target, prop, receiver) {
		console.log(`Obteniendo: ${prop}`);
		return target[prop];
	},
	set(target, prop, value, receiver) {
		console.log(`Estableciendo: ${prop} = ${value}`);
		target[prop] = value;
		return true; // Indica éxito
	},
};

const proxy = new Proxy(target, handler);

console.log(proxy.nombre); // Log: 'Obteniendo: nombre' → 'Ana'
proxy.edad = 30; // Log: 'Estableciendo: edad = 30'
```

### 6.2 Traps (Interceptores) Disponibles

```javascript
const handler = {
	// Lectura de propiedad
	get(target, prop, receiver) {
		return target[prop];
	},

	// Escritura de propiedad
	set(target, prop, value, receiver) {
		target[prop] = value;
		return true;
	},

	// Eliminar propiedad
	deleteProperty(target, prop) {
		delete target[prop];
		return true;
	},

	// in operator
	has(target, prop) {
		return prop in target;
	},

	// Object.keys(), for...in
	ownKeys(target) {
		return Object.keys(target);
	},

	// Object.getOwnPropertyDescriptor()
	getOwnPropertyDescriptor(target, prop) {
		return Object.getOwnPropertyDescriptor(target, prop);
	},

	// Object.defineProperty()
	defineProperty(target, prop, descriptor) {
		return Object.defineProperty(target, prop, descriptor);
	},

	// Llamada a función
	apply(target, thisArg, args) {
		return target.apply(thisArg, args);
	},

	// new operator
	construct(target, args) {
		return new target(...args);
	},
};
```

### 6.3 Validación con Proxy

```javascript
function crearUsuarioValidado() {
	return new Proxy(
		{},
		{
			set(target, prop, value) {
				// Validar email
				if (prop === 'email') {
					const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
					if (!emailRegex.test(value)) {
						throw new Error('Email inválido');
					}
				}

				// Validar edad
				if (prop === 'edad') {
					if (typeof value !== 'number' || value < 0 || value > 150) {
						throw new Error('Edad debe estar entre 0 y 150');
					}
				}

				// Validar nombre
				if (prop === 'nombre') {
					if (
						typeof value !== 'string' ||
						value.trim().length === 0
					) {
						throw new Error('Nombre no puede estar vacío');
					}
				}

				target[prop] = value;
				return true;
			},
		},
	);
}

const usuario = crearUsuarioValidado();
usuario.nombre = 'Ana'; // ✅ OK
usuario.edad = 25; // ✅ OK
usuario.email = 'ana@mail.com'; // ✅ OK

// usuario.edad = -5; // ❌ Error: Edad debe estar entre 0 y 150
// usuario.email = 'invalido'; // ❌ Error: Email inválido
```

### 6.4 Valores por Defecto con Proxy

```javascript
const conDefectos = new Proxy(
	{},
	{
		get(target, prop) {
			if (prop in target) {
				return target[prop];
			}

			// Valores por defecto según el tipo de propiedad
			if (prop === 'nombre') return 'Anónimo';
			if (prop === 'edad') return 0;
			if (prop === 'activo') return false;

			return undefined;
		},
	},
);

console.log(conDefectos.nombre); // 'Anónimo' (por defecto)
console.log(conDefectos.edad); // 0 (por defecto)

conDefectos.nombre = 'Carlos';
console.log(conDefectos.nombre); // 'Carlos' (valor asignado)
```

### 6.5 Logging y Debugging

```javascript
function crearConLogging(target, nombre = 'Objeto') {
	return new Proxy(target, {
		get(target, prop) {
			console.log(`[${nombre}] GET: ${String(prop)}`);
			return target[prop];
		},
		set(target, prop, value) {
			console.log(`[${nombre}] SET: ${String(prop)} = ${value}`);
			target[prop] = value;
			return true;
		},
		deleteProperty(target, prop) {
			console.log(`[${nombre}] DELETE: ${String(prop)}`);
			delete target[prop];
			return true;
		},
	});
}

const obj = crearConLogging({ a: 1, b: 2 }, 'MiObjeto');
obj.a; // Log: '[MiObjeto] GET: a'
obj.c = 3; // Log: '[MiObjeto] SET: c = 3'
delete obj.b; // Log: '[MiObjeto] DELETE: b'
```

### 6.6 Proxy Revocable

```javascript
const target = { nombre: 'Ana' };
const { proxy, revoke } = Proxy.revocable(target, {
	get(target, prop) {
		return target[prop];
	},
});

console.log(proxy.nombre); // 'Ana'

// Revocar el proxy
revoke();

// Ahora el proxy ya no funciona
try {
	console.log(proxy.nombre);
} catch (error) {
	console.log('Error:', error.message);
	// Error: Cannot perform 'get' on a proxy that has been revoked
}
```

### 6.7 Proxy para Arrays

```javascript
function crearArrayValidado() {
	return new Proxy([], {
		set(target, prop, value) {
			// Validar que los elementos sean números
			if (prop !== 'length' && isNaN(Number(value))) {
				throw new Error('Solo se permiten números');
			}

			target[prop] = value;
			return true;
		},
	});
}

const numeros = crearArrayValidado();
numeros.push(1, 2, 3); // ✅ OK
console.log(numeros); // [1, 2, 3]

// numeros.push('texto'); // ❌ Error: Solo se permiten números
```

---

## 7. Reflect API

Reflect proporciona métodos para operaciones interceptables en objetos (similares a los traps de Proxy).

### 7.1 Métodos de Reflect

```javascript
const obj = { a: 1, b: 2 };

// Reflect.get() - Leer propiedad
console.log(Reflect.get(obj, 'a')); // 1

// Reflect.set() - Escribir propiedad
Reflect.set(obj, 'c', 3);
console.log(obj); // { a: 1, b: 2, c: 3 }

// Reflect.has() - Verificar existencia
console.log(Reflect.has(obj, 'a')); // true
console.log(Reflect.has(obj, 'z')); // false

// Reflect.deleteProperty() - Eliminar
Reflect.deleteProperty(obj, 'b');
console.log(obj); // { a: 1, c: 3 }

// Reflect.ownKeys() - Obtener claves propias
console.log(Reflect.ownKeys(obj)); // ['a', 'c']
```

### 7.2 Reflect con Proxy

Reflect es perfecto para usar dentro de los handlers de Proxy:

```javascript
const target = {
	nombre: 'Ana',
	_password: 'secret123',
};

const proxy = new Proxy(target, {
	get(target, prop, receiver) {
		// Bloquear acceso a propiedades privadas
		if (prop.startsWith('_')) {
			throw new Error(`No se puede acceder a ${prop}`);
		}

		// Usar Reflect para operación por defecto
		return Reflect.get(target, prop, receiver);
	},

	set(target, prop, value, receiver) {
		// Validar que no se creen propiedades privadas
		if (prop.startsWith('_')) {
			throw new Error(`No se puede establecer ${prop}`);
		}

		// Usar Reflect para operación por defecto
		return Reflect.set(target, prop, value, receiver);
	},
});

console.log(proxy.nombre); // 'Ana'
// console.log(proxy._password); // ❌ Error: No se puede acceder a _password
```

### 7.3 Reflect.apply()

```javascript
// Llamar función con argumentos específicos
function suma(a, b) {
	return a + b;
}

const result = Reflect.apply(suma, null, [5, 3]);
console.log(result); // 8

// Equivalente a:
// suma.apply(null, [5, 3]);
// Function.prototype.apply.call(suma, null, [5, 3]);

// Útil con Math.max/min
const numeros = [5, 2, 9, 1, 7];
const maximo = Reflect.apply(Math.max, null, numeros);
console.log(maximo); // 9
```

### 7.4 Reflect.construct()

```javascript
class Persona {
	constructor(nombre, edad) {
		this.nombre = nombre;
		this.edad = edad;
	}
}

// Crear instancia con Reflect
const persona = Reflect.construct(Persona, ['Ana', 25]);
console.log(persona); // Persona { nombre: 'Ana', edad: 25 }

// Equivalente a:
// new Persona('Ana', 25);
```

### 7.5 Ventajas de Reflect

```javascript
// 1. Retorna boolean en lugar de lanzar error
const obj = {};
Object.defineProperty(obj, 'a', { value: 1, configurable: false });

// Con Object - lanza error
try {
	Object.defineProperty(obj, 'a', { value: 2 });
} catch (e) {
	console.log('Error con Object');
}

// Con Reflect - retorna false
const success = Reflect.defineProperty(obj, 'a', { value: 2 });
console.log(success); // false (más fácil de manejar)

// 2. Funciones en lugar de operadores
const obj2 = { a: 1 };

// Tradicional
delete obj2.a;
console.log('a' in obj2);

// Con Reflect (más funcional)
Reflect.deleteProperty(obj2, 'a');
Reflect.has(obj2, 'a');
```

---

## 8. Symbol

Symbols son valores primitivos únicos e inmutables, útiles para crear propiedades privadas.

### 8.1 Crear Symbols

```javascript
// Crear symbol único
const sym1 = Symbol();
const sym2 = Symbol();

console.log(sym1 === sym2); // false (siempre únicos)

// Symbol con descripción (para debugging)
const nombre = Symbol('nombre');
const edad = Symbol('edad');

console.log(nombre.toString()); // 'Symbol(nombre)'
console.log(nombre.description); // 'nombre'
```

### 8.2 Symbols como Claves de Propiedades

```javascript
const ID = Symbol('id');
const EMAIL = Symbol('email');

const usuario = {
	nombre: 'Ana',
	[ID]: 'U001', // Propiedad con Symbol
	[EMAIL]: 'ana@mail.com',
};

console.log(usuario.nombre); // 'Ana'
console.log(usuario[ID]); // 'U001'
console.log(usuario[EMAIL]); // 'ana@mail.com'

// ⚠️ Symbols NO aparecen en iteraciones normales
console.log(Object.keys(usuario)); // ['nombre']
console.log(Object.getOwnPropertyNames(usuario)); // ['nombre']

// Para obtener symbols
console.log(Object.getOwnPropertySymbols(usuario)); // [Symbol(id), Symbol(email)]

// Para obtener TODAS las claves
console.log(Reflect.ownKeys(usuario)); // ['nombre', Symbol(id), Symbol(email)]
```

### 8.3 Symbols Globales (Symbol Registry)

```javascript
// Crear symbol global
const globalSym1 = Symbol.for('app.id');
const globalSym2 = Symbol.for('app.id');

console.log(globalSym1 === globalSym2); // true (mismo symbol)

// Obtener la clave del symbol global
console.log(Symbol.keyFor(globalSym1)); // 'app.id'

// Symbol normal no está en el registro
const localSym = Symbol('local');
console.log(Symbol.keyFor(localSym)); // undefined
```

### 8.4 Well-known Symbols

JavaScript tiene symbols predefinidos para modificar comportamiento de objetos:

```javascript
// Symbol.iterator - Define iterador
const coleccion = {
	items: [1, 2, 3, 4, 5],

	[Symbol.iterator]() {
		let index = 0;
		const items = this.items;

		return {
			next() {
				if (index < items.length) {
					return { value: items[index++], done: false };
				}
				return { done: true };
			},
		};
	},
};

// Ahora es iterable
for (const item of coleccion) {
	console.log(item); // 1, 2, 3, 4, 5
}

// Symbol.toStringTag - Personalizar Object.prototype.toString()
class MiClase {
	get [Symbol.toStringTag]() {
		return 'MiClase';
	}
}

const obj = new MiClase();
console.log(Object.prototype.toString.call(obj)); // '[object MiClase]'

// Symbol.toPrimitive - Controlar conversión a primitivo
const obj2 = {
	[Symbol.toPrimitive](hint) {
		if (hint === 'number') return 42;
		if (hint === 'string') return 'Hola';
		return true;
	},
};

console.log(+obj2); // 42 (conversión a número)
console.log(`${obj2}`); // 'Hola' (conversión a string)
console.log(obj2 + ''); // 'true' (default)
```

### 8.5 Propiedades "Privadas" con Symbols

```javascript
const _saldo = Symbol('saldo');
const _pin = Symbol('pin');

class CuentaBancaria {
	constructor(titular, saldoInicial, pin) {
		this.titular = titular;
		this[_saldo] = saldoInicial;
		this[_pin] = pin;
	}

	depositar(cantidad) {
		if (cantidad > 0) {
			this[_saldo] += cantidad;
		}
	}

	retirar(cantidad, pin) {
		if (pin !== this[_pin]) {
			throw new Error('PIN incorrecto');
		}
		if (cantidad > this[_saldo]) {
			throw new Error('Saldo insuficiente');
		}
		this[_saldo] -= cantidad;
	}

	getSaldo(pin) {
		if (pin !== this[_pin]) {
			throw new Error('PIN incorrecto');
		}
		return this[_saldo];
	}
}

const cuenta = new CuentaBancaria('Ana', 1000, '1234');
cuenta.depositar(500);
console.log(cuenta.getSaldo('1234')); // 1500

// No se puede acceder directamente
console.log(cuenta[_saldo]); // undefined (no tienes acceso al symbol)
console.log(cuenta.titular); // 'Ana' (público)
```

---

## 9. WeakMap y WeakSet

Colecciones débiles que permiten recolección de basura de sus elementos.

### 9.1 WeakMap

```javascript
// Crear WeakMap
const weakMap = new WeakMap();

let obj1 = { nombre: 'Ana' };
let obj2 = { nombre: 'Carlos' };

// Solo acepta objetos como claves
weakMap.set(obj1, 'Metadata de Ana');
weakMap.set(obj2, 'Metadata de Carlos');

console.log(weakMap.get(obj1)); // 'Metadata de Ana'
console.log(weakMap.has(obj1)); // true

// Eliminar objeto
weakMap.delete(obj1);
console.log(weakMap.has(obj1)); // false

// Cuando no hay más referencias, el objeto se recolecta
obj2 = null; // El objeto original puede ser recolectado
```

### 9.2 Uso: Datos Privados en Clases

```javascript
const datosPrivados = new WeakMap();

class Usuario {
	constructor(nombre, password) {
		this.nombre = nombre;

		// Guardar datos privados en WeakMap
		datosPrivados.set(this, {
			password: password,
			loginAttempts: 0,
		});
	}

	login(password) {
		const privado = datosPrivados.get(this);

		if (privado.password === password) {
			privado.loginAttempts = 0;
			return true;
		}

		privado.loginAttempts++;
		return false;
	}

	getLoginAttempts() {
		return datosPrivados.get(this).loginAttempts;
	}
}

const user = new Usuario('Ana', 'secret123');
console.log(user.login('wrong')); // false
console.log(user.getLoginAttempts()); // 1
console.log(user.login('secret123')); // true
console.log(user.getLoginAttempts()); // 0

// No se puede acceder directamente a password
console.log(user.password); // undefined
```

### 9.3 WeakSet

```javascript
// Crear WeakSet
const weakSet = new WeakSet();

let obj1 = { id: 1 };
let obj2 = { id: 2 };

// Agregar objetos
weakSet.add(obj1);
weakSet.add(obj2);

console.log(weakSet.has(obj1)); // true

// Eliminar
weakSet.delete(obj1);
console.log(weakSet.has(obj1)); // false

// Solo objetos
// weakSet.add(1); // ❌ TypeError: Invalid value used in weak set
```

### 9.4 Uso: Marcar Objetos

```javascript
const procesados = new WeakSet();

function procesarDatos(obj) {
	if (procesados.has(obj)) {
		console.log('Ya procesado, omitiendo...');
		return;
	}

	console.log('Procesando:', obj);
	// ... procesamiento ...

	procesados.add(obj);
}

const data1 = { id: 1, value: 'A' };
const data2 = { id: 2, value: 'B' };

procesarDatos(data1); // 'Procesando: ...'
procesarDatos(data2); // 'Procesando: ...'
procesarDatos(data1); // 'Ya procesado, omitiendo...'
```

### 9.5 WeakMap vs Map

| Característica        | Map                                                 | WeakMap                  |
| --------------------- | --------------------------------------------------- | ------------------------ |
| Claves permitidas     | Cualquier tipo                                      | Solo objetos             |
| Recolección de basura | NO                                                  | SÍ                       |
| Iterable              | SÍ                                                  | NO                       |
| Tamaño (.size)        | SÍ                                                  | NO                       |
| Métodos               | get, set, has, delete, clear, keys, values, entries | get, set, has, delete    |
| Uso principal         | Colección general                                   | Datos privados, metadata |

```javascript
// Map - claves persisten
const map = new Map();
let obj = { a: 1 };
map.set(obj, 'valor');
obj = null; // El objeto original sigue en Map

// WeakMap - permite recolección
const weakMap = new WeakMap();
let obj2 = { a: 1 };
weakMap.set(obj2, 'valor');
obj2 = null; // El objeto puede ser recolectado
```

---

## 10. Iteration Protocols

### 10.1 Iterable Protocol

Un objeto es iterable si implementa el método `[Symbol.iterator]()`.

```javascript
// Objeto iterable personalizado
const rango = {
	inicio: 1,
	fin: 5,

	[Symbol.iterator]() {
		let actual = this.inicio;
		const fin = this.fin;

		return {
			next() {
				if (actual <= fin) {
					return { value: actual++, done: false };
				}
				return { done: true };
			},
		};
	},
};

// Usar en for...of
for (const num of rango) {
	console.log(num); // 1, 2, 3, 4, 5
}

// Usar spread operator
const array = [...rango];
console.log(array); // [1, 2, 3, 4, 5]

// Usar destructuring
const [primero, segundo, ...resto] = rango;
console.log(primero); // 1
console.log(segundo); // 2
console.log(resto); // [3, 4, 5]
```

### 10.2 Generator Functions

Forma más fácil de crear iterables:

```javascript
// Generator function
function* generadorRango(inicio, fin) {
	for (let i = inicio; i <= fin; i++) {
		yield i;
	}
}

const gen = generadorRango(1, 5);

console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }

// Iterar
for (const num of generadorRango(1, 3)) {
	console.log(num); // 1, 2, 3
}

// Generator infinito
function* fibonacci() {
	let [a, b] = [0, 1];

	while (true) {
		yield a;
		[a, b] = [b, a + b];
	}
}

const fib = fibonacci();
console.log(fib.next().value); // 0
console.log(fib.next().value); // 1
console.log(fib.next().value); // 1
console.log(fib.next().value); // 2
console.log(fib.next().value); // 3
console.log(fib.next().value); // 5
```

### 10.3 Iterable en Clase

```javascript
class Coleccion {
	constructor() {
		this.items = [];
	}

	agregar(item) {
		this.items.push(item);
	}

	// Hacer la clase iterable
	*[Symbol.iterator]() {
		for (const item of this.items) {
			yield item;
		}
	}

	// Generator method adicional
	*reverse() {
		for (let i = this.items.length - 1; i >= 0; i--) {
			yield this.items[i];
		}
	}
}

const col = new Coleccion();
col.agregar('A');
col.agregar('B');
col.agregar('C');

// Iteración normal
for (const item of col) {
	console.log(item); // A, B, C
}

// Iteración inversa
for (const item of col.reverse()) {
	console.log(item); // C, B, A
}
```

### 10.4 Async Iteration

```javascript
// Async generator
async function* obtenerDatos() {
	yield await fetch('url1').then((r) => r.json());
	yield await fetch('url2').then((r) => r.json());
	yield await fetch('url3').then((r) => r.json());
}

// Uso con for await...of
async function procesarDatos() {
	for await (const data of obtenerDatos()) {
		console.log(data);
	}
}

// Objeto async iterable
const streamDatos = {
	async *[Symbol.asyncIterator]() {
		for (let i = 1; i <= 3; i++) {
			await new Promise((resolve) => setTimeout(resolve, 1000));
			yield `Dato ${i}`;
		}
	},
};

async function main() {
	for await (const dato of streamDatos) {
		console.log(dato); // 'Dato 1', 'Dato 2', 'Dato 3' (cada segundo)
	}
}
```

---

## 11. Mejores Prácticas

### ✅ DO - Buenas Prácticas

#### 1. Usa Object.freeze() para Constantes

```javascript
// ✅ BIEN - Configuración inmutable
const CONFIG = Object.freeze({
	API_URL: 'https://api.example.com',
	TIMEOUT: 5000,
	MAX_RETRIES: 3,
});

// No se puede modificar
CONFIG.API_URL = 'otro'; // ❌ No cambia
```

#### 2. Prefiere Object.create(null) para Diccionarios

```javascript
// ✅ BIEN - Sin prototype pollution
const diccionario = Object.create(null);
diccionario['clave'] = 'valor';

console.log('toString' in diccionario); // false (no hereda de Object)

// ❌ MAL - Hereda de Object.prototype
const dict2 = {};
console.log('toString' in dict2); // true
```

#### 3. Usa Symbols para Propiedades Privadas

```javascript
// ✅ BIEN
const _privado = Symbol('privado');

class MiClase {
	constructor() {
		this[_privado] = 'valor secreto';
	}

	getPrivado() {
		return this[_privado];
	}
}
```

#### 4. Valida con Proxy en Desarrollo

```javascript
// ✅ BIEN - Proxy para validación en desarrollo
function crearConValidacion(schema) {
	return new Proxy(
		{},
		{
			set(target, prop, value) {
				if (schema[prop] && typeof value !== schema[prop]) {
					throw new TypeError(`${prop} debe ser ${schema[prop]}`);
				}
				target[prop] = value;
				return true;
			},
		},
	);
}

const user = crearConValidacion({
	nombre: 'string',
	edad: 'number',
});
```

#### 5. Usa WeakMap para Datos Privados

```javascript
// ✅ BIEN - Permite garbage collection
const datosPrivados = new WeakMap();

class Usuario {
	constructor(password) {
		datosPrivados.set(this, { password });
	}
}
```

#### 6. Prefiere Reflect en Proxies

```javascript
// ✅ BIEN
const proxy = new Proxy(target, {
	get(target, prop, receiver) {
		// Lógica personalizada...
		return Reflect.get(target, prop, receiver);
	},
});
```

### ❌ DON'T - Anti-patrones

#### 1. No Uses setPrototypeOf en Producción

```javascript
// ❌ MAL - Muy lento
Object.setPrototypeOf(obj, prototype);

// ✅ MEJOR - Usa Object.create()
const obj = Object.create(prototype);
```

#### 2. No Asumas que freeze() es Profundo

```javascript
// ❌ MAL - Solo congela primer nivel
const config = Object.freeze({
	database: {
		host: 'localhost',
	},
});

config.database.host = 'otro'; // ✅ Cambia (no está congelado)

// ✅ BIEN - Deep freeze
function deepFreeze(obj) {
	Object.freeze(obj);
	Object.values(obj).forEach((val) => {
		if (typeof val === 'object' && val !== null) {
			deepFreeze(val);
		}
	});
	return obj;
}
```

#### 3. No Olvides return true en set Traps

```javascript
// ❌ MAL
const proxy = new Proxy(
	{},
	{
		set(target, prop, value) {
			target[prop] = value;
			// Falta return true
		},
	},
);

// ✅ BIEN
const proxy = new Proxy(
	{},
	{
		set(target, prop, value) {
			target[prop] = value;
			return true; // ✅ Importante
		},
	},
);
```

#### 4. No Uses Symbol.for() sin Necesidad

```javascript
// ❌ MAL - Symbol global innecesario
const id = Symbol.for('id');

// ✅ BIEN - Symbol local es suficiente
const id = Symbol('id');
```

#### 5. No Mezcles Lógica de Negocio en Proxies

```javascript
// ❌ MAL - Demasiada lógica en proxy
const proxy = new Proxy(obj, {
	get(target, prop) {
		// Cálculos complejos
		// Llamadas API
		// Lógica de negocio
		return result;
	},
});

// ✅ BIEN - Proxy solo para interceptación simple
const proxy = new Proxy(obj, {
	get(target, prop) {
		if (prop.startsWith('_')) {
			throw new Error('Privado');
		}
		return Reflect.get(target, prop);
	},
});
```

### 📊 Tabla de Referencia Rápida

| Necesidad                 | Solución                     |
| ------------------------- | ---------------------------- |
| Inmutabilidad superficial | `Object.freeze()`            |
| Inmutabilidad profunda    | `deepFreeze()` personalizado |
| Propiedades privadas      | `Symbol` o `WeakMap`         |
| Validación de datos       | `Proxy`                      |
| Metadata de objetos       | `WeakMap`                    |
| Configuración read-only   | `Object.freeze()` + getters  |
| Diccionario sin prototype | `Object.create(null)`        |
| Iterable personalizado    | `Symbol.iterator`            |
| Operaciones reflexivas    | `Reflect` API                |

---

## 🎯 Resumen

Has aprendido:

- ✅ **Object Methods**: assign, entries, fromEntries, groupBy
- ✅ **Property Descriptors**: Controlar comportamiento de propiedades
- ✅ **Inmutabilidad**: freeze, seal, preventExtensions
- ✅ **Prototipos**: Manipulación avanzada con create, setPrototypeOf
- ✅ **Proxy**: Interceptar y personalizar operaciones
- ✅ **Reflect**: API reflexiva para operaciones en objetos
- ✅ **Symbol**: Valores únicos para propiedades privadas
- ✅ **WeakMap/WeakSet**: Colecciones débiles con garbage collection
- ✅ **Iteration Protocols**: Crear objetos iterables personalizados

### Próximos pasos:

- Practica con los ejercicios
- Implementa el proyecto final
- Experimenta con Proxy para casos de uso reales
- Combina estos conceptos con POO del tema anterior
