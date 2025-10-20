// ========================================
// EJERCICIOS: JavaScript Moderno (ES2015+)
// ========================================
// Total: 20 ejercicios progresivos
// Cada ejercicio tiene TODOs para implementar
// ========================================

console.log('🚀 Ejercicios de JavaScript Moderno\n');

// ========================================
// EJERCICIO 1: Optional Chaining Básico
// ========================================
console.log('--- Ejercicio 1: Optional Chaining ---');

const users = [
	{ name: 'Alice', address: { city: 'Madrid', street: 'Gran Vía' } },
	{ name: 'Bob', address: null },
	{ name: 'Charlie' },
];

// TODO: Implementar función que obtenga la ciudad de forma segura
function getCity(user) {
	// TODO: Usar optional chaining para acceder a user.address.city
	// Si no existe, retornar 'Unknown'
}

// Pruebas
console.log(getCity(users[0])); // Debe mostrar: "Madrid"
console.log(getCity(users[1])); // Debe mostrar: "Unknown"
console.log(getCity(users[2])); // Debe mostrar: "Unknown"

// ========================================
// EJERCICIO 2: Nullish Coalescing
// ========================================
console.log('\n--- Ejercicio 2: Nullish Coalescing ---');

const config = {
	port: 0,
	debug: false,
	host: null,
	timeout: undefined,
};

// TODO: Implementar función que obtenga valores con defaults apropiados
function getConfigValue(config, key, defaultValue) {
	// TODO: Usar ?? para retornar el valor o el default
	// IMPORTANTE: 0 y false son valores válidos, solo null/undefined deben usar default
}

// Pruebas
console.log(getConfigValue(config, 'port', 3000)); // Debe mostrar: 0 (no 3000)
console.log(getConfigValue(config, 'debug', true)); // Debe mostrar: false (no true)
console.log(getConfigValue(config, 'host', 'localhost')); // Debe mostrar: "localhost"
console.log(getConfigValue(config, 'timeout', 5000)); // Debe mostrar: 5000

// ========================================
// EJERCICIO 3: Logical Assignment
// ========================================
console.log('\n--- Ejercicio 3: Logical Assignment ---');

// TODO: Implementar función que normalice un objeto de usuario
function normalizeUser(user) {
	// TODO: Usar ||= para asignar valores por defecto a propiedades faltantes
	// - name: "Anonymous"
	// - role: "user"
	// - active: true

	// TODO: Usar &&= para sanitizar el email (lowercase) si existe
	// - email: email?.toLowerCase()

	// TODO: Usar ??= para asignar ID si es null/undefined
	// - id: Math.random().toString(36).substr(2, 9)

	return user;
}

// Pruebas
const user1 = { email: 'ALICE@EXAMPLE.COM' };
const user2 = { name: 'Bob', id: null };
const user3 = { name: 'Charlie', active: false };

console.log(normalizeUser(user1));
console.log(normalizeUser(user2));
console.log(normalizeUser(user3));

// ========================================
// EJERCICIO 4: BigInt Matemáticas
// ========================================
console.log('\n--- Ejercicio 4: BigInt ---');

// TODO: Implementar función que calcule factorial de números grandes
function factorial(n) {
	// TODO: Usar BigInt para manejar números grandes
	// Calcular n! usando BigInt
	// Ejemplo: factorial(20) debe funcionar sin overflow
}

// Pruebas
console.log(factorial(10)); // Debe mostrar: 3628800n
console.log(factorial(20)); // Debe mostrar: 2432902008176640000n
console.log(factorial(50)); // Debe funcionar sin overflow

// ========================================
// EJERCICIO 5: Numeric Separators
// ========================================
console.log('\n--- Ejercicio 5: Numeric Separators ---');

// TODO: Definir constantes usando numeric separators para legibilidad
const BUDGET = null; // TODO: 1 millón (1_000_000)
const FILE_SIZE_LIMIT = null; // TODO: 50 MB en bytes (50_000_000)
const LIGHT_SPEED = null; // TODO: 299,792,458 m/s
const BINARY_MASK = null; // TODO: 0b1111_0000_1010_0101

