/**
 * EJERCICIOS DE PROGRAMACIÓN FUNCIONAL
 *
 * Instrucciones:
 * - Completa cada función según la descripción
 * - Todos los ejercicios deben usar principios funcionales
 * - Evita mutaciones y efectos secundarios
 * - Descomenta los tests para validar tu solución
 */

// ============================================================================
// EJERCICIO 1: Inmutabilidad Básica
// ============================================================================
/**
 * Actualizar un objeto de manera inmutable
 *
 * @param {Object} user - Usuario original
 * @param {Object} updates - Propiedades a actualizar
 * @returns {Object} - Nuevo usuario con actualizaciones
 */
function updateUser(user, updates) {
	// TODO: Retornar nuevo objeto con las actualizaciones
	// No modificar el objeto original
}

// Tests
// const user = { name: 'Alice', age: 30, city: 'Madrid' };
// const updated = updateUser(user, { age: 31, email: 'alice@example.com' });
// console.log(user); // { name: 'Alice', age: 30, city: 'Madrid' } (sin cambios)
// console.log(updated); // { name: 'Alice', age: 31, city: 'Madrid', email: 'alice@example.com' }

// ============================================================================
// EJERCICIO 2: Inmutabilidad con Arrays
// ============================================================================
/**
 * Agregar, actualizar y eliminar elementos de un array inmutablemente
 */
const ArrayOps = {
	/**
	 * Agregar elemento al final
	 * @param {Array} arr - Array original
	 * @param {*} item - Elemento a agregar
	 */
	append(arr, item) {
		// TODO: Retornar nuevo array con item al final
	},

	/**
	 * Actualizar elemento en índice específico
	 * @param {Array} arr - Array original
	 * @param {number} index - Índice a actualizar
	 * @param {*} newValue - Nuevo valor
	 */
	updateAt(arr, index, newValue) {
		// TODO: Retornar nuevo array con valor actualizado
	},

	/**
	 * Eliminar elemento en índice específico
	 * @param {Array} arr - Array original
	 * @param {number} index - Índice a eliminar
	 */
	removeAt(arr, index) {
		// TODO: Retornar nuevo array sin el elemento
	},
};

// Tests
// const nums = [1, 2, 3];
// console.log(ArrayOps.append(nums, 4)); // [1, 2, 3, 4]
// console.log(ArrayOps.updateAt(nums, 1, 20)); // [1, 20, 3]
// console.log(ArrayOps.removeAt(nums, 1)); // [1, 3]
// console.log(nums); // [1, 2, 3] (sin cambios)

// ============================================================================
// EJERCICIO 3: Pure Functions
// ============================================================================
/**
 * Calcular el total de un carrito de compras
 *
 * @param {Array} items - Array de objetos { name, price, quantity }
 * @param {number} taxRate - Tasa de impuesto (ej: 0.21 para 21%)
 * @returns {Object} - { subtotal, tax, total }
 */
function calculateCartTotal(items, taxRate) {
	// TODO: Calcular subtotal, impuesto y total de manera pura
	// No usar variables externas
	// Retornar objeto con los 3 valores
}

// Tests
// const cart = [
//   { name: 'Book', price: 10, quantity: 2 },
//   { name: 'Pen', price: 2, quantity: 5 },
// ];
// console.log(calculateCartTotal(cart, 0.21));
// // { subtotal: 30, tax: 6.3, total: 36.3 }

// ============================================================================
// EJERCICIO 4: Separar Lógica Pura de Efectos
// ============================================================================
/**
 * Procesar pedido separando lógica pura de efectos
 */

// Funciones puras (lógica de negocio)
function validateOrder(order) {
	// TODO: Validar que order tenga: items (array no vacío), customer (string), total (number > 0)
	// Retornar { isValid: boolean, errors: Array }
}

function calculateDiscount(total, customerType) {
	// TODO: Aplicar descuento basado en tipo de cliente
	// 'premium' -> 20%, 'regular' -> 10%, 'new' -> 5%
	// Retornar { original: number, discount: number, final: number }
}

