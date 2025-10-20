/*
 * =====================================================
 * EJERCICIOS: Módulos en JavaScript
 * =====================================================
 *
 * Estos ejercicios cubren:
 * - Export e import (named y default)
 * - Organización modular
 * - Dynamic imports
 * - Module patterns
 * - Barrel exports
 * - Circular dependencies
 *
 * Instrucciones:
 * 1. Lee cada ejercicio cuidadosamente
 * 2. Implementa la solución
 * 3. Ejecuta con Node.js (con flag --experimental-modules si es necesario)
 * 4. Verifica que pase las pruebas
 */

console.log('='.repeat(60));
console.log('EJERCICIOS: MÓDULOS EN JAVASCRIPT');
console.log('='.repeat(60));

// =====================================================
// EJERCICIO 1: Named Exports básicos
// Dificultad: ⭐
// =====================================================

/*
Crea funciones matemáticas y expórtalas como named exports.

Tareas:
1. Crear función sumar(a, b)
2. Crear función restar(a, b)
3. Crear función multiplicar(a, b)
4. Crear constante PI = 3.14159
5. Exportar todo como named exports
*/

export function sumar(a, b) {
	// TODO: Implementar
}

export function restar(a, b) {
	// TODO: Implementar
}

export function multiplicar(a, b) {
	// TODO: Implementar
}

export const PI = 0; // TODO: Valor correcto

// Prueba
console.log('\n--- Ejercicio 1: Named Exports ---');
console.log('sumar(5, 3):', sumar(5, 3)); // Esperado: 8
console.log('restar(10, 4):', restar(10, 4)); // Esperado: 6
console.log('multiplicar(3, 7):', multiplicar(3, 7)); // Esperado: 21
console.log('PI:', PI); // Esperado: 3.14159

// =====================================================
// EJERCICIO 2: Default Export
// Dificultad: ⭐
// =====================================================

/*
Crea una clase Calculator y expórtala como default.

Tareas:
1. Crear clase Calculator
2. Agregar métodos: add(), subtract(), multiply(), divide()
3. Agregar propiedad result que acumula resultados
4. Permitir method chaining
5. Exportar como default
*/

class Calculator {
	constructor() {
		this.result = 0;
	}

	add(num) {
		// TODO: Implementar y retornar this para chaining
	}

	subtract(num) {
		// TODO: Implementar
	}

	multiply(num) {
		// TODO: Implementar
	}

	divide(num) {
		// TODO: Implementar
	}

	getResult() {
		return this.result;
	}

	reset() {
		this.result = 0;
		return this;
	}
}

export default Calculator;

// Prueba
console.log('\n--- Ejercicio 2: Default Export ---');
const calc = new Calculator();
const resultado = calc.add(10).subtract(3).multiply(2).getResult();
console.log('Resultado:', resultado); // Esperado: 14

// =====================================================
// EJERCICIO 3: Mixed Exports (Default + Named)
// Dificultad: ⭐⭐
// =====================================================

/*
Crea un módulo de validación con default export y named exports.

Tareas:
1. Crear clase Validator (default)
2. Crear constantes VALIDATION_RULES (named)
3. Crear función isEmail() (named)
4. Crear función isPhone() (named)
*/

export const VALIDATION_RULES = {
	email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
	phone: /^\+?[\d\s\-\(\)]{10,}$/,
	url: /^https?:\/\/.+/,
};

export function isEmail(email) {
	// TODO: Validar usando VALIDATION_RULES.email
}

export function isPhone(phone) {
	// TODO: Validar usando VALIDATION_RULES.phone
}

class Validator {
	constructor() {
		this.errors = [];
	}

	validate(type, value) {
		// TODO: Implementar validación según tipo
		// Usar isEmail() o isPhone()
		// Guardar errores si falla
	}

	isValid() {
		return this.errors.length === 0;
	}

	getErrors() {
		return this.errors;
	}
}

// export default Validator; // Ya exportado arriba

// Prueba
console.log('\n--- Ejercicio 3: Mixed Exports ---');
console.log(
	'isEmail("test@example.com"):',
	isEmail('test@example.com'),
); // true
console.log('isEmail("invalid"):', isEmail('invalid')); // false
console.log('isPhone("+1234567890"):', isPhone('+1234567890')); // true