// TODO: Implementar función que formatee números con separadores
function formatNumber(num) {
	// TODO: Convertir número a string con separadores cada 3 dígitos
	// Ejemplo: 1000000 -> "1_000_000"
}

// Pruebas
console.log('Budget:', BUDGET);
console.log('File size limit:', FILE_SIZE_LIMIT);
console.log(formatNumber(1000000)); // "1_000_000"
console.log(formatNumber(123456789)); // "123_456_789"

// ========================================
// EJERCICIO 6: Private Class Fields
// ========================================
console.log('\n--- Ejercicio 6: Private Fields ---');

// TODO: Implementar clase BankAccount con campos privados
class BankAccount {
	// TODO: Declarar campos privados:
	// #balance (saldo)
	// #pin (PIN de 4 dígitos)
	// #transactions (array de transacciones)

	constructor(initialBalance, pin) {
		// TODO: Inicializar campos privados
		// Validar que PIN sea de 4 dígitos
	}

	// TODO: Implementar método deposit(amount, pin)
	// Validar PIN antes de depositar
	// Agregar transacción al historial
	deposit(amount, pin) {}

	// TODO: Implementar método withdraw(amount, pin)
	// Validar PIN y saldo suficiente
	// Agregar transacción al historial
	withdraw(amount, pin) {}

	// TODO: Implementar método getBalance(pin)
	// Retornar balance solo si PIN es correcto
	getBalance(pin) {}

	// TODO: Implementar método getTransactions(pin)
	// Retornar historial solo si PIN es correcto
	getTransactions(pin) {}
}

// Pruebas
const account = new BankAccount(1000, '1234');
console.log(account.deposit(500, '1234')); // true
console.log(account.withdraw(200, '1234')); // true
console.log(account.getBalance('1234')); // 1300
console.log(account.getBalance('0000')); // null (PIN incorrecto)

// ========================================
// EJERCICIO 7: Static Initialization Blocks
// ========================================
console.log('\n--- Ejercicio 7: Static Blocks ---');

// TODO: Implementar clase Config con inicialización estática compleja
class Config {
	// TODO: Declarar campos estáticos privados
	// #env
	// #settings
	// #initialized

	// TODO: Implementar static initialization block
	// Cargar configuración basada en NODE_ENV (o mock)
	// Validar configuración
	// Marcar como initialized
	static {}

	// TODO: Implementar método estático get(key)
	static get(key) {}

	// TODO: Implementar método estático isProduction()
	static isProduction() {}
}

// Pruebas
console.log('Environment:', Config.get('env'));
console.log('Is production:', Config.isProduction());

// ========================================
// EJERCICIO 8: Proxy - Validación
// ========================================
console.log('\n--- Ejercicio 8: Proxy Validation ---');

// TODO: Implementar función que cree un proxy validador
function createValidator(target, validators) {
	// TODO: Retornar Proxy que valide antes de setear propiedades
	// validators es un objeto { propiedad: validatorFunction }
	// validatorFunction retorna true si es válido, false si no
	// Lanzar error si validación falla
}

// Validadores de ejemplo
const userValidators = {
	age: (value) =>
		typeof value === 'number' && value >= 0 && value <= 150,
	email: (value) => typeof value === 'string' && value.includes('@'),
	name: (value) => typeof value === 'string' && value.length > 0,
};

// Pruebas
const user = createValidator({}, userValidators);
try {
	user.name = 'Alice'; // OK
	user.age = 30; // OK
	user.email = 'alice@example.com'; // OK
	console.log('Usuario válido:', user);

	user.age = -5; // Debe lanzar error
} catch (error) {
	console.log('Error esperado:', error.message);
}

// ========================================
// EJERCICIO 9: Proxy - Tracking
// ========================================
console.log('\n--- Ejercicio 9: Proxy Tracking ---');

