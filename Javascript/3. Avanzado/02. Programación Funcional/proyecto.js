/**
 * ============================================================================
 * PROYECTO: BIBLIOTECA DE UTILIDADES FUNCIONALES
 * ============================================================================
 *
 * Crear una biblioteca completa de programación funcional en JavaScript
 * que incluya:
 *
 * 1. Composición de funciones (compose, pipe)
 * 2. Currying y partial application
 * 3. Operaciones con arrays (map, filter, reduce, etc.)
 * 4. Operaciones con objetos (prop, pick, merge, etc.)
 * 5. Predicados y comparadores
 * 6. Monads (Maybe, Either, IO)
 * 7. Transducers
 * 8. Lazy evaluation
 * 9. Memoization y optimización
 * 10. Utilidades avanzadas
 *
 * OBJETIVOS:
 * - Todas las funciones deben ser puras
 * - Usar inmutabilidad
 * - Funciones curried donde tenga sentido
 * - Point-free style cuando mejore legibilidad
 * - Documentación completa
 *
 * ============================================================================
 */

// ============================================================================
// SECCIÓN 1: COMPOSICIÓN
// ============================================================================

/**
 * Compone funciones de derecha a izquierda
 * compose(f, g, h)(x) = f(g(h(x)))
 */
const compose = (...fns) => {
	// TODO: Implementar compose
	// - Validar que todos los argumentos sean funciones
	// - Ejecutar de derecha a izquierda
	// - Manejar caso de 0 funciones (retornar identity)
};

/**
 * Compone funciones de izquierda a derecha
 * pipe(f, g, h)(x) = h(g(f(x)))
 */
const pipe = (...fns) => {
	// TODO: Implementar pipe
	// Similar a compose pero en orden inverso
};

/**
 * Composición asíncrona de derecha a izquierda
 */
const composeAsync = (...fns) => {
	// TODO: Implementar composeAsync
	// Debe manejar funciones que retornan Promises
};

/**
 * Composición asíncrona de izquierda a derecha
 */
const pipeAsync = (...fns) => {
	// TODO: Implementar pipeAsync
};

// ============================================================================
// SECCIÓN 2: CURRYING Y PARTIAL APPLICATION
// ============================================================================

/**
 * Currifica una función
 * @param {Function} fn - Función a currificar
 * @returns {Function} - Función curried
 */
const curry = (fn) => {
	// TODO: Implementar curry universal
	// Debe soportar: curry(fn)(a)(b)(c)
	// También: curry(fn)(a, b)(c)
	// Y: curry(fn)(a, b, c)
};

/**
 * Aplicación parcial de argumentos
 * @param {Function} fn - Función original
 * @param {...*} args - Argumentos a fijar
 */
const partial = (fn, ...args) => {
	// TODO: Implementar partial
	// Fijar los primeros argumentos y retornar función que acepta el resto
};

/**
 * Aplicación parcial desde la derecha
 */
const partialRight = (fn, ...args) => {
	// TODO: Implementar partialRight
	// Fijar los últimos argumentos
};

/**
 * Flip - Invertir orden de primeros dos argumentos
 */
const flip = (fn) => {
	// TODO: Implementar flip
	// flip(fn)(a, b, ...rest) = fn(b, a, ...rest)
};

// ============================================================================
// SECCIÓN 3: OPERACIONES CON ARRAYS (CURRIED)
// ============================================================================

/**
 * Map curried
 * @param {Function} fn - Función de transformación
 * @returns {Function} - Función que acepta array
 */
const map = curry((fn, arr) => {
	// TODO: Implementar map inmutable
});

/**
 * Filter curried
 */
const filter = curry((predicate, arr) => {
	// TODO: Implementar filter inmutable
});

/**
 * Reduce curried
 */
const reduce = curry((fn, initial, arr) => {
	// TODO: Implementar reduce
});

/**
 * Find - Encontrar primer elemento que cumple predicado
 */