// =====================================================
// EJERCICIO 4: Re-exports
// Dificultad: ⭐⭐
// =====================================================

/*
Simula un barrel export (index.js pattern).

Tareas:
1. Imagina que tienes:
   - utils/string.js con capitalize(), truncate()
   - utils/array.js con chunk(), unique()
2. Crear objeto que simule re-exportar todo
3. Exportar como named exports
*/

// Simulación de módulos separados
const stringUtils = {
	capitalize: (str) => {
		// TODO: Implementar
	},
	truncate: (str, maxLength) => {
		// TODO: Implementar
	},
};

const arrayUtils = {
	chunk: (arr, size) => {
		// TODO: Implementar
	},
	unique: (arr) => {
		// TODO: Implementar
	},
};

// Re-export todo
export const { capitalize, truncate } = stringUtils;
export const { chunk, unique } = arrayUtils;

// Prueba
console.log('\n--- Ejercicio 4: Re-exports ---');
console.log('capitalize("hello"):', capitalize('hello')); // "Hello"
console.log(
	'truncate("hello world", 8):',
	truncate('hello world', 8),
); // "hello..."
console.log('chunk([1,2,3,4,5], 2):', chunk([1, 2, 3, 4, 5], 2)); // [[1,2], [3,4], [5]]
console.log('unique([1,2,2,3,3,3]):', unique([1, 2, 2, 3, 3, 3])); // [1,2,3]

// =====================================================
// EJERCICIO 5: Singleton Pattern
// Dificultad: ⭐⭐
// =====================================================

/*
Implementa un Singleton para configuración global.

Tareas:
1. Crear clase Config con patrón Singleton
2. Solo permitir una instancia
3. Métodos: get(key), set(key, value), has(key)
4. Exportar instancia única
*/

class Config {
	static instance = null;

	constructor() {
		// TODO: Implementar Singleton
		// Si ya existe instance, retornarla
		// Si no, crear nueva y guardar en instance
		this.settings = {};
	}

	get(key) {
		// TODO: Implementar
	}

	set(key, value) {
		// TODO: Implementar
	}

	has(key) {
		// TODO: Implementar
	}

	static getInstance() {
		// TODO: Implementar
	}
}

export const config = new Config();

// Prueba
console.log('\n--- Ejercicio 5: Singleton ---');
config.set('apiURL', 'https://api.example.com');
config.set('theme', 'dark');
console.log('apiURL:', config.get('apiURL'));
console.log('theme:', config.get('theme'));
console.log('has apiURL:', config.has('apiURL')); // true
console.log('has nonexistent:', config.has('nonexistent')); // false

// =====================================================
// EJERCICIO 6: Factory Pattern
// Dificultad: ⭐⭐
// =====================================================

/*
Implementa Factory Pattern para crear diferentes tipos de usuarios.

Tareas:
1. Crear clases: User, Admin, Guest
2. Crear UserFactory con método createUser(type, data)
3. Retornar instancia según type
*/

class User {
	constructor(data) {
		this.name = data.name;
		this.email = data.email;
		this.role = 'user';
	}

	getInfo() {
		return `${this.name} (${this.role})`;
	}
}

class Admin extends User {
	constructor(data) {
		super(data);
		this.role = 'admin';
		this.permissions = ['read', 'write', 'delete'];
	}

	hasPermission(permission) {
		// TODO: Implementar
	}
}

class Guest extends User {
	constructor(data) {
		super(data);
		this.role = 'guest';
		this.permissions = ['read'];
	}

	hasPermission(permission) {
		// TODO: Implementar
	}
}

export class UserFactory {
	static createUser(type, data) {
		// TODO: Implementar factory
		// Retornar Admin, User o Guest según type
	}
}

// Prueba
console.log('\n--- Ejercicio 6: Factory Pattern ---');
const admin = UserFactory.createUser('admin', {
	name: 'Alice',
	email: 'alice@example.com',
});
const user = UserFactory.createUser('user', {
	name: 'Bob',
	email: 'bob@example.com',
});
const guest = UserFactory.createUser('guest', {
	name: 'Charlie',
	email: 'charlie@example.com',
});