// TODO: Implementar función que cree un proxy que rastree accesos
function createTrackedObject(target) {
	// TODO: Crear objeto para almacenar estadísticas
	// Retornar { proxy, stats } donde:
	// - proxy: objeto original envuelto
	// - stats: { gets: {}, sets: {}, deletes: [] }
	// Interceptar get, set, deleteProperty
}

// Pruebas
const { proxy: tracked, stats } = createTrackedObject({ x: 1, y: 2 });
tracked.x; // get
tracked.x; // get otra vez
tracked.z = 3; // set
tracked.y = 10; // set
delete tracked.x; // delete

console.log('Estadísticas:', stats);
// {
//   gets: { x: 2 },
//   sets: { z: 1, y: 1 },
//   deletes: ['x']
// }

// ========================================
// EJERCICIO 10: Reflect API
// ========================================
console.log('\n--- Ejercicio 10: Reflect ---');

// TODO: Implementar función que clone propiedades con descriptors
function deepCloneWithDescriptors(source) {
	// TODO: Crear objeto vacío
	// TODO: Usar Reflect.ownKeys() para obtener todas las propiedades (incluyendo symbols)
	// TODO: Para cada propiedad:
	//   - Obtener descriptor con Reflect.getOwnPropertyDescriptor()
	//   - Definir en el nuevo objeto con Reflect.defineProperty()
	// TODO: Copiar prototype con Reflect.getPrototypeOf/setPrototypeOf
}

// Pruebas
const original = {
	name: 'Alice',
	[Symbol('id')]: 123,
};

Object.defineProperty(original, 'secret', {
	value: 'hidden',
	enumerable: false,
	writable: false,
});

const clone = deepCloneWithDescriptors(original);
console.log('Clone:', clone);
console.log('Symbol copiado:', Reflect.ownKeys(clone));
console.log(
	'Descriptor de secret:',
	Reflect.getOwnPropertyDescriptor(clone, 'secret'),
);

// ========================================
// EJERCICIO 11: Symbols - Propiedades Únicas
// ========================================
console.log('\n--- Ejercicio 11: Symbols ---');

// TODO: Implementar sistema de metadata usando Symbols
const METADATA = Symbol('metadata');
const CREATED_AT = Symbol('createdAt');
const UPDATED_AT = Symbol('updatedAt');

class Document {
	constructor(title, content) {
		// TODO: Guardar title y content como propiedades normales
		// TODO: Guardar metadata en Symbol privado:
		//   - createdAt: Date
		//   - updatedAt: Date
		//   - version: 1
	}

	update(content) {
		// TODO: Actualizar content
		// TODO: Actualizar metadata (updatedAt, version++)
	}

	getMetadata() {
		// TODO: Retornar metadata
	}

	// TODO: Implementar Symbol.toStringTag
	get [Symbol.toStringTag]() {}
}

// Pruebas
const doc = new Document('Mi Documento', 'Contenido inicial');
console.log('Keys visibles:', Object.keys(doc)); // ['title', 'content']
console.log('Metadata:', doc.getMetadata());
console.log('toString:', doc.toString()); // [object Document]

doc.update('Nuevo contenido');
console.log('Metadata actualizada:', doc.getMetadata());

// ========================================
// EJERCICIO 12: Symbol.iterator Personalizado
// ========================================
console.log('\n--- Ejercicio 12: Custom Iterator ---');

// TODO: Implementar clase Range iterable
class Range {
	constructor(start, end, step = 1) {
		// TODO: Guardar parámetros
	}

	// TODO: Implementar Symbol.iterator
	[Symbol.iterator]() {
		// TODO: Retornar iterator con método next()
	}
}

// Pruebas
const range = new Range(1, 10, 2);
console.log('Range:', [...range]); // [1, 3, 5, 7, 9]

for (const num of new Range(5, 10)) {
	console.log(num); // 5, 6, 7, 8, 9, 10
}

// ========================================
// EJERCICIO 13: Generators - Fibonacci
// ========================================
console.log('\n--- Ejercicio 13: Generators ---');

