# Programación Funcional en JavaScript

## Índice

1. [Introducción a la Programación Funcional](#introducción)
2. [Inmutabilidad](#inmutabilidad)
3. [Pure Functions (Funciones Puras)](#pure-functions)
4. [Function Composition](#function-composition)
5. [Currying y Partial Application](#currying)
6. [Point-Free Style](#point-free-style)
7. [Functors](#functors)
8. [Monads](#monads)
9. [Transducers](#transducers)
10. [Higher-Order Functions Avanzadas](#higher-order-functions)
11. [Lazy Evaluation](#lazy-evaluation)
12. [Recursion Optimization](#recursion-optimization)

---

## Introducción a la Programación Funcional {#introducción}

### ¿Qué es la Programación Funcional?

La **Programación Funcional (FP)** es un paradigma de programación que trata la computación como la evaluación de funciones matemáticas, evitando el estado mutable y los efectos secundarios.

### Principios Fundamentales

1. **Funciones como ciudadanos de primera clase** - Las funciones son valores
2. **Inmutabilidad** - Los datos no se modifican
3. **Funciones puras** - Sin efectos secundarios
4. **Composición** - Construir funciones complejas desde simples
5. **Declarativo sobre imperativo** - Qué hacer, no cómo hacerlo

### Ventajas

✅ **Predecibilidad** - Misma entrada = misma salida
✅ **Testabilidad** - Fácil de probar (no depende de estado externo)
✅ **Paralelización** - Sin efectos secundarios = seguro para concurrencia
✅ **Mantenibilidad** - Código más fácil de entender y debuggear
✅ **Reusabilidad** - Funciones pequeñas y componibles

---

## Inmutabilidad {#inmutabilidad}

### ¿Qué es?

**Inmutabilidad** significa que los datos no pueden ser modificados después de ser creados. En lugar de mutar, creamos nuevas versiones.

### Problema con Mutabilidad

```javascript
// ❌ Código mutable (problemático)
const user = { name: 'Alice', age: 30 };

function incrementAge(user) {
	user.age++; // ¡Modifica el objeto original!
	return user;
}

incrementAge(user);
console.log(user.age); // 31 (¡modificado!)

// Problemas:
// - Difícil rastrear cambios
// - Bugs sutiles en código async
// - Imposible viajar en el tiempo (undo/redo)
// - No apto para programación reactiva
```

### Solución: Inmutabilidad

```javascript
// ✅ Código inmutable
const user = { name: 'Alice', age: 30 };

function incrementAge(user) {
	return { ...user, age: user.age + 1 }; // Nuevo objeto
}

const olderUser = incrementAge(user);
console.log(user.age); // 30 (original intacto)
console.log(olderUser.age); // 31 (nuevo objeto)
```

### Técnicas de Inmutabilidad

#### 1. Spread Operator para Objetos

```javascript
const original = { name: 'Alice', age: 30, city: 'Madrid' };

// Actualizar propiedad
const updated = { ...original, age: 31 };

// Agregar propiedad
const withEmail = { ...original, email: 'alice@example.com' };

// Combinar objetos
const user = { name: 'Alice' };
const details = { age: 30, city: 'Madrid' };
const complete = { ...user, ...details };
```

#### 2. Spread Operator para Arrays

```javascript
const original = [1, 2, 3];

// Agregar al final
const withFour = [...original, 4]; // [1, 2, 3, 4]

// Agregar al inicio
const withZero = [0, ...original]; // [0, 1, 2, 3]

// Combinar arrays
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2]; // [1, 2, 3, 4]
```

#### 3. Array Methods Inmutables

```javascript
const numbers = [1, 2, 3, 4, 5];

// ✅ Métodos inmutables (retornan nuevo array)
numbers.map((x) => x * 2); // [2, 4, 6, 8, 10]
numbers.filter((x) => x > 2); // [3, 4, 5]
numbers.slice(1, 3); // [2, 3]
numbers.concat([6, 7]); // [1, 2, 3, 4, 5, 6, 7]

// ❌ Métodos mutables (modifican array original)
// numbers.push(6)     // Evitar
// numbers.pop()       // Evitar
// numbers.shift()     // Evitar
// numbers.unshift(0)  // Evitar
// numbers.splice()    // Evitar
// numbers.sort()      // Evitar (sin copiar antes)
```

#### 4. Object.freeze()

```javascript
const config = Object.freeze({
	apiUrl: 'https://api.example.com',
	timeout: 5000,
});

// Intento de modificación (falla silenciosamente en modo normal, error en strict mode)
config.timeout = 10000;
console.log(config.timeout); // 5000 (sin cambios)

// Nota: freeze() es shallow (solo primer nivel)
const user = Object.freeze({
	name: 'Alice',
	address: { city: 'Madrid' }, // ¡No está frozen!
});

user.address.city = 'Barcelona'; // ¡Funciona! (objeto anidado mutable)
```

#### 5. Deep Freeze (Congelado Profundo)

```javascript
function deepFreeze(obj) {
	// Congelar objeto actual
	Object.freeze(obj);

	// Congelar recursivamente todas las propiedades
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

const user = deepFreeze({
	name: 'Alice',
	address: {
		city: 'Madrid',
		country: 'Spain',
	},
});

// Ambos fallan
user.name = 'Bob'; // No funciona
user.address.city = 'Barcelona'; // No funciona
```

#### 6. Actualización Inmutable de Objetos Anidados

```javascript
// Estado complejo
const state = {
	user: {
		name: 'Alice',
		profile: {
			bio: 'Developer',
			social: {
				twitter: '@alice',
			},
		},
	},
};

// ❌ Mutable (problemático)
state.user.profile.social.twitter = '@alice_dev';

// ✅ Inmutable (correcto pero verbose)
const newState = {
	...state,
	user: {
		...state.user,
		profile: {
			...state.user.profile,
			social: {
				...state.user.profile.social,
				twitter: '@alice_dev',
			},
		},
	},
};
```

#### 7. Immutable Update Patterns

```javascript
// Patrón: Actualizar elemento en array
const todos = [
	{ id: 1, text: 'Learn FP', done: false },
	{ id: 2, text: 'Practice', done: false },
];

// Actualizar todo con id 1
const updated = todos.map((todo) =>
	todo.id === 1 ? { ...todo, done: true } : todo,
);

// Patrón: Eliminar elemento de array
const removed = todos.filter((todo) => todo.id !== 1);

// Patrón: Agregar elemento a array
const added = [
	...todos,
	{ id: 3, text: 'Build project', done: false },
];

// Patrón: Insertar en posición específica
function insertAt(array, index, item) {
	return [...array.slice(0, index), item, ...array.slice(index)];
}

// Patrón: Actualizar por índice
function updateAt(array, index, updater) {
	return array.map((item, i) => (i === index ? updater(item) : item));
}
```

### Bibliotecas de Inmutabilidad

```javascript
// Immer - Simplifica actualizaciones inmutables
import produce from 'immer';

const state = {
	user: {
		name: 'Alice',
		todos: [{ id: 1, text: 'Learn FP' }],
	},
};

// Con Immer, escribes código "mutable" que produce resultado inmutable
const newState = produce(state, (draft) => {
	draft.user.name = 'Bob';
	draft.user.todos.push({ id: 2, text: 'Practice' });
});

// Immutable.js - Estructuras de datos persistentes
import { Map, List } from 'immutable';

const map = Map({ a: 1, b: 2 });
const newMap = map.set('a', 10); // Nuevo Map
console.log(map.get('a')); // 1 (original)
console.log(newMap.get('a')); // 10 (nuevo)
```

---

## Pure Functions (Funciones Puras) {#pure-functions}

### ¿Qué es una Función Pura?

Una **función pura** cumple dos requisitos:

1. **Determinista** - Misma entrada → misma salida (siempre)
2. **Sin efectos secundarios** - No modifica nada fuera de su scope

### Ejemplos

```javascript
// ✅ PURA
function add(a, b) {
	return a + b;
}

// Siempre retorna lo mismo para mismas entradas
add(2, 3); // 5
add(2, 3); // 5
add(2, 3); // 5

// ✅ PURA
function multiply(numbers, factor) {
	return numbers.map((n) => n * factor);
}

// ❌ IMPURA - Depende de variable externa
let factor = 2;
function multiplyImpure(numbers) {
	return numbers.map((n) => n * factor); // Depende de 'factor'
}

// ❌ IMPURA - Modifica argumento
function addItemImpure(array, item) {
	array.push(item); // Mutación
	return array;
}

// ✅ PURA - Versión pura
function addItem(array, item) {
	return [...array, item]; // Nuevo array
}

// ❌ IMPURA - Tiene efectos secundarios
function saveUser(user) {
	console.log('Saving...'); // Side effect (I/O)
	database.save(user); // Side effect (I/O)
	return user;
}

// ❌ IMPURA - No determinista
function getRandom() {
	return Math.random(); // Diferente cada vez
}

// ❌ IMPURA - No determinista
function getTimestamp() {
	return Date.now(); // Diferente cada vez
}
```

### Efectos Secundarios Comunes

```javascript
// Side effects a evitar en funciones puras:

// 1. Modificar variables globales
let count = 0;
function incrementCount() {
	count++; // ❌ Modifica variable externa
}

// 2. I/O (Console, archivos, red)
function logAndReturn(x) {
	console.log(x); // ❌ I/O
	return x;
}

// 3. Modificar argumentos
function addProperty(obj) {
	obj.newProp = 'value'; // ❌ Mutación
	return obj;
}

// 4. Lanzar excepciones
function divide(a, b) {
	if (b === 0) throw new Error('Division by zero'); // ❌ Excepción
	return a / b;
}

// Alternativa pura (retornar Result type)
function safeDivide(a, b) {
	return b === 0
		? { success: false, error: 'Division by zero' }
		: { success: true, value: a / b };
}

// 5. Llamar funciones impuras
function processUser(user) {
	const timestamp = Date.now(); // ❌ Función impura
	return { ...user, createdAt: timestamp };
}

// Alternativa: Inyectar dependencias
function processUser(user, getCurrentTime) {
	const timestamp = getCurrentTime(); // Inyectado
	return { ...user, createdAt: timestamp };
}
```

### Beneficios de Funciones Puras

```javascript
// 1. FÁCIL DE TESTEAR
function add(a, b) {
	return a + b;
}

// Test simple, no necesita setup/teardown
expect(add(2, 3)).toBe(5);

// 2. MEMOIZACIÓN (Cache)
function memoize(fn) {
	const cache = new Map();
	return function (...args) {
		const key = JSON.stringify(args);
		if (cache.has(key)) {
			return cache.get(key);
		}
		const result = fn(...args);
		cache.set(key, result);
		return result;
	};
}

const expensiveCalculation = memoize((n) => {
	console.log('Calculating...');
	return n * n * n;
});

expensiveCalculation(5); // Logs "Calculating...", retorna 125
expensiveCalculation(5); // No log, retorna 125 (del cache)

// 3. PARALELIZACIÓN SEGURA
const numbers = [1, 2, 3, 4, 5];

// Seguro ejecutar en paralelo (función pura)
const squared = numbers.map((n) => n * n);

// 4. COMPOSICIÓN
const add10 = (x) => x + 10;
const multiply2 = (x) => x * 2;
const add10ThenMultiply2 = (x) => multiply2(add10(x));

add10ThenMultiply2(5); // (5 + 10) * 2 = 30

// 5. DEBUGGING FÁCIL
// Con funciones puras, solo necesitas ver inputs/output
// No necesitas debuggear estado global
```

### Separar Lógica Pura de Efectos

```javascript
// ✅ Patrón: Separar cálculo puro de efectos

// Funciones puras (lógica de negocio)
function calculateTotal(items) {
	return items.reduce(
		(sum, item) => sum + item.price * item.quantity,
		0,
	);
}

function applyDiscount(total, discount) {
	return total * (1 - discount);
}

function formatCurrency(amount) {
	return `$${amount.toFixed(2)}`;
}

// Funciones impuras (efectos)
function saveOrder(order) {
	// I/O con base de datos
	return database.save(order);
}

function sendEmail(to, message) {
	// I/O con servicio de email
	return emailService.send(to, message);
}

// Orquestación (combina puras e impuras)
async function processOrder(items, discount, userEmail) {
	// Toda la lógica pura primero
	const total = calculateTotal(items);
	const finalTotal = applyDiscount(total, discount);
	const formatted = formatCurrency(finalTotal);

	const order = {
		items,
		total: finalTotal,
		discount,
		createdAt: Date.now(),
	};

	// Efectos al final
	await saveOrder(order);
	await sendEmail(userEmail, `Your order total: ${formatted}`);

	return order;
}
```

---

## Function Composition {#function-composition}

### ¿Qué es?

**Composición de funciones** es el proceso de combinar dos o más funciones para producir una nueva función.

### Matemáticamente

```
(f ∘ g)(x) = f(g(x))
```

### Composición Manual

```javascript
const add10 = (x) => x + 10;
const multiply2 = (x) => x * 2;
const subtract5 = (x) => x - 5;

// Composición manual (de derecha a izquierda)
const result = subtract5(multiply2(add10(5)));
// 5 -> add10 -> 15 -> multiply2 -> 30 -> subtract5 -> 25

console.log(result); // 25
```

### Función compose()

```javascript
// compose: derecha a izquierda (como en matemáticas)
function compose(...fns) {
	return function (x) {
		return fns.reduceRight((acc, fn) => fn(acc), x);
	};
}

const add10 = (x) => x + 10;
const multiply2 = (x) => x * 2;
const subtract5 = (x) => x - 5;

const calculate = compose(subtract5, multiply2, add10);

console.log(calculate(5)); // 25
// Ejecución: 5 -> add10(15) -> multiply2(30) -> subtract5(25)
```

### Función pipe()

```javascript
// pipe: izquierda a derecha (más intuitivo)
function pipe(...fns) {
	return function (x) {
		return fns.reduce((acc, fn) => fn(acc), x);
	};
}

const calculate = pipe(add10, multiply2, subtract5);

console.log(calculate(5)); // 25
// Ejecución: 5 -> add10(15) -> multiply2(30) -> subtract5(25)
```

### Ejemplo Práctico: Procesamiento de Datos

```javascript
const users = [
	{ name: 'alice', age: 30, active: true },
	{ name: 'bob', age: 25, active: false },
	{ name: 'charlie', age: 35, active: true },
];

// Funciones pequeñas y componibles
const filterActive = (users) => users.filter((u) => u.active);
const sortByAge = (users) => [...users].sort((a, b) => a.age - b.age);
const mapToNames = (users) => users.map((u) => u.name);
const capitalizeAll = (names) => names.map((n) => n.toUpperCase());

// Sin composición (verbose)
const result1 = capitalizeAll(
	mapToNames(sortByAge(filterActive(users))),
);

// Con pipe (más legible)
const processUsers = pipe(
	filterActive,
	sortByAge,
	mapToNames,
	capitalizeAll,
);

const result2 = processUsers(users);
console.log(result2); // ["ALICE", "CHARLIE"]
```

### Composición con Múltiples Argumentos

```javascript
// Problema: compose/pipe solo funciona con funciones unarias (1 argumento)

// Solución 1: Currying (ver siguiente sección)
const add = (a) => (b) => a + b;
const multiply = (a) => (b) => a * b;

const calculate = pipe(add(10), multiply(2));
console.log(calculate(5)); // (5 + 10) * 2 = 30

// Solución 2: Funciones wrapper
const addWrapper = (x) => x + 10;
const multiplyWrapper = (x) => x * 2;

const calculate2 = pipe(addWrapper, multiplyWrapper);
console.log(calculate2(5)); // 30
```

### Composición Asíncrona

```javascript
// composeAsync para funciones async
function composeAsync(...fns) {
	return function (x) {
		return fns.reduceRight(
			(acc, fn) => acc.then(fn),
			Promise.resolve(x),
		);
	};
}

// pipeAsync para funciones async
function pipeAsync(...fns) {
	return function (x) {
		return fns.reduce((acc, fn) => acc.then(fn), Promise.resolve(x));
	};
}

// Funciones async
const fetchUser = async (id) => {
	return { id, name: 'Alice', posts: [] };
};

const fetchPosts = async (user) => {
	const posts = [{ id: 1, title: 'Post 1' }];
	return { ...user, posts };
};

const formatUser = async (user) => {
	return `${user.name} has ${user.posts.length} posts`;
};

// Usar pipeAsync
const getUserInfo = pipeAsync(fetchUser, fetchPosts, formatUser);

getUserInfo(123).then(console.log); // "Alice has 1 posts"
```

### Debugging de Composiciones

```javascript
// Función helper para debugging
const trace = (label) => (value) => {
	console.log(`${label}:`, value);
	return value;
};

const calculate = pipe(
	trace('input'),
	add10,
	trace('after add10'),
	multiply2,
	trace('after multiply2'),
	subtract5,
	trace('result'),
);

calculate(5);
// Logs:
// input: 5
// after add10: 15
// after multiply2: 30
// result: 25
```

---

## Currying y Partial Application {#currying}

### Currying

**Currying** es transformar una función de múltiples argumentos en una secuencia de funciones de un solo argumento.

```javascript
// Función normal
function add(a, b, c) {
	return a + b + c;
}

add(1, 2, 3); // 6

// Versión curried
function addCurried(a) {
	return function (b) {
		return function (c) {
			return a + b + c;
		};
	};
}

addCurried(1)(2)(3); // 6

// Versión curried con arrow functions
const addCurriedArrow = (a) => (b) => (c) => a + b + c;

addCurriedArrow(1)(2)(3); // 6
```

### Ventajas del Currying

```javascript
const multiply = (a) => (b) => a * b;

// Crear funciones especializadas
const double = multiply(2);
const triple = multiply(3);
const quadruple = multiply(4);

console.log(double(5)); // 10
console.log(triple(5)); // 15
console.log(quadruple(5)); // 20

// Reutilización
const numbers = [1, 2, 3, 4, 5];
console.log(numbers.map(double)); // [2, 4, 6, 8, 10]
console.log(numbers.map(triple)); // [3, 6, 9, 12, 15]
```

### Función curry() Universal

```javascript
// Función curry que funciona con cualquier función
function curry(fn) {
	return function curried(...args) {
		if (args.length >= fn.length) {
			// Suficientes argumentos, ejecutar
			return fn.apply(this, args);
		} else {
			// Faltan argumentos, retornar función parcial
			return function (...args2) {
				return curried.apply(this, args.concat(args2));
			};
		}
	};
}

// Uso
function sum(a, b, c) {
	return a + b + c;
}

const curriedSum = curry(sum);

console.log(curriedSum(1)(2)(3)); // 6
console.log(curriedSum(1, 2)(3)); // 6
console.log(curriedSum(1)(2, 3)); // 6
console.log(curriedSum(1, 2, 3)); // 6
```

### Partial Application

**Partial application** es fijar algunos argumentos de una función, produciendo una nueva función con menos argumentos.

```javascript
// Función normal
function greet(greeting, name) {
	return `${greeting}, ${name}!`;
}

// Partial application manual
function sayHello(name) {
	return greet('Hello', name);
}

console.log(sayHello('Alice')); // "Hello, Alice!"

// Función partial() genérica
function partial(fn, ...fixedArgs) {
	return function (...remainingArgs) {
		return fn(...fixedArgs, ...remainingArgs);
	};
}

const sayHello2 = partial(greet, 'Hello');
const sayGoodbye = partial(greet, 'Goodbye');

console.log(sayHello2('Alice')); // "Hello, Alice!"
console.log(sayGoodbye('Bob')); // "Goodbye, Bob!"
```

### Diferencia: Currying vs Partial Application

```javascript
// CURRYING - Siempre retorna funciones unarias
const addCurried = (a) => (b) => (c) => a + b + c;
addCurried(1)(2)(3); // Solo puedes pasar 1 argumento a la vez

// PARTIAL APPLICATION - Puede fijar cualquier número de argumentos
function add(a, b, c) {
	return a + b + c;
}

const add1 = partial(add, 1); // Fija 1 argumento
add1(2, 3); // Puedes pasar múltiples argumentos restantes
```

### Ejemplo Práctico: Configuración

```javascript
// Función genérica para fetch
const fetchWithOptions = (baseUrl) => (endpoint) => (options) =>
	fetch(`${baseUrl}${endpoint}`, options);

// Configurar para nuestra API
const api = fetchWithOptions('https://api.example.com');

// Endpoints específicos
const getUsers = api('/users');
const getPosts = api('/posts');

// Usar con diferentes opciones
getUsers({ method: 'GET' }).then((r) => r.json());
getPosts({
	method: 'GET',
	headers: { Authorization: 'Bearer token' },
}).then((r) => r.json());
```

### Ejemplo Práctico: Validación

```javascript
// Validadores curried
const minLength = (min) => (str) => str.length >= min;
const maxLength = (max) => (str) => str.length <= max;
const includes = (substr) => (str) => str.includes(substr);
const matches = (regex) => (str) => regex.test(str);

// Crear validadores específicos
const isValidPassword = (password) =>
	minLength(8)(password) &&
	maxLength(50)(password) &&
	matches(/[A-Z]/)(password) &&
	matches(/[0-9]/)(password);

const isValidEmail = (email) =>
	includes('@')(email) &&
	matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)(email);

// Usar
console.log(isValidPassword('Pass1234')); // true
console.log(isValidEmail('user@example.com')); // true
```

### Currying en Composición

```javascript
// Las funciones curried se componen naturalmente
const map = (fn) => (array) => array.map(fn);
const filter = (predicate) => (array) => array.filter(predicate);
const reduce = (fn, initial) => (array) => array.reduce(fn, initial);

const double = (x) => x * 2;
const isEven = (x) => x % 2 === 0;
const sum = (acc, x) => acc + x;

// Componer pipeline
const processNumbers = pipe(
	filter(isEven), // Filtrar pares
	map(double), // Duplicar
	reduce(sum, 0), // Sumar
);

const numbers = [1, 2, 3, 4, 5, 6];
console.log(processNumbers(numbers)); // 24 (2+4+6 duplicados = 4+8+12 = 24)
```

---

## Point-Free Style {#point-free-style}

### ¿Qué es?

**Point-Free Style** (también llamado "tacit programming") es escribir funciones sin mencionar explícitamente sus argumentos.

### Comparación

```javascript
// Con puntos (explícito)
const double = (x) => x * 2;
const numbers = [1, 2, 3];
const doubled = numbers.map((x) => double(x));

// Point-free (implícito)
const doubled2 = numbers.map(double);
```

### Ventajas

✅ Más conciso
✅ Menos ruido sintáctico
✅ Enfocado en la transformación, no en los datos
✅ Fácil de componer

### Ejemplos

```javascript
// ❌ No point-free
const getNames = (users) => users.map((user) => user.name);

// ✅ Point-free
const prop = (key) => (obj) => obj[key];
const map = (fn) => (array) => array.map(fn);
const getNames2 = map(prop('name'));

// ❌ No point-free
const filterAdults = (users) =>
	users.filter((user) => user.age >= 18);

// ✅ Point-free
const filter = (predicate) => (array) => array.filter(predicate);
const gte = (min) => (value) => value >= min;
const filterAdults2 = filter((user) => gte(18)(user.age));

// ❌ No point-free
const sumAll = (numbers) => numbers.reduce((acc, n) => acc + n, 0);

// ✅ Point-free
const reduce = (fn, initial) => (array) => array.reduce(fn, initial);
const add = (a, b) => a + b;
const sumAll2 = reduce(add, 0);
```

### Cuándo Usar Point-Free

```javascript
// ✅ BIEN: Mejora legibilidad
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(double); // Claro

// ❌ MAL: Reduce legibilidad
const processUser = pipe(
	prop('profile'),
	prop('settings'),
	prop('notifications'),
	prop('email'),
	filter(prop('enabled')),
	map(prop('address')),
); // Demasiado abstracto, difícil de seguir

// ✅ MEJOR: Balance
const getEmailAddresses = (user) => {
	const notifications = user.profile.settings.notifications.email;
	return notifications.filter((n) => n.enabled).map((n) => n.address);
};
```

### Utilidades Point-Free

```javascript
// Biblioteca de utilidades point-free
const identity = (x) => x;
const constant = (x) => () => x;
const prop = (key) => (obj) => obj[key];
const propEq = (key, value) => (obj) => obj[key] === value;
const map = (fn) => (array) => array.map(fn);
const filter = (fn) => (array) => array.filter(fn);
const reduce = (fn, init) => (array) => array.reduce(fn, init);
const compose =
	(...fns) =>
	(x) =>
		fns.reduceRight((acc, fn) => fn(acc), x);
const pipe =
	(...fns) =>
	(x) =>
		fns.reduce((acc, fn) => fn(acc), x);

// Uso
const users = [
	{ name: 'Alice', age: 30, active: true },
	{ name: 'Bob', age: 25, active: false },
	{ name: 'Charlie', age: 35, active: true },
];

const getActiveUserNames = pipe(
	filter(propEq('active', true)),
	map(prop('name')),
);

console.log(getActiveUserNames(users)); // ["Alice", "Charlie"]
```

---

## Functors {#functors}

### ¿Qué es un Functor?

Un **Functor** es una estructura de datos que implementa un método `map` que:

1. Aplica una función a los valores dentro
2. Retorna un nuevo Functor del mismo tipo
3. Preserva la estructura

### Arrays como Functors

```javascript
// Array es un Functor
const numbers = [1, 2, 3];

const doubled = numbers.map((x) => x * 2);
// [1, 2, 3] -> [2, 4, 6]

// Composición de map
const result = numbers
	.map((x) => x * 2)
	.map((x) => x + 1)
	.map((x) => x / 2);
// [1, 2, 3] -> [2, 4, 6] -> [3, 5, 7] -> [1.5, 2.5, 3.5]
```

### Leyes de los Functors

```javascript
// LEY 1: Identidad
// functor.map(x => x) === functor
const arr = [1, 2, 3];
const identity = (x) => x;
console.log(arr.map(identity)); // [1, 2, 3] (sin cambios)

// LEY 2: Composición
// functor.map(compose(f, g)) === functor.map(g).map(f)
const f = (x) => x * 2;
const g = (x) => x + 1;

const option1 = arr.map((x) => f(g(x)));
const option2 = arr.map(g).map(f);

console.log(option1); // [4, 6, 8]
console.log(option2); // [4, 6, 8] (mismo resultado)
```

### Crear un Functor Personalizado: Box

```javascript
class Box {
	constructor(value) {
		this._value = value;
	}

	map(fn) {
		return new Box(fn(this._value));
	}

	// Método helper para extraer valor
	fold(fn) {
		return fn(this._value);
	}

	// Método para inspección
	toString() {
		return `Box(${this._value})`;
	}

	// Método estático para crear
	static of(value) {
		return new Box(value);
	}
}

// Uso
const result = Box.of(5)
	.map((x) => x * 2) // Box(10)
	.map((x) => x + 1) // Box(11)
	.map((x) => x / 2) // Box(5.5)
	.fold((x) => x); // 5.5 (extraer valor)

console.log(result); // 5.5
```

### Functor Maybe (manejo de null/undefined)

```javascript
class Maybe {
	constructor(value) {
		this._value = value;
	}

	static of(value) {
		return new Maybe(value);
	}

	isNothing() {
		return this._value === null || this._value === undefined;
	}

	map(fn) {
		return this.isNothing() ? this : Maybe.of(fn(this._value));
	}

	fold(onNothing, onJust) {
		return this.isNothing() ? onNothing() : onJust(this._value);
	}

	toString() {
		return this.isNothing() ? 'Nothing' : `Just(${this._value})`;
	}
}

// Uso
const user = { name: 'Alice', address: { city: 'Madrid' } };

const getCity = (user) =>
	Maybe.of(user)
		.map((u) => u.address)
		.map((a) => a.city)
		.fold(
			() => 'Unknown city',
			(city) => city,
		);

console.log(getCity(user)); // "Madrid"

const userWithoutAddress = { name: 'Bob' };
console.log(getCity(userWithoutAddress)); // "Unknown city"
```

### Functor Either (manejo de errores)

```javascript
class Left {
	constructor(value) {
		this._value = value;
	}

	map(fn) {
		return this; // No aplica función (contiene error)
	}

	fold(onLeft, onRight) {
		return onLeft(this._value);
	}

	toString() {
		return `Left(${this._value})`;
	}
}

class Right {
	constructor(value) {
		this._value = value;
	}

	map(fn) {
		return new Right(fn(this._value));
	}

	fold(onLeft, onRight) {
		return onRight(this._value);
	}

	toString() {
		return `Right(${this._value})`;
	}
}

// Helpers
const Either = {
	left: (value) => new Left(value),
	right: (value) => new Right(value),
	of: (value) => new Right(value),
	tryCatch: (fn) => {
		try {
			return Either.right(fn());
		} catch (error) {
			return Either.left(error);
		}
	},
};

// Uso
function divide(a, b) {
	return b === 0
		? Either.left('Division by zero')
		: Either.right(a / b);
}

const result1 = divide(10, 2)
	.map((x) => x * 2)
	.map((x) => x + 1)
	.fold(
		(error) => `Error: ${error}`,
		(value) => `Result: ${value}`,
	);

console.log(result1); // "Result: 11"

const result2 = divide(10, 0)
	.map((x) => x * 2) // No se ejecuta
	.map((x) => x + 1) // No se ejecuta
	.fold(
		(error) => `Error: ${error}`,
		(value) => `Result: ${value}`,
	);

console.log(result2); // "Error: Division by zero"
```

---

## Monads {#monads}

### ¿Qué es un Monad?

Un **Monad** es un Functor con dos operaciones adicionales:

1. **of** (también llamado `return` o `unit`) - Poner un valor en el contexto
2. **flatMap** (también llamado `bind` o `>>=`) - Aplicar función que retorna monad

### Por qué necesitamos Monads

```javascript
// Problema con map anidado
const user = Maybe.of({ name: 'Alice', address: { city: 'Madrid' } });

const getCity = (address) => Maybe.of(address.city);

// Con map, obtenemos Maybe(Maybe("Madrid"))
const badResult = user.map((u) => u.address).map(getCity);
// Maybe(Maybe("Madrid")) ❌

// Con flatMap, obtenemos Maybe("Madrid")
const goodResult = user.map((u) => u.address).flatMap(getCity);
// Maybe("Madrid") ✅
```

### Implementar flatMap en Maybe

```javascript
class Maybe {
	constructor(value) {
		this._value = value;
	}

	static of(value) {
		return new Maybe(value);
	}

	isNothing() {
		return this._value === null || this._value === undefined;
	}

	map(fn) {
		return this.isNothing() ? this : Maybe.of(fn(this._value));
	}

	// flatMap (también llamado chain o bind)
	flatMap(fn) {
		return this.isNothing() ? this : fn(this._value);
	}

	// Alias
	chain(fn) {
		return this.flatMap(fn);
	}

	fold(onNothing, onJust) {
		return this.isNothing() ? onNothing() : onJust(this._value);
	}
}

// Uso
const parseJSON = (str) => {
	try {
		return Maybe.of(JSON.parse(str));
	} catch (e) {
		return Maybe.of(null);
	}
};

const getUser = (json) => Maybe.of(json.user);
const getName = (user) => Maybe.of(user.name);

const result = parseJSON('{"user": {"name": "Alice"}}')
	.flatMap(getUser)
	.flatMap(getName)
	.fold(
		() => 'Unknown',
		(name) => name,
	);

console.log(result); // "Alice"
```

### Leyes de los Monads

```javascript
// LEY 1: Left Identity
// Monad.of(x).flatMap(f) === f(x)
const double = (x) => Maybe.of(x * 2);
const a = Maybe.of(5).flatMap(double);
const b = double(5);
// a y b son equivalentes

// LEY 2: Right Identity
// m.flatMap(Monad.of) === m
const m = Maybe.of(5);
const c = m.flatMap(Maybe.of);
// m y c son equivalentes

// LEY 3: Associativity
// m.flatMap(f).flatMap(g) === m.flatMap(x => f(x).flatMap(g))
const add1 = (x) => Maybe.of(x + 1);
const multiply2 = (x) => Maybe.of(x * 2);

const d = Maybe.of(5).flatMap(add1).flatMap(multiply2);
const e = Maybe.of(5).flatMap((x) => add1(x).flatMap(multiply2));
// d y e son equivalentes
```

### Promise como Monad

```javascript
// Promise es un Monad!

// of
Promise.resolve(5); // Monad.of(5)

// flatMap (en Promise se llama .then())
Promise.resolve(5)
	.then((x) => Promise.resolve(x * 2)) // flatMap
	.then((x) => Promise.resolve(x + 1)) // flatMap
	.then(console.log); // 11
```

### Monad IO (para efectos)

```javascript
class IO {
	constructor(effect) {
		this._effect = effect;
	}

	static of(value) {
		return new IO(() => value);
	}

	map(fn) {
		return new IO(() => fn(this._effect()));
	}

	flatMap(fn) {
		return new IO(() => fn(this._effect())._effect());
	}

	run() {
		return this._effect();
	}
}

// Uso
const getInput = () => IO.of('Alice');
const greet = (name) => IO.of(`Hello, ${name}!`);
const log = (message) =>
	new IO(() => {
		console.log(message);
		return message;
	});

// Componer IO operations (puras hasta run())
const program = getInput().flatMap(greet).flatMap(log);

// Ejecutar efectos
program.run(); // Logs: "Hello, Alice!"
```

### Ejemplo Práctico: Validación con Either Monad

```javascript
class Left {
	constructor(value) {
		this._value = value;
	}
	map(fn) {
		return this;
	}
	flatMap(fn) {
		return this;
	}
	fold(onLeft, onRight) {
		return onLeft(this._value);
	}
}

class Right {
	constructor(value) {
		this._value = value;
	}
	map(fn) {
		return new Right(fn(this._value));
	}
	flatMap(fn) {
		return fn(this._value);
	}
	fold(onLeft, onRight) {
		return onRight(this._value);
	}
}

const Either = {
	left: (x) => new Left(x),
	right: (x) => new Right(x),
	of: (x) => new Right(x),
};

// Validadores que retornan Either
const validateEmail = (email) =>
	email.includes('@')
		? Either.right(email)
		: Either.left('Invalid email format');

const validateLength = (str) =>
	str.length >= 3
		? Either.right(str)
		: Either.left('String too short');

const validateNotEmpty = (str) =>
	str.trim() !== ''
		? Either.right(str)
		: Either.left('String is empty');

// Componer validaciones
const validateUserEmail = (email) =>
	Either.of(email)
		.flatMap(validateNotEmpty)
		.flatMap(validateLength)
		.flatMap(validateEmail);

console.log(
	validateUserEmail('user@example.com').fold(
		(e) => e,
		(v) => v,
	),
);
// "user@example.com"

console.log(
	validateUserEmail('ab').fold(
		(e) => e,
		(v) => v,
	),
);
// "String too short"

console.log(
	validateUserEmail('invalid').fold(
		(e) => e,
		(v) => v,
	),
);
// "Invalid email format"
```

---

## Transducers {#transducers}

### ¿Qué son?

**Transducers** son funciones componibles que transforman datos sin crear estructuras intermedias.

### Problema: Múltiples Iteraciones

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// ❌ Crea arrays intermedios (ineficiente)
const result = numbers
	.map((x) => x * 2) // Array intermedio 1
	.filter((x) => x > 10) // Array intermedio 2
	.map((x) => x + 1); // Array intermedio 3

// Se crean 3 arrays temporales
```

### Solución: Transducers

```javascript
// Transducer básico
const map = (fn) => (reducer) => (acc, value) =>
	reducer(acc, fn(value));

const filter = (predicate) => (reducer) => (acc, value) =>
	predicate(value) ? reducer(acc, value) : acc;

// Composición
const compose =
	(...fns) =>
	(x) =>
		fns.reduceRight((acc, fn) => fn(acc), x);

// Reducer básico
const arrayPush = (acc, value) => {
	acc.push(value);
	return acc;
};

// Transducers
const double = map((x) => x * 2);
const greaterThan10 = filter((x) => x > 10);
const add1 = map((x) => x + 1);

// Componer transducers
const transducer = compose(double, greaterThan10, add1);

// Aplicar en una sola pasada
const result = numbers.reduce(transducer(arrayPush), []);

console.log(result); // [13, 15, 17, 19, 21]
// Solo 1 iteración, sin arrays intermedios
```

### Transducers Implementación Completa

```javascript
// Librería de transducers
const Transducers = {
	// map transducer
	map: (fn) => (reducer) => ({
		'@@transducer/init': () => reducer['@@transducer/init'](),
		'@@transducer/result': (acc) =>
			reducer['@@transducer/result'](acc),
		'@@transducer/step': (acc, value) =>
			reducer['@@transducer/step'](acc, fn(value)),
	}),

	// filter transducer
	filter: (predicate) => (reducer) => ({
		'@@transducer/init': () => reducer['@@transducer/init'](),
		'@@transducer/result': (acc) =>
			reducer['@@transducer/result'](acc),
		'@@transducer/step': (acc, value) =>
			predicate(value)
				? reducer['@@transducer/step'](acc, value)
				: acc,
	}),

	// take transducer
	take: (n) => (reducer) => {
		let taken = 0;
		return {
			'@@transducer/init': () => reducer['@@transducer/init'](),
			'@@transducer/result': (acc) =>
				reducer['@@transducer/result'](acc),
			'@@transducer/step': (acc, value) => {
				if (taken < n) {
					taken++;
					return reducer['@@transducer/step'](acc, value);
				}
				return acc;
			},
		};
	},

	// compose
	compose:
		(...fns) =>
		(x) =>
			fns.reduceRight((acc, fn) => fn(acc), x),

	// transduce helper
	transduce: (transducer, reducer, init, collection) => {
		const xform = transducer(reducer);
		return collection.reduce(
			xform['@@transducer/step'].bind(xform),
			init,
		);
	},
};
```

### Ventajas de Transducers

✅ **Performance** - Una sola iteración
✅ **Memoria** - Sin estructuras intermedias
✅ **Composable** - Combinar transformaciones
✅ **Reutilizable** - Funciona con cualquier estructura de datos

---

## Higher-Order Functions Avanzadas {#higher-order-functions}

### Memoization

```javascript
function memoize(fn) {
	const cache = new Map();
	return function (...args) {
		const key = JSON.stringify(args);
		if (cache.has(key)) {
			return cache.get(key);
		}
		const result = fn(...args);
		cache.set(key, result);
		return result;
	};
}

// Fibonacci sin memoization (lento)
function fib(n) {
	if (n <= 1) return n;
	return fib(n - 1) + fib(n - 2);
}

// Fibonacci con memoization (rápido)
const fibMemo = memoize(function fib(n) {
	if (n <= 1) return n;
	return fibMemo(n - 1) + fibMemo(n - 2);
});

console.time('sin memo');
fib(35); // Muy lento
console.timeEnd('sin memo');

console.time('con memo');
fibMemo(35); // Muy rápido
console.timeEnd('con memo');
```

### Debounce y Throttle

```javascript
// Debounce - Ejecutar después de inactividad
function debounce(fn, delay) {
	let timeoutId;
	return function (...args) {
		clearTimeout(timeoutId);
		timeoutId = setTimeout(() => fn(...args), delay);
	};
}

// Throttle - Ejecutar máximo una vez por intervalo
function throttle(fn, interval) {
	let lastTime = 0;
	return function (...args) {
		const now = Date.now();
		if (now - lastTime >= interval) {
			lastTime = now;
			fn(...args);
		}
	};
}

// Uso
const searchAPI = debounce((query) => {
	console.log('Searching for:', query);
}, 300);

const trackScroll = throttle(() => {
	console.log('Scroll position:', window.scrollY);
}, 1000);
```

### Once

```javascript
function once(fn) {
	let called = false;
	let result;
	return function (...args) {
		if (!called) {
			called = true;
			result = fn(...args);
		}
		return result;
	};
}

const initialize = once(() => {
	console.log('Initializing...');
	return { initialized: true };
});

initialize(); // Logs "Initializing..."
initialize(); // No log (no se ejecuta)
initialize(); // No log (no se ejecuta)
```

---

## Lazy Evaluation {#lazy-evaluation}

### ¿Qué es?

**Lazy evaluation** retrasa la evaluación de una expresión hasta que su valor sea necesario.

### Generators para Lazy Evaluation

```javascript
// Secuencia infinita lazy
function* naturals() {
	let n = 0;
	while (true) {
		yield n++;
	}
}

function* take(n, iterable) {
	let count = 0;
	for (const value of iterable) {
		if (count >= n) break;
		yield value;
		count++;
	}
}

function* map(fn, iterable) {
	for (const value of iterable) {
		yield fn(value);
	}
}

function* filter(predicate, iterable) {
	for (const value of iterable) {
		if (predicate(value)) yield value;
	}
}

// Uso
const numbers = naturals();
const evens = filter((x) => x % 2 === 0, numbers);
const squared = map((x) => x * x, evens);
const first10 = take(10, squared);

console.log([...first10]); // [0, 4, 16, 36, 64, 100, 144, 196, 256, 324]
```

---

## Recursion Optimization {#recursion-optimization}

### Tail Call Optimization (TCO)

```javascript
// ❌ No tail recursive (acumula stack)
function factorial(n) {
	if (n === 0) return 1;
	return n * factorial(n - 1); // Operación después de recursión
}

// ✅ Tail recursive (optimizable)
function factorialTCO(n, acc = 1) {
	if (n === 0) return acc;
	return factorialTCO(n - 1, n * acc); // Llamada final es recursión
}

// Nota: JavaScript no siempre optimiza TCO,
// pero es una buena práctica
```

### Trampoline para Stack Safety

```javascript
function trampoline(fn) {
	return function (...args) {
		let result = fn(...args);
		while (typeof result === 'function') {
			result = result();
		}
		return result;
	};
}

// Factorial con trampoline
function factorialTramp(n, acc = 1) {
	if (n === 0) return acc;
	return () => factorialTramp(n - 1, n * acc);
}

const factorial = trampoline(factorialTramp);

console.log(factorial(10000)); // No stack overflow
```

---

## 🎓 Conclusión

¡Has completado la guía de **Programación Funcional**! 🎉

Ahora dominas:

1. ✅ **Inmutabilidad** - Datos que no cambian
2. ✅ **Pure Functions** - Sin efectos secundarios
3. ✅ **Function Composition** - Combinar funciones
4. ✅ **Currying** - Funciones de un argumento
5. ✅ **Partial Application** - Fijar argumentos
6. ✅ **Point-Free Style** - Sin mencionar argumentos
7. ✅ **Functors** - Estructuras mapeables
8. ✅ **Monads** - Composición de contextos
9. ✅ **Transducers** - Transformaciones eficientes
10. ✅ **Higher-Order Functions** - Funciones de funciones
11. ✅ **Lazy Evaluation** - Evaluación diferida
12. ✅ **Recursion** - Optimización de recursión

### 📚 Próximos Pasos

1. Completa los **20 ejercicios** de práctica
2. Implementa la **biblioteca de utilidades funcionales**
3. Continúa con **Patrones de Diseño**

---

**¡Sigue practicando la programación funcional! 🚀**