console.log('Admin:', admin.getInfo()); // "Alice (admin)"
console.log('User:', user.getInfo()); // "Bob (user)"
console.log('Guest:', guest.getInfo()); // "Charlie (guest)"
console.log('Admin can delete:', admin.hasPermission('delete')); // true
console.log('Guest can delete:', guest.hasPermission('delete')); // false

// =====================================================
// EJERCICIO 7: Observer Pattern (EventEmitter)
// Dificultad: ⭐⭐⭐
// =====================================================

/*
Implementa patrón Observer/EventEmitter.

Tareas:
1. Crear clase EventEmitter
2. Métodos: on(event, callback), off(event, callback), emit(event, data)
3. Soporte para múltiples listeners por evento
4. Método once(event, callback) que solo se ejecuta una vez
*/

export class EventEmitter {
	constructor() {
		this.events = {};
	}

	on(event, callback) {
		// TODO: Implementar
		// Agregar callback al array de listeners del evento
		// Retornar función para unsubscribe
	}

	off(event, callback) {
		// TODO: Implementar
		// Remover callback del array de listeners
	}

	emit(event, data) {
		// TODO: Implementar
		// Ejecutar todos los callbacks del evento con data
	}

	once(event, callback) {
		// TODO: Implementar
		// Crear wrapper que se auto-remueve después de ejecutar
	}
}

// Prueba
console.log('\n--- Ejercicio 7: Observer Pattern ---');
const emitter = new EventEmitter();

emitter.on('data', (data) => {
	console.log('Listener 1:', data);
});

emitter.on('data', (data) => {
	console.log('Listener 2:', data);
});

emitter.emit('data', { message: 'Hello!' });

// =====================================================
// EJERCICIO 8: Module con Private Members
// Dificultad: ⭐⭐
// =====================================================

/*
Crea un módulo con miembros privados usando closures.

Tareas:
1. Crear módulo de contador con variables privadas
2. Exponer solo métodos públicos
3. Variables privadas no deben ser accesibles
*/

function createCounter() {
	// Variables privadas
	let count = 0;
	const history = [];

	// Funciones privadas
	function addToHistory(operation, value) {
		// TODO: Implementar
	}

	// API pública
	return {
		increment() {
			// TODO: Implementar
		},
		decrement() {
			// TODO: Implementar
		},
		getCount() {
			// TODO: Implementar
		},
		getHistory() {
			// TODO: Implementar (retornar copia)
		},
		reset() {
			// TODO: Implementar
		},
	};
}

export { createCounter };

// Prueba
console.log('\n--- Ejercicio 8: Private Members ---');
const counter = createCounter();
counter.increment();
counter.increment();
counter.decrement();
console.log('Count:', counter.getCount()); // 1
console.log('History:', counter.getHistory());
// No se puede acceder a 'count' o 'history' directamente

// =====================================================
// EJERCICIO 9: Namespace Pattern
// Dificultad: ⭐⭐
// =====================================================

/*
Organiza funcionalidades relacionadas en namespaces.

Tareas:
1. Crear namespace 'Utils' con sub-namespaces
2. Utils.String con capitalize, truncate
3. Utils.Array con chunk, unique
4. Utils.Math con random, clamp
*/

export const Utils = {
	String: {
		capitalize(str) {
			// TODO: Implementar
		},
		truncate(str, maxLength) {
			// TODO: Implementar
		},
	},

	Array: {
		chunk(arr, size) {
			// TODO: Implementar
		},
		unique(arr) {
			// TODO: Implementar
		},
	},

	Math: {
		random(min, max) {
			// TODO: Implementar número random entre min y max
		},
		clamp(value, min, max) {
			// TODO: Limitar value entre min y max
		},
	},
};

// Prueba
console.log('\n--- Ejercicio 9: Namespace Pattern ---');
console.log(
	'Utils.String.capitalize("hello"):',
	Utils.String.capitalize('hello'),
);
console.log(
	'Utils.Array.chunk([1,2,3,4], 2):',
	Utils.Array.chunk([1, 2, 3, 4], 2),
);
console.log('Utils.Math.random(1, 10):', Utils.Math.random(1, 10));
console.log(
	'Utils.Math.clamp(15, 0, 10):',
	Utils.Math.clamp(15, 0, 10),
); // 10