// TODO: Implementar generator de Fibonacci
function* fibonacci() {
	// TODO: Generar secuencia infinita de Fibonacci
	// Usar yield para producir cada número
}

// TODO: Implementar función auxiliar take(generator, n)
function take(generator, n) {
	// TODO: Obtener primeros n valores del generator
	// Retornar array
}

// Pruebas
console.log('Primeros 10 Fibonacci:', take(fibonacci(), 10));
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]

const fib = fibonacci();
console.log(fib.next().value); // 0
console.log(fib.next().value); // 1
console.log(fib.next().value); // 1

// ========================================
// EJERCICIO 14: Generators - Tree Traversal
// ========================================
console.log('\n--- Ejercicio 14: Tree Traversal ---');

const tree = {
	value: 1,
	children: [
		{
			value: 2,
			children: [{ value: 4 }, { value: 5 }],
		},
		{
			value: 3,
			children: [{ value: 6 }, { value: 7 }],
		},
	],
};

// TODO: Implementar generator para traversal en profundidad
function* depthFirst(node) {
	// TODO: Yield valor actual
	// TODO: Si tiene children, yield* de cada hijo recursivamente
}

// TODO: Implementar generator para traversal en anchura
function* breadthFirst(root) {
	// TODO: Usar cola (array)
	// TODO: Procesar nodos nivel por nivel
}

// Pruebas
console.log('Depth-first:', [...depthFirst(tree)]); // [1, 2, 4, 5, 3, 6, 7]
console.log('Breadth-first:', [...breadthFirst(tree)]); // [1, 2, 3, 4, 5, 6, 7]

// ========================================
// EJERCICIO 15: Async Generators - Paginación
// ========================================
console.log('\n--- Ejercicio 15: Async Generators ---');

// Mock de API con paginación
function fetchPage(page) {
	return new Promise((resolve) => {
		setTimeout(() => {
			if (page > 5) {
				resolve({ data: [], hasMore: false });
			} else {
				resolve({
					data: [
						`Item ${page}-1`,
						`Item ${page}-2`,
						`Item ${page}-3`,
					],
					hasMore: page < 5,
				});
			}
		}, 100);
	});
}

// TODO: Implementar async generator que fetch todas las páginas
async function* fetchAllPages() {
	// TODO: Iterar páginas mientras hasMore sea true
	// TODO: yield cada página de datos
}

// Pruebas
(async () => {
	console.log('Fetching pages...');
	for await (const pageData of fetchAllPages()) {
		console.log('Página recibida:', pageData);
	}
})();

// ========================================
// EJERCICIO 16: Async Generators - Streaming
// ========================================
console.log('\n--- Ejercicio 16: Async Stream ---');

// TODO: Implementar async generator que simule stream de eventos
async function* eventStream(duration, interval) {
	// TODO: Generar eventos cada 'interval' ms durante 'duration' ms
	// Cada evento: { id, timestamp, data }
}

// Pruebas
(async () => {
	console.log('Listening to event stream...');
	for await (const event of eventStream(1000, 200)) {
		console.log('Event:', event);
	}
	console.log('Stream ended');
})();

// ========================================
// EJERCICIO 17: WeakRef - Cache
// ========================================
console.log('\n--- Ejercicio 17: WeakRef Cache ---');

// TODO: Implementar cache con WeakRef
class WeakCache {
	constructor() {
		// TODO: Usar Map para almacenar WeakRef
	}

	set(key, value) {
		// TODO: Almacenar WeakRef del valor
	}

	get(key) {
		// TODO: Obtener WeakRef, hacer deref()
		// Si fue recolectado (undefined), eliminar del Map
	}

	has(key) {
		// TODO: Verificar si existe y no fue recolectado
	}

	size() {
		// TODO: Retornar tamaño del Map
	}
}

// Pruebas
const cache = new WeakCache();
let obj1 = { data: 'Large data 1' };
let obj2 = { data: 'Large data 2' };

cache.set('key1', obj1);
cache.set('key2', obj2);