function formatOrderSummary(order, discountInfo) {
	// TODO: Retornar string formateado con resumen del pedido
	// Ejemplo: "Order for Alice: $100 -> $80 (20% discount)"
}

// Función impura (orquestación)
function processOrder(order) {
	// TODO: Usar las funciones puras de arriba
	// 1. Validar orden
	// 2. Si es válida, calcular descuento
	// 3. Formatear resumen
	// 4. Retornar resultado
}

// Tests
// const order = {
//   items: [{ name: 'Book', price: 100 }],
//   customer: 'Alice',
//   customerType: 'premium',
//   total: 100
// };
// console.log(processOrder(order));

// ============================================================================
// EJERCICIO 5: Function Composition - compose()
// ============================================================================
/**
 * Implementar función compose que compone funciones de derecha a izquierda
 *
 * @param {...Function} fns - Funciones a componer
 * @returns {Function} - Función compuesta
 */
function compose(...fns) {
	// TODO: Implementar compose
	// compose(f, g, h)(x) debe ejecutar f(g(h(x)))
}

// Tests
// const add10 = (x) => x + 10;
// const multiply2 = (x) => x * 2;
// const subtract5 = (x) => x - 5;
// const calculate = compose(subtract5, multiply2, add10);
// console.log(calculate(5)); // (5 + 10) * 2 - 5 = 25

// ============================================================================
// EJERCICIO 6: Function Composition - pipe()
// ============================================================================
/**
 * Implementar función pipe que compone funciones de izquierda a derecha
 *
 * @param {...Function} fns - Funciones a componer
 * @returns {Function} - Función compuesta
 */
function pipe(...fns) {
	// TODO: Implementar pipe
	// pipe(f, g, h)(x) debe ejecutar h(g(f(x)))
}

// Tests
// const calculate2 = pipe(add10, multiply2, subtract5);
// console.log(calculate2(5)); // (5 + 10) * 2 - 5 = 25

// ============================================================================
// EJERCICIO 7: Procesamiento de Datos con Composición
// ============================================================================
/**
 * Procesar array de usuarios usando composición
 */

const users = [
	{ name: 'alice', age: 30, active: true, salary: 50000 },
	{ name: 'bob', age: 25, active: false, salary: 45000 },
	{ name: 'charlie', age: 35, active: true, salary: 60000 },
	{ name: 'diana', age: 28, active: true, salary: 55000 },
];

// TODO: Crear funciones pequeñas y componerlas con pipe
// 1. Filtrar usuarios activos
// 2. Ordenar por salario (descendente)
// 3. Mapear a nombres
// 4. Convertir a mayúsculas

// const processUsers = pipe(
//   // ... tus funciones aquí
// );

// Tests
// console.log(processUsers(users));
// // ['CHARLIE', 'DIANA', 'ALICE']

// ============================================================================
// EJERCICIO 8: Currying Básico
// ============================================================================
/**
 * Convertir función normal a versión curried
 */

// Función normal
function addThreeNumbers(a, b, c) {
	return a + b + c;
}

// TODO: Crear versión curried
// const addCurried = ...

// Tests
// console.log(addCurried(1)(2)(3)); // 6
// const add1 = addCurried(1);
// const add1and2 = add1(2);
// console.log(add1and2(3)); // 6

// ============================================================================
// EJERCICIO 9: Función curry() Universal
// ============================================================================
/**
 * Implementar función curry que funciona con cualquier función
 *
 * @param {Function} fn - Función a currificar
 * @returns {Function} - Versión curried
 */
function curry(fn) {
	// TODO: Implementar curry universal
	// Debe permitir: curry(fn)(a)(b)(c) y curry(fn)(a, b)(c) y curry(fn)(a, b, c)
}

// Tests
// function sum(a, b, c, d) {
//   return a + b + c + d;
// }
// const curriedSum = curry(sum);
// console.log(curriedSum(1)(2)(3)(4)); // 10
// console.log(curriedSum(1, 2)(3, 4)); // 10
// console.log(curriedSum(1)(2, 3)(4)); // 10