// =====================================================
// EJERCICIO 10: Lazy Loading Simulator
// Dificultad: ⭐⭐⭐
// =====================================================

/*
Simula lazy loading de módulos.

Tareas:
1. Crear objeto con módulos que se cargan bajo demanda
2. Primera vez: "cargar" módulo (simular delay)
3. Siguientes veces: retornar cached
4. Implementar loadModule(name) que retorna Promise
*/

export class ModuleLoader {
	constructor() {
		this.cache = new Map();
		this.modules = {
			chart: () => ({
				render: () => 'Chart rendered',
			}),
			editor: () => ({
				init: () => 'Editor initialized',
			}),
			calendar: () => ({
				show: () => 'Calendar shown',
			}),
		};
	}

	async loadModule(name) {
		// TODO: Implementar
		// 1. Si está en cache, retornar inmediatamente
		// 2. Si no, simular delay (setTimeout 1000ms)
		// 3. "Cargar" módulo ejecutando this.modules[name]()
		// 4. Guardar en cache
		// 5. Retornar módulo
	}

	clearCache() {
		this.cache.clear();
	}

	getCacheSize() {
		return this.cache.size;
	}
}

// Prueba
console.log('\n--- Ejercicio 10: Lazy Loading ---');
const loader = new ModuleLoader();
(async () => {
	console.log('Loading chart (first time)...');
	const chart1 = await loader.loadModule('chart');
	console.log('Cache size:', loader.getCacheSize()); // 1

	console.log('Loading chart (from cache)...');
	const chart2 = await loader.loadModule('chart');
	console.log('Same instance:', chart1 === chart2); // true
})();

// =====================================================
// EJERCICIO 11: Dependency Injection
// Dificultad: ⭐⭐⭐
// =====================================================

/*
Implementa un sistema simple de Dependency Injection.

Tareas:
1. Crear contenedor de dependencias
2. Método register(name, factory)
3. Método resolve(name) que retorna instancia
4. Soporte para dependencias anidadas
*/

export class DIContainer {
	constructor() {
		this.services = new Map();
		this.instances = new Map();
	}

	register(name, factory) {
		// TODO: Implementar
		// Guardar factory en this.services
	}

	resolve(name) {
		// TODO: Implementar
		// 1. Si ya existe instancia, retornarla
		// 2. Si no, ejecutar factory y guardar instancia
		// 3. Retornar instancia
	}

	has(name) {
		// TODO: Implementar
	}
}

// Prueba
console.log('\n--- Ejercicio 11: Dependency Injection ---');
const container = new DIContainer();

container.register('logger', () => ({
	log: (msg) => console.log(`[LOG] ${msg}`),
}));

container.register('api', () => {
	const logger = container.resolve('logger');
	return {
		fetch: (url) => {
			logger.log(`Fetching ${url}`);
			return { data: 'mock data' };
		},
	};
});

const api = container.resolve('api');
api.fetch('https://api.example.com');

// =====================================================
// EJERCICIO 12: Plugin System
// Dificultad: ⭐⭐⭐
// =====================================================

/*
Crea un sistema de plugins extensible.

Tareas:
1. Clase App base
2. Método use(plugin) para registrar plugins
3. Los plugins reciben la app y pueden extenderla
4. Los plugins deben tener método install(app)
*/

export class App {
	constructor() {
		this.plugins = [];
		this.features = {};
	}

	use(plugin) {
		// TODO: Implementar
		// 1. Validar que plugin tenga método install
		// 2. Ejecutar plugin.install(this)
		// 3. Guardar plugin en this.plugins
		// 4. Retornar this para chaining
	}

	addFeature(name, feature) {
		this.features[name] = feature;
	}

	hasFeature(name) {
		return this.features.hasOwnProperty(name);
	}
}

// Plugins de ejemplo
export const LoggerPlugin = {
	install(app) {
		// TODO: Implementar
		// Agregar feature 'logger' a la app
	},
};

export const RouterPlugin = {
	install(app) {
		// TODO: Implementar
		// Agregar feature 'router' a la app
	},
};