const find = curry((predicate, arr) => {
	// TODO: Implementar find
});

/**
 * Some - Verificar si algún elemento cumple predicado
 */
const some = curry((predicate, arr) => {
	// TODO: Implementar some
});

/**
 * Every - Verificar si todos los elementos cumplen predicado
 */
const every = curry((predicate, arr) => {
	// TODO: Implementar every
});

/**
 * Take - Tomar primeros n elementos
 */
const take = curry((n, arr) => {
	// TODO: Implementar take
});

/**
 * Drop - Descartar primeros n elementos
 */
const drop = curry((n, arr) => {
	// TODO: Implementar drop
});

/**
 * Slice curried
 */
const slice = curry((start, end, arr) => {
	// TODO: Implementar slice
});

/**
 * Concat curried
 */
const concat = curry((arr1, arr2) => {
	// TODO: Implementar concat inmutable
});

/**
 * Flatten - Aplanar array de arrays
 */
const flatten = (arr) => {
	// TODO: Implementar flatten (un nivel)
};

/**
 * FlatMap - Map seguido de flatten
 */
const flatMap = curry((fn, arr) => {
	// TODO: Implementar flatMap
});

/**
 * Zip - Combinar dos arrays en array de pares
 * zip([1,2,3], ['a','b','c']) = [[1,'a'], [2,'b'], [3,'c']]
 */
const zip = curry((arr1, arr2) => {
	// TODO: Implementar zip
});

/**
 * Unzip - Separar array de pares en dos arrays
 */
const unzip = (arr) => {
	// TODO: Implementar unzip
};

/**
 * GroupBy - Agrupar elementos por criterio
 */
const groupBy = curry((fn, arr) => {
	// TODO: Implementar groupBy
	// Retornar objeto donde keys son resultados de fn
	// y values son arrays de elementos
});

/**
 * Partition - Dividir array en dos basado en predicado
 */
const partition = curry((predicate, arr) => {
	// TODO: Implementar partition
	// Retornar [passed, failed]
});

/**
 * Sort curried e inmutable
 */
const sort = curry((compareFn, arr) => {
	// TODO: Implementar sort inmutable
	// Crear copia antes de ordenar
});

/**
 * Reverse inmutable
 */
const reverse = (arr) => {
	// TODO: Implementar reverse inmutable
};

/**
 * Unique - Eliminar duplicados
 */
const unique = (arr) => {
	// TODO: Implementar unique
	// Usar Set o filter con indexOf
};

/**
 * UniqueBy - Eliminar duplicados basado en función
 */
const uniqueBy = curry((fn, arr) => {
	// TODO: Implementar uniqueBy
});

// ============================================================================
// SECCIÓN 4: OPERACIONES CON OBJETOS
// ============================================================================

/**
 * Prop - Obtener propiedad de objeto
 */
const prop = curry((key, obj) => {
	// TODO: Implementar prop
});

/**
 * PropEq - Verificar si propiedad es igual a valor
 */
const propEq = curry((key, value, obj) => {
	// TODO: Implementar propEq
});

/**
 * PropOr - Obtener propiedad o valor default
 */
const propOr = curry((defaultVal, key, obj) => {
	// TODO: Implementar propOr
});

/**
 * Path - Obtener propiedad anidada
 * path(['user', 'address', 'city'], obj)
 */
const path = curry((keys, obj) => {
	// TODO: Implementar path
	// Navegar por keys array de forma segura
});

/**
 * PathOr - Path con valor default
 */
const pathOr = curry((defaultVal, keys, obj) => {
	// TODO: Implementar pathOr
});

/**
 * Pick - Seleccionar propiedades específicas
 * pick(['name', 'age'], obj)
 */
const pick = curry((keys, obj) => {
	// TODO: Implementar pick
	// Retornar nuevo objeto solo con keys especificadas
});

/**
 * Omit - Excluir propiedades específicas
 */