// ============================================================================
// EJERCICIO 10: Partial Application
// ============================================================================
/**
 * Implementar función partial
 *
 * @param {Function} fn - Función original
 * @param {...*} fixedArgs - Argumentos fijos
 * @returns {Function} - Función parcial
 */
function partial(fn, ...fixedArgs) {
	// TODO: Implementar partial application
}

// Tests
// function greet(greeting, name, punctuation) {
//   return `${greeting}, ${name}${punctuation}`;
// }
// const sayHello = partial(greet, 'Hello');
// const sayHelloAlice = partial(greet, 'Hello', 'Alice');
// console.log(sayHello('Bob', '!')); // "Hello, Bob!"
// console.log(sayHelloAlice('.')); // "Hello, Alice."

// ============================================================================
// EJERCICIO 11: Utilidades Curried
// ============================================================================
/**
 * Crear utilidades curried para trabajar con arrays
 */

// TODO: Implementar versiones curried de map, filter, reduce
const map = undefined; // (fn) => (array) => ...
const filter = undefined; // (predicate) => (array) => ...
const reduce = undefined; // (fn, initial) => (array) => ...

// Tests
// const double = (x) => x * 2;
// const isEven = (x) => x % 2 === 0;
// const sum = (acc, x) => acc + x;
//
// const numbers = [1, 2, 3, 4, 5, 6];
// console.log(map(double)(numbers)); // [2, 4, 6, 8, 10, 12]
// console.log(filter(isEven)(numbers)); // [2, 4, 6]
// console.log(reduce(sum, 0)(numbers)); // 21

// ============================================================================
// EJERCICIO 12: Point-Free Style
// ============================================================================
/**
 * Refactorizar a point-free style
 */

const products = [
	{ name: 'Laptop', price: 1000, inStock: true },
	{ name: 'Mouse', price: 25, inStock: false },
	{ name: 'Keyboard', price: 75, inStock: true },
	{ name: 'Monitor', price: 300, inStock: true },
];

// TODO: Crear utilidades point-free
const prop = undefined; // (key) => (obj) => obj[key]
const propEq = undefined; // (key, value) => (obj) => obj[key] === value

// TODO: Crear pipeline point-free para:
// 1. Filtrar productos en stock
// 2. Mapear a precios
// 3. Sumar todos los precios

// const getTotalInStockPrice = pipe(
//   // ... tu código aquí (point-free)
// );

// Tests
// console.log(getTotalInStockPrice(products)); // 1375

// ============================================================================
// EJERCICIO 13: Functor - Maybe
// ============================================================================
/**
 * Implementar Functor Maybe para manejo seguro de null/undefined
 */

class Maybe {
	constructor(value) {
		this._value = value;
	}

	static of(value) {
		// TODO: Crear instancia de Maybe
	}

	isNothing() {
		// TODO: Verificar si el valor es null o undefined
	}

	map(fn) {
		// TODO: Aplicar función si no es Nothing
	}

	getOrElse(defaultValue) {
		// TODO: Retornar valor o default si es Nothing
	}
}

// Tests
// const safeDivide = (a, b) =>
//   Maybe.of(b === 0 ? null : a / b);
//
// console.log(safeDivide(10, 2).map(x => x * 2).getOrElse(0)); // 10
// console.log(safeDivide(10, 0).map(x => x * 2).getOrElse(0)); // 0

// ============================================================================
// EJERCICIO 14: Functor - Either
// ============================================================================
/**
 * Implementar Functor Either para manejo de errores
 */

class Left {
	constructor(value) {
		this._value = value;
	}

	map(fn) {
		// TODO: No aplicar función (contiene error)
	}

	fold(onLeft, onRight) {
		// TODO: Ejecutar onLeft
	}
}

class Right {
	constructor(value) {
		this._value = value;
	}

	map(fn) {
		// TODO: Aplicar función
	}

	fold(onLeft, onRight) {
		// TODO: Ejecutar onRight
	}
}