// Prueba
console.log('\n--- Ejercicio 12: Plugin System ---');
const app = new App();
app.use(LoggerPlugin).use(RouterPlugin);

console.log('Has logger:', app.hasFeature('logger'));
console.log('Has router:', app.hasFeature('router'));

// =====================================================
// EJERCICIO 13: Module Registry
// Dificultad: ⭐⭐
// =====================================================

/*
Implementa un registro de módulos para gestión centralizada.

Tareas:
1. Crear ModuleRegistry singleton
2. Métodos: register(name, module), get(name), has(name)
3. Soporte para versiones de módulos
*/

export class ModuleRegistry {
	static instance = null;

	constructor() {
		if (ModuleRegistry.instance) {
			return ModuleRegistry.instance;
		}
		this.modules = new Map();
		ModuleRegistry.instance = this;
	}

	register(name, module, version = '1.0.0') {
		// TODO: Implementar
		// Guardar módulo con metadata (nombre, versión, timestamp)
	}

	get(name) {
		// TODO: Implementar
	}

	has(name) {
		// TODO: Implementar
	}

	list() {
		// TODO: Retornar array con nombres de todos los módulos
	}

	static getInstance() {
		if (!ModuleRegistry.instance) {
			ModuleRegistry.instance = new ModuleRegistry();
		}
		return ModuleRegistry.instance;
	}
}

// Prueba
console.log('\n--- Ejercicio 13: Module Registry ---');
const registry = ModuleRegistry.getInstance();
registry.register('utils', { sumar: (a, b) => a + b }, '1.0.0');
registry.register('api', { fetch: () => {} }, '2.1.0');

console.log('Has utils:', registry.has('utils'));
console.log('Modules:', registry.list());

// =====================================================
// EJERCICIO 14: Circular Dependency Handler
// Dificultad: ⭐⭐⭐
// =====================================================

/*
Simula detección y manejo de dependencias circulares.

Tareas:
1. Crear sistema que detecte ciclos en dependencias
2. Lanzar error si se detecta ciclo
3. Usar DFS (Depth-First Search) para detectar
*/

export class DependencyGraph {
	constructor() {
		this.dependencies = new Map();
	}

	addDependency(module, dependsOn) {
		// TODO: Implementar
		// Agregar dependencia al grafo
	}

	hasCycle(startModule, visited = new Set(), stack = new Set()) {
		// TODO: Implementar DFS
		// Detectar si hay ciclo en las dependencias
	}

	validate() {
		// TODO: Validar que no haya ciclos
		// Lanzar error si se encuentra alguno
	}
}

// Prueba
console.log('\n--- Ejercicio 14: Circular Dependencies ---');
const graph = new DependencyGraph();
graph.addDependency('A', 'B');
graph.addDependency('B', 'C');
graph.addDependency('C', 'A'); // Ciclo!

try {
	graph.validate();
	console.log('No cycles detected');
} catch (error) {
	console.log('Cycle detected:', error.message);
}

// =====================================================
// EJERCICIO 15: Module Loader con Priority
// Dificultad: ⭐⭐⭐
// =====================================================

/*
Crea un cargador de módulos que respeta prioridades.

Tareas:
1. Los módulos tienen prioridad (1-10)
2. Cargar en orden de prioridad (mayor primero)
3. Soporte para dependencias entre módulos
*/

export class PriorityModuleLoader {
	constructor() {
		this.modules = [];
	}

	register(name, factory, priority = 5, dependencies = []) {
		// TODO: Implementar
		// Guardar módulo con su prioridad y dependencias
	}

	async loadAll() {
		// TODO: Implementar
		// 1. Ordenar por prioridad (descendente)
		// 2. Resolver dependencias primero
		// 3. Ejecutar factories
		// 4. Retornar objeto con todos los módulos
	}
}

// Prueba
console.log('\n--- Ejercicio 15: Priority Loading ---');
const priorityLoader = new PriorityModuleLoader();

priorityLoader.register('config', () => ({ loaded: true }), 10);
priorityLoader.register('logger', () => ({ log: console.log }), 9, [
	'config',
]);
priorityLoader.register('api', () => ({ fetch: () => {} }), 5, [
	'logger',
]);