const omit = curry((keys, obj) => {
	// TODO: Implementar omit
	// Retornar nuevo objeto sin keys especificadas
});

/**
 * Merge - Combinar objetos inmutablemente
 */
const merge = curry((obj1, obj2) => {
	// TODO: Implementar merge
});

/**
 * MergeDeep - Merge profundo recursivo
 */
const mergeDeep = curry((obj1, obj2) => {
	// TODO: Implementar mergeDeep
	// Merge recursivo de objetos anidados
});

/**
 * Assoc - Asociar valor a key inmutablemente
 */
const assoc = curry((key, value, obj) => {
	// TODO: Implementar assoc
	// Retornar nuevo objeto con key actualizada
});

/**
 * Dissoc - Remover key inmutablemente
 */
const dissoc = curry((key, obj) => {
	// TODO: Implementar dissoc
});

/**
 * Keys - Obtener keys de objeto
 */
const keys = (obj) => {
	// TODO: Implementar keys
};

/**
 * Values - Obtener valores de objeto
 */
const values = (obj) => {
	// TODO: Implementar values
};

/**
 * Entries - Obtener pares [key, value]
 */
const entries = (obj) => {
	// TODO: Implementar entries
};

/**
 * FromPairs - Crear objeto desde pares [key, value]
 */
const fromPairs = (pairs) => {
	// TODO: Implementar fromPairs
};

/**
 * MapValues - Map sobre valores de objeto
 */
const mapValues = curry((fn, obj) => {
	// TODO: Implementar mapValues
	// Aplicar fn a cada valor, mantener keys
});

/**
 * MapKeys - Map sobre keys de objeto
 */
const mapKeys = curry((fn, obj) => {
	// TODO: Implementar mapKeys
});

// ============================================================================
// SECCIÓN 5: PREDICADOS Y COMPARADORES
// ============================================================================

/**
 * Equals curried
 */
const equals = curry((a, b) => {
	// TODO: Implementar equals
	// Comparación profunda para objetos y arrays
});

/**
 * GreaterThan (gt)
 */
const gt = curry((a, b) => {
	// TODO: b > a
});

/**
 * GreaterThanOrEqual (gte)
 */
const gte = curry((a, b) => {
	// TODO: b >= a
});

/**
 * LessThan (lt)
 */
const lt = curry((a, b) => {
	// TODO: b < a
});

/**
 * LessThanOrEqual (lte)
 */
const lte = curry((a, b) => {
	// TODO: b <= a
});

/**
 * Not - Negar predicado
 */
const not = (fn) => {
	// TODO: Retornar función que niega resultado de fn
};

/**
 * And - Combinar predicados con AND
 */
const and = curry((f, g, x) => {
	// TODO: f(x) && g(x)
});

/**
 * Or - Combinar predicados con OR
 */
const or = curry((f, g, x) => {
	// TODO: f(x) || g(x)
});

/**
 * Both - Verificar que ambos predicados sean true
 */
const both = curry((f, g) => {
	// TODO: Retornar función que verifica ambos
});

/**
 * Either - Verificar que al menos uno sea true
 */
const either = curry((f, g) => {
	// TODO: Retornar función que verifica uno u otro
});

/**
 * IsNil - Verificar null o undefined
 */
const isNil = (x) => {
	// TODO: x === null || x === undefined
};

/**
 * IsEmpty - Verificar si está vacío
 */
const isEmpty = (x) => {
	// TODO: Verificar si array, objeto o string está vacío
};

// ============================================================================
// SECCIÓN 6: MONADS
// ============================================================================

/**
 * Maybe Monad - Para manejo de null/undefined
 */
class Maybe {
	constructor(value) {
		this._value = value;
	}

	static of(value) {
		// TODO: Crear Maybe
	}

	static nothing() {
		// TODO: Retornar Maybe(null)
	}

	isNothing() {
		// TODO: Verificar si es null/undefined
	}