console.log('Cache size:', cache.size()); // 2
console.log('Has key1:', cache.has('key1')); // true
console.log('Get key1:', cache.get('key1'));

obj1 = null; // Liberar referencia fuerte
// Después de GC, cache.get('key1') retornará undefined

// ========================================
// EJERCICIO 18: FinalizationRegistry - Resource Tracker
// ========================================
console.log('\n--- Ejercicio 18: FinalizationRegistry ---');

// TODO: Implementar tracker de recursos
class ResourceTracker {
	constructor() {
		// TODO: Crear FinalizationRegistry
		// TODO: Llevar contador de recursos activos
	}

	track(resource, id) {
		// TODO: Registrar recurso en FinalizationRegistry
		// TODO: Incrementar contador
	}

	getActiveCount() {
		// TODO: Retornar contador de recursos activos
	}
}

// Pruebas
const tracker = new ResourceTracker();

let resource1 = { id: 1, data: new Array(1000) };
let resource2 = { id: 2, data: new Array(1000) };

tracker.track(resource1, 'resource-1');
tracker.track(resource2, 'resource-2');

console.log('Active resources:', tracker.getActiveCount()); // 2

resource1 = null; // Liberar
// Después de GC, se ejecutará el callback

// ========================================
// EJERCICIO 19: Proyecto Mini - Reactive State
// ========================================
console.log('\n--- Ejercicio 19: Reactive State ---');

// TODO: Implementar estado reactivo usando Proxy
function createReactiveState(initialState) {
	// TODO: Crear objeto para almacenar listeners
	// TODO: Crear Proxy que intercepte set
	// TODO: Cuando una propiedad cambie, notificar a todos los listeners
	// Retornar { state: proxy, subscribe, unsubscribe }
}

// Pruebas
const { state, subscribe, unsubscribe } = createReactiveState({
	count: 0,
	user: 'Alice',
});

const listener1 = (prop, value) => {
	console.log(`Listener 1: ${prop} changed to ${value}`);
};

const listener2 = (prop, value) => {
	console.log(`Listener 2: ${prop} changed to ${value}`);
};

subscribe(listener1);
subscribe(listener2);

state.count = 1; // Ambos listeners notificados
state.user = 'Bob'; // Ambos listeners notificados

unsubscribe(listener1);
state.count = 2; // Solo listener2 notificado

// ========================================
// EJERCICIO 20: Proyecto Mini - Async Pipeline
// ========================================
console.log('\n--- Ejercicio 20: Async Pipeline ---');

// TODO: Implementar pipeline de transformaciones asíncronas
async function* asyncPipeline(source, ...transforms) {
	// TODO: Para cada item del source (async iterable):
	//   1. Aplicar cada transformación en orden
	//   2. yield el resultado transformado
	// transforms: array de async functions
}

// Transformaciones de ejemplo
const double = async (x) => {
	await new Promise((r) => setTimeout(r, 10));
	return x * 2;
};

const addTen = async (x) => {
	await new Promise((r) => setTimeout(r, 10));
	return x + 10;
};

const toString = async (x) => {
	await new Promise((r) => setTimeout(r, 10));
	return `Result: ${x}`;
};

// Fuente de datos async
async function* numberSource() {
	for (let i = 1; i <= 5; i++) {
		await new Promise((r) => setTimeout(r, 50));
		yield i;
	}
}

// Pruebas
(async () => {
	console.log('Processing async pipeline...');
	for await (const result of asyncPipeline(
		numberSource(),
		double,
		addTen,
		toString,
	)) {
		console.log(result);
	}
	// "Result: 12" (1 * 2 + 10)
	// "Result: 14" (2 * 2 + 10)
	// "Result: 16" (3 * 2 + 10)
	// "Result: 18" (4 * 2 + 10)
	// "Result: 20" (5 * 2 + 10)
})();

// ========================================
// 🎉 FIN DE LOS EJERCICIOS
// ========================================

console.log('\n✅ Todos los ejercicios listos para resolver!');
console.log('💡 Completa cada TODO para dominar JavaScript moderno');