const Either = {
	left: (x) => new Left(x),
	right: (x) => new Right(x),
};

// Tests
// const parseJSON = (str) => {
//   try {
//     return Either.right(JSON.parse(str));
//   } catch (e) {
//     return Either.left('Invalid JSON');
//   }
// };
//
// const result1 = parseJSON('{"name": "Alice"}')
//   .map(obj => obj.name)
//   .fold(
//     error => `Error: ${error}`,
//     value => `Success: ${value}`
//   );
//
// console.log(result1); // "Success: Alice"
//
// const result2 = parseJSON('invalid')
//   .map(obj => obj.name)
//   .fold(
//     error => `Error: ${error}`,
//     value => `Success: ${value}`
//   );
//
// console.log(result2); // "Error: Invalid JSON"

// ============================================================================
// EJERCICIO 15: Monad - Maybe con flatMap
// ============================================================================
/**
 * Extender Maybe con flatMap para composición
 */

// TODO: Agregar método flatMap a la clase Maybe del ejercicio 13
// flatMap(fn) {
//   // TODO: Aplicar función que retorna Maybe
// }

// Tests
// const getUser = (id) => Maybe.of({ id, name: 'Alice', addressId: 10 });
// const getAddress = (id) => Maybe.of({ id, street: 'Main St', city: 'Madrid' });
//
// const getUserCity = (userId) =>
//   getUser(userId)
//     .flatMap(user => getAddress(user.addressId))
//     .map(address => address.city);
//
// console.log(getUserCity(1).getOrElse('Unknown')); // "Madrid"

// ============================================================================
// EJERCICIO 16: Validación con Either Monad
// ============================================================================
/**
 * Crear sistema de validación componible con Either
 */

// TODO: Implementar validadores que retornan Either
function validateEmail(email) {
	// Retornar Right(email) si válido, Left(error) si inválido
}

function validatePassword(password) {
	// Retornar Right(password) si válido (min 8 chars), Left(error) si inválido
}

function validateAge(age) {
	// Retornar Right(age) si válido (>= 18), Left(error) si inválido
}

// TODO: Agregar flatMap a Either del ejercicio 14

// Tests
// const validateUser = (user) =>
//   Either.right(user)
//     .flatMap(u => validateEmail(u.email).map(() => u))
//     .flatMap(u => validatePassword(u.password).map(() => u))
//     .flatMap(u => validateAge(u.age).map(() => u));
//
// const validUser = {
//   email: 'alice@example.com',
//   password: 'SecurePass123',
//   age: 25
// };
//
// const invalidUser = {
//   email: 'invalid',
//   password: '123',
//   age: 15
// };
//
// console.log(validateUser(validUser).fold(e => e, u => 'Valid!'));
// console.log(validateUser(invalidUser).fold(e => e, u => 'Valid!'));

// ============================================================================
// EJERCICIO 17: Memoization
// ============================================================================
/**
 * Implementar función memoize para cachear resultados
 */

function memoize(fn) {
	// TODO: Crear cache y retornar función memoizada
	// Usar JSON.stringify(args) como key
}

// Tests
// let callCount = 0;
// const expensiveOperation = (n) => {
//   callCount++;
//   return n * n;
// };
//
// const memoized = memoize(expensiveOperation);
// console.log(memoized(5)); // 25, callCount = 1
// console.log(memoized(5)); // 25, callCount = 1 (del cache)
// console.log(memoized(10)); // 100, callCount = 2

// ============================================================================
// EJERCICIO 18: Lazy Evaluation con Generators
// ============================================================================
/**
 * Implementar operaciones lazy con generators
 */

// TODO: Crear generador de secuencia infinita de números
function* numbers(start = 0) {
	// yield números infinitamente
}

// TODO: Crear función take que toma n elementos de un iterable
function* take(n, iterable) {
	// yield primeros n elementos
}

// TODO: Crear map lazy
function* mapLazy(fn, iterable) {
	// yield elementos transformados
}

// TODO: Crear filter lazy
function* filterLazy(predicate, iterable) {
	// yield elementos que cumplen predicado
}