	map(fn) {
		// TODO: Aplicar fn si no es nothing
	}

	flatMap(fn) {
		// TODO: Aplicar fn que retorna Maybe
	}

	getOrElse(defaultValue) {
		// TODO: Extraer valor o retornar default
	}

	filter(predicate) {
		// TODO: Retornar this si cumple predicado, sino Nothing
	}

	toString() {
		// TODO: Representación string
	}
}

/**
 * Either Monad - Para manejo de errores
 */
class Left {
	constructor(value) {
		this._value = value;
	}

	map(fn) {
		// TODO: No aplicar (contiene error)
	}

	flatMap(fn) {
		// TODO: No aplicar
	}

	fold(onLeft, onRight) {
		// TODO: Ejecutar onLeft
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
		// TODO: Aplicar fn
	}

	flatMap(fn) {
		// TODO: Aplicar fn que retorna Either
	}

	fold(onLeft, onRight) {
		// TODO: Ejecutar onRight
	}

	toString() {
		return `Right(${this._value})`;
	}
}

const Either = {
	left: (x) => new Left(x),
	right: (x) => new Right(x),
	of: (x) => new Right(x),
	tryCatch: (fn) => {
		// TODO: Ejecutar fn, retornar Right o Left según resultado
	},
};

/**
 * IO Monad - Para efectos con el mundo exterior
 */
class IO {
	constructor(effect) {
		this._effect = effect;
	}

	static of(value) {
		// TODO: Crear IO que retorna valor
	}

	map(fn) {
		// TODO: Componer función con efecto
	}

	flatMap(fn) {
		// TODO: Componer IO que retorna IO
	}

	run() {
		// TODO: Ejecutar efecto
	}

	toString() {
		return 'IO(?)';
	}
}

// ============================================================================
// SECCIÓN 7: TRANSDUCERS
// ============================================================================

/**
 * Protocolo de Transducers
 */
const Transducer = {
	/**
	 * Map transducer
	 */
	map: (fn) => (reducer) => ({
		'@@transducer/init': () => {
			// TODO: Inicializar
		},
		'@@transducer/result': (acc) => {
			// TODO: Finalizar
		},
		'@@transducer/step': (acc, value) => {
			// TODO: Aplicar paso
		},
	}),

	/**
	 * Filter transducer
	 */
	filter: (predicate) => (reducer) => ({
		'@@transducer/init': () => {
			// TODO: Inicializar
		},
		'@@transducer/result': (acc) => {
			// TODO: Finalizar
		},
		'@@transducer/step': (acc, value) => {
			// TODO: Aplicar filtro
		},
	}),

	/**
	 * Take transducer
	 */
	take: (n) => (reducer) => {
		// TODO: Implementar take transducer
	},

	/**
	 * Transduce - Aplicar transducer a colección
	 */
	transduce: (transducer, reducer, init, collection) => {
		// TODO: Aplicar transducer
	},
};

// ============================================================================
// SECCIÓN 8: LAZY EVALUATION
// ============================================================================

/**
 * Secuencia lazy infinita de números naturales
 */
function* naturals(start = 0) {
	// TODO: Generar números infinitos
}

/**
 * Take lazy
 */
function* takeLazy(n, iterable) {
	// TODO: Tomar primeros n elementos
}

/**
 * Map lazy
 */
function* mapLazy(fn, iterable) {
	// TODO: Map lazy con generator
}

/**
 * Filter lazy
 */
function* filterLazy(predicate, iterable) {
	// TODO: Filter lazy
}

/**
 * Range lazy
 */
function* range(start, end, step = 1) {
	// TODO: Generar rango de números
}

/**
 * Cycle - Repetir iterable infinitamente
 */
function* cycle(iterable) {
	// TODO: Repetir iterable en loop infinito
}

/**
 * Repeat - Repetir valor infinitamente
 */
function* repeat(value) {
	// TODO: Generar mismo valor infinitamente
}