(async () => {
	const modules = await priorityLoader.loadAll();
	console.log('Modules loaded:', Object.keys(modules));
})();

// =====================================================
// EJERCICIO 16: Hot Module Replacement Simulator
// Dificultad: ⭐⭐⭐
// =====================================================

/*
Simula Hot Module Replacement (HMR) básico.

Tareas:
1. Crear sistema que permite reemplazar módulos en runtime
2. Notificar a listeners cuando un módulo se actualiza
3. Mantener estado cuando sea posible
*/

export class HMRManager {
	constructor() {
		this.modules = new Map();
		this.listeners = new Map();
	}

	register(name, module) {
		// TODO: Implementar
	}

	update(name, newModule) {
		// TODO: Implementar
		// 1. Reemplazar módulo
		// 2. Notificar a listeners
	}

	onUpdate(moduleName, callback) {
		// TODO: Implementar
		// Agregar listener para actualizaciones del módulo
	}

	get(name) {
		return this.modules.get(name);
	}
}

// Prueba
console.log('\n--- Ejercicio 16: Hot Module Replacement ---');
const hmr = new HMRManager();

hmr.register('counter', {
	count: 0,
	increment: function () {
		this.count++;
	},
});

hmr.onUpdate('counter', (oldModule, newModule) => {
	console.log('Counter module updated!');
	newModule.count = oldModule.count; // Preservar estado
});

const counter1 = hmr.get('counter');
counter1.increment();
console.log('Count before update:', counter1.count); // 1

hmr.update('counter', {
	count: 0,
	increment: function () {
		this.count += 2;
	},
});

const counter2 = hmr.get('counter');
console.log('Count after update:', counter2.count); // 1 (preservado)

// =====================================================
// EJERCICIO 17: Tree Shaking Simulator
// Dificultad: ⭐⭐⭐
// =====================================================

/*
Simula tree-shaking (eliminar exports no usados).

Tareas:
1. Analizar qué exports se están usando
2. Marcar exports no usados
3. Generar reporte de optimización
*/

export class TreeShaker {
	constructor() {
		this.modules = new Map();
		this.usedExports = new Set();
	}

	registerModule(name, exports) {
		// TODO: Implementar
		// exports es array de nombres: ['sumar', 'restar', 'PI']
	}

	markAsUsed(moduleName, exportName) {
		// TODO: Implementar
		// Marcar export como usado
	}

	analyze() {
		// TODO: Implementar
		// Retornar objeto con:
		// - totalExports
		// - usedExports
		// - unusedExports (array)
		// - savings (% de código no usado)
	}
}

// Prueba
console.log('\n--- Ejercicio 17: Tree Shaking ---');
const shaker = new TreeShaker();

shaker.registerModule('math', [
	'sumar',
	'restar',
	'multiplicar',
	'dividir',
	'PI',
]);
shaker.markAsUsed('math', 'sumar');
shaker.markAsUsed('math', 'restar');

const analysis = shaker.analyze();
console.log('Analysis:', analysis);
// Debería mostrar que 'multiplicar', 'dividir', 'PI' no se usan

// =====================================================
// EJERCICIO 18: Module Bundler Simulator
// Dificultad: ⭐⭐⭐⭐
// =====================================================

/*
Simula un bundler simple que combina módulos.

Tareas:
1. Recibir múltiples módulos
2. Resolver dependencias
3. Generar código bundleado (string)
4. Incluir solo lo necesario
*/

export class SimpleBundler {
	constructor() {
		this.modules = new Map();
	}

	addModule(name, code, dependencies = []) {
		// TODO: Implementar
		// Guardar módulo con su código y dependencias
	}

	bundle(entryPoint) {
		// TODO: Implementar
		// 1. Encontrar todas las dependencias (DFS)
		// 2. Ordenar topológicamente
		// 3. Concatenar código
		// 4. Envolver en IIFE
		// 5. Retornar string con código bundled
	}

	getDependencies(moduleName, visited = new Set()) {
		// TODO: Helper para encontrar todas las dependencias
	}
}

// Prueba
console.log('\n--- Ejercicio 18: Module Bundler ---');
const bundler = new SimpleBundler();