// Tests
// const nums = numbers(1);
// const evens = filterLazy(x => x % 2 === 0, nums);
// const squared = mapLazy(x => x * x, evens);
// const first5 = take(5, squared);
// console.log([...first5]); // [4, 16, 36, 64, 100]

// ============================================================================
// EJERCICIO 19: Recursión con Tail Call Optimization
// ============================================================================
/**
 * Implementar funciones recursivas optimizadas
 */

// TODO: Factorial con TCO
function factorial(n, acc = 1) {
	// Implementar de forma tail-recursive
}

// TODO: Fibonacci con TCO
function fibonacci(n, a = 0, b = 1) {
	// Implementar de forma tail-recursive
}

// TODO: Sum de array con TCO
function sumArray(arr, index = 0, acc = 0) {
	// Implementar de forma tail-recursive
}

// Tests
// console.log(factorial(5)); // 120
// console.log(fibonacci(10)); // 55
// console.log(sumArray([1, 2, 3, 4, 5])); // 15

// ============================================================================
// EJERCICIO 20: Biblioteca Funcional Completa
// ============================================================================
/**
 * Crear biblioteca de utilidades funcionales
 */

const FP = {
	// Composición
	compose: undefined, // (...fns) => (x) => ...
	pipe: undefined, // (...fns) => (x) => ...

	// Currying
	curry: undefined, // (fn) => ...
	partial: undefined, // (fn, ...args) => ...

	// Array operations (curried)
	map: undefined, // (fn) => (arr) => ...
	filter: undefined, // (pred) => (arr) => ...
	reduce: undefined, // (fn, init) => (arr) => ...

	// Object operations
	prop: undefined, // (key) => (obj) => ...
	propEq: undefined, // (key, val) => (obj) => ...
	pick: undefined, // (keys) => (obj) => ... (extraer propiedades)
	omit: undefined, // (keys) => (obj) => ... (excluir propiedades)

	// Predicates
	equals: undefined, // (a) => (b) => ...
	gt: undefined, // (a) => (b) => b > a
	lt: undefined, // (a) => (b) => b < a
	gte: undefined, // (a) => (b) => b >= a
	lte: undefined, // (a) => (b) => b <= a

	// Utilities
	identity: undefined, // (x) => x
	constant: undefined, // (x) => () => x
	flip: undefined, // (fn) => (a, b) => fn(b, a)
	not: undefined, // (fn) => (...args) => !fn(...args)
};

// Tests
// const numbers = [1, 2, 3, 4, 5];
// const users = [
//   { name: 'Alice', age: 30 },
//   { name: 'Bob', age: 25 },
//   { name: 'Charlie', age: 35 }
// ];
//
// const processNumbers = FP.pipe(
//   FP.filter(FP.gt(2)),
//   FP.map(x => x * 2),
//   FP.reduce((acc, x) => acc + x, 0)
// );
//
// console.log(processNumbers(numbers)); // 24
//
// const getAdultNames = FP.pipe(
//   FP.filter(user => FP.gte(18)(user.age)),
//   FP.map(FP.prop('name'))
// );
//
// console.log(getAdultNames(users)); // ['Alice', 'Bob', 'Charlie']

// ============================================================================
// ¡EJERCICIOS COMPLETADOS!
// ============================================================================

console.log(`
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║   ✅ 20 EJERCICIOS DE PROGRAMACIÓN FUNCIONAL                  ║
║                                                                ║
║   📚 Temas cubiertos:                                         ║
║   • Inmutabilidad                                             ║
║   • Pure Functions                                            ║
║   • Function Composition (compose, pipe)                      ║
║   • Currying y Partial Application                            ║
║   • Point-Free Style                                          ║
║   • Functors (Maybe, Either)                                  ║
║   • Monads (flatMap)                                          ║
║   • Memoization                                               ║
║   • Lazy Evaluation                                           ║
║   • Recursión Optimizada                                      ║
║                                                                ║
║   🎯 ¡Completa todos para dominar FP en JavaScript!           ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
`);