// ============================================================================
// SECCIÓN 9: MEMOIZATION Y OPTIMIZACIÓN
// ============================================================================

/**
 * Memoize - Cachear resultados de función
 */
const memoize = (fn) => {
	// TODO: Implementar memoization
	// Usar Map para cache
	// Key: JSON.stringify(args)
};

/**
 * MemoizeWith - Memoize con función de key personalizada
 */
const memoizeWith = (keyFn, fn) => {
	// TODO: Memoize usando keyFn para generar key
};

/**
 * Once - Ejecutar función solo una vez
 */
const once = (fn) => {
	// TODO: Retornar función que se ejecuta solo en primera llamada
};

/**
 * Debounce - Ejecutar después de período de inactividad
 */
const debounce = (fn, delay) => {
	// TODO: Implementar debounce
};

/**
 * Throttle - Ejecutar máximo una vez por intervalo
 */
const throttle = (fn, interval) => {
	// TODO: Implementar throttle
};

// ============================================================================
// SECCIÓN 10: UTILIDADES AVANZADAS
// ============================================================================

/**
 * Identity - Retornar mismo valor
 */
const identity = (x) => {
	// TODO: x => x
};

/**
 * Constant - Retornar función que siempre retorna mismo valor
 */
const constant = (x) => {
	// TODO: () => x
};

/**
 * Noop - Función que no hace nada
 */
const noop = () => {
	// TODO: Función vacía
};

/**
 * Tap - Ejecutar función con valor y retornar valor
 * Útil para debugging en pipelines
 */
const tap = curry((fn, x) => {
	// TODO: fn(x); return x;
});

/**
 * Trace - Versión de tap para logging
 */
const trace = (label) => tap((x) => console.log(label, x));

/**
 * When - Ejecutar función si condición es true
 */
const when = curry((predicate, fn, x) => {
	// TODO: predicate(x) ? fn(x) : x
});

/**
 * Unless - Ejecutar función si condición es false
 */
const unless = curry((predicate, fn, x) => {
	// TODO: !predicate(x) ? fn(x) : x
});

/**
 * Cond - Switch funcional
 * cond([
 *   [predicate1, fn1],
 *   [predicate2, fn2],
 *   [T, defaultFn]
 * ])(value)
 */
const cond = (pairs) => (x) => {
	// TODO: Encontrar primer predicado que sea true y ejecutar su función
};

/**
 * DefaultTo - Retornar valor o default si es nil
 */
const defaultTo = curry((defaultVal, x) => {
	// TODO: isNil(x) ? defaultVal : x
});

/**
 * Clamp - Limitar valor entre min y max
 */
const clamp = curry((min, max, value) => {
	// TODO: Math.min(Math.max(value, min), max)
});

/**
 * Pluck - Extraer propiedad de cada objeto en array
 */
const pluck = curry((key, arr) => {
	// TODO: arr.map(obj => obj[key])
});

/**
 * Evolve - Transformar objeto aplicando funciones a propiedades
 * evolve({ age: add(1), name: toUpper }, user)
 */
const evolve = curry((transformations, obj) => {
	// TODO: Aplicar cada función en transformations a su prop correspondiente
});

/**
 * Apply - Aplicar función a array de argumentos
 * apply(fn, [a, b, c]) = fn(a, b, c)
 */
const apply = curry((fn, args) => {
	// TODO: fn(...args)
});

/**
 * Unapply - Convertir función que acepta args a función que acepta array
 */
const unapply = (fn) => {
	// TODO: (...args) => fn(args)
};

/**
 * Juxt - Aplicar múltiples funciones al mismo valor
 * juxt([f, g, h])(x) = [f(x), g(x), h(x)]
 */
const juxt = (fns) => (x) => {
	// TODO: fns.map(fn => fn(x))
};

/**
 * Converge - Aplicar función a resultados de otras funciones
 * converge(fn, [f, g, h])(x) = fn(f(x), g(x), h(x))
 */
