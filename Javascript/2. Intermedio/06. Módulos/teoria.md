# Módulos en JavaScript

## Índice

1. [Introducción a los Módulos](#introducción-a-los-módulos)
2. [CommonJS (Node.js)](#commonjs-nodejs)
3. [ES Modules (ESM)](#es-modules-esm)
4. [Import y Export](#import-y-export)
5. [Imports Dinámicos](#imports-dinámicos)
6. [Module Patterns](#module-patterns)
7. [Module Bundlers](#module-bundlers)
8. [Best Practices](#best-practices)
9. [Ejercicios Prácticos](#ejercicios-prácticos)

---

## Introducción a los Módulos

### ¿Qué es un Módulo?

Un **módulo** es una unidad de código reutilizable que encapsula funcionalidad relacionada y puede ser importada en otros archivos.

### Beneficios de los Módulos

```javascript
// ✅ Ventajas de usar módulos:

// 1. Organización del código
// En lugar de un archivo gigante de 5000 líneas...
// Dividimos en módulos lógicos:
// - utils/math.js
// - utils/string.js
// - components/Button.js
// - services/api.js

// 2. Reutilización
// Puedes usar el mismo módulo en múltiples proyectos

// 3. Encapsulación
// Solo expones lo que quieres (exports)
// Todo lo demás queda privado

// 4. Mantenibilidad
// Más fácil encontrar y arreglar bugs
// Cambios en un módulo no afectan a otros

// 5. Testing
// Más fácil probar funciones individuales

// 6. Namespace
// Evita colisiones de nombres
```

### Evolución de los Módulos en JavaScript

```javascript
// ⏳ Historia de los módulos:

// 1. Sin módulos (2000s) - Archivo único
var app = {
	init: function () {
		/* ... */
	},
	doSomething: function () {
		/* ... */
	},
};

// 2. IIFE Pattern (2000s) - Módulos básicos
var MyModule = (function () {
	var privateVar = 'secreto';
	return {
		publicMethod: function () {
			return privateVar;
		},
	};
})();

// 3. CommonJS (2009) - Node.js
const fs = require('fs');
module.exports = { readFile };

// 4. AMD (2010) - RequireJS (navegador)
define(['jquery'], function ($) {
	return { doSomething: function () {} };
});

// 5. UMD (2011) - Universal (Node + Browser)
(function (root, factory) {
	if (typeof define === 'function' && define.amd) {
		define(['jquery'], factory);
	} else if (typeof module === 'object' && module.exports) {
		module.exports = factory(require('jquery'));
	} else {
		root.MyModule = factory(root.jQuery);
	}
})(this, function ($) {
	return {
		/* módulo */
	};
});

// 6. ES Modules (2015) - Estándar moderno ✅
import { readFile } from './utils.js';
export const myFunction = () => {};
```

---

## CommonJS (Node.js)

### Exportar con CommonJS

```javascript
// =====================================================
// math.js - Diferentes formas de exportar
// =====================================================

// 1️⃣ Exportar múltiples funciones (named exports)
function sumar(a, b) {
	return a + b;
}

function restar(a, b) {
	return a - b;
}

function multiplicar(a, b) {
	return a * b;
}

module.exports = {
	sumar,
	restar,
	multiplicar,
};

// 2️⃣ Exportar directamente
module.exports.dividir = function (a, b) {
	return a / b;
};

// 3️⃣ Exportar un solo valor (default export)
module.exports = function calcular(operacion, a, b) {
	switch (operacion) {
		case '+':
			return a + b;
		case '-':
			return a - b;
		case '*':
			return a * b;
		case '/':
			return a / b;
		default:
			throw new Error('Operación inválida');
	}
};

// ⚠️ NOTA: Solo puedes hacer module.exports = ... UNA vez
// Si lo haces múltiples veces, sobrescribes el anterior
```

### Importar con CommonJS

```javascript
// =====================================================
// app.js - Diferentes formas de importar
// =====================================================

// 1️⃣ Importar todo el módulo
const math = require('./math');
console.log(math.sumar(5, 3)); // 8

// 2️⃣ Destructuring al importar
const { sumar, restar } = require('./math');
console.log(sumar(10, 5)); // 15
console.log(restar(10, 5)); // 5

// 3️⃣ Importar y renombrar
const { sumar: add, restar: subtract } = require('./math');
console.log(add(2, 3)); // 5

// 4️⃣ Importar módulos de node_modules
const express = require('express');
const lodash = require('lodash');

// 5️⃣ Importar módulos nativos de Node.js
const fs = require('fs');
const path = require('path');
const http = require('http');

// 6️⃣ Importar JSON directamente
const config = require('./config.json');
console.log(config.port); // Lee el JSON como objeto

// 7️⃣ Require dinámico
function loadModule(moduleName) {
	const module = require(`./modules/${moduleName}`);
	return module;
}
```

### Cache de Módulos en CommonJS

```javascript
// =====================================================
// counter.js
// =====================================================

let count = 0;

function increment() {
	count++;
	return count;
}

function getCount() {
	return count;
}

module.exports = { increment, getCount };

// =====================================================
// app.js
// =====================================================

const counter1 = require('./counter');
const counter2 = require('./counter');

console.log(counter1.increment()); // 1
console.log(counter2.increment()); // 2 (¡Mismo módulo!)

console.log(counter1 === counter2); // true

// 💡 Los módulos se cachean
// La primera vez se ejecuta el código y se guarda en cache
// Las siguientes veces se retorna la misma instancia

// Para limpiar el cache (raramente necesario):
delete require.cache[require.resolve('./counter')];
```

### Module.exports vs Exports

```javascript
// =====================================================
// ¿Cuál es la diferencia?
// =====================================================

// ✅ CORRECTO - module.exports
module.exports = {
	name: 'John',
	age: 30,
};

// ✅ CORRECTO - exports (atajo)
exports.name = 'John';
exports.age = 30;

// ❌ INCORRECTO - Reasignar exports
exports = {
	name: 'John',
	age: 30,
};
// ⚠️ Esto NO funciona porque estás rompiendo la referencia

// 💡 Explicación interna:
// exports es una referencia a module.exports
// var exports = module.exports = {};
// Si haces exports = {...}, pierdes la referencia

// Regla simple:
// - Usa exports.algo = ... para añadir propiedades
// - Usa module.exports = ... para exportar todo el objeto
```

---

## ES Modules (ESM)

### Named Exports

```javascript
// =====================================================
// utils.js - Named exports
// =====================================================

// 1️⃣ Export inline
export function sumar(a, b) {
	return a + b;
}

export const PI = 3.14159;

export class Calculator {
	add(a, b) {
		return a + b;
	}
}

// 2️⃣ Export al final (más legible)
function restar(a, b) {
	return a - b;
}

function multiplicar(a, b) {
	return a * b;
}

const E = 2.71828;

export { restar, multiplicar, E };

// 3️⃣ Export con renombrado
function divide(a, b) {
	return a / b;
}

export { divide as dividir };

// 4️⃣ Re-export (exportar desde otro módulo)
export { formatDate, parseDate } from './dateUtils.js';
export * from './stringUtils.js'; // Exportar todo
```

### Default Export

```javascript
// =====================================================
// Logger.js - Default export
// =====================================================

// 1️⃣ Default export de clase
export default class Logger {
	constructor(prefix = '') {
		this.prefix = prefix;
	}

	log(message) {
		console.log(`${this.prefix} ${message}`);
	}
}

// 2️⃣ Default export de función
export default function greet(name) {
	return `Hello, ${name}!`;
}

// 3️⃣ Default export de objeto
export default {
	name: 'MyApp',
	version: '1.0.0',
	init() {
		console.log('App initialized');
	}
};

// 4️⃣ Default + Named exports
export default class User {
	constructor(name) {
		this.name = name;
	}
}

export const USER_ROLES = {
	ADMIN: 'admin',
	USER: 'user',
	GUEST: 'guest'
};

// ⚠️ NOTA: Solo puede haber UN default export por módulo
```

### Import Statements

```javascript
// =====================================================
// app.js - Diferentes formas de importar
// =====================================================

// 1️⃣ Import named exports
import { sumar, restar, PI } from './utils.js';
console.log(sumar(5, 3)); // 8
console.log(PI); // 3.14159

// 2️⃣ Import default export
import Logger from './Logger.js';
const logger = new Logger('[APP]');
logger.log('Started'); // [APP] Started

// 3️⃣ Import default + named
import User, { USER_ROLES } from './User.js';
const user = new User('John');
console.log(USER_ROLES.ADMIN); // 'admin'

// 4️⃣ Import con alias (renombrar)
import { sumar as add, restar as subtract } from './utils.js';
console.log(add(2, 3)); // 5

// 5️⃣ Import todo como namespace
import * as MathUtils from './utils.js';
console.log(MathUtils.sumar(1, 2)); // 3
console.log(MathUtils.PI); // 3.14159

// 6️⃣ Import solo para ejecutar (side effects)
import './polyfills.js'; // No importa nada, solo ejecuta el código

// 7️⃣ Import con ruta completa (navegador)
import { animate } from 'https://cdn.example.com/animate.js';

// 8️⃣ Import de JSON (experimental)
import config from './config.json' assert { type: 'json' };
```

### Diferencias entre CommonJS y ESM

```javascript
// =====================================================
// CommonJS vs ES Modules
// =====================================================

// CommonJS (Node.js tradicional)
// ✅ Síncrono
// ✅ Dinámico (require() puede estar en if, loops, etc.)
// ✅ module.exports/require
// ✅ .js extension
// ❌ No funciona en navegador sin bundler

const fs = require('fs');
if (condition) {
	const extra = require('./extra'); // ✅ Permitido
}

// ES Modules (Estándar moderno)
// ✅ Asíncrono
// ✅ Estático (imports deben estar en top-level)
// ✅ export/import
// ✅ .js o .mjs extension
// ✅ Funciona en navegadores modernos y Node.js

import fs from 'fs';
// if (condition) {
//   import extra from './extra'; // ❌ Error de sintaxis
// }

// Para imports dinámicos en ESM, usa:
if (condition) {
	const extra = await import('./extra.js'); // ✅ Dynamic import
}
```

### Tabla Comparativa

| Característica | CommonJS                     | ES Modules             |
| -------------- | ---------------------------- | ---------------------- |
| Sintaxis       | `require()`/`module.exports` | `import`/`export`      |
| Carga          | Síncrona                     | Asíncrona              |
| Scope          | Local                        | Strict mode automático |
| `this`         | `exports`                    | `undefined`            |
| Estructura     | Dinámica                     | Estática               |
| Tree-shaking   | ❌                           | ✅                     |
| Navegador      | ❌ (sin bundler)             | ✅                     |
| Node.js        | ✅                           | ✅ (desde v12+)        |

---

## Import y Export

### Patterns de Export

```javascript
// =====================================================
// Patterns comunes de export
// =====================================================

// 1️⃣ PATTERN: Utility Module (funciones helper)
// utils/array.js
export const chunk = (arr, size) => {
	const chunks = [];
	for (let i = 0; i < arr.length; i += size) {
		chunks.push(arr.slice(i, i + size));
	}
	return chunks;
};

export const unique = (arr) => [...new Set(arr)];

export const shuffle = (arr) => {
	return arr.sort(() => Math.random() - 0.5);
};

// 2️⃣ PATTERN: Config Module
// config/app.js
export default {
	api: {
		baseURL: 'https://api.example.com',
		timeout: 5000,
		headers: {
			'Content-Type': 'application/json'
		}
	},
	features: {
		darkMode: true,
		analytics: false
	}
};

// 3️⃣ PATTERN: Constants Module
// constants/user.js
export const USER_STATUS = {
	ACTIVE: 'active',
	INACTIVE: 'inactive',
	BANNED: 'banned'
};

export const USER_ROLES = {
	ADMIN: 'admin',
	MODERATOR: 'moderator',
	USER: 'user'
};

export const MAX_USERNAME_LENGTH = 20;
export const MIN_PASSWORD_LENGTH = 8;

// 4️⃣ PATTERN: Service Module
// services/api.js
class APIService {
	constructor(baseURL) {
		this.baseURL = baseURL;
	}

	async get(endpoint) {
		const response = await fetch(`${this.baseURL}${endpoint}`);
		return response.json();
	}

	async post(endpoint, data) {
		const response = await fetch(`${this.baseURL}${endpoint}`, {
			method: 'POST',
			body: JSON.stringify(data)
		});
		return response.json();
	}
}

export default new APIService('https://api.example.com');

// 5️⃣ PATTERN: Factory Module
// factories/user.js
export function createUser(data) {
	return {
		id: data.id,
		name: data.name,
		email: data.email,
		createdAt: new Date(),
		isActive: true,

		activate() {
			this.isActive = true;
		},

		deactivate() {
			this.isActive = false;
		}
	};
}

// 6️⃣ PATTERN: Aggregator Module (barrel)
// components/index.js
export { Button } from './Button.js';
export { Input } from './Input.js';
export { Modal } from './Modal.js';
export { Card } from './Card.js';

// Ahora puedes hacer:
// import { Button, Input, Modal } from './components';
```

### Barrel Exports (Index Pattern)

```javascript
// =====================================================
// Estructura de carpetas:
// components/
//   ├── Button/
//   │   ├── Button.js
//   │   └── index.js
//   ├── Input/
//   │   ├── Input.js
//   │   └── index.js
//   └── index.js
// =====================================================

// components/Button/Button.js
export class Button {
	constructor(text) {
		this.text = text;
	}

	render() {
		return `<button>${this.text}</button>`;
	}
}

// components/Button/index.js
export { Button } from './Button.js';

// components/index.js (barrel)
export { Button } from './Button';
export { Input } from './Input';

// ✅ Ahora en tu app:
import { Button, Input } from './components';
// En lugar de:
// import { Button } from './components/Button/Button';
// import { Input } from './components/Input/Input';
```

### Circular Dependencies

```javascript
// =====================================================
// ⚠️ PROBLEMA: Dependencias circulares
// =====================================================

// a.js
import { b } from './b.js';
export const a = 'a value';
console.log('a.js:', b); // undefined en CommonJS

// b.js
import { a } from './a.js';
export const b = 'b value';
console.log('b.js:', a); // undefined en CommonJS

// =====================================================
// ✅ SOLUCIÓN 1: Reestructurar (mejor opción)
// =====================================================

// shared.js - Extraer código común
export const shared = {
	value: 'shared',
};

// a.js
import { shared } from './shared.js';
export const a = 'a value';

// b.js
import { shared } from './shared.js';
export const b = 'b value';

// =====================================================
// ✅ SOLUCIÓN 2: Dynamic imports
// =====================================================

// a.js
export const a = 'a value';

export async function useB() {
	const { b } = await import('./b.js');
	return b;
}

// b.js
export const b = 'b value';

export async function useA() {
	const { a } = await import('./a.js');
	return a;
}
```

---

## Imports Dinámicos

### Dynamic Import()

```javascript
// =====================================================
// Import dinámico con import()
// =====================================================

// 1️⃣ Import básico dinámico
async function loadModule() {
	const module = await import('./utils.js');
	console.log(module.sumar(2, 3)); // 5
}

// 2️⃣ Import condicional
async function loadTranslations(locale) {
	if (locale === 'es') {
		const es = await import('./i18n/es.js');
		return es.default;
	} else {
		const en = await import('./i18n/en.js');
		return en.default;
	}
}

// 3️⃣ Import lazy (carga diferida)
button.addEventListener('click', async () => {
	// Solo cargar cuando se necesita
	const { Modal } = await import('./components/Modal.js');
	const modal = new Modal();
	modal.show();
});

// 4️⃣ Import con variables
async function loadChart(chartType) {
	const modulePath = `./charts/${chartType}.js`;
	const module = await import(modulePath);
	return new module.default();
}

const barChart = await loadChart('bar');
const lineChart = await loadChart('line');

// 5️⃣ Import múltiple paralelo
async function loadModules() {
	const [utils, config, api] = await Promise.all([
		import('./utils.js'),
		import('./config.js'),
		import('./api.js'),
	]);

	return { utils, config, api };
}

// 6️⃣ Error handling
async function safeImport(modulePath) {
	try {
		const module = await import(modulePath);
		return module;
	} catch (error) {
		console.error(`Failed to load ${modulePath}:`, error);
		// Cargar fallback
		return import('./fallback.js');
	}
}
```

### Code Splitting con Dynamic Imports

```javascript
// =====================================================
// Code Splitting para mejor performance
// =====================================================

// 1️⃣ Route-based splitting (SPA)
const routes = {
	'/': () => import('./pages/Home.js'),
	'/about': () => import('./pages/About.js'),
	'/products': () => import('./pages/Products.js'),
	'/contact': () => import('./pages/Contact.js'),
};

async function navigateTo(path) {
	const loadPage = routes[path];
	if (loadPage) {
		const page = await loadPage();
		page.default.render();
	}
}

// 2️⃣ Feature-based splitting
class App {
	async enableDarkMode() {
		// Solo cargar cuando se activa dark mode
		const { DarkModeStyles } = await import('./features/darkMode.js');
		DarkModeStyles.apply();
	}

	async openEditor() {
		// Editor pesado, cargarlo solo cuando se necesita
		const { RichTextEditor } = await import('./features/editor.js');
		const editor = new RichTextEditor();
		editor.init();
	}
}

// 3️⃣ Library splitting (cargar librerías grandes solo cuando se necesitan)
async function initChart(data) {
	// Chart.js es pesado, cargarlo solo si se usa
	const Chart = await import('chart.js');
	return new Chart.default(data);
}

async function showCalendar() {
	// Moment.js es pesado
	const moment = await import('moment');
	return moment.default();
}
```

### Preloading y Prefetching

```html
<!-- =====================================================
     Optimización de carga de módulos
     ===================================================== -->

<!-- 1️⃣ Modulepreload - Precargar módulo específico -->
<link rel="modulepreload" href="/modules/critical.js" />

<!-- 2️⃣ Prefetch - Cargar en idle time -->
<link rel="prefetch" href="/modules/secondary.js" />

<!-- 3️⃣ Preload - Cargar con alta prioridad -->
<link rel="preload" href="/modules/important.js" as="script" />

<!-- 4️⃣ Script type module -->
<script type="module" src="/app.js"></script>

<!-- 5️⃣ Nomodule fallback (navegadores antiguos) -->
<script type="module" src="/app.js"></script>
<script nomodule src="/app-legacy.js"></script>
```

```javascript
// =====================================================
// Preloading programático
// =====================================================

// Precargar módulo antes de usarlo
async function preloadModules() {
	// Iniciar la carga pero no esperar
	const chartPromise = import('./charts/Chart.js');
	const editorPromise = import('./features/Editor.js');

	// Hacer otra cosa...
	console.log('Modules loading in background...');

	// Cuando se necesiten, ya estarán cargados o casi
	const Chart = await chartPromise;
	const Editor = await editorPromise;

	return { Chart, Editor };
}

// Prefetch inteligente basado en user behavior
const router = {
	currentRoute: '/',

	async navigate(path) {
		// Cambiar de ruta
		const module = await import(`./pages${path}.js`);
		module.render();

		// Predecir próxima ruta y precargar
		this.prefetchNextRoute(path);
	},

	prefetchNextRoute(currentPath) {
		const predictions = {
			'/': '/products',
			'/products': '/product-detail',
			'/cart': '/checkout',
		};

		const nextPath = predictions[currentPath];
		if (nextPath) {
			// Precargar sin bloquear
			import(`./pages${nextPath}.js`);
		}
	},
};
```

---

## Module Patterns

### Revealing Module Pattern

```javascript
// =====================================================
// Revealing Module Pattern (pre-ES6)
// =====================================================

const Calculator = (function () {
	// Variables privadas
	let result = 0;
	const history = [];

	// Funciones privadas
	function addToHistory(operation, value) {
		history.push({ operation, value, result });
	}

	function validateNumber(num) {
		if (typeof num !== 'number') {
			throw new Error('Must be a number');
		}
	}

	// Funciones públicas
	function add(num) {
		validateNumber(num);
		result += num;
		addToHistory('add', num);
		return this;
	}

	function subtract(num) {
		validateNumber(num);
		result -= num;
		addToHistory('subtract', num);
		return this;
	}

	function getResult() {
		return result;
	}

	function getHistory() {
		return [...history]; // Copia para no exponer el array interno
	}

	function reset() {
		result = 0;
		history.length = 0;
		return this;
	}

	// Revelar API pública
	return {
		add,
		subtract,
		getResult,
		getHistory,
		reset,
	};
})();

// Uso:
Calculator.add(5).subtract(3).add(10);

console.log(Calculator.getResult()); // 12
console.log(Calculator.getHistory());
// No puedes acceder a addToHistory() o validateNumber()
```

### Singleton Pattern

```javascript
// =====================================================
// Singleton Pattern
// =====================================================

// Opción 1: Con ES6 modules (auto-singleton)
// config.js
class Config {
	constructor() {
		if (Config.instance) {
			return Config.instance;
		}

		this.settings = {
			apiURL: 'https://api.example.com',
			theme: 'light',
			language: 'es'
		};

		Config.instance = this;
	}

	get(key) {
		return this.settings[key];
	}

	set(key, value) {
		this.settings[key] = value;
	}
}

export default new Config(); // Instancia única exportada

// Uso en múltiples archivos:
// app.js
import config from './config.js';
config.set('theme', 'dark');

// otro-archivo.js
import config from './config.js';
console.log(config.get('theme')); // 'dark' (misma instancia)

// Opción 2: Singleton tradicional
class Database {
	static instance = null;

	constructor() {
		if (Database.instance) {
			return Database.instance;
		}

		this.connection = null;
		Database.instance = this;
	}

	connect() {
		if (!this.connection) {
			this.connection = 'Connected to DB';
			console.log('New connection established');
		}
		return this.connection;
	}

	static getInstance() {
		if (!Database.instance) {
			Database.instance = new Database();
		}
		return Database.instance;
	}
}

export default Database;

// Uso:
const db1 = Database.getInstance();
const db2 = Database.getInstance();
console.log(db1 === db2); // true
```

### Factory Pattern

```javascript
// =====================================================
// Factory Pattern
// =====================================================

// factory/user.js
class User {
	constructor(data) {
		this.id = data.id;
		this.name = data.name;
		this.email = data.email;
		this.role = data.role;
	}

	hasPermission(permission) {
		const permissions = {
			admin: ['read', 'write', 'delete', 'manage'],
			editor: ['read', 'write'],
			viewer: ['read'],
		};

		return permissions[this.role]?.includes(permission) || false;
	}
}

class Admin extends User {
	constructor(data) {
		super({ ...data, role: 'admin' });
		this.isSuperAdmin = data.isSuperAdmin || false;
	}

	deleteUser(userId) {
		console.log(`Admin deleting user ${userId}`);
	}
}

class Editor extends User {
	constructor(data) {
		super({ ...data, role: 'editor' });
		this.department = data.department;
	}

	editContent(contentId) {
		console.log(`Editor editing content ${contentId}`);
	}
}

class Viewer extends User {
	constructor(data) {
		super({ ...data, role: 'viewer' });
	}
}

// Factory
export class UserFactory {
	static createUser(data) {
		switch (data.role) {
			case 'admin':
				return new Admin(data);
			case 'editor':
				return new Editor(data);
			case 'viewer':
				return new Viewer(data);
			default:
				throw new Error(`Unknown role: ${data.role}`);
		}
	}
}

// Uso:
import { UserFactory } from './factory/user.js';

const admin = UserFactory.createUser({
	id: 1,
	name: 'John',
	email: 'john@example.com',
	role: 'admin',
	isSuperAdmin: true,
});

const editor = UserFactory.createUser({
	id: 2,
	name: 'Jane',
	email: 'jane@example.com',
	role: 'editor',
	department: 'Marketing',
});

console.log(admin.hasPermission('delete')); // true
console.log(editor.hasPermission('delete')); // false
```

### Observer Pattern (Pub/Sub)

```javascript
// =====================================================
// Observer/Pub-Sub Pattern
// =====================================================

// events/EventEmitter.js
export class EventEmitter {
	constructor() {
		this.events = {};
	}

	on(event, listener) {
		if (!this.events[event]) {
			this.events[event] = [];
		}
		this.events[event].push(listener);

		// Retornar función para unsubscribe
		return () => this.off(event, listener);
	}

	off(event, listenerToRemove) {
		if (!this.events[event]) return;

		this.events[event] = this.events[event].filter(
			(listener) => listener !== listenerToRemove,
		);
	}

	emit(event, ...args) {
		if (!this.events[event]) return;

		this.events[event].forEach((listener) => {
			listener(...args);
		});
	}

	once(event, listener) {
		const wrapper = (...args) => {
			listener(...args);
			this.off(event, wrapper);
		};
		this.on(event, wrapper);
	}
}

// Uso:
import { EventEmitter } from './events/EventEmitter.js';

const emitter = new EventEmitter();

// Suscribirse a eventos
const unsubscribe = emitter.on('user:login', (user) => {
	console.log(`User ${user.name} logged in`);
});

emitter.on('user:logout', (user) => {
	console.log(`User ${user.name} logged out`);
});

// Emitir eventos
emitter.emit('user:login', { name: 'John', id: 1 });
emitter.emit('user:logout', { name: 'John', id: 1 });

// Desuscribirse
unsubscribe();
```

---

## Module Bundlers

### ¿Qué es un Bundler?

```javascript
// =====================================================
// Problema sin bundler:
// =====================================================

// index.html
<script src="utils/math.js"></script>
<script src="utils/string.js"></script>
<script src="utils/array.js"></script>
<script src="components/Button.js"></script>
<script src="components/Input.js"></script>
<script src="services/api.js"></script>
<script src="app.js"></script>

// ❌ Problemas:
// - 7 requests HTTP (lento)
// - Orden de carga importante
// - No optimización
// - No tree-shaking
// - Variables globales

// =====================================================
// Con bundler:
// =====================================================

// app.js
import { sumar } from './utils/math.js';
import { Button } from './components/Button.js';
import api from './services/api.js';

// El bundler genera:
// bundle.js (UN solo archivo optimizado)

// ✅ Beneficios:
// - 1 solo request
// - Código minificado
// - Tree-shaking (elimina código no usado)
// - Module scope
// - Source maps para debugging
```

### Webpack Básico

```javascript
// =====================================================
// webpack.config.js
// =====================================================

const path = require('path');

module.exports = {
	// Punto de entrada
	entry: './src/index.js',

	// Archivo de salida
	output: {
		filename: 'bundle.js',
		path: path.resolve(__dirname, 'dist'),
	},

	// Mode: 'development' o 'production'
	mode: 'production',

	// Loaders para procesar diferentes tipos de archivos
	module: {
		rules: [
			{
				test: /\.js$/,
				exclude: /node_modules/,
				use: {
					loader: 'babel-loader',
					options: {
						presets: ['@babel/preset-env'],
					},
				},
			},
			{
				test: /\.css$/,
				use: ['style-loader', 'css-loader'],
			},
			{
				test: /\.(png|jpg|gif)$/,
				use: ['file-loader'],
			},
		],
	},

	// Plugins
	plugins: [
		new HtmlWebpackPlugin({
			template: './src/index.html',
		}),
	],

	// Dev server
	devServer: {
		contentBase: './dist',
		port: 3000,
	},
};
```

### Vite (Bundler moderno)

```javascript
// =====================================================
// vite.config.js
// =====================================================

import { defineConfig } from 'vite';

export default defineConfig({
	// Carpeta pública
	publicDir: 'public',

	// Configuración del servidor de desarrollo
	server: {
		port: 3000,
		open: true
	},

	// Build options
	build: {
		outDir: 'dist',
		sourcemap: true,
		minify: 'terser'
	},

	// Alias
	resolve: {
		alias: {
			'@': '/src',
			'@components': '/src/components',
			'@utils': '/src/utils'
		}
	}
});

// package.json
{
	"scripts": {
		"dev": "vite",
		"build": "vite build",
		"preview": "vite preview"
	}
}

// ✅ Ventajas de Vite:
// - Muy rápido (usa ES modules nativos en dev)
// - Hot Module Replacement (HMR) instantáneo
// - Optimizado para producción
// - Soporta TypeScript, JSX, CSS, etc.
```

### Tree Shaking

```javascript
// =====================================================
// Tree Shaking - Eliminar código no usado
// =====================================================

// utils.js
export function sumar(a, b) {
	return a + b;
}

export function restar(a, b) {
	return a - b;
}

export function multiplicar(a, b) {
	// ⚠️ No usado
	return a * b;
}

export function dividir(a, b) {
	// ⚠️ No usado
	return a / b;
}

// app.js
import { sumar, restar } from './utils.js';

console.log(sumar(5, 3));
console.log(restar(10, 5));

// ✅ Bundle final solo incluye sumar() y restar()
// multiplicar() y dividir() se eliminan

// 💡 Para que funcione tree-shaking:
// 1. Usar ES modules (no CommonJS)
// 2. Evitar efectos secundarios (side effects)
// 3. Mode 'production' en bundler
```

### Code Splitting con Bundlers

```javascript
// =====================================================
// Code Splitting en Webpack/Vite
// =====================================================

// app.js - Splitting automático
async function loadPage(route) {
	switch (route) {
		case '/':
			const home = await import('./pages/Home.js');
			return home.default;
		case '/products':
			const products = await import('./pages/Products.js');
			return products.default;
		case '/cart':
			const cart = await import('./pages/Cart.js');
			return cart.default;
	}
}

// Webpack generará archivos separados:
// - home.chunk.js
// - products.chunk.js
// - cart.chunk.js

// Cargar bajo demanda cuando sea necesario

// webpack.config.js - Configurar chunks
module.exports = {
	optimization: {
		splitChunks: {
			chunks: 'all',
			cacheGroups: {
				vendor: {
					test: /[\\/]node_modules[\\/]/,
					name: 'vendors',
					priority: 10,
				},
				common: {
					minChunks: 2,
					priority: 5,
					reuseExistingChunk: true,
				},
			},
		},
	},
};
```

---

## Best Practices

### Organización de Proyecto

```
proyecto/
├── src/
│   ├── components/       # Componentes UI
│   │   ├── Button/
│   │   │   ├── Button.js
│   │   │   ├── Button.css
│   │   │   ├── Button.test.js
│   │   │   └── index.js
│   │   └── index.js      # Barrel export
│   │
│   ├── services/         # Lógica de negocio
│   │   ├── api.js
│   │   ├── auth.js
│   │   └── storage.js
│   │
│   ├── utils/            # Utilidades
│   │   ├── array.js
│   │   ├── string.js
│   │   ├── date.js
│   │   └── index.js
│   │
│   ├── constants/        # Constantes
│   │   ├── routes.js
│   │   ├── config.js
│   │   └── index.js
│   │
│   ├── hooks/            # Custom hooks (React)
│   ├── store/            # State management
│   ├── styles/           # CSS global
│   ├── assets/           # Imágenes, fonts
│   ├── types/            # TypeScript types
│   │
│   └── main.js           # Entry point
│
├── public/               # Archivos estáticos
├── tests/                # Tests
├── package.json
└── vite.config.js
```

### Naming Conventions

```javascript
// =====================================================
// Convenciones de nombres
// =====================================================

// 1️⃣ Archivos
// - PascalCase para componentes/clases
Button.js
UserProfile.js

// - camelCase para utilities/services
arrayUtils.js
apiService.js

// - kebab-case para CSS
button-component.css

// 2️⃣ Exports
// - PascalCase para clases/componentes
export class Button { }
export function UserProfile() { }

// - camelCase para funciones/variables
export function formatDate() { }
export const apiClient = {};

// - UPPER_SNAKE_CASE para constantes
export const MAX_RETRIES = 3;
export const API_BASE_URL = 'https://api.example.com';

// 3️⃣ Carpetas
// - Singular para utilities
utils/
helpers/

// - Plural para colecciones
components/
services/
hooks/
```

### Tips y Mejores Prácticas

```javascript
// =====================================================
// ✅ BEST PRACTICES
// =====================================================

// 1️⃣ Un módulo, una responsabilidad
// ❌ Mal
// utils.js - Demasiadas cosas no relacionadas
export function formatDate() { }
export function validateEmail() { }
export function fetchData() { }

// ✅ Bien
// utils/date.js
export function formatDate() { }

// utils/validation.js
export function validateEmail() { }

// services/api.js
export function fetchData() { }

// 2️⃣ Usar named exports para múltiples exports
// ✅ Bien
export function sumar(a, b) { }
export function restar(a, b) { }

// Fácil de importar solo lo necesario
import { sumar } from './math.js';

// 3️⃣ Usar default export para una sola cosa principal
// ✅ Bien
export default class App { }

// 4️⃣ Evitar side effects en módulos
// ❌ Mal
console.log('Module loaded'); // Se ejecuta al importar
const config = initializeApp(); // Side effect

export { config };

// ✅ Bien
export function initializeApp() {
	return { /* config */ };
}

// El usuario decide cuándo ejecutar
import { initializeApp } from './app.js';
const config = initializeApp();

// 5️⃣ Documentar exports públicos
/**
 * Suma dos números
 * @param {number} a - Primer número
 * @param {number} b - Segundo número
 * @returns {number} La suma de a y b
 */
export function sumar(a, b) {
	return a + b;
}

// 6️⃣ Usar barrel exports para simplificar imports
// components/index.js
export { Button } from './Button';
export { Input } from './Input';
export { Modal } from './Modal';

// app.js
import { Button, Input, Modal } from './components';

// 7️⃣ Evitar importar todo (*)
// ❌ Mal
import * as Utils from './utils';
// Importa TODO, incluso lo que no uses

// ✅ Bien
import { sumar, restar } from './utils';
// Solo lo necesario (mejor para tree-shaking)

// 8️⃣ Usar paths absolutos con alias
// vite.config.js
resolve: {
	alias: {
		'@': '/src',
		'@components': '/src/components'
	}
}

// app.js
import { Button } from '@components/Button';
// En lugar de: import { Button } from '../../components/Button';

// 9️⃣ Lazy loading para código pesado
// ❌ Mal
import Chart from 'chart.js'; // 200kb importados al inicio

// ✅ Bien
async function showChart() {
	const Chart = await import('chart.js');
	return new Chart.default();
}

// 🔟 Validar imports en CI/CD
// package.json
{
	"scripts": {
		"lint:imports": "eslint --rule 'import/no-unused-modules: error'"
	}
}
```

### Performance Tips

```javascript
// =====================================================
// 🚀 PERFORMANCE
// =====================================================

// 1️⃣ Lazy load rutas
const routes = {
	'/': () => import('./pages/Home'),
	'/products': () => import('./pages/Products'),
	'/cart': () => import('./pages/Cart')
};

// 2️⃣ Preload módulos críticos
<link rel="modulepreload" href="/critical.js">

// 3️⃣ Code splitting por vendor
// webpack.config.js
optimization: {
	splitChunks: {
		cacheGroups: {
			vendor: {
				test: /node_modules/,
				name: 'vendors',
				chunks: 'all'
			}
		}
	}
}

// 4️⃣ Tree shaking
// Usar named exports y ES modules
// Evitar import * as

// 5️⃣ Minimizar re-exports
// ❌ Mal - Re-export innecesario
export { Button } from './Button';
export { Input } from './Input';
// ... 50 más

// ✅ Mejor - Import directo cuando sea posible
import { Button } from './components/Button';
```

---

## Ejercicios Prácticos

### Ejercicio 1: Crear Sistema de Módulos

```javascript
// Crea una estructura modular para una aplicación de tareas:
//
// utils/
//   validation.js - Funciones de validación
//   storage.js - LocalStorage helpers
//   date.js - Formato de fechas
//
// models/
//   Task.js - Clase Task
//   User.js - Clase User
//
// services/
//   taskService.js - CRUD de tareas
//   authService.js - Autenticación
//
// app.js - Integración
```

### Ejercicio 2: Dynamic Imports

```javascript
// Implementa carga dinámica de temas:
// themes/dark.js, themes/light.js, themes/custom.js
// Solo cargar el tema seleccionado por el usuario
```

### Ejercicio 3: Module Pattern

```javascript
// Crea un módulo de configuración usando Singleton pattern
// Debe:
// - Cargar config desde JSON
// - Proveer getters y setters
// - Validar valores
// - Persistir en localStorage
```

---

## Resumen

### Conceptos Clave

- ✅ **Módulos** encapsulan y organizan código
- ✅ **CommonJS** para Node.js (`require`/`module.exports`)
- ✅ **ES Modules** estándar moderno (`import`/`export`)
- ✅ **Dynamic imports** para lazy loading
- ✅ **Bundlers** optimizan y empaquetan módulos
- ✅ **Tree shaking** elimina código no usado
- ✅ **Code splitting** mejora performance
- ✅ **Module patterns** (Singleton, Factory, Observer)

### Siguiente Paso

Has completado el **Módulo 2: Intermedio**. 🎉

Ahora estás listo para el **Módulo 3: Avanzado** donde aprenderás:

- TypeScript
- Testing (Jest, Vitest)
- Build Tools avanzados
- Performance optimization
- Security best practices

---

**📚 Recursos Adicionales:**

- [MDN: JavaScript Modules](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Modules)
- [Webpack Documentation](https://webpack.js.org/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Node.js Modules](https://nodejs.org/api/modules.html)