bundler.addModule('utils', 'const sumar = (a, b) => a + b;', []);
bundler.addModule('math', 'import { sumar } from "utils";', [
	'utils',
]);
bundler.addModule('app', 'import { calculate } from "math";', [
	'math',
]);

const bundled = bundler.bundle('app');
console.log('Bundled code:\n', bundled);

// =====================================================
// EJERCICIO 19: Code Splitting Manager
// Dificultad: ⭐⭐⭐
// =====================================================

/*
Implementa sistema para code splitting.

Tareas:
1. Identificar puntos de split
2. Generar chunks separados
3. Lazy loading de chunks
*/

export class CodeSplitter {
	constructor() {
		this.chunks = new Map();
		this.loadedChunks = new Set();
	}

	createChunk(name, modules) {
		// TODO: Implementar
		// Guardar grupo de módulos como chunk
	}

	async loadChunk(name) {
		// TODO: Implementar
		// 1. Verificar si ya está cargado
		// 2. Simular carga asíncrona (setTimeout)
		// 3. Marcar como cargado
		// 4. Retornar módulos del chunk
	}

	isLoaded(name) {
		return this.loadedChunks.has(name);
	}

	getStats() {
		// TODO: Retornar estadísticas
		// - Total chunks
		// - Loaded chunks
		// - Pending chunks
	}
}

// Prueba
console.log('\n--- Ejercicio 19: Code Splitting ---');
const splitter = new CodeSplitter();

splitter.createChunk('vendor', ['react', 'react-dom', 'lodash']);
splitter.createChunk('home', ['Home', 'Header', 'Footer']);
splitter.createChunk('admin', ['AdminPanel', 'Users', 'Settings']);

(async () => {
	await splitter.loadChunk('vendor');
	await splitter.loadChunk('home');

	console.log('Stats:', splitter.getStats());
	console.log('Is admin loaded?', splitter.isLoaded('admin')); // false
})();

// =====================================================
// EJERCICIO 20: Module Federation Simulator
// Dificultad: ⭐⭐⭐⭐
// =====================================================

/*
Simula Module Federation (compartir módulos entre apps).

Tareas:
1. App1 expone módulos
2. App2 consume módulos de App1
3. Manejo de versiones
4. Fallback si no está disponible
*/

export class ModuleFederation {
	constructor(appName) {
		this.appName = appName;
		this.exposedModules = new Map();
		this.remotes = new Map();
	}

	expose(name, module, version = '1.0.0') {
		// TODO: Implementar
		// Exponer módulo para que otras apps lo consuman
	}

	registerRemote(remoteName, remoteApp) {
		// TODO: Implementar
		// Registrar app remota de donde consumir módulos
	}

	async import(remoteName, moduleName) {
		// TODO: Implementar
		// 1. Buscar remote
		// 2. Obtener módulo del remote
		// 3. Validar versión
		// 4. Retornar módulo o fallback
	}

	getExposed() {
		return Array.from(this.exposedModules.keys());
	}
}

// Prueba
console.log('\n--- Ejercicio 20: Module Federation ---');
const app1 = new ModuleFederation('app1');
const app2 = new ModuleFederation('app2');

// App1 expone componentes
app1.expose(
	'Button',
	{ render: () => '<button>Click</button>' },
	'1.0.0',
);
app1.expose('Input', { render: () => '<input />' }, '1.0.0');

// App2 registra App1 como remote y consume
app2.registerRemote('design-system', app1);

(async () => {
	const Button = await app2.import('design-system', 'Button');
	console.log('Imported Button:', Button);
})();

// =====================================================
// RESUMEN
// =====================================================

console.log('\n' + '='.repeat(60));
console.log('EJERCICIOS COMPLETADOS');
console.log('='.repeat(60));
console.log(`
Conceptos practicados:
✅ Named y default exports
✅ Re-exports y barrel pattern
✅ Module patterns (Singleton, Factory, Observer)
✅ Dependency injection
✅ Plugin systems
✅ Module registry
✅ Lazy loading
✅ Tree shaking
✅ Code splitting
✅ Module federation

Siguiente paso:
- Implementa el proyecto final de módulos
- Crea tu propia aplicación modular
- Experimenta con bundlers reales (Webpack, Vite)
`);