const converge = curry((convergeFn, branchFns, x) => {
	// TODO: convergeFn(...branchFns.map(fn => fn(x)))
});

// ============================================================================
// SECCIÓN 11: UTILIDADES PARA STRINGS
// ============================================================================

/**
 * ToUpper - Convertir a mayúsculas
 */
const toUpper = (str) => {
	// TODO: str.toUpperCase()
};

/**
 * ToLower - Convertir a minúsculas
 */
const toLower = (str) => {
	// TODO: str.toLowerCase()
};

/**
 * Trim - Eliminar espacios
 */
const trim = (str) => {
	// TODO: str.trim()
};

/**
 * Split curried
 */
const split = curry((separator, str) => {
	// TODO: str.split(separator)
});

/**
 * Join curried
 */
const join = curry((separator, arr) => {
	// TODO: arr.join(separator)
});

/**
 * Replace curried
 */
const replace = curry((pattern, replacement, str) => {
	// TODO: str.replace(pattern, replacement)
});

/**
 * Match curried
 */
const match = curry((pattern, str) => {
	// TODO: str.match(pattern)
});

/**
 * Test curried (para regex)
 */
const test = curry((pattern, str) => {
	// TODO: pattern.test(str)
});

// ============================================================================
// SECCIÓN 12: UTILIDADES MATEMÁTICAS
// ============================================================================

/**
 * Add curried
 */
const add = curry((a, b) => a + b);

/**
 * Subtract curried
 */
const subtract = curry((a, b) => b - a);

/**
 * Multiply curried
 */
const multiply = curry((a, b) => a * b);

/**
 * Divide curried
 */
const divide = curry((a, b) => b / a);

/**
 * Modulo curried
 */
const modulo = curry((a, b) => b % a);

/**
 * Negate - Negativo
 */
const negate = (n) => -n;

/**
 * Increment - Incrementar en 1
 */
const increment = (n) => n + 1;

/**
 * Decrement - Decrementar en 1
 */
const decrement = (n) => n - 1;

/**
 * Sum - Sumar array de números
 */
const sum = reduce(add, 0);

/**
 * Product - Multiplicar array de números
 */
const product = reduce(multiply, 1);

/**
 * Mean - Promedio
 */
const mean = (arr) => {
	// TODO: sum(arr) / arr.length
};

/**
 * Min - Mínimo de array
 */
const min = (arr) => {
	// TODO: Math.min(...arr)
};

/**
 * Max - Máximo de array
 */
const max = (arr) => {
	// TODO: Math.max(...arr)
};

// ============================================================================
// EXPORTAR BIBLIOTECA
// ============================================================================

const FP = {
	// Composición
	compose,
	pipe,
	composeAsync,
	pipeAsync,

	// Currying
	curry,
	partial,
	partialRight,
	flip,

	// Arrays
	map,
	filter,
	reduce,
	find,
	some,
	every,
	take,
	drop,
	slice,
	concat,
	flatten,
	flatMap,
	zip,
	unzip,
	groupBy,
	partition,
	sort,
	reverse,
	unique,
	uniqueBy,

	// Objetos
	prop,
	propEq,
	propOr,
	path,
	pathOr,
	pick,
	omit,
	merge,
	mergeDeep,
	assoc,
	dissoc,
	keys,
	values,
	entries,
	fromPairs,
	mapValues,
	mapKeys,

	// Predicados
	equals,
	gt,
	gte,
	lt,
	lte,
	not,
	and,
	or,
	both,
	either,
	isNil,
	isEmpty,

	// Monads
	Maybe,
	Either,
	IO,

	// Transducers
	Transducer,

	// Lazy
	naturals,
	takeLazy,
	mapLazy,
	filterLazy,
	range,
	cycle,
	repeat,

	// Optimización
	memoize,
	memoizeWith,
	once,
	debounce,
	throttle,

	// Utilidades
	identity,
	constant,
	noop,
	tap,
	trace,
	when,
	unless,
	cond,
	defaultTo,
	clamp,
	pluck,
	evolve,
	apply,
	unapply,
	juxt,
	converge,

	// Strings
	toUpper,
	toLower,
	trim,
	split,
	join,
	replace,
	match,
	test,

	// Math
	add,
	subtract,
	multiply,
	divide,
	modulo,
	negate,
	increment,
	decrement,
	sum,
	product,
	mean,
	min,
	max,
};

// ============================================================================
// TESTS Y EJEMPLOS DE USO
// ============================================================================

console.log('='.repeat(80));
console.log('BIBLIOTECA DE UTILIDADES FUNCIONALES - TESTS');
console.log('='.repeat(80));

// TODO: Test 1 - Composición
console.log('\n📝 Test 1: Composición');
// const processNumber = FP.pipe(
//   FP.add(10),
//   FP.multiply(2),
//   FP.subtract(5)
// );
// console.log(processNumber(5)); // Esperado: 25

// TODO: Test 2 - Procesamiento de arrays
console.log('\n📝 Test 2: Procesamiento de Arrays');
// const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// const processNumbers = FP.pipe(
//   FP.filter(x => x % 2 === 0),
//   FP.map(FP.multiply(2)),
//   FP.reduce(FP.add, 0)
// );
// console.log(processNumbers(numbers)); // Esperado: 60

// TODO: Test 3 - Procesamiento de objetos
console.log('\n📝 Test 3: Procesamiento de Objetos');
// const users = [
//   { name: 'alice', age: 30, active: true, salary: 50000 },
//   { name: 'bob', age: 25, active: false, salary: 45000 },
//   { name: 'charlie', age: 35, active: true, salary: 60000 },
// ];
//
// const getActiveUserNames = FP.pipe(
//   FP.filter(FP.propEq('active', true)),
//   FP.map(FP.prop('name')),
//   FP.map(FP.toUpper)
// );
// console.log(getActiveUserNames(users)); // ['ALICE', 'CHARLIE']

// TODO: Test 4 - Maybe Monad
console.log('\n📝 Test 4: Maybe Monad');
// const user = { name: 'Alice', address: { city: 'Madrid' } };
// const getCity = (u) =>
//   FP.Maybe.of(u)
//     .map(FP.prop('address'))
//     .map(FP.prop('city'))
//     .getOrElse('Unknown');
//
// console.log(getCity(user)); // 'Madrid'
// console.log(getCity({})); // 'Unknown'

// TODO: Test 5 - Either Monad
console.log('\n📝 Test 5: Either Monad');
// const safeDivide = (a, b) =>
//   b === 0
//     ? FP.Either.left('Division by zero')
//     : FP.Either.right(a / b);
//
// const result1 = safeDivide(10, 2)
//   .map(FP.multiply(2))
//   .fold(
//     error => `Error: ${error}`,
//     value => `Result: ${value}`
//   );
//
// console.log(result1); // 'Result: 10'

// TODO: Test 6 - Currying
console.log('\n📝 Test 6: Currying');
// const greet = FP.curry((greeting, name, punctuation) =>
//   `${greeting}, ${name}${punctuation}`
// );
//
// const sayHello = greet('Hello');
// const sayHelloAlice = sayHello('Alice');
//
// console.log(sayHelloAlice('!')); // 'Hello, Alice!'

// TODO: Test 7 - Lazy Evaluation
console.log('\n📝 Test 7: Lazy Evaluation');
// const lazyNumbers = FP.naturals(1);
// const evenSquares = FP.pipe(
//   FP.filterLazy(x => x % 2 === 0),
//   FP.mapLazy(x => x * x),
//   FP.takeLazy(5)
// )(lazyNumbers);
//
// console.log([...evenSquares]); // [4, 16, 36, 64, 100]

// TODO: Test 8 - Memoization
console.log('\n📝 Test 8: Memoization');
// let callCount = 0;
// const expensive = FP.memoize((n) => {
//   callCount++;
//   return n * n;
// });
//
// expensive(5); // callCount = 1
// expensive(5); // callCount = 1 (cached)
// expensive(10); // callCount = 2
// console.log('Call count:', callCount); // 2

// TODO: Test 9 - Utilidades Avanzadas
console.log('\n📝 Test 9: Utilidades Avanzadas');
// const data = [
//   { type: 'A', value: 10 },
//   { type: 'B', value: 20 },
//   { type: 'A', value: 30 },
// ];
//
// const grouped = FP.groupBy(FP.prop('type'), data);
// console.log(grouped);
// // { A: [{type: 'A', value: 10}, {type: 'A', value: 30}],
// //   B: [{type: 'B', value: 20}] }

// TODO: Test 10 - Point-Free Style
console.log('\n📝 Test 10: Point-Free Style');
// const products = [
//   { name: 'Laptop', price: 1000, inStock: true },
//   { name: 'Mouse', price: 25, inStock: false },
//   { name: 'Keyboard', price: 75, inStock: true },
// ];
//
// const getTotalInStockPrice = FP.pipe(
//   FP.filter(FP.propEq('inStock', true)),
//   FP.pluck('price'),
//   FP.sum
// );
//
// console.log(getTotalInStockPrice(products)); // 1075

console.log('\n' + '='.repeat(80));
console.log(
	'✅ IMPLEMENTA TODAS LAS FUNCIONES Y DESCOMENTA LOS TESTS',
);
console.log('='.repeat(80));

// ============================================================================
// DESAFÍO FINAL: APLICACIÓN REAL
// ============================================================================

/**
 * TODO: Crear una aplicación que procese datos de una API
 *
 * Requisitos:
 * 1. Usar composición de funciones
 * 2. Todo debe ser puro excepto I/O
 * 3. Usar Maybe o Either para manejo de errores
 * 4. Aplicar transformaciones con la biblioteca FP
 *
 * Ejemplo: Sistema de procesamiento de ventas
 * - Filtrar ventas del último mes
 * - Agrupar por categoría
 * - Calcular totales
 * - Aplicar descuentos
 * - Formatear para reporte
 */

// Datos de ejemplo
const sales = [
	{
		id: 1,
		date: '2024-01-15',
		category: 'Electronics',
		amount: 1000,
		customer: 'premium',
	},
	{
		id: 2,
		date: '2024-01-20',
		category: 'Books',
		amount: 50,
		customer: 'regular',
	},
	{
		id: 3,
		date: '2024-01-25',
		category: 'Electronics',
		amount: 1500,
		customer: 'premium',
	},
	// ... más datos
];

// TODO: Implementar processSalesData usando la biblioteca FP
function processSalesData(sales) {
	// 1. Validar datos
	// 2. Filtrar por fecha
	// 3. Agrupar por categoría
	// 4. Calcular totales
	// 5. Aplicar descuentos por tipo de cliente
	// 6. Formatear resultado
}

// TODO: Ejecutar y mostrar resultado
// console.log(processSalesData(sales));

console.log(`
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║   🎯 PROYECTO: BIBLIOTECA FUNCIONAL COMPLETA                  ║
║                                                                ║
║   📦 Componentes a implementar:                               ║
║   • 100+ funciones de utilidad                                ║
║   • Composición (compose, pipe)                               ║
║   • Currying y partial application                            ║
║   • Operaciones de arrays y objetos (curried)                 ║
║   • Predicados y comparadores                                 ║
║   • Monads (Maybe, Either, IO)                                ║
║   • Transducers                                               ║
║   • Lazy evaluation                                           ║
║   • Memoization y optimización                                ║
║   • Utilidades avanzadas                                      ║
║                                                                ║
║   ✅ Una vez completado, tendrás una biblioteca               ║
║      funcional lista para usar en proyectos reales!           ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
`);
