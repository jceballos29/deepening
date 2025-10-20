# Patrones de Diseño en JavaScript

## Índice

### Introducción

1. [¿Qué son los Patrones de Diseño?](#introducción)
2. [Categorías de Patrones](#categorías)

### Patrones Creacionales

3. [Singleton](#singleton)
4. [Factory](#factory)
5. [Abstract Factory](#abstract-factory)
6. [Builder](#builder)
7. [Prototype](#prototype)

### Patrones Estructurales

8. [Adapter](#adapter)
9. [Decorator](#decorator)
10. [Facade](#facade)
11. [Proxy](#proxy)
12. [Composite](#composite)
13. [Module](#module)

### Patrones de Comportamiento

14. [Observer](#observer)
15. [Strategy](#strategy)
16. [Command](#command)
17. [Iterator](#iterator)
18. [Mediator](#mediator)

---

## Introducción a los Patrones de Diseño {#introducción}

### ¿Qué son?

Los **Patrones de Diseño** son soluciones reutilizables a problemas comunes en el diseño de software. Son como plantillas que puedes aplicar para resolver problemas recurrentes en tu código.

### ¿Por qué usarlos?

✅ **Soluciones probadas** - Han sido refinadas por años de experiencia
✅ **Comunicación** - Vocabulario común entre desarrolladores
✅ **Mejores prácticas** - Código más mantenible y escalable
✅ **Prevención** - Evitar problemas conocidos
✅ **Flexibilidad** - Código más adaptable a cambios

### Principios SOLID

Antes de los patrones, es importante entender los principios SOLID:

1. **S**ingle Responsibility - Una clase, una responsabilidad
2. **O**pen/Closed - Abierto a extensión, cerrado a modificación
3. **L**iskov Substitution - Las subclases deben ser sustituibles por sus clases base
4. **I**nterface Segregation - Interfaces específicas mejor que una general
5. **D**ependency Inversion - Depender de abstracciones, no de implementaciones

---

## Categorías de Patrones {#categorías}

### 1. Patrones Creacionales (Creational)

Se enfocan en **cómo crear objetos** de manera flexible y reutilizable.

- **Singleton** - Una única instancia
- **Factory** - Creación de objetos sin especificar clase exacta
- **Abstract Factory** - Familias de objetos relacionados
- **Builder** - Construcción paso a paso de objetos complejos
- **Prototype** - Clonación de objetos

### 2. Patrones Estructurales (Structural)

Se enfocan en **cómo componer objetos y clases** en estructuras más grandes.

- **Adapter** - Compatibilidad entre interfaces incompatibles
- **Decorator** - Agregar funcionalidad dinámicamente
- **Facade** - Interfaz simplificada para sistema complejo
- **Proxy** - Intermediario para controlar acceso
- **Composite** - Estructura de árbol de objetos
- **Module** - Encapsulación (patrón JavaScript)

### 3. Patrones de Comportamiento (Behavioral)

Se enfocan en **cómo los objetos interactúan y distribuyen responsabilidades**.

- **Observer** - Notificación de cambios (pub/sub)
- **Strategy** - Algoritmos intercambiables
- **Command** - Encapsular acciones como objetos
- **Iterator** - Acceso secuencial a elementos
- **Mediator** - Comunicación centralizada entre objetos

---

# PATRONES CREACIONALES

---

## Singleton {#singleton}

### ¿Qué es?

El patrón **Singleton** asegura que una clase tenga **solo una instancia** y proporciona un punto de acceso global a ella.

### ¿Cuándo usarlo?

✅ Configuración global de la aplicación
✅ Logger único
✅ Conexión a base de datos
✅ Cache compartido
✅ Gestor de estado global

### ❌ Cuándo NO usarlo

- Si necesitas múltiples instancias
- Si hace testing más difícil (estado global)
- Si viola el principio de responsabilidad única

### Implementación Básica

```javascript
// ❌ Mal - Se pueden crear múltiples instancias
class Database {
	constructor() {
		this.connection = 'Connected to DB';
	}

	query(sql) {
		return `Executing: ${sql}`;
	}
}

const db1 = new Database();
const db2 = new Database();
console.log(db1 === db2); // false ❌

// ✅ Bien - Singleton con instancia única
class DatabaseSingleton {
	constructor() {
		if (DatabaseSingleton.instance) {
			return DatabaseSingleton.instance;
		}

		this.connection = 'Connected to DB';
		DatabaseSingleton.instance = this;
		return this;
	}

	query(sql) {
		return `Executing: ${sql}`;
	}
}

const db1 = new DatabaseSingleton();
const db2 = new DatabaseSingleton();
console.log(db1 === db2); // true ✅
```

### Implementación con Closure

```javascript
const DatabaseSingleton = (function () {
	let instance;

	function createInstance() {
		return {
			connection: 'Connected to DB',
			query(sql) {
				return `Executing: ${sql}`;
			},
		};
	}

	return {
		getInstance() {
			if (!instance) {
				instance = createInstance();
			}
			return instance;
		},
	};
})();

// Uso
const db1 = DatabaseSingleton.getInstance();
const db2 = DatabaseSingleton.getInstance();
console.log(db1 === db2); // true ✅
```

### Implementación Moderna con Módulos ES6

```javascript
// database.js
class Database {
	constructor() {
		this.connection = 'Connected to DB';
		this.queries = [];
	}

	query(sql) {
		this.queries.push(sql);
		return `Executing: ${sql}`;
	}

	getQueryHistory() {
		return this.queries;
	}
}

// Exportar una única instancia
export default new Database();

// app.js
import db from './database.js';

db.query('SELECT * FROM users');
db.query('SELECT * FROM posts');
console.log(db.getQueryHistory());
// ['SELECT * FROM users', 'SELECT * FROM posts']
```

### Ejemplo Real: Logger

```javascript
class Logger {
	constructor() {
		if (Logger.instance) {
			return Logger.instance;
		}

		this.logs = [];
		this.level = 'INFO';
		Logger.instance = this;
	}

	setLevel(level) {
		this.level = level;
	}

	log(message, level = 'INFO') {
		const timestamp = new Date().toISOString();
		const logEntry = { timestamp, level, message };
		this.logs.push(logEntry);

		if (this.shouldLog(level)) {
			console.log(`[${timestamp}] [${level}] ${message}`);
		}
	}

	shouldLog(level) {
		const levels = ['DEBUG', 'INFO', 'WARN', 'ERROR'];
		return levels.indexOf(level) >= levels.indexOf(this.level);
	}

	error(message) {
		this.log(message, 'ERROR');
	}

	warn(message) {
		this.log(message, 'WARN');
	}

	info(message) {
		this.log(message, 'INFO');
	}

	debug(message) {
		this.log(message, 'DEBUG');
	}

	getLogs() {
		return this.logs;
	}
}

// Uso
const logger1 = new Logger();
logger1.info('Application started');

const logger2 = new Logger();
logger2.warn('This is a warning');

console.log(logger1 === logger2); // true
console.log(logger1.getLogs()); // Ambos loggers comparten el mismo array
```

### Ejemplo Real: Configuración de App

```javascript
class AppConfig {
	constructor() {
		if (AppConfig.instance) {
			return AppConfig.instance;
		}

		this.config = {
			apiUrl: 'https://api.example.com',
			timeout: 5000,
			debug: false,
			theme: 'light',
		};

		AppConfig.instance = this;
	}

	get(key) {
		return this.config[key];
	}

	set(key, value) {
		this.config[key] = value;
	}

	getAll() {
		return { ...this.config };
	}

	reset() {
		this.config = {
			apiUrl: 'https://api.example.com',
			timeout: 5000,
			debug: false,
			theme: 'light',
		};
	}
}

// Uso en toda la aplicación
const config = new AppConfig();
config.set('debug', true);

// En otro módulo
const sameConfig = new AppConfig();
console.log(sameConfig.get('debug')); // true
```

### Ventajas y Desventajas

**Ventajas:**
✅ Control estricto de una única instancia
✅ Acceso global controlado
✅ Inicialización perezosa (lazy initialization)
✅ Ahorro de memoria (una sola instancia)

**Desventajas:**
❌ Dificulta el testing (estado global)
❌ Viola el principio de responsabilidad única
❌ Puede ocultar dependencias
❌ Dificulta la concurrencia

---

## Factory {#factory}

### ¿Qué es?

El patrón **Factory** proporciona una interfaz para crear objetos sin especificar la clase exacta del objeto que se creará.

### ¿Cuándo usarlo?

✅ Cuando la creación de objetos es compleja
✅ Cuando el tipo de objeto depende de condiciones
✅ Para encapsular la lógica de creación
✅ Para crear familias de objetos relacionados

### Problema sin Factory

```javascript
// ❌ Sin Factory - Código repetitivo y acoplado
function createUser(type, name, email) {
	if (type === 'admin') {
		return {
			name,
			email,
			role: 'admin',
			permissions: ['create', 'read', 'update', 'delete'],
			canDelete: true,
		};
	} else if (type === 'editor') {
		return {
			name,
			email,
			role: 'editor',
			permissions: ['create', 'read', 'update'],
			canDelete: false,
		};
	} else if (type === 'viewer') {
		return {
			name,
			email,
			role: 'viewer',
			permissions: ['read'],
			canDelete: false,
		};
	}
}

const admin = createUser('admin', 'Alice', 'alice@example.com');
```

### Solución con Factory

```javascript
// ✅ Con Factory - Limpio y extensible

// Clases de productos
class Admin {
	constructor(name, email) {
		this.name = name;
		this.email = email;
		this.role = 'admin';
		this.permissions = ['create', 'read', 'update', 'delete'];
	}

	canDelete() {
		return true;
	}

	describe() {
		return `${this.name} is an Admin with full permissions`;
	}
}

class Editor {
	constructor(name, email) {
		this.name = name;
		this.email = email;
		this.role = 'editor';
		this.permissions = ['create', 'read', 'update'];
	}

	canDelete() {
		return false;
	}

	describe() {
		return `${this.name} is an Editor`;
	}
}

class Viewer {
	constructor(name, email) {
		this.name = name;
		this.email = email;
		this.role = 'viewer';
		this.permissions = ['read'];
	}

	canDelete() {
		return false;
	}

	describe() {
		return `${this.name} is a Viewer (read-only)`;
	}
}

// Factory
class UserFactory {
	static createUser(type, name, email) {
		switch (type) {
			case 'admin':
				return new Admin(name, email);
			case 'editor':
				return new Editor(name, email);
			case 'viewer':
				return new Viewer(name, email);
			default:
				throw new Error(`Unknown user type: ${type}`);
		}
	}
}

// Uso
const admin = UserFactory.createUser(
	'admin',
	'Alice',
	'alice@example.com',
);
const editor = UserFactory.createUser(
	'editor',
	'Bob',
	'bob@example.com',
);
const viewer = UserFactory.createUser(
	'viewer',
	'Charlie',
	'charlie@example.com',
);

console.log(admin.describe()); // "Alice is an Admin with full permissions"
console.log(editor.canDelete()); // false
```

### Factory con Registro Dinámico

```javascript
class UserFactory {
	constructor() {
		this.userTypes = {};
	}

	// Registrar nuevos tipos de usuario dinámicamente
	register(type, UserClass) {
		this.userTypes[type] = UserClass;
	}

	createUser(type, name, email) {
		const UserClass = this.userTypes[type];

		if (!UserClass) {
			throw new Error(`Unknown user type: ${type}`);
		}

		return new UserClass(name, email);
	}
}

// Uso
const factory = new UserFactory();
factory.register('admin', Admin);
factory.register('editor', Editor);
factory.register('viewer', Viewer);

// Agregar nuevo tipo sin modificar la factory
class Moderator {
	constructor(name, email) {
		this.name = name;
		this.email = email;
		this.role = 'moderator';
		this.permissions = ['read', 'moderate'];
	}

	canDelete() {
		return false;
	}

	describe() {
		return `${this.name} is a Moderator`;
	}
}

factory.register('moderator', Moderator);
const moderator = factory.createUser(
	'moderator',
	'Diana',
	'diana@example.com',
);
```

### Ejemplo Real: Notificaciones

```javascript
// Tipos de notificaciones
class EmailNotification {
	constructor(recipient, message) {
		this.recipient = recipient;
		this.message = message;
		this.type = 'email';
	}

	send() {
		console.log(
			`Sending EMAIL to ${this.recipient}: ${this.message}`,
		);
		// Lógica de envío de email
		return { sent: true, method: 'email', to: this.recipient };
	}
}

class SMSNotification {
	constructor(phoneNumber, message) {
		this.phoneNumber = phoneNumber;
		this.message = message;
		this.type = 'sms';
	}

	send() {
		console.log(
			`Sending SMS to ${this.phoneNumber}: ${this.message}`,
		);
		// Lógica de envío de SMS
		return { sent: true, method: 'sms', to: this.phoneNumber };
	}
}

class PushNotification {
	constructor(deviceId, message) {
		this.deviceId = deviceId;
		this.message = message;
		this.type = 'push';
	}

	send() {
		console.log(
			`Sending PUSH to device ${this.deviceId}: ${this.message}`,
		);
		// Lógica de notificación push
		return { sent: true, method: 'push', to: this.deviceId };
	}
}

// Factory de notificaciones
class NotificationFactory {
	static createNotification(type, recipient, message) {
		switch (type) {
			case 'email':
				return new EmailNotification(recipient, message);
			case 'sms':
				return new SMSNotification(recipient, message);
			case 'push':
				return new PushNotification(recipient, message);
			default:
				throw new Error(`Unknown notification type: ${type}`);
		}
	}
}

// Uso
const notification1 = NotificationFactory.createNotification(
	'email',
	'user@example.com',
	'Welcome to our app!',
);
notification1.send();

const notification2 = NotificationFactory.createNotification(
	'sms',
	'+1234567890',
	'Your code is 1234',
);
notification2.send();
```

### Ejemplo Real: Creación de Elementos UI

```javascript
// Elementos UI
class Button {
	constructor(text, onClick) {
		this.text = text;
		this.onClick = onClick;
		this.type = 'button';
	}

	render() {
		return `<button onclick="${this.onClick}">${this.text}</button>`;
	}
}

class Input {
	constructor(placeholder, type = 'text') {
		this.placeholder = placeholder;
		this.inputType = type;
		this.type = 'input';
	}

	render() {
		return `<input type="${this.inputType}" placeholder="${this.placeholder}" />`;
	}
}

class Select {
	constructor(options, defaultValue) {
		this.options = options;
		this.defaultValue = defaultValue;
		this.type = 'select';
	}

	render() {
		const optionsHTML = this.options
			.map(
				(opt) => `<option value="${opt.value}">${opt.label}</option>`,
			)
			.join('');
		return `<select>${optionsHTML}</select>`;
	}
}

// Factory de elementos
class UIFactory {
	static createElement(config) {
		switch (config.type) {
			case 'button':
				return new Button(config.text, config.onClick);
			case 'input':
				return new Input(config.placeholder, config.inputType);
			case 'select':
				return new Select(config.options, config.defaultValue);
			default:
				throw new Error(`Unknown element type: ${config.type}`);
		}
	}
}

// Uso
const button = UIFactory.createElement({
	type: 'button',
	text: 'Click me',
	onClick: 'handleClick()',
});

const input = UIFactory.createElement({
	type: 'input',
	placeholder: 'Enter your name',
	inputType: 'text',
});

console.log(button.render());
console.log(input.render());
```

### Ventajas y Desventajas

**Ventajas:**
✅ Desacopla la creación del uso
✅ Cumple el principio Open/Closed
✅ Código más limpio y mantenible
✅ Fácil agregar nuevos tipos

**Desventajas:**
❌ Puede agregar complejidad innecesaria
❌ Más clases para mantener

---

## Abstract Factory {#abstract-factory}

### ¿Qué es?

El patrón **Abstract Factory** proporciona una interfaz para crear **familias de objetos relacionados** sin especificar sus clases concretas.

### ¿Cuándo usarlo?

✅ Cuando necesitas crear familias de objetos relacionados
✅ Para temas/skins de UI (light/dark theme)
✅ Para abstraer diferencias de plataforma
✅ Cuando los productos deben ser compatibles entre sí

### Problema

```javascript
// Necesitamos crear UI para diferentes temas (Light/Dark)
// Cada tema tiene botones, inputs, cards con estilos consistentes
```

### Solución

```javascript
// Productos abstractos - Interfaces (en JS, clases base)

// Familia Light Theme
class LightButton {
	render() {
		return `<button class="light-button">Light Button</button>`;
	}
}

class LightInput {
	render() {
		return `<input class="light-input" />`;
	}
}

class LightCard {
	render() {
		return `<div class="light-card">Light Card</div>`;
	}
}

// Familia Dark Theme
class DarkButton {
	render() {
		return `<button class="dark-button">Dark Button</button>`;
	}
}

class DarkInput {
	render() {
		return `<input class="dark-input" />`;
	}
}

class DarkCard {
	render() {
		return `<div class="dark-card">Dark Card</div>`;
	}
}

// Abstract Factory
class UIFactory {
	createButton() {
		throw new Error('createButton must be implemented');
	}

	createInput() {
		throw new Error('createInput must be implemented');
	}

	createCard() {
		throw new Error('createCard must be implemented');
	}
}

// Concrete Factories
class LightThemeFactory extends UIFactory {
	createButton() {
		return new LightButton();
	}

	createInput() {
		return new LightInput();
	}

	createCard() {
		return new LightCard();
	}
}

class DarkThemeFactory extends UIFactory {
	createButton() {
		return new DarkButton();
	}

	createInput() {
		return new DarkInput();
	}

	createCard() {
		return new DarkCard();
	}
}

// Cliente que usa la factory
class App {
	constructor(factory) {
		this.factory = factory;
	}

	render() {
		const button = this.factory.createButton();
		const input = this.factory.createInput();
		const card = this.factory.createCard();

		return `
      ${button.render()}
      ${input.render()}
      ${card.render()}
    `;
	}
}

// Uso
const lightApp = new App(new LightThemeFactory());
console.log(lightApp.render());

const darkApp = new App(new DarkThemeFactory());
console.log(darkApp.render());
```

### Ejemplo Real: Cross-Platform UI

```javascript
// Productos para diferentes plataformas

// Windows Components
class WindowsButton {
	constructor(text) {
		this.text = text;
	}
	render() {
		return `[Windows Button: ${this.text}]`;
	}
}

class WindowsCheckbox {
	constructor(label) {
		this.label = label;
	}
	render() {
		return `[Windows Checkbox: ${this.label}]`;
	}
}

// macOS Components
class MacButton {
	constructor(text) {
		this.text = text;
	}
	render() {
		return `(macOS Button: ${this.text})`;
	}
}

class MacCheckbox {
	constructor(label) {
		this.label = label;
	}
	render() {
		return `(macOS Checkbox: ${this.label})`;
	}
}

// Linux Components
class LinuxButton {
	constructor(text) {
		this.text = text;
	}
	render() {
		return `{Linux Button: ${this.text}}`;
	}
}

class LinuxCheckbox {
	constructor(label) {
		this.label = label;
	}
	render() {
		return `{Linux Checkbox: ${this.label}}`;
	}
}

// Abstract Factory
class GUIFactory {
	createButton(text) {
		throw new Error('Must implement createButton');
	}

	createCheckbox(label) {
		throw new Error('Must implement createCheckbox');
	}
}

// Concrete Factories
class WindowsFactory extends GUIFactory {
	createButton(text) {
		return new WindowsButton(text);
	}

	createCheckbox(label) {
		return new WindowsCheckbox(label);
	}
}

class MacFactory extends GUIFactory {
	createButton(text) {
		return new MacButton(text);
	}

	createCheckbox(label) {
		return new MacCheckbox(label);
	}
}

class LinuxFactory extends GUIFactory {
	createButton(text) {
		return new LinuxButton(text);
	}

	createCheckbox(label) {
		return new LinuxCheckbox(label);
	}
}

// Cliente
class Application {
	constructor(factory) {
		this.factory = factory;
		this.button = this.factory.createButton('OK');
		this.checkbox = this.factory.createCheckbox('Accept terms');
	}

	render() {
		return `
      ${this.button.render()}
      ${this.checkbox.render()}
    `;
	}
}

// Uso - Detectar plataforma y crear factory apropiada
function getFactory() {
	const platform = process.platform; // 'darwin', 'win32', 'linux'

	if (platform === 'darwin') {
		return new MacFactory();
	} else if (platform === 'win32') {
		return new WindowsFactory();
	} else {
		return new LinuxFactory();
	}
}

const factory = getFactory();
const app = new Application(factory);
console.log(app.render());
```

### Ventajas y Desventajas

**Ventajas:**
✅ Garantiza compatibilidad entre productos de una familia
✅ Aísla clases concretas
✅ Facilita cambiar familias de productos
✅ Cumple el principio Open/Closed

**Desventajas:**
❌ Complejidad adicional
❌ Difícil agregar nuevos tipos de productos

---

## Builder {#builder}

### ¿Qué es?

El patrón **Builder** permite construir objetos complejos **paso a paso**. Permite producir diferentes tipos y representaciones de un objeto usando el mismo código de construcción.

### ¿Cuándo usarlo?

✅ Objetos con muchos parámetros opcionales
✅ Construcción compleja con múltiples pasos
✅ Diferentes representaciones del mismo objeto
✅ Evitar "constructor telescópico"

### Problema sin Builder

```javascript
// ❌ Constructor telescópico (difícil de leer)
class User {
	constructor(
		name,
		email,
		age,
		address,
		phone,
		avatar,
		bio,
		isActive,
		role,
		preferences,
	) {
		this.name = name;
		this.email = email;
		this.age = age;
		this.address = address;
		this.phone = phone;
		this.avatar = avatar;
		this.bio = bio;
		this.isActive = isActive;
		this.role = role;
		this.preferences = preferences;
	}
}

// Difícil de leer y propenso a errores
const user = new User(
	'Alice',
	'alice@example.com',
	30,
	'123 Main St',
	'555-1234',
	null,
	null,
	true,
	'admin',
	{},
);
```

### Solución con Builder

```javascript
// ✅ Builder Pattern - Fluent API
class User {
	constructor(builder) {
		this.name = builder.name;
		this.email = builder.email;
		this.age = builder.age;
		this.address = builder.address;
		this.phone = builder.phone;
		this.avatar = builder.avatar;
		this.bio = builder.bio;
		this.isActive = builder.isActive;
		this.role = builder.role;
		this.preferences = builder.preferences;
	}
}

class UserBuilder {
	constructor(name, email) {
		this.name = name;
		this.email = email;
		// Valores por defecto
		this.isActive = true;
		this.role = 'user';
		this.preferences = {};
	}

	setAge(age) {
		this.age = age;
		return this; // Retornar this para encadenar
	}

	setAddress(address) {
		this.address = address;
		return this;
	}

	setPhone(phone) {
		this.phone = phone;
		return this;
	}

	setAvatar(avatar) {
		this.avatar = avatar;
		return this;
	}

	setBio(bio) {
		this.bio = bio;
		return this;
	}

	setActive(isActive) {
		this.isActive = isActive;
		return this;
	}

	setRole(role) {
		this.role = role;
		return this;
	}

	setPreferences(preferences) {
		this.preferences = preferences;
		return this;
	}

	build() {
		return new User(this);
	}
}

// Uso - Mucho más legible
const user = new UserBuilder('Alice', 'alice@example.com')
	.setAge(30)
	.setAddress('123 Main St')
	.setRole('admin')
	.setPreferences({ theme: 'dark', notifications: true })
	.build();

console.log(user);

// Solo propiedades necesarias
const simpleUser = new UserBuilder('Bob', 'bob@example.com')
	.setAge(25)
	.build();
```

### Builder con Validación

```javascript
class UserBuilder {
	constructor(name, email) {
		if (!name || !email) {
			throw new Error('Name and email are required');
		}
		this.name = name;
		this.email = email;
		this.isActive = true;
		this.role = 'user';
		this.preferences = {};
	}

	setAge(age) {
		if (age < 0 || age > 150) {
			throw new Error('Invalid age');
		}
		this.age = age;
		return this;
	}

	setEmail(email) {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(email)) {
			throw new Error('Invalid email format');
		}
		this.email = email;
		return this;
	}

	setRole(role) {
		const validRoles = ['user', 'admin', 'moderator'];
		if (!validRoles.includes(role)) {
			throw new Error(
				`Invalid role. Must be one of: ${validRoles.join(', ')}`,
			);
		}
		this.role = role;
		return this;
	}

	build() {
		// Validación final antes de construir
		if (!this.name || !this.email) {
			throw new Error('Name and email are required');
		}
		return new User(this);
	}
}
```

### Ejemplo Real: Query Builder

```javascript
class Query {
	constructor(builder) {
		this.table = builder.table;
		this.selectFields = builder.selectFields;
		this.whereConditions = builder.whereConditions;
		this.orderByFields = builder.orderByFields;
		this.limitValue = builder.limitValue;
		this.offsetValue = builder.offsetValue;
	}

	toString() {
		let query = `SELECT ${this.selectFields.join(', ')} FROM ${
			this.table
		}`;

		if (this.whereConditions.length > 0) {
			query += ` WHERE ${this.whereConditions.join(' AND ')}`;
		}

		if (this.orderByFields.length > 0) {
			query += ` ORDER BY ${this.orderByFields.join(', ')}`;
		}

		if (this.limitValue !== null) {
			query += ` LIMIT ${this.limitValue}`;
		}

		if (this.offsetValue !== null) {
			query += ` OFFSET ${this.offsetValue}`;
		}

		return query;
	}
}

class QueryBuilder {
	constructor(table) {
		this.table = table;
		this.selectFields = ['*'];
		this.whereConditions = [];
		this.orderByFields = [];
		this.limitValue = null;
		this.offsetValue = null;
	}

	select(...fields) {
		this.selectFields = fields;
		return this;
	}

	where(condition) {
		this.whereConditions.push(condition);
		return this;
	}

	orderBy(field, direction = 'ASC') {
		this.orderByFields.push(`${field} ${direction}`);
		return this;
	}

	limit(value) {
		this.limitValue = value;
		return this;
	}

	offset(value) {
		this.offsetValue = value;
		return this;
	}

	build() {
		return new Query(this);
	}
}

// Uso
const query = new QueryBuilder('users')
	.select('id', 'name', 'email')
	.where('age > 18')
	.where("status = 'active'")
	.orderBy('name', 'ASC')
	.limit(10)
	.offset(20)
	.build();

console.log(query.toString());
// SELECT id, name, email FROM users WHERE age > 18 AND status = 'active' ORDER BY name ASC LIMIT 10 OFFSET 20
```

### Ejemplo Real: HTTP Request Builder

```javascript
class HttpRequest {
	constructor(builder) {
		this.url = builder.url;
		this.method = builder.method;
		this.headers = builder.headers;
		this.body = builder.body;
		this.timeout = builder.timeout;
	}

	async execute() {
		const options = {
			method: this.method,
			headers: this.headers,
			body: this.body ? JSON.stringify(this.body) : undefined,
			signal: AbortSignal.timeout(this.timeout),
		};

		const response = await fetch(this.url, options);
		return response.json();
	}
}

class HttpRequestBuilder {
	constructor(url) {
		this.url = url;
		this.method = 'GET';
		this.headers = { 'Content-Type': 'application/json' };
		this.body = null;
		this.timeout = 5000;
	}

	setMethod(method) {
		this.method = method;
		return this;
	}

	setHeader(key, value) {
		this.headers[key] = value;
		return this;
	}

	setHeaders(headers) {
		this.headers = { ...this.headers, ...headers };
		return this;
	}

	setBody(body) {
		this.body = body;
		return this;
	}

	setTimeout(timeout) {
		this.timeout = timeout;
		return this;
	}

	setAuth(token) {
		this.headers['Authorization'] = `Bearer ${token}`;
		return this;
	}

	build() {
		return new HttpRequest(this);
	}
}

// Uso
const request = new HttpRequestBuilder(
	'https://api.example.com/users',
)
	.setMethod('POST')
	.setAuth('my-token-123')
	.setBody({ name: 'Alice', email: 'alice@example.com' })
	.setTimeout(10000)
	.build();

// request.execute().then(data => console.log(data));
```

### Ventajas y Desventajas

**Ventajas:**
✅ Código más legible (fluent API)
✅ Control fino sobre el proceso de construcción
✅ Evita constructores con muchos parámetros
✅ Permite crear diferentes representaciones
✅ Cumple el principio de responsabilidad única

**Desventajas:**
❌ Más código para escribir
❌ Overhead para objetos simples

---

## Prototype {#prototype}

### ¿Qué es?

El patrón **Prototype** permite crear nuevos objetos **clonando** una instancia existente en lugar de crearlos desde cero.

### ¿Cuándo usarlo?

✅ Cuando crear un objeto es costoso
✅ Para evitar constructores complejos
✅ Cuando los objetos tienen muchos estados similares
✅ Para crear copias de objetos con configuración compleja

### JavaScript y Prototype

JavaScript tiene prototype nativo en su core:

```javascript
// JavaScript usa prototypes de forma nativa
const person = {
	greet() {
		console.log(`Hello, I'm ${this.name}`);
	},
};

// Crear nuevo objeto con person como prototipo
const alice = Object.create(person);
alice.name = 'Alice';
alice.greet(); // "Hello, I'm Alice"
```

### Implementación del Patrón

```javascript
// Clase con método clone
class Shape {
	constructor() {
		this.type = 'shape';
		this.color = 'white';
	}

	clone() {
		// Shallow copy
		return Object.assign(
			Object.create(Object.getPrototypeOf(this)),
			this,
		);
	}

	describe() {
		return `${this.color} ${this.type}`;
	}
}

class Circle extends Shape {
	constructor(radius) {
		super();
		this.type = 'circle';
		this.radius = radius;
	}

	area() {
		return Math.PI * this.radius ** 2;
	}
}

// Uso
const redCircle = new Circle(10);
redCircle.color = 'red';

// Clonar
const blueCircle = redCircle.clone();
blueCircle.color = 'blue';

console.log(redCircle.describe()); // "red circle"
console.log(blueCircle.describe()); // "blue circle"
console.log(blueCircle.area()); // 314.159...
```

### Deep Clone vs Shallow Clone

```javascript
// Shallow Clone - Solo copia primer nivel
const shallow = { ...original };

// Deep Clone - Copia todo recursivamente
function deepClone(obj) {
	if (obj === null || typeof obj !== 'object') {
		return obj;
	}

	if (obj instanceof Date) {
		return new Date(obj.getTime());
	}

	if (obj instanceof Array) {
		return obj.map((item) => deepClone(item));
	}

	if (obj instanceof Object) {
		const clonedObj = {};
		for (const key in obj) {
			if (obj.hasOwnProperty(key)) {
				clonedObj[key] = deepClone(obj[key]);
			}
		}
		return clonedObj;
	}
}

// Uso
const original = {
	name: 'Alice',
	address: {
		city: 'Madrid',
		country: 'Spain',
	},
	hobbies: ['reading', 'coding'],
};

const shallowCopy = { ...original };
shallowCopy.address.city = 'Barcelona'; // ❌ Modifica el original

const deepCopy = deepClone(original);
deepCopy.address.city = 'Valencia'; // ✅ No modifica el original

console.log(original.address.city); // "Barcelona"
```

### Ejemplo Real: Prototype Registry

```javascript
class ShapePrototypeRegistry {
	constructor() {
		this.prototypes = new Map();
	}

	register(key, prototype) {
		this.prototypes.set(key, prototype);
	}

	unregister(key) {
		this.prototypes.delete(key);
	}

	clone(key) {
		const prototype = this.prototypes.get(key);
		if (!prototype) {
			throw new Error(`Prototype ${key} not found`);
		}
		return prototype.clone();
	}
}

// Shapes
class Rectangle extends Shape {
	constructor(width, height) {
		super();
		this.type = 'rectangle';
		this.width = width;
		this.height = height;
	}

	area() {
		return this.width * this.height;
	}

	clone() {
		const cloned = new Rectangle(this.width, this.height);
		cloned.color = this.color;
		return cloned;
	}
}

// Registry
const registry = new ShapePrototypeRegistry();

// Registrar prototipos comunes
const smallCircle = new Circle(5);
smallCircle.color = 'blue';
registry.register('small-circle', smallCircle);

const largeRectangle = new Rectangle(100, 50);
largeRectangle.color = 'red';
registry.register('large-rectangle', largeRectangle);

// Clonar desde el registro
const circle1 = registry.clone('small-circle');
const circle2 = registry.clone('small-circle');
const rect1 = registry.clone('large-rectangle');

console.log(circle1.describe()); // "blue circle"
console.log(rect1.area()); // 5000
```

### Ejemplo Real: Document Templates

```javascript
class Document {
	constructor(title, content) {
		this.title = title;
		this.content = content;
		this.createdAt = new Date();
		this.metadata = {};
	}

	clone() {
		const cloned = new Document(this.title, this.content);
		cloned.metadata = { ...this.metadata };
		return cloned;
	}

	setMetadata(key, value) {
		this.metadata[key] = value;
	}

	render() {
		return `
      Title: ${this.title}
      Content: ${this.content}
      Created: ${this.createdAt.toISOString()}
      Metadata: ${JSON.stringify(this.metadata)}
    `;
	}
}

// Template prototype
const invoiceTemplate = new Document(
	'Invoice Template',
	'Invoice for [CUSTOMER]',
);
invoiceTemplate.setMetadata('type', 'invoice');
invoiceTemplate.setMetadata('department', 'accounting');

// Crear documentos desde template
const invoice1 = invoiceTemplate.clone();
invoice1.title = 'Invoice #001';
invoice1.content = 'Invoice for Alice Corp';

const invoice2 = invoiceTemplate.clone();
invoice2.title = 'Invoice #002';
invoice2.content = 'Invoice for Bob Industries';

console.log(invoice1.render());
console.log(invoice2.render());
```

### Ventajas y Desventajas

**Ventajas:**
✅ Evita construcción costosa
✅ Reduce número de subclases
✅ Configuración dinámica de objetos
✅ Alternativa a la herencia

**Desventajas:**
❌ Clonar objetos con referencias circulares es complejo
❌ Deep cloning puede ser costoso
❌ Requiere implementar clone() en cada clase

---

## 🎓 Resumen de Patrones Creacionales

| Patrón               | Propósito                           | Cuándo usar                          |
| -------------------- | ----------------------------------- | ------------------------------------ |
| **Singleton**        | Una única instancia                 | Config global, Logger, DB connection |
| **Factory**          | Crear objetos sin especificar clase | Tipos de objetos dinámicos           |
| **Abstract Factory** | Familias de objetos relacionados    | Temas UI, plataformas diferentes     |
| **Builder**          | Construcción paso a paso            | Objetos con muchos parámetros        |
| **Prototype**        | Clonación de objetos                | Evitar construcción costosa          |

---

**🎯 ¡Patrones Creacionales completados!**

**Siguiente**: Patrones Estructurales (Adapter, Decorator, Facade, Proxy, Composite, Module)

---

# PATRONES ESTRUCTURALES

Los patrones estructurales se enfocan en cómo ensamblar objetos y clases en estructuras más grandes, manteniendo flexibilidad y eficiencia.

---

## Adapter {#adapter}

### ¿Qué es?

El patrón **Adapter** (Adaptador) permite que interfaces incompatibles trabajen juntas. Actúa como un puente entre dos interfaces.

### ¿Cuándo usarlo?

✅ Integrar código legacy con código nuevo
✅ Usar bibliotecas de terceros con interfaz incompatible
✅ Hacer que clases con interfaces diferentes trabajen juntas
✅ Crear una interfaz unificada para múltiples implementaciones

### Analogía del Mundo Real

Como un adaptador de corriente que permite usar un enchufe europeo en un tomacorriente americano.

### Problema sin Adapter

```javascript
// Tenemos un sistema antiguo de logging
class OldLogger {
	logMessage(message) {
		console.log(`[OLD] ${message}`);
	}
}

// Nueva interfaz de logging que esperamos
class NewLogger {
	log(level, message) {
		console.log(`[${level}] ${message}`);
	}
}

// El código cliente espera la nueva interfaz
function clientCode(logger) {
	logger.log('INFO', 'Application started'); // ❌ OldLogger no tiene este método
}

const oldLogger = new OldLogger();
// clientCode(oldLogger); // Error: logger.log is not a function
```

### Solución con Adapter

```javascript
// ✅ Adapter que hace compatible OldLogger con la nueva interfaz
class LoggerAdapter {
	constructor(oldLogger) {
		this.oldLogger = oldLogger;
	}

	log(level, message) {
		// Adaptar la nueva interfaz a la antigua
		const formattedMessage = `[${level}] ${message}`;
		this.oldLogger.logMessage(formattedMessage);
	}
}

// Uso
const oldLogger = new OldLogger();
const adapter = new LoggerAdapter(oldLogger);

clientCode(adapter); // ✅ Funciona perfectamente
// Output: [OLD] [INFO] Application started
```

### Ejemplo Real: API Adapter

```javascript
// API antigua de usuarios
class LegacyUserAPI {
	getUserInfo(userId) {
		return {
			user_id: userId,
			user_name: 'Alice',
			user_email: 'alice@example.com',
			registration_date: '2020-01-15',
		};
	}

	updateUserInfo(userId, data) {
		console.log(`Updating user ${userId} with:`, data);
		return { success: true };
	}
}

// Nueva interfaz esperada (camelCase, estructura diferente)
class ModernUserAPI {
	getUser(id) {
		return {
			id,
			name: 'User',
			email: 'user@example.com',
			registeredAt: new Date(),
		};
	}

	updateUser(id, userData) {
		console.log(`Updating user ${id}:`, userData);
		return { updated: true };
	}
}

// Adapter para hacer compatible LegacyUserAPI con la interfaz moderna
class UserAPIAdapter {
	constructor(legacyAPI) {
		this.legacyAPI = legacyAPI;
	}

	getUser(id) {
		const legacyData = this.legacyAPI.getUserInfo(id);

		// Transformar formato antiguo a nuevo
		return {
			id: legacyData.user_id,
			name: legacyData.user_name,
			email: legacyData.user_email,
			registeredAt: new Date(legacyData.registration_date),
		};
	}

	updateUser(id, userData) {
		// Transformar formato nuevo a antiguo
		const legacyData = {
			user_name: userData.name,
			user_email: userData.email,
		};

		const result = this.legacyAPI.updateUserInfo(id, legacyData);
		return { updated: result.success };
	}
}

// Uso
const legacyAPI = new LegacyUserAPI();
const userAPI = new UserAPIAdapter(legacyAPI);

const user = userAPI.getUser(123);
console.log(user);
// { id: 123, name: 'Alice', email: 'alice@example.com', registeredAt: Date }

userAPI.updateUser(123, {
	name: 'Alice Smith',
	email: 'alice.smith@example.com',
});
```

### Ejemplo Real: Payment Adapters

```javascript
// Diferentes proveedores de pago con interfaces diferentes

// PayPal
class PayPalAPI {
	constructor(email, apiKey) {
		this.email = email;
		this.apiKey = apiKey;
	}

	sendPayment(amount, recipient) {
		console.log(`PayPal: Sending $${amount} to ${recipient}`);
		return { transactionId: 'PP-' + Date.now(), success: true };
	}
}

// Stripe
class StripeAPI {
	constructor(secretKey) {
		this.secretKey = secretKey;
	}

	charge(amountInCents, token) {
		console.log(
			`Stripe: Charging ${amountInCents} cents with token ${token}`,
		);
		return { chargeId: 'ch_' + Date.now(), status: 'succeeded' };
	}
}

// Square
class SquareAPI {
	constructor(accessToken) {
		this.accessToken = accessToken;
	}

	processPayment(moneyAmount, customerToken) {
		console.log(
			`Square: Processing ${moneyAmount.amount} ${moneyAmount.currency}`,
		);
		return { paymentId: 'sqr_' + Date.now(), completed: true };
	}
}

// Interfaz unificada que queremos
class PaymentProcessor {
	pay(amount, destination) {
		throw new Error('Must implement pay method');
	}
}

// Adapters
class PayPalAdapter extends PaymentProcessor {
	constructor(email, apiKey) {
		super();
		this.paypal = new PayPalAPI(email, apiKey);
	}

	pay(amount, destination) {
		const result = this.paypal.sendPayment(amount, destination);
		return {
			success: result.success,
			transactionId: result.transactionId,
			provider: 'PayPal',
		};
	}
}

class StripeAdapter extends PaymentProcessor {
	constructor(secretKey) {
		super();
		this.stripe = new StripeAPI(secretKey);
	}

	pay(amount, destination) {
		const amountInCents = amount * 100;
		const result = this.stripe.charge(amountInCents, destination);
		return {
			success: result.status === 'succeeded',
			transactionId: result.chargeId,
			provider: 'Stripe',
		};
	}
}

class SquareAdapter extends PaymentProcessor {
	constructor(accessToken) {
		super();
		this.square = new SquareAPI(accessToken);
	}

	pay(amount, destination) {
		const moneyAmount = { amount, currency: 'USD' };
		const result = this.square.processPayment(
			moneyAmount,
			destination,
		);
		return {
			success: result.completed,
			transactionId: result.paymentId,
			provider: 'Square',
		};
	}
}

// Cliente que usa cualquier proveedor de forma uniforme
class CheckoutService {
	constructor(paymentProcessor) {
		this.paymentProcessor = paymentProcessor;
	}

	processCheckout(amount, paymentInfo) {
		console.log(`Processing checkout for $${amount}`);
		const result = this.paymentProcessor.pay(amount, paymentInfo);

		if (result.success) {
			console.log(`✅ Payment successful via ${result.provider}`);
			console.log(`Transaction ID: ${result.transactionId}`);
		} else {
			console.log('❌ Payment failed');
		}

		return result;
	}
}

// Uso - Fácil cambiar entre proveedores
const paypalProcessor = new PayPalAdapter(
	'merchant@example.com',
	'api-key-123',
);
const stripeProcessor = new StripeAdapter('sk_test_123');
const squareProcessor = new SquareAdapter('sqr-token-123');

const checkout1 = new CheckoutService(paypalProcessor);
checkout1.processCheckout(100, 'customer@example.com');

const checkout2 = new CheckoutService(stripeProcessor);
checkout2.processCheckout(100, 'tok_visa');

const checkout3 = new CheckoutService(squareProcessor);
checkout3.processCheckout(100, 'cust_123');
```

### Ventajas y Desventajas

**Ventajas:**
✅ Permite reutilizar código existente
✅ Desacopla el cliente de la implementación
✅ Cumple el principio Open/Closed
✅ Cumple el principio de responsabilidad única

**Desventajas:**
❌ Aumenta la complejidad del código
❌ A veces es mejor actualizar el código legacy

---

## Decorator {#decorator}

### ¿Qué es?

El patrón **Decorator** permite agregar comportamiento adicional a objetos de forma dinámica, envolviéndolos en objetos especiales que contienen los comportamientos.

### ¿Cuándo usarlo?

✅ Agregar responsabilidades a objetos dinámicamente
✅ Cuando la herencia es poco práctica
✅ Extender funcionalidad sin modificar código existente
✅ Combinar múltiples comportamientos

### Analogía del Mundo Real

Como agregar ingredientes a un café: café simple → + leche → + chocolate → + crema

### Problema sin Decorator

```javascript
// ❌ Usando herencia - Explosión de subclases
class SimpleCoffee {
	cost() {
		return 5;
	}
	description() {
		return 'Simple coffee';
	}
}

class CoffeeWithMilk extends SimpleCoffee {
	cost() {
		return 6;
	}
	description() {
		return 'Coffee with milk';
	}
}

class CoffeeWithMilkAndSugar extends CoffeeWithMilk {
	cost() {
		return 6.5;
	}
	description() {
		return 'Coffee with milk and sugar';
	}
}

// ¿Y si quiero Coffee con sugar pero sin milk?
// ¿Y si quiero Coffee con milk, sugar, chocolate, y whipped cream?
// Necesitaríamos crear MUCHAS subclases diferentes
```

### Solución con Decorator

```javascript
// ✅ Clase base
class Coffee {
	cost() {
		return 5;
	}

	description() {
		return 'Simple coffee';
	}
}

// Decorator base
class CoffeeDecorator {
	constructor(coffee) {
		this.coffee = coffee;
	}

	cost() {
		return this.coffee.cost();
	}

	description() {
		return this.coffee.description();
	}
}

// Decoradores concretos
class MilkDecorator extends CoffeeDecorator {
	cost() {
		return this.coffee.cost() + 1;
	}

	description() {
		return this.coffee.description() + ', milk';
	}
}

class SugarDecorator extends CoffeeDecorator {
	cost() {
		return this.coffee.cost() + 0.5;
	}

	description() {
		return this.coffee.description() + ', sugar';
	}
}

class ChocolateDecorator extends CoffeeDecorator {
	cost() {
		return this.coffee.cost() + 1.5;
	}

	description() {
		return this.coffee.description() + ', chocolate';
	}
}

class WhippedCreamDecorator extends CoffeeDecorator {
	cost() {
		return this.coffee.cost() + 1.2;
	}

	description() {
		return this.coffee.description() + ', whipped cream';
	}
}

// Uso - Combinar decoradores dinámicamente
let myCoffee = new Coffee();
console.log(`${myCoffee.description()}: $${myCoffee.cost()}`);
// "Simple coffee: $5"

myCoffee = new MilkDecorator(myCoffee);
console.log(`${myCoffee.description()}: $${myCoffee.cost()}`);
// "Simple coffee, milk: $6"

myCoffee = new SugarDecorator(myCoffee);
console.log(`${myCoffee.description()}: $${myCoffee.cost()}`);
// "Simple coffee, milk, sugar: $6.5"

myCoffee = new ChocolateDecorator(myCoffee);
myCoffee = new WhippedCreamDecorator(myCoffee);
console.log(`${myCoffee.description()}: $${myCoffee.cost()}`);
// "Simple coffee, milk, sugar, chocolate, whipped cream: $9.2"

// Otra combinación
let simpleCoffee = new Coffee();
simpleCoffee = new ChocolateDecorator(simpleCoffee);
simpleCoffee = new WhippedCreamDecorator(simpleCoffee);
console.log(`${simpleCoffee.description()}: $${simpleCoffee.cost()}`);
// "Simple coffee, chocolate, whipped cream: $7.7"
```

### Ejemplo Real: Logging Decorator

```javascript
// Función básica
class UserService {
	createUser(userData) {
		console.log('Creating user...');
		return { id: Date.now(), ...userData };
	}

	deleteUser(userId) {
		console.log(`Deleting user ${userId}...`);
		return { deleted: true };
	}
}

// Decorator que agrega logging
class LoggingDecorator {
	constructor(service) {
		this.service = service;
	}

	createUser(userData) {
		console.log(`[LOG] Calling createUser with:`, userData);
		const startTime = Date.now();

		const result = this.service.createUser(userData);

		const endTime = Date.now();
		console.log(
			`[LOG] createUser completed in ${endTime - startTime}ms`,
		);
		console.log(`[LOG] Result:`, result);

		return result;
	}

	deleteUser(userId) {
		console.log(`[LOG] Calling deleteUser with ID: ${userId}`);
		const result = this.service.deleteUser(userId);
		console.log(`[LOG] deleteUser completed`);
		return result;
	}
}

// Decorator que agrega validación
class ValidationDecorator {
	constructor(service) {
		this.service = service;
	}

	createUser(userData) {
		if (!userData.email || !userData.name) {
			throw new Error('Email and name are required');
		}

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(userData.email)) {
			throw new Error('Invalid email format');
		}

		return this.service.createUser(userData);
	}

	deleteUser(userId) {
		if (!userId || userId <= 0) {
			throw new Error('Invalid user ID');
		}

		return this.service.deleteUser(userId);
	}
}

// Decorator que agrega caché
class CachingDecorator {
	constructor(service) {
		this.service = service;
		this.cache = new Map();
	}

	createUser(userData) {
		const result = this.service.createUser(userData);
		this.cache.set(result.id, result);
		return result;
	}

	deleteUser(userId) {
		const result = this.service.deleteUser(userId);
		this.cache.delete(userId);
		return result;
	}

	getFromCache(userId) {
		return this.cache.get(userId);
	}
}

// Uso - Combinar múltiples decoradores
let userService = new UserService();
userService = new ValidationDecorator(userService);
userService = new LoggingDecorator(userService);
userService = new CachingDecorator(userService);

// Ahora el servicio tiene validación, logging y caché
try {
	const user = userService.createUser({
		name: 'Alice',
		email: 'alice@example.com',
	});
	console.log('Created:', user);
} catch (error) {
	console.error('Error:', error.message);
}
```

### Decorator con Funciones (Functional Approach)

```javascript
// Decorador funcional para funciones
function withLogging(fn) {
	return function (...args) {
		console.log(`Calling ${fn.name} with:`, args);
		const result = fn(...args);
		console.log(`${fn.name} returned:`, result);
		return result;
	};
}

function withTiming(fn) {
	return function (...args) {
		const start = performance.now();
		const result = fn(...args);
		const end = performance.now();
		console.log(`${fn.name} took ${(end - start).toFixed(2)}ms`);
		return result;
	};
}

function withMemoization(fn) {
	const cache = new Map();
	return function (...args) {
		const key = JSON.stringify(args);
		if (cache.has(key)) {
			console.log('Returning from cache');
			return cache.get(key);
		}
		const result = fn(...args);
		cache.set(key, result);
		return result;
	};
}

// Función original
function fibonacci(n) {
	if (n <= 1) return n;
	return fibonacci(n - 1) + fibonacci(n - 2);
}

// Decorar función
let decoratedFib = fibonacci;
decoratedFib = withMemoization(decoratedFib);
decoratedFib = withTiming(decoratedFib);
decoratedFib = withLogging(decoratedFib);

console.log(decoratedFib(10));
```

### Decoradores en ES6+ (Propuesta de Stage 3)

```javascript
// Nota: Los decoradores son una propuesta de JavaScript
// Requieren transpilación (Babel) actualmente

// Decorator function
function readonly(target, key, descriptor) {
	descriptor.writable = false;
	return descriptor;
}

function logged(target, key, descriptor) {
	const original = descriptor.value;
	descriptor.value = function (...args) {
		console.log(`Calling ${key} with`, args);
		const result = original.apply(this, args);
		console.log(`${key} returned`, result);
		return result;
	};
	return descriptor;
}

// Uso
class User {
	constructor(name) {
		this.name = name;
	}

	@readonly
	id = Math.random();

	@logged
	greet() {
		return `Hello, I'm ${this.name}`;
	}
}
```

### Ventajas y Desventajas

**Ventajas:**
✅ Más flexible que la herencia
✅ Agrega responsabilidades dinámicamente
✅ Cumple el principio Open/Closed
✅ Combinar múltiples decoradores
✅ Cumple el principio de responsabilidad única

**Desventajas:**
❌ Puede resultar en muchas clases pequeñas
❌ Dificulta remover decoradores específicos
❌ El orden de los decoradores importa

---

## Facade {#facade}

### ¿Qué es?

El patrón **Facade** (Fachada) proporciona una interfaz simplificada para un subsistema complejo.

### ¿Cuándo usarlo?

✅ Simplificar una interfaz compleja
✅ Desacoplar cliente de subsistema
✅ Crear punto de entrada único
✅ Organizar código en capas

### Analogía del Mundo Real

Como encender la computadora con un botón, sin necesidad de conocer todos los procesos internos (POST, carga de BIOS, arranque de OS, etc.).

### Problema sin Facade

```javascript
// ❌ Cliente debe conocer todos los subsistemas
class CPU {
	freeze() {
		console.log('CPU: Freezing...');
	}
	jump(position) {
		console.log(`CPU: Jumping to ${position}`);
	}
	execute() {
		console.log('CPU: Executing...');
	}
}

class Memory {
	load(position, data) {
		console.log(`Memory: Loading ${data} at ${position}`);
	}
}

class HardDrive {
	read(lba, size) {
		console.log(`HDD: Reading ${size} bytes from ${lba}`);
		return 'boot sector data';
	}
}

// Cliente debe conocer y coordinar todos los componentes
const cpu = new CPU();
const memory = new Memory();
const hdd = new HardDrive();

// Proceso complejo de arranque
cpu.freeze();
const bootData = hdd.read(0, 1024);
memory.load(0, bootData);
cpu.jump(0);
cpu.execute();
```

### Solución con Facade

```javascript
// ✅ Facade simplifica la interfaz
class ComputerFacade {
	constructor() {
		this.cpu = new CPU();
		this.memory = new Memory();
		this.hdd = new HardDrive();
	}

	start() {
		console.log('Starting computer...');
		this.cpu.freeze();
		const bootData = this.hdd.read(0, 1024);
		this.memory.load(0, bootData);
		this.cpu.jump(0);
		this.cpu.execute();
		console.log('Computer started!');
	}
}

// Cliente usa interfaz simple
const computer = new ComputerFacade();
computer.start(); // ¡Un solo método!
```

### Ejemplo Real: API Facade

```javascript
// Subsistemas complejos
class DatabaseService {
	connect() {
		console.log('DB: Connecting...');
	}

	query(sql) {
		console.log(`DB: Executing ${sql}`);
		return [{ id: 1, name: 'Alice' }];
	}

	disconnect() {
		console.log('DB: Disconnecting...');
	}
}

class CacheService {
	get(key) {
		console.log(`Cache: Getting ${key}`);
		return null;
	}

	set(key, value, ttl) {
		console.log(`Cache: Setting ${key} with TTL ${ttl}`);
	}

	delete(key) {
		console.log(`Cache: Deleting ${key}`);
	}
}

class LoggerService {
	log(level, message) {
		console.log(`[${level}] ${message}`);
	}
}

class ValidationService {
	validate(data, rules) {
		console.log('Validation: Validating data...');
		return { valid: true, errors: [] };
	}
}

// Facade que simplifica el uso de todos los servicios
class UserServiceFacade {
	constructor() {
		this.db = new DatabaseService();
		this.cache = new CacheService();
		this.logger = new LoggerService();
		this.validator = new ValidationService();
	}

	async getUser(userId) {
		this.logger.log('INFO', `Getting user ${userId}`);

		// Intentar obtener del cache
		const cacheKey = `user:${userId}`;
		let user = this.cache.get(cacheKey);

		if (user) {
			this.logger.log('INFO', 'User found in cache');
			return user;
		}

		// Si no está en cache, consultar DB
		this.db.connect();
		user = this.db.query(
			`SELECT * FROM users WHERE id = ${userId}`,
		)[0];
		this.db.disconnect();

		// Guardar en cache
		if (user) {
			this.cache.set(cacheKey, user, 3600);
			this.logger.log('INFO', 'User cached');
		}

		return user;
	}

	async createUser(userData) {
		this.logger.log('INFO', 'Creating new user');

		// Validar datos
		const validation = this.validator.validate(userData, {
			name: 'required',
			email: 'required|email',
		});

		if (!validation.valid) {
			this.logger.log('ERROR', 'Validation failed');
			throw new Error('Invalid user data');
		}

		// Insertar en DB
		this.db.connect();
		const result = this.db.query(`INSERT INTO users ...`);
		this.db.disconnect();

		// Invalidar cache relacionado
		this.cache.delete('users:all');

		this.logger.log('INFO', 'User created successfully');
		return result;
	}

	async updateUser(userId, userData) {
		this.logger.log('INFO', `Updating user ${userId}`);

		// Validar
		const validation = this.validator.validate(userData, {
			name: 'required',
			email: 'required|email',
		});

		if (!validation.valid) {
			throw new Error('Invalid user data');
		}

		// Actualizar en DB
		this.db.connect();
		const result = this.db.query(`UPDATE users ...`);
		this.db.disconnect();

		// Invalidar caches
		this.cache.delete(`user:${userId}`);
		this.cache.delete('users:all');

		this.logger.log('INFO', 'User updated');
		return result;
	}
}

// Uso - Interfaz simple para cliente
const userService = new UserServiceFacade();

userService.getUser(1);
userService.createUser({ name: 'Bob', email: 'bob@example.com' });
userService.updateUser(1, { name: 'Alice Updated' });
```

### Ejemplo Real: Multimedia Facade

```javascript
// Subsistemas complejos de multimedia
class AudioPlayer {
	loadAudio(file) {
		console.log(`Loading audio: ${file}`);
	}
	play() {
		console.log('Playing audio...');
	}
	stop() {
		console.log('Stopping audio...');
	}
}

class VideoPlayer {
	loadVideo(file) {
		console.log(`Loading video: ${file}`);
	}
	play() {
		console.log('Playing video...');
	}
	stop() {
		console.log('Stopping video...');
	}
}

class SubtitleEngine {
	loadSubtitles(file) {
		console.log(`Loading subtitles: ${file}`);
	}
	show() {
		console.log('Showing subtitles...');
	}
	hide() {
		console.log('Hiding subtitles...');
	}
}

class Codec {
	decode(format) {
		console.log(`Decoding ${format}...`);
	}
}

// Facade
class MediaPlayerFacade {
	constructor() {
		this.audioPlayer = new AudioPlayer();
		this.videoPlayer = new VideoPlayer();
		this.subtitles = new SubtitleEngine();
		this.codec = new Codec();
	}

	playMovie(videoFile, audioFile, subtitleFile, format) {
		console.log('\n=== Playing Movie ===');

		// Coordinar todos los subsistemas
		this.codec.decode(format);
		this.videoPlayer.loadVideo(videoFile);
		this.audioPlayer.loadAudio(audioFile);

		if (subtitleFile) {
			this.subtitles.loadSubtitles(subtitleFile);
			this.subtitles.show();
		}

		this.videoPlayer.play();
		this.audioPlayer.play();

		console.log('Movie is now playing!\n');
	}

	stopMovie() {
		console.log('\n=== Stopping Movie ===');
		this.videoPlayer.stop();
		this.audioPlayer.stop();
		this.subtitles.hide();
		console.log('Movie stopped!\n');
	}
}

// Uso
const player = new MediaPlayerFacade();
player.playMovie('movie.mp4', 'audio.mp3', 'subtitles.srt', 'H.264');
// ... después de un tiempo ...
player.stopMovie();
```

### Ventajas y Desventajas

**Ventajas:**
✅ Simplifica interfaz compleja
✅ Desacopla cliente de subsistema
✅ Facilita testing
✅ Reduce dependencias

**Desventajas:**
❌ Puede convertirse en "god object"
❌ Puede ocultar demasiada funcionalidad

---

## Proxy {#proxy}

### ¿Qué es?

El patrón **Proxy** proporciona un sustituto o placeholder para otro objeto, controlando el acceso a él.

### ¿Cuándo usarlo?

✅ Control de acceso (protección)
✅ Lazy loading (virtual proxy)
✅ Logging y auditoría
✅ Caché (caching proxy)
✅ Validación antes de operaciones

### Tipos de Proxy

1. **Virtual Proxy** - Lazy initialization
2. **Protection Proxy** - Control de acceso
3. **Remote Proxy** - Representar objeto remoto
4. **Caching Proxy** - Cachear resultados

### Problema

```javascript
// Objeto costoso de crear
class HighResolutionImage {
	constructor(filename) {
		this.filename = filename;
		this.loadFromDisk(); // ❌ Carga inmediata (costoso)
	}

	loadFromDisk() {
		console.log(`Loading high-res image: ${this.filename} (5MB)...`);
		// Simulación de carga costosa
	}

	display() {
		console.log(`Displaying ${this.filename}`);
	}
}

// Problema: Se carga inmediatamente aunque no se use
const image1 = new HighResolutionImage('photo1.jpg'); // Carga ahora
const image2 = new HighResolutionImage('photo2.jpg'); // Carga ahora
const image3 = new HighResolutionImage('photo3.jpg'); // Carga ahora

// Tal vez solo necesitamos mostrar image1
image1.display();
```

### Solución: Virtual Proxy (Lazy Loading)

```javascript
// ✅ Virtual Proxy - Carga solo cuando se necesita
class ImageProxy {
	constructor(filename) {
		this.filename = filename;
		this.realImage = null; // No cargar todavía
	}

	display() {
		// Lazy loading: cargar solo cuando se necesita
		if (!this.realImage) {
			this.realImage = new HighResolutionImage(this.filename);
		}
		this.realImage.display();
	}
}

// Uso
const proxy1 = new ImageProxy('photo1.jpg'); // No carga
const proxy2 = new ImageProxy('photo2.jpg'); // No carga
const proxy3 = new ImageProxy('photo3.jpg'); // No carga

// Solo carga cuando se muestra
proxy1.display(); // Ahora sí carga y muestra
// proxy2 y proxy3 nunca se cargan si no se usan
```

### Protection Proxy (Control de Acceso)

```javascript
class BankAccount {
	constructor(initialBalance = 0) {
		this.balance = initialBalance;
	}

	deposit(amount) {
		this.balance += amount;
		console.log(
			`Deposited $${amount}. New balance: $${this.balance}`,
		);
	}

	withdraw(amount) {
		if (amount <= this.balance) {
			this.balance -= amount;
			console.log(
				`Withdrawn $${amount}. New balance: $${this.balance}`,
			);
		} else {
			console.log('Insufficient funds!');
		}
	}

	getBalance() {
		return this.balance;
	}
}

// Protection Proxy - Requiere autenticación
class BankAccountProxy {
	constructor(initialBalance, userRole) {
		this.account = new BankAccount(initialBalance);
		this.userRole = userRole;
	}

	deposit(amount) {
		if (this.hasAccess('deposit')) {
			this.account.deposit(amount);
		} else {
			console.log('❌ Access denied: Cannot deposit');
		}
	}

	withdraw(amount) {
		if (this.hasAccess('withdraw')) {
			this.account.withdraw(amount);
		} else {
			console.log('❌ Access denied: Cannot withdraw');
		}
	}

	getBalance() {
		if (this.hasAccess('view')) {
			return this.account.getBalance();
		} else {
			console.log('❌ Access denied: Cannot view balance');
			return null;
		}
	}

	hasAccess(operation) {
		const permissions = {
			owner: ['deposit', 'withdraw', 'view'],
			accountant: ['deposit', 'view'],
			viewer: ['view'],
		};

		return permissions[this.userRole]?.includes(operation) || false;
	}
}

// Uso
const ownerAccount = new BankAccountProxy(1000, 'owner');
ownerAccount.deposit(500); // ✅ Permitido
ownerAccount.withdraw(200); // ✅ Permitido
console.log(ownerAccount.getBalance()); // ✅ Permitido

const viewerAccount = new BankAccountProxy(1000, 'viewer');
viewerAccount.deposit(500); // ❌ Denegado
viewerAccount.withdraw(200); // ❌ Denegado
console.log(viewerAccount.getBalance()); // ✅ Permitido
```

### Caching Proxy

```javascript
class APIService {
	fetchData(endpoint) {
		console.log(`Fetching from API: ${endpoint}...`);
		// Simulación de llamada API costosa
		return { data: `Data from ${endpoint}`, timestamp: Date.now() };
	}
}

class CachingProxy {
	constructor() {
		this.api = new APIService();
		this.cache = new Map();
		this.cacheExpiry = 5000; // 5 segundos
	}

	fetchData(endpoint) {
		const cached = this.cache.get(endpoint);

		// Verificar si hay cache válido
		if (cached && Date.now() - cached.timestamp < this.cacheExpiry) {
			console.log(`✅ Returning cached data for: ${endpoint}`);
			return cached.data;
		}

		// Si no hay cache o expiró, hacer llamada real
		console.log(`❌ Cache miss or expired for: ${endpoint}`);
		const data = this.api.fetchData(endpoint);

		// Guardar en cache
		this.cache.set(endpoint, {
			data,
			timestamp: Date.now(),
		});

		return data;
	}

	clearCache() {
		this.cache.clear();
		console.log('Cache cleared');
	}
}

// Uso
const proxy = new CachingProxy();

console.log(proxy.fetchData('/users')); // Llamada API real
console.log(proxy.fetchData('/users')); // Desde cache
console.log(proxy.fetchData('/users')); // Desde cache

setTimeout(() => {
	console.log(proxy.fetchData('/users')); // Cache expiró, nueva llamada
}, 6000);
```

### Logging Proxy

```javascript
class Calculator {
	add(a, b) {
		return a + b;
	}

	subtract(a, b) {
		return a - b;
	}

	multiply(a, b) {
		return a * b;
	}

	divide(a, b) {
		return a / b;
	}
}

class LoggingProxy {
	constructor(target) {
		return new Proxy(target, {
			get(target, property) {
				// Interceptar acceso a métodos
				if (typeof target[property] === 'function') {
					return function (...args) {
						console.log(`[LOG] Calling ${property} with args:`, args);
						const startTime = performance.now();

						const result = target[property](...args);

						const endTime = performance.now();
						console.log(
							`[LOG] ${property} returned: ${result} (took ${(
								endTime - startTime
							).toFixed(2)}ms)`,
						);

						return result;
					};
				}

				return target[property];
			},
		});
	}
}

// Uso
const calculator = new Calculator();
const loggedCalculator = new LoggingProxy(calculator);

loggedCalculator.add(5, 3);
// [LOG] Calling add with args: [5, 3]
// [LOG] add returned: 8 (took 0.05ms)

loggedCalculator.multiply(4, 7);
// [LOG] Calling multiply with args: [4, 7]
// [LOG] multiply returned: 28 (took 0.03ms)
```

### ES6 Proxy API

```javascript
// JavaScript nativo tiene Proxy API
const user = {
	name: 'Alice',
	age: 30,
};

const userProxy = new Proxy(user, {
	// Interceptar lectura de propiedades
	get(target, property) {
		console.log(`Getting property: ${property}`);
		return target[property];
	},

	// Interceptar escritura de propiedades
	set(target, property, value) {
		console.log(`Setting ${property} to ${value}`);

		// Validación
		if (property === 'age' && typeof value !== 'number') {
			throw new TypeError('Age must be a number');
		}

		if (property === 'age' && value < 0) {
			throw new RangeError('Age cannot be negative');
		}

		target[property] = value;
		return true;
	},

	// Interceptar eliminación
	deleteProperty(target, property) {
		console.log(`Deleting property: ${property}`);
		delete target[property];
		return true;
	},
});

// Uso
console.log(userProxy.name); // Getting property: name -> "Alice"
userProxy.age = 31; // Setting age to 31
// userProxy.age = "thirty"; // Error: Age must be a number
// userProxy.age = -5; // Error: Age cannot be negative
delete userProxy.name; // Deleting property: name
```

### Ventajas y Desventajas

**Ventajas:**
✅ Control sobre el acceso a objetos
✅ Lazy initialization (ahorro de recursos)
✅ Logging y auditoría transparente
✅ Caché transparente
✅ Validación antes de operaciones

**Desventajas:**
❌ Agrega complejidad
❌ Posible overhead de rendimiento
❌ Puede ser confuso si se abusa

---

## Composite {#composite}

### ¿Qué es?

El patrón **Composite** permite componer objetos en estructuras de árbol para representar jerarquías parte-todo. Permite a los clientes tratar objetos individuales y composiciones de manera uniforme.

### ¿Cuándo usarlo?

✅ Estructuras de árbol (jerarquías)
✅ Tratar elementos individuales y grupos de la misma manera
✅ Sistemas de archivos
✅ UI components (DOM)
✅ Organización de empresas

### Analogía del Mundo Real

Un sistema de archivos: carpetas pueden contener archivos y otras carpetas. Tanto archivos como carpetas tienen operaciones comunes (renombrar, eliminar, mostrar tamaño).

### Componentes del Patrón

1. **Component** - Interfaz común
2. **Leaf** - Elemento hoja (sin hijos)
3. **Composite** - Contenedor (puede tener hijos)

### Implementación

```javascript
// Component - Interfaz común
class FileSystemItem {
	constructor(name) {
		this.name = name;
	}

	getSize() {
		throw new Error('Method must be implemented');
	}

	print(indent = '') {
		throw new Error('Method must be implemented');
	}
}

// Leaf - Archivo (sin hijos)
class File extends FileSystemItem {
	constructor(name, size) {
		super(name);
		this.size = size;
	}

	getSize() {
		return this.size;
	}

	print(indent = '') {
		console.log(`${indent}📄 ${this.name} (${this.size}KB)`);
	}
}

// Composite - Carpeta (puede tener hijos)
class Folder extends FileSystemItem {
	constructor(name) {
		super(name);
		this.children = [];
	}

	add(item) {
		this.children.push(item);
		return this;
	}

	remove(item) {
		const index = this.children.indexOf(item);
		if (index !== -1) {
			this.children.splice(index, 1);
		}
		return this;
	}

	getSize() {
		// Tamaño total = suma de todos los hijos
		return this.children.reduce(
			(total, child) => total + child.getSize(),
			0,
		);
	}

	print(indent = '') {
		console.log(`${indent}📁 ${this.name} (${this.getSize()}KB)`);
		this.children.forEach((child) => child.print(indent + '  '));
	}
}

// Uso
const root = new Folder('root');

const documents = new Folder('documents');
documents.add(new File('resume.pdf', 100));
documents.add(new File('cover-letter.pdf', 50));

const photos = new Folder('photos');
photos.add(new File('vacation.jpg', 2000));
photos.add(new File('family.jpg', 1500));

const work = new Folder('work');
work.add(new File('project.docx', 200));
work.add(new File('presentation.pptx', 500));

documents.add(work); // Carpeta dentro de carpeta

root.add(documents);
root.add(photos);
root.add(new File('readme.txt', 10));

// Tratar todo de manera uniforme
root.print();
/*
📁 root (4360KB)
  📁 documents (850KB)
    📄 resume.pdf (100KB)
    📄 cover-letter.pdf (50KB)
    📁 work (700KB)
      📄 project.docx (200KB)
      📄 presentation.pptx (500KB)
  📁 photos (3500KB)
    📄 vacation.jpg (2000KB)
    📄 family.jpg (1500KB)
  📄 readme.txt (10KB)
*/

console.log(`Total size: ${root.getSize()}KB`);
```

### Ejemplo Real: UI Components

```javascript
// Component base
class UIComponent {
	constructor(name) {
		this.name = name;
	}

	render() {
		throw new Error('Must implement render');
	}

	getHTML() {
		throw new Error('Must implement getHTML');
	}
}

// Leaf components
class Button extends UIComponent {
	constructor(text, onClick) {
		super('button');
		this.text = text;
		this.onClick = onClick;
	}

	render() {
		console.log(
			`<button onclick="${this.onClick}">${this.text}</button>`,
		);
	}

	getHTML() {
		return `<button onclick="${this.onClick}">${this.text}</button>`;
	}
}

class Input extends UIComponent {
	constructor(type, placeholder) {
		super('input');
		this.type = type;
		this.placeholder = placeholder;
	}

	render() {
		console.log(
			`<input type="${this.type}" placeholder="${this.placeholder}" />`,
		);
	}

	getHTML() {
		return `<input type="${this.type}" placeholder="${this.placeholder}" />`;
	}
}

class Label extends UIComponent {
	constructor(text) {
		super('label');
		this.text = text;
	}

	render() {
		console.log(`<label>${this.text}</label>`);
	}

	getHTML() {
		return `<label>${this.text}</label>`;
	}
}

// Composite components
class Panel extends UIComponent {
	constructor(name) {
		super(name);
		this.children = [];
	}

	add(component) {
		this.children.push(component);
		return this;
	}

	remove(component) {
		const index = this.children.indexOf(component);
		if (index !== -1) {
			this.children.splice(index, 1);
		}
		return this;
	}

	render() {
		console.log(`<div class="panel">`);
		this.children.forEach((child) => child.render());
		console.log(`</div>`);
	}

	getHTML() {
		const childrenHTML = this.children
			.map((child) => child.getHTML())
			.join('\n');
		return `<div class="panel">\n${childrenHTML}\n</div>`;
	}
}

class Form extends UIComponent {
	constructor(action, method = 'POST') {
		super('form');
		this.action = action;
		this.method = method;
		this.children = [];
	}

	add(component) {
		this.children.push(component);
		return this;
	}

	render() {
		console.log(
			`<form action="${this.action}" method="${this.method}">`,
		);
		this.children.forEach((child) => child.render());
		console.log(`</form>`);
	}

	getHTML() {
		const childrenHTML = this.children
			.map((child) => child.getHTML())
			.join('\n');
		return `<form action="${this.action}" method="${this.method}">\n${childrenHTML}\n</form>`;
	}
}

// Uso - Construir UI compleja
const loginForm = new Form('/login', 'POST');

const emailField = new Panel('email-field');
emailField.add(new Label('Email:'));
emailField.add(new Input('email', 'Enter your email'));

const passwordField = new Panel('password-field');
passwordField.add(new Label('Password:'));
passwordField.add(new Input('password', 'Enter your password'));

loginForm.add(emailField);
loginForm.add(passwordField);
loginForm.add(new Button('Login', 'handleLogin()'));

// Renderizar todo
loginForm.render();

// O obtener HTML
console.log('\n--- HTML ---');
console.log(loginForm.getHTML());
```

### Ejemplo Real: Organización Empresarial

```javascript
// Component
class Employee {
	constructor(name, position, salary) {
		this.name = name;
		this.position = position;
		this.salary = salary;
	}

	getSalary() {
		return this.salary;
	}

	print(indent = '') {
		console.log(
			`${indent}👤 ${this.name} (${this.position}) - $${this.salary}`,
		);
	}
}

// Composite
class Department {
	constructor(name) {
		this.name = name;
		this.employees = [];
	}

	add(employee) {
		this.employees.push(employee);
		return this;
	}

	remove(employee) {
		const index = this.employees.indexOf(employee);
		if (index !== -1) {
			this.employees.splice(index, 1);
		}
		return this;
	}

	getSalary() {
		// Suma de todos los salarios del departamento
		return this.employees.reduce(
			(total, emp) => total + emp.getSalary(),
			0,
		);
	}

	print(indent = '') {
		console.log(
			`${indent}🏢 ${this.name} - Total Salary: $${this.getSalary()}`,
		);
		this.employees.forEach((emp) => emp.print(indent + '  '));
	}
}

// Uso
const company = new Department('TechCorp');

const engineering = new Department('Engineering');
engineering.add(new Employee('Alice', 'Senior Developer', 120000));
engineering.add(new Employee('Bob', 'Developer', 90000));
engineering.add(new Employee('Charlie', 'Junior Developer', 60000));

const marketing = new Department('Marketing');
marketing.add(new Employee('Diana', 'Marketing Manager', 100000));
marketing.add(new Employee('Eve', 'Marketing Specialist', 70000));

const sales = new Department('Sales');
sales.add(new Employee('Frank', 'Sales Director', 110000));
sales.add(new Employee('Grace', 'Sales Rep', 65000));

company.add(engineering);
company.add(marketing);
company.add(sales);
company.add(new Employee('Henry', 'CEO', 200000));

// Tratar de manera uniforme
company.print();
console.log(`\nTotal company payroll: $${company.getSalary()}`);
```

### Ventajas y Desventajas

**Ventajas:**
✅ Trata objetos individuales y grupos uniformemente
✅ Facilita agregar nuevos tipos de componentes
✅ Simplifica el código cliente
✅ Natural para estructuras de árbol

**Desventajas:**
❌ Difícil restringir tipos de componentes
❌ Puede hacer diseño demasiado general

---

## Module {#module}

### ¿Qué es?

El patrón **Module** encapsula código relacionado en una unidad independiente, exponiendo solo lo necesario y ocultando detalles de implementación.

### ¿Cuándo usarlo?

✅ Encapsular funcionalidad relacionada
✅ Evitar contaminación del scope global
✅ Organizar código en unidades lógicas
✅ Crear APIs públicas/privadas

### Revealing Module Pattern (Clásico)

```javascript
const Calculator = (function () {
	// Variables privadas
	let result = 0;
	const history = [];

	// Funciones privadas
	function log(operation, value) {
		history.push({ operation, value, result });
	}

	// Funciones públicas
	function add(value) {
		result += value;
		log('add', value);
		return result;
	}

	function subtract(value) {
		result -= value;
		log('subtract', value);
		return result;
	}

	function multiply(value) {
		result *= value;
		log('multiply', value);
		return result;
	}

	function divide(value) {
		if (value === 0) {
			throw new Error('Cannot divide by zero');
		}
		result /= value;
		log('divide', value);
		return result;
	}

	function getResult() {
		return result;
	}

	function reset() {
		result = 0;
		history.length = 0;
	}

	function getHistory() {
		return [...history]; // Retornar copia
	}

	// Revelar API pública
	return {
		add,
		subtract,
		multiply,
		divide,
		getResult,
		reset,
		getHistory,
	};
})();

// Uso
Calculator.add(10); // 10
Calculator.multiply(5); // 50
Calculator.subtract(5); // 45
console.log(Calculator.getResult()); // 45
console.log(Calculator.getHistory());
// console.log(Calculator.result); // undefined (privado)
```

### ES6 Modules

```javascript
// math.js
let result = 0;
const history = [];

function log(operation, value) {
	history.push({ operation, value, result });
}

export function add(value) {
	result += value;
	log('add', value);
	return result;
}

export function subtract(value) {
	result -= value;
	log('subtract', value);
	return result;
}

export function getResult() {
	return result;
}

export function getHistory() {
	return [...history];
}

// app.js
import { add, subtract, getResult } from './math.js';

add(10);
subtract(5);
console.log(getResult()); // 5
```

### Singleton Module

```javascript
// config.js - Singleton usando módulo ES6
class Config {
	constructor() {
		if (Config.instance) {
			return Config.instance;
		}

		this.settings = {
			apiUrl: 'https://api.example.com',
			timeout: 5000,
			debug: false,
		};

		Config.instance = this;
	}

	get(key) {
		return this.settings[key];
	}

	set(key, value) {
		this.settings[key] = value;
	}

	getAll() {
		return { ...this.settings };
	}
}

// Exportar instancia única
export default new Config();

// app.js
import config from './config.js';

config.set('debug', true);
console.log(config.get('debug')); // true

// Otra parte de la app
import config from './config.js'; // Misma instancia
console.log(config.get('debug')); // true
```

### Namespace Pattern

```javascript
// Crear namespace para evitar conflictos
const MyApp = MyApp || {};

MyApp.Utils = (function () {
	function formatCurrency(amount) {
		return `$${amount.toFixed(2)}`;
	}

	function formatDate(date) {
		return date.toLocaleDateString();
	}

	return {
		formatCurrency,
		formatDate,
	};
})();

MyApp.UserService = (function () {
	const users = [];

	function createUser(userData) {
		const user = { id: Date.now(), ...userData };
		users.push(user);
		return user;
	}

	function getUsers() {
		return [...users];
	}

	return {
		createUser,
		getUsers,
	};
})();

// Uso
MyApp.UserService.createUser({ name: 'Alice' });
console.log(MyApp.Utils.formatCurrency(100));
```

### Ventajas y Desventajas

**Ventajas:**
✅ Encapsulación de código
✅ Variables privadas
✅ Organización clara
✅ Evita contaminación global
✅ Facilita testing

**Desventajas:**
❌ Dificulta testing de funciones privadas
❌ No permite extensión fácil

---

## 🎓 Resumen de Patrones Estructurales

| Patrón        | Propósito                            | Cuándo usar                                  |
| ------------- | ------------------------------------ | -------------------------------------------- |
| **Adapter**   | Compatibilidad entre interfaces      | Integrar código legacy, APIs diferentes      |
| **Decorator** | Agregar comportamiento dinámicamente | Extender funcionalidad, evitar herencia      |
| **Facade**    | Simplificar interfaz compleja        | Subsistemas complejos, múltiples APIs        |
| **Proxy**     | Control de acceso a objetos          | Lazy loading, control de acceso, cache       |
| **Composite** | Estructura de árbol                  | Jerarquías, tratar grupos e individuos igual |
| **Module**    | Encapsulación                        | Organizar código, variables privadas         |

---

**🎯 ¡Patrones Estructurales completados!**

**Siguiente**: Patrones de Comportamiento (Observer, Strategy, Command, Iterator, Mediator)

---

# PATRONES DE COMPORTAMIENTO (Parte I)

Los **Patrones de Comportamiento** se enfocan en la comunicación entre objetos, la asignación de responsabilidades y cómo los objetos interactúan entre sí.

---

## Observer {#observer}

### ¿Qué es?

El patrón **Observer** (también conocido como **Pub/Sub** o **Event Listener**) define una dependencia de uno a muchos entre objetos, de modo que cuando un objeto cambia su estado, todos sus dependientes son notificados y actualizados automáticamente.

### ¿Cuándo usarlo?

✅ Cambios en un objeto deben reflejarse en otros
✅ Desacoplamiento entre objetos
✅ Event-driven programming
✅ Sistemas de notificaciones
✅ UI reactive (React, Vue, Angular)
✅ Real-time updates

### Analogía del Mundo Real

**Newsletter de un blog**: Los usuarios se suscriben al blog. Cuando se publica un nuevo artículo, todos los suscriptores reciben una notificación por email automáticamente.

### Problema Sin Observer

```javascript
// ❌ Acoplamiento fuerte - cada vez que cambia el precio,
// hay que actualizar manualmente todos los componentes
class Product {
	constructor(name, price) {
		this.name = name;
		this.price = price;
	}

	setPrice(newPrice) {
		this.price = newPrice;

		// ¡Tenemos que conocer y llamar a todos estos componentes!
		display.update(this);
		logger.log(this);
		emailNotifier.send(this);
		// Si agregamos más componentes, hay que modificar esta función
	}
}
```

### Solución Con Observer

```javascript
// ✅ Subject (Observable) - quien notifica
class Subject {
	constructor() {
		this.observers = [];
	}

	subscribe(observer) {
		this.observers.push(observer);
		console.log(
			`✅ Observer subscribed. Total: ${this.observers.length}`,
		);
	}

	unsubscribe(observer) {
		const index = this.observers.indexOf(observer);
		if (index !== -1) {
			this.observers.splice(index, 1);
			console.log(
				`❌ Observer unsubscribed. Total: ${this.observers.length}`,
			);
		}
	}

	notify(data) {
		console.log(`📢 Notifying ${this.observers.length} observers...`);
		this.observers.forEach((observer) => observer.update(data));
	}
}

// Observable Product
class Product extends Subject {
	constructor(name, price) {
		super();
		this.name = name;
		this._price = price;
	}

	get price() {
		return this._price;
	}

	set price(newPrice) {
		console.log(`\n💰 Price changed: $${this._price} → $${newPrice}`);
		this._price = newPrice;
		this.notify(this); // Notificar a todos los observers
	}
}

// Observers
class PriceDisplay {
	update(product) {
		console.log(
			`🖥️  [Display] Updated: ${product.name} = $${product.price}`,
		);
	}
}

class PriceLogger {
	update(product) {
		console.log(
			`📝 [Logger] Price change logged: ${
				product.name
			} at ${new Date().toISOString()}`,
		);
	}
}

class EmailNotifier {
	update(product) {
		console.log(
			`📧 [Email] Sending notification: ${product.name} price is now $${product.price}`,
		);
	}
}

class DiscountAlert {
	constructor(threshold) {
		this.threshold = threshold;
	}

	update(product) {
		if (product.price < this.threshold) {
			console.log(
				`🔔 [Alert] DISCOUNT! ${product.name} is below $${this.threshold}!`,
			);
		}
	}
}

// Uso
const laptop = new Product('Gaming Laptop', 1500);

const display = new PriceDisplay();
const logger = new PriceLogger();
const emailer = new EmailNotifier();
const discountAlert = new DiscountAlert(1200);

// Suscribir observers
laptop.subscribe(display);
laptop.subscribe(logger);
laptop.subscribe(emailer);
laptop.subscribe(discountAlert);

// Cambiar precio - todos los observers son notificados automáticamente
laptop.price = 1400;
laptop.price = 1100; // Activará el discount alert

// Desuscribir
laptop.unsubscribe(emailer);
laptop.price = 1000;
```

### Ejemplo Real: Event Emitter

```javascript
class EventEmitter {
	constructor() {
		this.events = {}; // { eventName: [callbacks] }
	}

	// Suscribir a un evento
	on(eventName, callback) {
		if (!this.events[eventName]) {
			this.events[eventName] = [];
		}
		this.events[eventName].push(callback);
		return this; // Chainable
	}

	// Suscribir solo una vez
	once(eventName, callback) {
		const wrapper = (...args) => {
			callback(...args);
			this.off(eventName, wrapper);
		};
		this.on(eventName, wrapper);
		return this;
	}

	// Desuscribir
	off(eventName, callback) {
		if (!this.events[eventName]) return this;

		if (callback) {
			// Remover callback específico
			this.events[eventName] = this.events[eventName].filter(
				(cb) => cb !== callback,
			);
		} else {
			// Remover todos los callbacks
			delete this.events[eventName];
		}
		return this;
	}

	// Emitir evento
	emit(eventName, ...args) {
		if (!this.events[eventName]) return this;

		this.events[eventName].forEach((callback) => {
			callback(...args);
		});
		return this;
	}

	// Listar todos los eventos
	listEvents() {
		return Object.keys(this.events);
	}
}

// Uso: User Authentication System
class AuthSystem extends EventEmitter {
	constructor() {
		super();
		this.currentUser = null;
	}

	login(username, password) {
		// Simulación de autenticación
		console.log(`\n🔐 Attempting login: ${username}...`);

		setTimeout(() => {
			if (password === 'correct') {
				this.currentUser = { username, loginTime: new Date() };
				this.emit('login:success', this.currentUser);
			} else {
				this.emit('login:failed', {
					username,
					reason: 'Invalid password',
				});
			}
		}, 1000);
	}

	logout() {
		const user = this.currentUser;
		this.currentUser = null;
		this.emit('logout', user);
	}
}

// Crear sistema y suscribirse a eventos
const auth = new AuthSystem();

// Logger
auth.on('login:success', (user) => {
	console.log(
		`✅ [Logger] User ${user.username} logged in at ${user.loginTime}`,
	);
});

auth.on('login:failed', (data) => {
	console.log(
		`❌ [Logger] Login failed for ${data.username}: ${data.reason}`,
	);
});

// Analytics
auth.on('login:success', (user) => {
	console.log(
		`📊 [Analytics] Track login event for ${user.username}`,
	);
});

// UI Update
auth.on('login:success', (user) => {
	console.log(`🖥️  [UI] Redirect to dashboard for ${user.username}`);
});

// Email notification (solo una vez)
auth.once('login:success', (user) => {
	console.log(
		`📧 [Email] Welcome back email sent to ${user.username}`,
	);
});

// Logout handler
auth.on('logout', (user) => {
	console.log(`👋 [System] User ${user.username} logged out`);
});

// Probar
auth.login('alice', 'correct');

setTimeout(() => {
	auth.login('bob', 'wrong');
}, 2000);

setTimeout(() => {
	auth.logout();
}, 4000);
```

### Ejemplo Real: Stock Market

```javascript
class Stock {
	constructor(symbol, price) {
		this.symbol = symbol;
		this.price = price;
		this.observers = [];
	}

	subscribe(observer) {
		this.observers.push(observer);
	}

	unsubscribe(observer) {
		this.observers = this.observers.filter((obs) => obs !== observer);
	}

	setPrice(newPrice) {
		const oldPrice = this.price;
		this.price = newPrice;
		const change = ((newPrice - oldPrice) / oldPrice) * 100;

		this.notify({
			symbol: this.symbol,
			oldPrice,
			newPrice,
			change: change.toFixed(2),
			timestamp: new Date(),
		});
	}

	notify(data) {
		this.observers.forEach((observer) => observer.update(data));
	}
}

// Observers
class StockDisplay {
	update(data) {
		const arrow = data.change >= 0 ? '📈' : '📉';
		console.log(
			`${arrow} [Display] ${data.symbol}: $${data.newPrice} (${
				data.change >= 0 ? '+' : ''
			}${data.change}%)`,
		);
	}
}

class StockAlert {
	constructor(threshold) {
		this.threshold = threshold;
	}

	update(data) {
		if (Math.abs(data.change) >= this.threshold) {
			console.log(
				`🚨 [Alert] SIGNIFICANT CHANGE in ${data.symbol}: ${data.change}%`,
			);
		}
	}
}

class Portfolio {
	constructor(name, shares) {
		this.name = name;
		this.shares = shares;
	}

	update(data) {
		const portfolioChange =
			this.shares * (data.newPrice - data.oldPrice);
		console.log(
			`💼 [Portfolio ${
				this.name
			}] Value change: $${portfolioChange.toFixed(2)}`,
		);
	}
}

// Uso
const apple = new Stock('AAPL', 150);

const display = new StockDisplay();
const alert = new StockAlert(5); // Alert si cambia más de 5%
const myPortfolio = new Portfolio('MyStocks', 100);
const retirementPortfolio = new Portfolio('Retirement', 500);

apple.subscribe(display);
apple.subscribe(alert);
apple.subscribe(myPortfolio);
apple.subscribe(retirementPortfolio);

console.log('\n--- Stock Price Changes ---');
apple.setPrice(155); // +3.33%
apple.setPrice(165); // +6.45% - dispara alert
apple.setPrice(160); // -3.03%
```

### Ejemplo Real: EventBus Global

```javascript
// EventBus Singleton para comunicación global
class EventBus {
	constructor() {
		if (EventBus.instance) {
			return EventBus.instance;
		}

		this.events = new Map();
		EventBus.instance = this;
	}

	subscribe(event, callback) {
		if (!this.events.has(event)) {
			this.events.set(event, []);
		}
		this.events.get(event).push(callback);

		// Retornar función de desuscripción
		return () => this.unsubscribe(event, callback);
	}

	unsubscribe(event, callback) {
		if (!this.events.has(event)) return;

		const callbacks = this.events.get(event);
		const index = callbacks.indexOf(callback);
		if (index !== -1) {
			callbacks.splice(index, 1);
		}
	}

	publish(event, data) {
		if (!this.events.has(event)) return;

		this.events.get(event).forEach((callback) => {
			try {
				callback(data);
			} catch (error) {
				console.error(`Error in event handler for ${event}:`, error);
			}
		});
	}

	clear(event) {
		if (event) {
			this.events.delete(event);
		} else {
			this.events.clear();
		}
	}
}

// Exportar instancia única
const eventBus = new EventBus();

// Uso en diferentes módulos

// Module: Shopping Cart
class ShoppingCart {
	constructor() {
		this.items = [];
	}

	addItem(item) {
		this.items.push(item);
		eventBus.publish('cart:itemAdded', {
			item,
			total: this.items.length,
		});
	}

	checkout() {
		const total = this.items.reduce(
			(sum, item) => sum + item.price,
			0,
		);
		eventBus.publish('cart:checkout', { items: this.items, total });
		this.items = [];
	}
}

// Module: UI Notifications
class NotificationSystem {
	constructor() {
		eventBus.subscribe('cart:itemAdded', (data) => {
			console.log(
				`🔔 [Notification] Item added to cart. Total items: ${data.total}`,
			);
		});

		eventBus.subscribe('cart:checkout', (data) => {
			console.log(
				`🔔 [Notification] Order placed! Total: $${data.total}`,
			);
		});
	}
}

// Module: Analytics
class Analytics {
	constructor() {
		eventBus.subscribe('cart:itemAdded', (data) => {
			console.log(
				`📊 [Analytics] Track: Item added - ${data.item.name}`,
			);
		});

		eventBus.subscribe('cart:checkout', (data) => {
			console.log(`📊 [Analytics] Track: Purchase - $${data.total}`);
		});
	}
}

// Module: Inventory
class Inventory {
	constructor() {
		eventBus.subscribe('cart:checkout', (data) => {
			console.log(
				`📦 [Inventory] Updating stock for ${data.items.length} items`,
			);
		});
	}
}

// Uso
console.log('\n--- EventBus Example ---');
const cart = new ShoppingCart();
const notifications = new NotificationSystem();
const analytics = new Analytics();
const inventory = new Inventory();

cart.addItem({ name: 'Laptop', price: 1000 });
cart.addItem({ name: 'Mouse', price: 50 });
cart.checkout();
```

### Ventajas y Desventajas

**Ventajas:**
✅ Desacoplamiento (Subject no conoce a Observers)
✅ Dinámico (agregar/remover observers en runtime)
✅ Broadcast automático
✅ Base de programación reactiva

**Desventajas:**
❌ Orden de notificación no garantizado
❌ Memory leaks si no se desuscriben observers
❌ Dificulta debugging (flujo no explícito)
❌ Posible cascada de updates

---

## Strategy {#strategy}

### ¿Qué es?

El patrón **Strategy** define una familia de algoritmos, encapsula cada uno y los hace intercambiables. Permite que el algoritmo varíe independientemente de los clientes que lo usan.

### ¿Cuándo usarlo?

✅ Múltiples algoritmos para la misma tarea
✅ Evitar condicionales complejos (if/else, switch)
✅ Cambiar comportamiento en runtime
✅ Validación con diferentes reglas
✅ Algoritmos de sorting, compresión, encriptación

### Analogía del Mundo Real

**Navegación GPS**: Puedes elegir diferentes estrategias para llegar a tu destino:

- Ruta más rápida
- Ruta más corta
- Evitar autopistas
- Ruta escénica

El GPS calcula la ruta según la estrategia que elijas, pero la lógica de navegación básica es la misma.

### Problema Sin Strategy

```javascript
// ❌ Condicionales complejos y difíciles de mantener
class PaymentProcessor {
	processPayment(amount, method) {
		if (method === 'credit-card') {
			console.log('Processing credit card payment...');
			console.log('Validating card number...');
			console.log('Checking CVV...');
			console.log(`Charging $${amount} to credit card`);
		} else if (method === 'paypal') {
			console.log('Processing PayPal payment...');
			console.log('Redirecting to PayPal...');
			console.log(`Charging $${amount} via PayPal`);
		} else if (method === 'crypto') {
			console.log('Processing cryptocurrency payment...');
			console.log('Generating wallet address...');
			console.log(`Charging $${amount} in crypto`);
		} else if (method === 'bank-transfer') {
			console.log('Processing bank transfer...');
			console.log('Verifying account...');
			console.log(`Transferring $${amount} from bank`);
		}
		// ¿Agregar más métodos de pago? ¡Modificar esta función!
	}
}
```

### Solución Con Strategy

```javascript
// ✅ Strategy Pattern - Cada algoritmo encapsulado

// Strategy Interface (implícita en JavaScript)
class PaymentStrategy {
	pay(amount) {
		throw new Error('pay() must be implemented');
	}
}

// Concrete Strategies
class CreditCardStrategy extends PaymentStrategy {
	constructor(cardNumber, cvv) {
		super();
		this.cardNumber = cardNumber;
		this.cvv = cvv;
	}

	pay(amount) {
		console.log('💳 [Credit Card]');
		console.log(
			`  Card: **** **** **** ${this.cardNumber.slice(-4)}`,
		);
		console.log(`  Validating CVV...`);
		console.log(`  ✅ Charged $${amount}`);
		return { success: true, method: 'credit-card' };
	}
}

class PayPalStrategy extends PaymentStrategy {
	constructor(email) {
		super();
		this.email = email;
	}

	pay(amount) {
		console.log('🅿️  [PayPal]');
		console.log(`  Email: ${this.email}`);
		console.log(`  Redirecting to PayPal...`);
		console.log(`  ✅ Charged $${amount}`);
		return { success: true, method: 'paypal' };
	}
}

class CryptoStrategy extends PaymentStrategy {
	constructor(walletAddress) {
		super();
		this.walletAddress = walletAddress;
	}

	pay(amount) {
		console.log('₿  [Cryptocurrency]');
		console.log(`  Wallet: ${this.walletAddress}`);
		console.log(`  Converting USD to crypto...`);
		console.log(`  ✅ Charged ${(amount / 40000).toFixed(6)} BTC`);
		return { success: true, method: 'crypto' };
	}
}

class BankTransferStrategy extends PaymentStrategy {
	constructor(accountNumber, routingNumber) {
		super();
		this.accountNumber = accountNumber;
		this.routingNumber = routingNumber;
	}

	pay(amount) {
		console.log('🏦 [Bank Transfer]');
		console.log(`  Account: ****${this.accountNumber.slice(-4)}`);
		console.log(`  Routing: ${this.routingNumber}`);
		console.log(`  Processing transfer...`);
		console.log(`  ✅ Transferred $${amount}`);
		return { success: true, method: 'bank-transfer' };
	}
}

// Context
class PaymentProcessor {
	constructor(strategy) {
		this.strategy = strategy;
	}

	setStrategy(strategy) {
		this.strategy = strategy;
		console.log(
			`\n🔄 Payment method changed to ${strategy.constructor.name}`,
		);
	}

	processPayment(amount) {
		console.log(`\n💰 Processing payment of $${amount}...`);
		return this.strategy.pay(amount);
	}
}

// Uso
const processor = new PaymentProcessor(
	new CreditCardStrategy('1234567890123456', '123'),
);

processor.processPayment(100);

// Cambiar estrategia en runtime
processor.setStrategy(new PayPalStrategy('user@example.com'));
processor.processPayment(250);

processor.setStrategy(new CryptoStrategy('1A2B3C4D5E6F7G8H'));
processor.processPayment(500);

processor.setStrategy(
	new BankTransferStrategy('9876543210', '021000021'),
);
processor.processPayment(1000);
```

### Ejemplo Real: Sorting Algorithms

```javascript
// Strategies para diferentes algoritmos de ordenamiento
class SortStrategy {
	sort(array) {
		throw new Error('sort() must be implemented');
	}
}

class BubbleSortStrategy extends SortStrategy {
	sort(array) {
		console.log('🔵 Using Bubble Sort...');
		const arr = [...array];
		const n = arr.length;

		for (let i = 0; i < n - 1; i++) {
			for (let j = 0; j < n - i - 1; j++) {
				if (arr[j] > arr[j + 1]) {
					[arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
				}
			}
		}

		return arr;
	}
}

class QuickSortStrategy extends SortStrategy {
	sort(array) {
		console.log('⚡ Using Quick Sort...');

		const quickSort = (arr) => {
			if (arr.length <= 1) return arr;

			const pivot = arr[Math.floor(arr.length / 2)];
			const left = arr.filter((x) => x < pivot);
			const middle = arr.filter((x) => x === pivot);
			const right = arr.filter((x) => x > pivot);

			return [...quickSort(left), ...middle, ...quickSort(right)];
		};

		return quickSort([...array]);
	}
}

class MergeSortStrategy extends SortStrategy {
	sort(array) {
		console.log('🔀 Using Merge Sort...');

		const merge = (left, right) => {
			const result = [];
			let i = 0,
				j = 0;

			while (i < left.length && j < right.length) {
				if (left[i] < right[j]) {
					result.push(left[i++]);
				} else {
					result.push(right[j++]);
				}
			}

			return result.concat(left.slice(i)).concat(right.slice(j));
		};

		const mergeSort = (arr) => {
			if (arr.length <= 1) return arr;

			const mid = Math.floor(arr.length / 2);
			const left = mergeSort(arr.slice(0, mid));
			const right = mergeSort(arr.slice(mid));

			return merge(left, right);
		};

		return mergeSort([...array]);
	}
}

// Context
class Sorter {
	constructor(strategy) {
		this.strategy = strategy;
	}

	setStrategy(strategy) {
		this.strategy = strategy;
	}

	sort(array) {
		const start = performance.now();
		const result = this.strategy.sort(array);
		const end = performance.now();

		console.log(`⏱️  Time: ${(end - start).toFixed(3)}ms`);
		return result;
	}
}

// Uso
const data = [64, 34, 25, 12, 22, 11, 90, 88, 45, 50, 33, 17, 28, 19];
console.log('Original:', data);

const sorter = new Sorter(new BubbleSortStrategy());
console.log('\n--- Bubble Sort ---');
console.log('Sorted:', sorter.sort(data));

sorter.setStrategy(new QuickSortStrategy());
console.log('\n--- Quick Sort ---');
console.log('Sorted:', sorter.sort(data));

sorter.setStrategy(new MergeSortStrategy());
console.log('\n--- Merge Sort ---');
console.log('Sorted:', sorter.sort(data));
```

### Ejemplo Real: Compression

```javascript
// Strategies para diferentes algoritmos de compresión
class CompressionStrategy {
	compress(data) {
		throw new Error('compress() must be implemented');
	}

	decompress(data) {
		throw new Error('decompress() must be implemented');
	}
}

class ZipCompression extends CompressionStrategy {
	compress(data) {
		console.log('📦 [ZIP] Compressing data...');
		// Simulación
		const compressed = `[ZIP:${data.length}bytes]`;
		console.log(`  Original: ${data.length} bytes`);
		console.log(`  Compressed: ${compressed.length} bytes`);
		console.log(`  Ratio: ${((compressed.length / data.length) * 100).toFixed(1)}%`);
		return compressed;
	}

	decompress(data) {
		console.log('📂 [ZIP] Decompressing data...');
		return `Decompressed: ${data}`;
	}
}

class RarCompression extends CompressionStrategy {
	compress(data) {
		console.log('📦 [RAR] Compressing data...');
		const compressed = `[RAR:${data.length}b]`;
		console.log(`  Original: ${data.length} bytes`);
		console.log(`  Compressed: ${compressed.length} bytes`);
		console.log(`  Ratio: ${((compressed.length / data.length) * 100).toFixed(1)}%`);
		return compressed;
	}

	decompress(data) {
		console.log('📂 [RAR] Decompressing data...');
		return `Decompressed: ${data}`;
	}
}

class Gzip Compression extends CompressionStrategy {
	compress(data) {
		console.log('📦 [GZIP] Compressing data...');
		const compressed = `[GZ:${data.length}]`;
		console.log(`  Original: ${data.length} bytes`);
		console.log(`  Compressed: ${compressed.length} bytes`);
		console.log(`  Ratio: ${((compressed.length / data.length) * 100).toFixed(1)}%`);
		return compressed;
	}

	decompress(data) {
		console.log('📂 [GZIP] Decompressing data...');
		return `Decompressed: ${data}`;
	}
}

// Context
class FileCompressor {
	constructor(strategy) {
		this.strategy = strategy;
	}

	setStrategy(strategy) {
		this.strategy = strategy;
	}

	compressFile(file) {
		console.log(`\n📄 Compressing file: ${file.name}`);
		const compressed = this.strategy.compress(file.data);
		return { name: file.name, data: compressed };
	}

	decompressFile(file) {
		console.log(`\n📄 Decompressing file: ${file.name}`);
		return this.strategy.decompress(file.data);
	}
}

// Uso
const file = {
	name: 'document.txt',
	data: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
};

const compressor = new FileCompressor(new ZipCompression());
let compressed = compressor.compressFile(file);

compressor.setStrategy(new RarCompression());
compressed = compressor.compressFile(file);

compressor.setStrategy(new GzipCompression());
compressed = compressor.compressFile(file);
compressor.decompressFile(compressed);
```

### Ejemplo Real: Validation Strategies

```javascript
// Strategies para validación
class ValidationStrategy {
	validate(value) {
		throw new Error('validate() must be implemented');
	}
}

class EmailValidation extends ValidationStrategy {
	validate(value) {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		const isValid = emailRegex.test(value);

		return {
			isValid,
			message: isValid ? 'Valid email' : 'Invalid email format',
		};
	}
}

class PasswordValidation extends ValidationStrategy {
	validate(value) {
		const minLength = value.length >= 8;
		const hasUpper = /[A-Z]/.test(value);
		const hasLower = /[a-z]/.test(value);
		const hasNumber = /\d/.test(value);
		const hasSpecial = /[!@#$%^&*]/.test(value);

		const isValid =
			minLength && hasUpper && hasLower && hasNumber && hasSpecial;

		const errors = [];
		if (!minLength) errors.push('At least 8 characters');
		if (!hasUpper) errors.push('One uppercase letter');
		if (!hasLower) errors.push('One lowercase letter');
		if (!hasNumber) errors.push('One number');
		if (!hasSpecial) errors.push('One special character');

		return {
			isValid,
			message: isValid
				? 'Strong password'
				: `Weak password: ${errors.join(', ')}`,
		};
	}
}

class PhoneValidation extends ValidationStrategy {
	validate(value) {
		const phoneRegex = /^\+?1?\d{9,15}$/;
		const isValid = phoneRegex.test(value.replace(/[\s()-]/g, ''));

		return {
			isValid,
			message: isValid
				? 'Valid phone number'
				: 'Invalid phone number',
		};
	}
}

// Context
class FormValidator {
	constructor() {
		this.strategies = new Map();
	}

	setStrategy(fieldName, strategy) {
		this.strategies.set(fieldName, strategy);
	}

	validate(fieldName, value) {
		const strategy = this.strategies.get(fieldName);

		if (!strategy) {
			return { isValid: true, message: 'No validation' };
		}

		return strategy.validate(value);
	}

	validateAll(formData) {
		const results = {};

		for (const [field, value] of Object.entries(formData)) {
			results[field] = this.validate(field, value);
		}

		const isFormValid = Object.values(results).every(
			(r) => r.isValid,
		);

		return { isValid: isFormValid, fields: results };
	}
}

// Uso
const validator = new FormValidator();

validator.setStrategy('email', new EmailValidation());
validator.setStrategy('password', new PasswordValidation());
validator.setStrategy('phone', new PhoneValidation());

const formData = {
	email: 'user@example.com',
	password: 'Weak123',
	phone: '+1234567890',
};

console.log('\n--- Form Validation ---');
const result = validator.validateAll(formData);

Object.entries(result.fields).forEach(([field, validation]) => {
	const icon = validation.isValid ? '✅' : '❌';
	console.log(`${icon} ${field}: ${validation.message}`);
});

console.log(
	`\n${result.isValid ? '✅ Form is valid' : '❌ Form has errors'}`,
);
```

### Ventajas y Desventajas

**Ventajas:**
✅ Elimina condicionales complejos
✅ Fácil agregar nuevas estrategias (Open/Closed)
✅ Cambiar algoritmo en runtime
✅ Aislamiento de lógica de negocio
✅ Testing más fácil

**Desventajas:**
❌ Más clases/objetos
❌ Cliente debe conocer las estrategias
❌ Overhead para casos simples

---

## Command {#command}

### ¿Qué es?

El patrón **Command** encapsula una petición como un objeto, permitiendo parametrizar clientes con diferentes peticiones, encolar peticiones, registrar peticiones y soportar operaciones reversibles (undo/redo).

### ¿Cuándo usarlo?

✅ Undo/Redo operations
✅ Macro commands (ejecutar múltiples comandos)
✅ Queue de operaciones
✅ Logging y auditoría
✅ Transaction systems
✅ Remote procedure calls

### Analogía del Mundo Real

**Control remoto de TV**: Cada botón (Command) encapsula una acción específica (cambiar canal, subir volumen, etc.). El control remoto no sabe cómo funciona la TV internamente, solo ejecuta comandos. Puedes agregar un botón "Undo" para revertir el último comando.

### Problema Sin Command

```javascript
// ❌ Lógica acoplada directamente
class TextEditor {
	constructor() {
		this.text = '';
	}

	type(text) {
		this.text += text;
		// ¿Cómo hacer undo? Difícil sin encapsular la operación
	}

	delete(length) {
		this.text = this.text.slice(0, -length);
		// ¿Cómo hacer undo? No sabemos qué texto se eliminó
	}
}
```

### Solución Con Command

```javascript
// ✅ Command Pattern con Undo/Redo

// Receiver - objeto que ejecuta la acción real
class TextEditor {
	constructor() {
		this.text = '';
	}

	getText() {
		return this.text;
	}

	setText(text) {
		this.text = text;
	}

	append(text) {
		this.text += text;
	}

	delete(length) {
		this.text = this.text.slice(0, -length);
	}

	print() {
		console.log(`📝 Text: "${this.text}"`);
	}
}

// Command Interface
class Command {
	execute() {
		throw new Error('execute() must be implemented');
	}

	undo() {
		throw new Error('undo() must be implemented');
	}
}

// Concrete Commands
class TypeCommand extends Command {
	constructor(editor, text) {
		super();
		this.editor = editor;
		this.text = text;
	}

	execute() {
		this.editor.append(this.text);
		console.log(`⌨️  Typed: "${this.text}"`);
	}

	undo() {
		this.editor.delete(this.text.length);
		console.log(`↩️  Undo type: "${this.text}"`);
	}
}

class DeleteCommand extends Command {
	constructor(editor, length) {
		super();
		this.editor = editor;
		this.length = length;
		this.deletedText = '';
	}

	execute() {
		const text = this.editor.getText();
		this.deletedText = text.slice(-this.length);
		this.editor.delete(this.length);
		console.log(`🗑️  Deleted: "${this.deletedText}"`);
	}

	undo() {
		this.editor.append(this.deletedText);
		console.log(`↩️  Undo delete: "${this.deletedText}"`);
	}
}

class ReplaceCommand extends Command {
	constructor(editor, oldText, newText) {
		super();
		this.editor = editor;
		this.oldText = oldText;
		this.newText = newText;
		this.previousText = '';
	}

	execute() {
		this.previousText = this.editor.getText();
		const updatedText = this.previousText.replace(
			this.oldText,
			this.newText,
		);
		this.editor.setText(updatedText);
		console.log(`🔄 Replaced: "${this.oldText}" → "${this.newText}"`);
	}

	undo() {
		this.editor.setText(this.previousText);
		console.log(`↩️  Undo replace`);
	}
}

// Invoker - gestiona y ejecuta comandos
class CommandManager {
	constructor() {
		this.history = [];
		this.currentIndex = -1;
	}

	execute(command) {
		// Eliminar comandos "redone" si ejecutamos uno nuevo
		this.history = this.history.slice(0, this.currentIndex + 1);

		command.execute();
		this.history.push(command);
		this.currentIndex++;
	}

	undo() {
		if (this.currentIndex < 0) {
			console.log('❌ Nothing to undo');
			return;
		}

		const command = this.history[this.currentIndex];
		command.undo();
		this.currentIndex--;
	}

	redo() {
		if (this.currentIndex >= this.history.length - 1) {
			console.log('❌ Nothing to redo');
			return;
		}

		this.currentIndex++;
		const command = this.history[this.currentIndex];
		command.execute();
	}

	getHistory() {
		return this.history.map((cmd, i) => ({
			index: i,
			type: cmd.constructor.name,
			active: i <= this.currentIndex,
		}));
	}
}

// Uso
console.log('\n--- Text Editor with Undo/Redo ---');
const editor = new TextEditor();
const manager = new CommandManager();

manager.execute(new TypeCommand(editor, 'Hello'));
editor.print();

manager.execute(new TypeCommand(editor, ' World'));
editor.print();

manager.execute(new TypeCommand(editor, '!'));
editor.print();

console.log('\n--- Undo Operations ---');
manager.undo();
editor.print();

manager.undo();
editor.print();

console.log('\n--- Redo Operations ---');
manager.redo();
editor.print();

console.log('\n--- More Commands ---');
manager.execute(new DeleteCommand(editor, 6)); // Delete " World"
editor.print();

manager.execute(new TypeCommand(editor, ' JavaScript'));
editor.print();

console.log('\n--- Replace Command ---');
manager.execute(new ReplaceCommand(editor, 'Hello', 'Welcome to'));
editor.print();

console.log('\n--- Undo Everything ---');
manager.undo();
editor.print();
manager.undo();
editor.print();
manager.undo();
editor.print();

console.log('\n--- Command History ---');
console.table(manager.getHistory());
```

### Ejemplo Real: Remote Control

```javascript
// Receivers
class Light {
	constructor(location) {
		this.location = location;
		this.isOn = false;
		this.brightness = 100;
	}

	on() {
		this.isOn = true;
		console.log(`💡 ${this.location} light is ON`);
	}

	off() {
		this.isOn = false;
		console.log(`🌑 ${this.location} light is OFF`);
	}

	setBrightness(level) {
		this.brightness = level;
		console.log(`💡 ${this.location} brightness set to ${level}%`);
	}
}

class TV {
	constructor() {
		this.isOn = false;
		this.channel = 1;
		this.volume = 50;
	}

	on() {
		this.isOn = true;
		console.log(`📺 TV is ON (Channel ${this.channel})`);
	}

	off() {
		this.isOn = false;
		console.log(`📺 TV is OFF`);
	}

	setChannel(channel) {
		this.channel = channel;
		console.log(`📺 Channel changed to ${channel}`);
	}

	volumeUp() {
		this.volume = Math.min(100, this.volume + 10);
		console.log(`🔊 Volume: ${this.volume}`);
	}

	volumeDown() {
		this.volume = Math.max(0, this.volume - 10);
		console.log(`🔉 Volume: ${this.volume}`);
	}
}

// Commands
class LightOnCommand extends Command {
	constructor(light) {
		super();
		this.light = light;
	}

	execute() {
		this.light.on();
	}

	undo() {
		this.light.off();
	}
}

class LightOffCommand extends Command {
	constructor(light) {
		super();
		this.light = light;
	}

	execute() {
		this.light.off();
	}

	undo() {
		this.light.on();
	}
}

class TVOnCommand extends Command {
	constructor(tv) {
		super();
		this.tv = tv;
	}

	execute() {
		this.tv.on();
	}

	undo() {
		this.tv.off();
	}
}

class TVChannelCommand extends Command {
	constructor(tv, channel) {
		super();
		this.tv = tv;
		this.channel = channel;
		this.previousChannel = 1;
	}

	execute() {
		this.previousChannel = this.tv.channel;
		this.tv.setChannel(this.channel);
	}

	undo() {
		this.tv.setChannel(this.previousChannel);
	}
}

// Macro Command - ejecuta múltiples comandos
class MacroCommand extends Command {
	constructor(commands) {
		super();
		this.commands = commands;
	}

	execute() {
		console.log('🎬 Executing macro command...');
		this.commands.forEach((command) => command.execute());
	}

	undo() {
		console.log('↩️  Undoing macro command...');
		// Undo en orden inverso
		[...this.commands].reverse().forEach((command) => command.undo());
	}
}

// Invoker
class RemoteControl {
	constructor() {
		this.commands = {};
		this.history = [];
	}

	setCommand(button, command) {
		this.commands[button] = command;
	}

	pressButton(button) {
		const command = this.commands[button];

		if (!command) {
			console.log(`❌ No command assigned to button: ${button}`);
			return;
		}

		console.log(`\n🔘 Pressing button: ${button}`);
		command.execute();
		this.history.push(command);
	}

	pressUndo() {
		if (this.history.length === 0) {
			console.log('❌ Nothing to undo');
			return;
		}

		console.log('\n↩️  Pressing UNDO button');
		const command = this.history.pop();
		command.undo();
	}
}

// Uso
console.log('\n--- Smart Home Remote Control ---');

const livingRoomLight = new Light('Living Room');
const bedroomLight = new Light('Bedroom');
const tv = new TV();

const remote = new RemoteControl();

// Configurar botones
remote.setCommand(
	'light-living-on',
	new LightOnCommand(livingRoomLight),
);
remote.setCommand(
	'light-living-off',
	new LightOffCommand(livingRoomLight),
);
remote.setCommand(
	'light-bedroom-on',
	new LightOnCommand(bedroomLight),
);
remote.setCommand('tv-on', new TVOnCommand(tv));
remote.setCommand('tv-channel-5', new TVChannelCommand(tv, 5));

// Crear macro "Movie Mode"
const movieMode = new MacroCommand([
	new LightOffCommand(livingRoomLight),
	new TVOnCommand(tv),
	new TVChannelCommand(tv, 50), // Netflix channel
]);

remote.setCommand('movie-mode', movieMode);

// Usar control
remote.pressButton('light-living-on');
remote.pressButton('light-bedroom-on');
remote.pressButton('tv-on');
remote.pressButton('tv-channel-5');

console.log('\n--- Undo Last Commands ---');
remote.pressUndo();
remote.pressUndo();

console.log('\n--- Movie Mode ---');
remote.pressButton('movie-mode');

console.log('\n--- Undo Movie Mode ---');
remote.pressUndo(); // Revierte todo el macro
```

### Ejemplo Real: Transaction System

```javascript
// Receiver
class BankAccount {
	constructor(accountNumber, initialBalance = 0) {
		this.accountNumber = accountNumber;
		this.balance = initialBalance;
	}

	deposit(amount) {
		this.balance += amount;
		console.log(
			`✅ Deposited $${amount}. New balance: $${this.balance}`,
		);
	}

	withdraw(amount) {
		if (amount > this.balance) {
			throw new Error('Insufficient funds');
		}
		this.balance -= amount;
		console.log(
			`✅ Withdrew $${amount}. New balance: $${this.balance}`,
		);
	}

	getBalance() {
		return this.balance;
	}
}

// Commands
class DepositCommand extends Command {
	constructor(account, amount) {
		super();
		this.account = account;
		this.amount = amount;
	}

	execute() {
		this.account.deposit(this.amount);
		console.log(`💰 [Transaction] Deposit $${this.amount}`);
	}

	undo() {
		this.account.withdraw(this.amount);
		console.log(`↩️  [Rollback] Deposit $${this.amount}`);
	}
}

class WithdrawCommand extends Command {
	constructor(account, amount) {
		super();
		this.account = amount;
		this.amount = amount;
	}

	execute() {
		this.account.withdraw(this.amount);
		console.log(`💸 [Transaction] Withdraw $${this.amount}`);
	}

	undo() {
		this.account.deposit(this.amount);
		console.log(`↩️  [Rollback] Withdraw $${this.amount}`);
	}
}

class TransferCommand extends Command {
	constructor(fromAccount, toAccount, amount) {
		super();
		this.fromAccount = fromAccount;
		this.toAccount = toAccount;
		this.amount = amount;
	}

	execute() {
		this.fromAccount.withdraw(this.amount);
		this.toAccount.deposit(this.amount);
		console.log(
			`💱 [Transaction] Transfer $${this.amount} from ${this.fromAccount.accountNumber} to ${this.toAccount.accountNumber}`,
		);
	}

	undo() {
		this.toAccount.withdraw(this.amount);
		this.fromAccount.deposit(this.amount);
		console.log(`↩️  [Rollback] Transfer $${this.amount}`);
	}
}

// Transaction Manager (Invoker)
class TransactionManager {
	constructor() {
		this.transactions = [];
		this.currentIndex = -1;
	}

	executeTransaction(command) {
		try {
			command.execute();
			this.transactions = this.transactions.slice(
				0,
				this.currentIndex + 1,
			);
			this.transactions.push(command);
			this.currentIndex++;
			return { success: true };
		} catch (error) {
			console.error(`❌ Transaction failed: ${error.message}`);
			return { success: false, error: error.message };
		}
	}

	rollback() {
		if (this.currentIndex < 0) {
			console.log('❌ No transactions to rollback');
			return;
		}

		console.log('\n🔄 Rolling back last transaction...');
		const transaction = this.transactions[this.currentIndex];
		transaction.undo();
		this.currentIndex--;
	}

	rollbackAll() {
		console.log('\n🔄 Rolling back all transactions...');
		while (this.currentIndex >= 0) {
			this.rollback();
		}
	}

	getHistory() {
		return this.transactions.map((tx, i) => ({
			index: i,
			type: tx.constructor.name,
			executed: i <= this.currentIndex,
		}));
	}
}

// Uso
console.log('\n--- Bank Transaction System ---');
const account1 = new BankAccount('ACC001', 1000);
const account2 = new BankAccount('ACC002', 500);

const txManager = new TransactionManager();

txManager.executeTransaction(new DepositCommand(account1, 200));
txManager.executeTransaction(new WithdrawCommand(account1, 100));
txManager.executeTransaction(
	new TransferCommand(account1, account2, 300),
);

console.log(`\nAccount 1 balance: $${account1.getBalance()}`);
console.log(`Account 2 balance: $${account2.getBalance()}`);

console.log('\n--- Rollback Last Transaction ---');
txManager.rollback();

console.log(`\nAccount 1 balance: $${account1.getBalance()}`);
console.log(`Account 2 balance: $${account2.getBalance()}`);

console.log('\n--- Transaction History ---');
console.table(txManager.getHistory());
```

### Ventajas y Desventajas

**Ventajas:**
✅ Desacopla invocador de receptor
✅ Fácil implementar undo/redo
✅ Composición de comandos (macros)
✅ Logging y auditoría
✅ Queue de operaciones

**Desventajas:**
❌ Aumenta número de clases
❌ Complejidad para operaciones simples

---

**🎯 ¡Parte 3 completada!**

**Resumen de Patrones de Comportamiento I:**

- ✅ **Observer**: Pub/Sub, notificaciones automáticas
- ✅ **Strategy**: Algoritmos intercambiables, elimina condicionales
- ✅ **Command**: Encapsula acciones, undo/redo, transacciones

**Próximo**: Parte 4 con Iterator, Mediator + Conclusión del módulo

---

# PATRONES DE COMPORTAMIENTO (Parte II)

Completamos los patrones de comportamiento con Iterator y Mediator, dos patrones esenciales para la gestión de colecciones y comunicación entre objetos.

---

## Iterator {#iterator}

### ¿Qué es?

El patrón **Iterator** proporciona una forma de acceder secuencialmente a los elementos de una colección sin exponer su representación interna.

### ¿Cuándo usarlo?

✅ Recorrer colecciones sin exponer estructura interna
✅ Múltiples formas de recorrer la misma colección
✅ Interfaz uniforme para diferentes tipos de colecciones
✅ Async iterations (streams, APIs)
✅ Lazy evaluation

### Analogía del Mundo Real

**Playlist de música**: Puedes recorrer las canciones de diferentes formas (siguiente, anterior, aleatorio, repetir) sin necesidad de conocer cómo está almacenada internamente la lista.

### Problema Sin Iterator

```javascript
// ❌ Acceso directo a estructura interna
class Playlist {
	constructor() {
		this.songs = []; // Expuesto directamente
	}

	addSong(song) {
		this.songs.push(song);
	}
}

const playlist = new Playlist();
playlist.addSong('Song 1');
playlist.addSong('Song 2');

// Cliente debe conocer la estructura interna
for (let i = 0; i < playlist.songs.length; i++) {
	console.log(playlist.songs[i]);
}

// ¿Qué pasa si cambiamos songs de Array a Map o Set?
```

### Solución Con Iterator

```javascript
// ✅ Iterator Pattern - Oculta estructura interna

class Song {
	constructor(title, artist, duration) {
		this.title = title;
		this.artist = artist;
		this.duration = duration;
	}

	toString() {
		return `${this.title} - ${this.artist} (${this.duration})`;
	}
}

class Playlist {
	constructor(name) {
		this.name = name;
		this.songs = [];
		this.currentIndex = 0;
	}

	addSong(song) {
		this.songs.push(song);
		return this;
	}

	// Iterator manual (estilo clásico)
	createIterator() {
		let index = 0;
		const songs = this.songs;

		return {
			hasNext() {
				return index < songs.length;
			},
			next() {
				return this.hasNext() ? songs[index++] : null;
			},
			reset() {
				index = 0;
			},
		};
	}

	// ES6 Iterator Protocol - Hace la clase iterable
	[Symbol.iterator]() {
		let index = 0;
		const songs = this.songs;

		return {
			next() {
				if (index < songs.length) {
					return { value: songs[index++], done: false };
				} else {
					return { done: true };
				}
			},
		};
	}

	// Generator Function - Forma más simple
	*reverseIterator() {
		for (let i = this.songs.length - 1; i >= 0; i--) {
			yield this.songs[i];
		}
	}

	*randomIterator() {
		const shuffled = [...this.songs].sort(() => Math.random() - 0.5);
		for (const song of shuffled) {
			yield song;
		}
	}
}

// Uso
const myPlaylist = new Playlist('My Favorites');
myPlaylist
	.addSong(new Song('Bohemian Rhapsody', 'Queen', '5:55'))
	.addSong(new Song('Stairway to Heaven', 'Led Zeppelin', '8:02'))
	.addSong(new Song('Hotel California', 'Eagles', '6:30'))
	.addSong(new Song('Imagine', 'John Lennon', '3:03'));

// 1. Iterator manual
console.log('\n--- Manual Iterator ---');
const iterator = myPlaylist.createIterator();
while (iterator.hasNext()) {
	console.log(`🎵 ${iterator.next()}`);
}

// 2. ES6 for...of (usa Symbol.iterator)
console.log('\n--- ES6 for...of ---');
for (const song of myPlaylist) {
	console.log(`🎵 ${song}`);
}

// 3. Reverse Iterator (Generator)
console.log('\n--- Reverse Iterator ---');
for (const song of myPlaylist.reverseIterator()) {
	console.log(`🎵 ${song}`);
}

// 4. Random Iterator (Shuffle)
console.log('\n--- Random Iterator ---');
for (const song of myPlaylist.randomIterator()) {
	console.log(`🔀 ${song}`);
}

// 5. Spread operator (usa Symbol.iterator)
console.log('\n--- Spread Operator ---');
const allSongs = [...myPlaylist];
console.log(`Total songs: ${allSongs.length}`);

// 6. Array methods (usa Symbol.iterator)
console.log('\n--- Array Methods ---');
const titles = Array.from(myPlaylist, (song) => song.title);
console.log('Titles:', titles);
```

### Ejemplo Real: Tree Traversal

```javascript
// Nodo de árbol binario
class TreeNode {
	constructor(value) {
		this.value = value;
		this.left = null;
		this.right = null;
	}
}

class BinaryTree {
	constructor() {
		this.root = null;
	}

	insert(value) {
		const newNode = new TreeNode(value);

		if (!this.root) {
			this.root = newNode;
			return this;
		}

		let current = this.root;
		while (true) {
			if (value < current.value) {
				if (!current.left) {
					current.left = newNode;
					break;
				}
				current = current.left;
			} else {
				if (!current.right) {
					current.right = newNode;
					break;
				}
				current = current.right;
			}
		}

		return this;
	}

	// In-Order Traversal (Left -> Root -> Right)
	*inOrderIterator(node = this.root) {
		if (node) {
			yield* this.inOrderIterator(node.left);
			yield node.value;
			yield* this.inOrderIterator(node.right);
		}
	}

	// Pre-Order Traversal (Root -> Left -> Right)
	*preOrderIterator(node = this.root) {
		if (node) {
			yield node.value;
			yield* this.preOrderIterator(node.left);
			yield* this.preOrderIterator(node.right);
		}
	}

	// Post-Order Traversal (Left -> Right -> Root)
	*postOrderIterator(node = this.root) {
		if (node) {
			yield* this.postOrderIterator(node.left);
			yield* this.postOrderIterator(node.right);
			yield node.value;
		}
	}

	// Level-Order Traversal (BFS)
	*levelOrderIterator() {
		if (!this.root) return;

		const queue = [this.root];

		while (queue.length > 0) {
			const node = queue.shift();
			yield node.value;

			if (node.left) queue.push(node.left);
			if (node.right) queue.push(node.right);
		}
	}

	// Default iterator
	[Symbol.iterator]() {
		return this.inOrderIterator();
	}
}

// Uso
const tree = new BinaryTree();
tree
	.insert(50)
	.insert(30)
	.insert(70)
	.insert(20)
	.insert(40)
	.insert(60)
	.insert(80);

/*
        50
       /  \
      30   70
     / \   / \
    20 40 60 80
*/

console.log('\n--- In-Order (sorted) ---');
for (const value of tree.inOrderIterator()) {
	console.log(value);
}
// Output: 20, 30, 40, 50, 60, 70, 80

console.log('\n--- Pre-Order ---');
for (const value of tree.preOrderIterator()) {
	console.log(value);
}
// Output: 50, 30, 20, 40, 70, 60, 80

console.log('\n--- Post-Order ---');
for (const value of tree.postOrderIterator()) {
	console.log(value);
}
// Output: 20, 40, 30, 60, 80, 70, 50

console.log('\n--- Level-Order (BFS) ---');
for (const value of tree.levelOrderIterator()) {
	console.log(value);
}
// Output: 50, 30, 70, 20, 40, 60, 80

console.log('\n--- Default Iterator (In-Order) ---');
console.log([...tree]); // [20, 30, 40, 50, 60, 70, 80]
```

### Ejemplo Real: Pagination Iterator

```javascript
class PaginationIterator {
	constructor(items, pageSize = 10) {
		this.items = items;
		this.pageSize = pageSize;
		this.totalPages = Math.ceil(items.length / pageSize);
	}

	*pageIterator() {
		for (let page = 0; page < this.totalPages; page++) {
			const start = page * this.pageSize;
			const end = start + this.pageSize;
			yield {
				page: page + 1,
				totalPages: this.totalPages,
				data: this.items.slice(start, end),
				hasNext: page < this.totalPages - 1,
				hasPrevious: page > 0,
			};
		}
	}

	getPage(pageNumber) {
		if (pageNumber < 1 || pageNumber > this.totalPages) {
			throw new Error('Invalid page number');
		}

		const start = (pageNumber - 1) * this.pageSize;
		const end = start + this.pageSize;

		return {
			page: pageNumber,
			totalPages: this.totalPages,
			data: this.items.slice(start, end),
			hasNext: pageNumber < this.totalPages,
			hasPrevious: pageNumber > 1,
		};
	}

	[Symbol.iterator]() {
		return this.pageIterator();
	}
}

// Uso
const users = Array.from({ length: 25 }, (_, i) => ({
	id: i + 1,
	name: `User ${i + 1}`,
	email: `user${i + 1}@example.com`,
}));

const pagination = new PaginationIterator(users, 5);

console.log('\n--- Paginated Results ---');
for (const page of pagination) {
	console.log(`\n📄 Page ${page.page} of ${page.totalPages}`);
	page.data.forEach((user) => {
		console.log(`  ${user.id}. ${user.name} (${user.email})`);
	});
	console.log(
		`  Has Next: ${page.hasNext}, Has Previous: ${page.hasPrevious}`,
	);
}

// Obtener página específica
console.log('\n--- Get Specific Page ---');
const page2 = pagination.getPage(2);
console.log(
	`Page ${page2.page}:`,
	page2.data.map((u) => u.name),
);
```

### Ejemplo Real: Async Iterator

```javascript
// Simular API con delays
class AsyncDataSource {
	constructor(items) {
		this.items = items;
	}

	// Async Generator - Fetch items uno por uno
	async *fetchItems() {
		for (const item of this.items) {
			// Simular delay de red
			await new Promise((resolve) => setTimeout(resolve, 500));
			yield item;
		}
	}

	// Async Iterator con batches
	async *fetchBatches(batchSize = 3) {
		for (let i = 0; i < this.items.length; i += batchSize) {
			// Simular delay de red
			await new Promise((resolve) => setTimeout(resolve, 1000));
			yield this.items.slice(i, i + batchSize);
		}
	}
}

// Uso
async function demonstrateAsyncIterator() {
	const dataSource = new AsyncDataSource([
		{ id: 1, name: 'Item 1' },
		{ id: 2, name: 'Item 2' },
		{ id: 3, name: 'Item 3' },
		{ id: 4, name: 'Item 4' },
		{ id: 5, name: 'Item 5' },
		{ id: 6, name: 'Item 6' },
	]);

	console.log('\n--- Async Iterator (One by One) ---');
	for await (const item of dataSource.fetchItems()) {
		console.log(`📦 Received: ${item.name}`);
	}

	console.log('\n--- Async Iterator (Batches) ---');
	for await (const batch of dataSource.fetchBatches(2)) {
		console.log(`📦 Received batch of ${batch.length} items:`, batch);
	}
}

// Ejecutar ejemplo async
// demonstrateAsyncIterator();
```

### Ejemplo Real: Range Iterator

```javascript
// Iterator para generar rangos de números
class Range {
	constructor(start, end, step = 1) {
		this.start = start;
		this.end = end;
		this.step = step;
	}

	*[Symbol.iterator]() {
		for (let i = this.start; i <= this.end; i += this.step) {
			yield i;
		}
	}

	// Lazy map (no crea array intermedio)
	*map(fn) {
		for (const value of this) {
			yield fn(value);
		}
	}

	// Lazy filter
	*filter(fn) {
		for (const value of this) {
			if (fn(value)) {
				yield value;
			}
		}
	}

	// Tomar primeros N elementos
	*take(n) {
		let count = 0;
		for (const value of this) {
			if (count >= n) break;
			yield value;
			count++;
		}
	}
}

// Uso
console.log('\n--- Range Iterator ---');
const range = new Range(1, 10);

console.log('Basic range:', [...range]);
// [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

console.log('Even numbers:', [...new Range(0, 20, 2)]);
// [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

// Lazy evaluation - no crea arrays intermedios
console.log('\n--- Lazy Operations ---');
const squares = range.map((x) => x * x);
console.log('Squares:', [...squares]);

const evenSquares = range
	.map((x) => x * x)
	.filter((x) => x % 2 === 0);
console.log('Even squares:', [...evenSquares]);

const firstFiveSquares = range.map((x) => x * x).take(5);
console.log('First 5 squares:', [...firstFiveSquares]);

// Infinite sequence (usar con take!)
function* fibonacci() {
	let [prev, curr] = [0, 1];
	while (true) {
		yield curr;
		[prev, curr] = [curr, prev + curr];
	}
}

console.log('\n--- Fibonacci (first 10) ---');
const fib = fibonacci();
const first10Fib = [];
for (let i = 0; i < 10; i++) {
	first10Fib.push(fib.next().value);
}
console.log(first10Fib);
// [1, 1, 2, 3, 5, 8, 13, 21, 34, 55]
```

### Ventajas y Desventajas

**Ventajas:**
✅ Oculta estructura interna de colecciones
✅ Interfaz uniforme para diferentes colecciones
✅ Múltiples formas de recorrer la misma colección
✅ Lazy evaluation (eficiencia de memoria)
✅ Soporte para async iterations

**Desventajas:**
❌ Overhead para colecciones simples
❌ Puede ser más lento que acceso directo

---

## Mediator {#mediator}

### ¿Qué es?

El patrón **Mediator** define un objeto que encapsula cómo un conjunto de objetos interactúan. Promueve el bajo acoplamiento al evitar que los objetos se refieran entre sí explícitamente, permitiendo variar su interacción independientemente.

### ¿Cuándo usarlo?

✅ Muchos objetos se comunican de forma compleja
✅ Reutilizar objetos difícil por dependencias
✅ Centralizar control de comunicación
✅ Chat rooms, formularios complejos
✅ Air traffic control, mediación de eventos

### Analogía del Mundo Real

**Torre de control de aeropuerto**: Los aviones no se comunican directamente entre sí para coordinar aterrizajes y despegues. En su lugar, todos se comunican con la torre de control (mediator), que coordina todas las operaciones y previene colisiones.

### Problema Sin Mediator

```javascript
// ❌ Acoplamiento fuerte - cada objeto conoce a todos los demás
class Airplane1 {
	constructor() {
		this.name = 'Airplane 1';
		this.airplane2 = null;
		this.airplane3 = null;
	}

	requestLanding() {
		// Tiene que verificar manualmente con cada avión
		if (this.airplane2.isLanding || this.airplane3.isLanding) {
			console.log(`${this.name}: Cannot land, runway busy`);
		} else {
			this.land();
		}
	}

	land() {
		this.isLanding = true;
		console.log(`${this.name}: Landing...`);
	}
}

// Escala muy mal - cada nuevo avión necesita conocer a todos los demás
```

### Solución Con Mediator

```javascript
// ✅ Mediator Pattern - Comunicación centralizada

// Mediator
class AirTrafficControlTower {
	constructor() {
		this.airplanes = [];
		this.runwayBusy = false;
	}

	registerAirplane(airplane) {
		this.airplanes.push(airplane);
		airplane.setMediator(this);
		console.log(`✈️  ${airplane.name} registered with tower`);
	}

	requestLanding(airplane) {
		console.log(`\n📡 ${airplane.name} requesting landing...`);

		if (this.runwayBusy) {
			console.log(
				`❌ Tower: Runway busy, please wait ${airplane.name}`,
			);
			return false;
		}

		console.log(`✅ Tower: Clear to land ${airplane.name}`);
		this.runwayBusy = true;

		// Notificar a otros aviones
		this.notifyOthers(airplane, `${airplane.name} is landing`);

		// Simular aterrizaje
		setTimeout(() => {
			this.runwayBusy = false;
			console.log(`✅ Tower: ${airplane.name} landed successfully`);
			this.notifyOthers(airplane, 'Runway is now clear');
		}, 2000);

		return true;
	}

	requestTakeoff(airplane) {
		console.log(`\n📡 ${airplane.name} requesting takeoff...`);

		if (this.runwayBusy) {
			console.log(
				`❌ Tower: Runway busy, please wait ${airplane.name}`,
			);
			return false;
		}

		console.log(`✅ Tower: Clear for takeoff ${airplane.name}`);
		this.runwayBusy = true;

		this.notifyOthers(airplane, `${airplane.name} is taking off`);

		setTimeout(() => {
			this.runwayBusy = false;
			console.log(`✅ Tower: ${airplane.name} departed`);
			this.notifyOthers(airplane, 'Runway is now clear');
		}, 2000);

		return true;
	}

	notifyOthers(airplane, message) {
		this.airplanes
			.filter((a) => a !== airplane)
			.forEach((a) => a.receiveMessage(message));
	}

	sendMessage(from, to, message) {
		console.log(
			`📨 Tower relaying: ${from.name} → ${to.name}: ${message}`,
		);
		to.receiveMessage(`${from.name}: ${message}`);
	}
}

// Colleague
class Airplane {
	constructor(name) {
		this.name = name;
		this.mediator = null;
	}

	setMediator(mediator) {
		this.mediator = mediator;
	}

	requestLanding() {
		this.mediator.requestLanding(this);
	}

	requestTakeoff() {
		this.mediator.requestTakeoff(this);
	}

	sendMessage(to, message) {
		this.mediator.sendMessage(this, to, message);
	}

	receiveMessage(message) {
		console.log(`📻 ${this.name} received: ${message}`);
	}
}

// Uso
const tower = new AirTrafficControlTower();

const airplane1 = new Airplane('Flight AA123');
const airplane2 = new Airplane('Flight BA456');
const airplane3 = new Airplane('Flight UA789');

tower.registerAirplane(airplane1);
tower.registerAirplane(airplane2);
tower.registerAirplane(airplane3);

// Solicitudes de aterrizaje
airplane1.requestLanding();
airplane2.requestLanding(); // Tiene que esperar

setTimeout(() => {
	airplane2.requestLanding(); // Ahora puede aterrizar
}, 3000);

// Comunicación directa mediada
setTimeout(() => {
	airplane1.sendMessage(airplane3, 'What is your altitude?');
}, 5000);
```

### Ejemplo Real: Chat Room

```javascript
// Mediator
class ChatRoom {
	constructor(name) {
		this.name = name;
		this.users = new Map();
		this.messageHistory = [];
	}

	register(user) {
		this.users.set(user.name, user);
		user.setChatRoom(this);
		this.broadcast(null, `${user.name} joined the chat`, 'system');
		console.log(`✅ ${user.name} joined ${this.name}`);
	}

	unregister(user) {
		this.users.delete(user.name);
		this.broadcast(null, `${user.name} left the chat`, 'system');
		console.log(`❌ ${user.name} left ${this.name}`);
	}

	send(from, to, message) {
		const timestamp = new Date().toLocaleTimeString();

		if (to) {
			// Mensaje privado
			const recipient = this.users.get(to);
			if (recipient) {
				console.log(`💬 [Private] ${from.name} → ${to}: ${message}`);
				recipient.receive(from.name, message, true, timestamp);

				// Guardar en historial
				this.messageHistory.push({
					from: from.name,
					to,
					message,
					timestamp,
					private: true,
				});
			} else {
				console.log(`❌ User ${to} not found in ${this.name}`);
			}
		} else {
			// Mensaje público (broadcast)
			this.broadcast(from, message, 'user', timestamp);
		}
	}

	broadcast(
		from,
		message,
		type = 'user',
		timestamp = new Date().toLocaleTimeString(),
	) {
		const senderName = from ? from.name : 'System';

		// Guardar en historial
		this.messageHistory.push({
			from: senderName,
			message,
			timestamp,
			type,
		});

		// Enviar a todos excepto el remitente
		this.users.forEach((user) => {
			if (!from || user !== from) {
				user.receive(senderName, message, false, timestamp);
			}
		});

		if (type === 'user') {
			console.log(`📢 [Public] ${senderName}: ${message}`);
		} else {
			console.log(`🔔 [System] ${message}`);
		}
	}

	getHistory(limit = 10) {
		return this.messageHistory.slice(-limit);
	}

	getUserList() {
		return Array.from(this.users.keys());
	}
}

// Colleague
class User {
	constructor(name) {
		this.name = name;
		this.chatRoom = null;
		this.receivedMessages = [];
	}

	setChatRoom(chatRoom) {
		this.chatRoom = chatRoom;
	}

	send(message, to = null) {
		if (!this.chatRoom) {
			console.log(`❌ ${this.name} is not in a chat room`);
			return;
		}

		this.chatRoom.send(this, to, message);
	}

	receive(from, message, isPrivate, timestamp) {
		const prefix = isPrivate ? '🔒 [Private]' : '📨';
		console.log(
			`  ${prefix} ${this.name} ← ${from} (${timestamp}): ${message}`,
		);

		this.receivedMessages.push({
			from,
			message,
			isPrivate,
			timestamp,
		});
	}

	leave() {
		if (this.chatRoom) {
			this.chatRoom.unregister(this);
			this.chatRoom = null;
		}
	}
}

// Uso
console.log('\n--- Chat Room Example ---\n');

const chatRoom = new ChatRoom('JavaScript Developers');

const alice = new User('Alice');
const bob = new User('Bob');
const charlie = new User('Charlie');

chatRoom.register(alice);
chatRoom.register(bob);
chatRoom.register(charlie);

console.log('\n--- Public Messages ---');
alice.send('Hello everyone!');
bob.send('Hi Alice!');

console.log('\n--- Private Messages ---');
alice.send('Hey Bob, can we talk?', 'Bob');
bob.send("Sure Alice, what's up?", 'Alice');

console.log('\n--- More Public Messages ---');
charlie.send('What are you guys working on?');

console.log('\n--- User Leaves ---');
bob.leave();

console.log('\n--- After Bob Left ---');
alice.send('Where did Bob go?');

console.log('\n--- Chat History ---');
console.table(chatRoom.getHistory());
```

### Ejemplo Real: Form Validation Mediator

```javascript
// Mediator para validación de formulario complejo
class FormMediator {
	constructor() {
		this.fields = new Map();
		this.isValid = false;
	}

	registerField(field) {
		this.fields.set(field.name, field);
		field.setMediator(this);
		console.log(`✅ Field registered: ${field.name}`);
	}

	notify(sender, event, data) {
		console.log(`📡 Event: ${sender.name} → ${event}`, data);

		switch (event) {
			case 'valueChanged':
				this.handleValueChange(sender, data);
				break;
			case 'validationFailed':
				this.handleValidationFailed(sender, data);
				break;
			case 'validationPassed':
				this.handleValidationPassed(sender);
				break;
		}
	}

	handleValueChange(field, value) {
		// Password confirmation debe validarse cuando password cambia
		if (field.name === 'password') {
			const confirmField = this.fields.get('confirmPassword');
			if (confirmField && confirmField.value) {
				confirmField.validate();
			}
		}

		// Email change podría desbloquear submit
		this.checkFormValidity();
	}

	handleValidationFailed(field, errors) {
		console.log(`❌ ${field.name} validation failed:`, errors);
		this.isValid = false;
		this.updateSubmitButton();
	}

	handleValidationPassed(field) {
		console.log(`✅ ${field.name} validation passed`);
		this.checkFormValidity();
	}

	checkFormValidity() {
		const allValid = Array.from(this.fields.values()).every(
			(field) => field.isValid,
		);

		this.isValid = allValid;
		this.updateSubmitButton();
	}

	updateSubmitButton() {
		const submitBtn = this.fields.get('submitButton');
		if (submitBtn) {
			submitBtn.setEnabled(this.isValid);
		}
	}

	getFormData() {
		const data = {};
		this.fields.forEach((field, name) => {
			if (name !== 'submitButton') {
				data[name] = field.value;
			}
		});
		return data;
	}
}

// Form Field
class FormField {
	constructor(name, validationRules = []) {
		this.name = name;
		this.value = '';
		this.validationRules = validationRules;
		this.isValid = false;
		this.errors = [];
		this.mediator = null;
	}

	setMediator(mediator) {
		this.mediator = mediator;
	}

	setValue(value) {
		this.value = value;
		this.mediator?.notify(this, 'valueChanged', value);
		this.validate();
	}

	validate() {
		this.errors = [];

		for (const rule of this.validationRules) {
			const result = rule(this.value, this.mediator);
			if (result !== true) {
				this.errors.push(result);
			}
		}

		if (this.errors.length > 0) {
			this.isValid = false;
			this.mediator?.notify(this, 'validationFailed', this.errors);
		} else {
			this.isValid = true;
			this.mediator?.notify(this, 'validationPassed');
		}

		return this.isValid;
	}
}

// Submit Button
class SubmitButton {
	constructor() {
		this.name = 'submitButton';
		this.enabled = false;
	}

	setMediator(mediator) {
		this.mediator = mediator;
	}

	setEnabled(enabled) {
		this.enabled = enabled;
		console.log(
			`🔘 Submit button ${enabled ? 'ENABLED ✅' : 'DISABLED ❌'}`,
		);
	}

	click() {
		if (this.enabled) {
			console.log('\n🚀 Form submitted!');
			console.log('Data:', this.mediator.getFormData());
		} else {
			console.log('❌ Cannot submit - form has errors');
		}
	}
}

// Validation Rules
const required = (value) => {
	return value.trim().length > 0 || 'This field is required';
};

const minLength = (min) => (value) => {
	return value.length >= min || `Minimum ${min} characters required`;
};

const isEmail = (value) => {
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return emailRegex.test(value) || 'Invalid email format';
};

const passwordMatch = (value, mediator) => {
	const passwordField = mediator.fields.get('password');
	return value === passwordField.value || 'Passwords do not match';
};

// Uso
console.log('\n--- Form Validation Mediator ---\n');

const formMediator = new FormMediator();

const emailField = new FormField('email', [required, isEmail]);
const passwordField = new FormField('password', [
	required,
	minLength(8),
]);
const confirmPasswordField = new FormField('confirmPassword', [
	required,
	passwordMatch,
]);
const submitButton = new SubmitButton();

formMediator.registerField(emailField);
formMediator.registerField(passwordField);
formMediator.registerField(confirmPasswordField);
formMediator.registerField(submitButton);

console.log('\n--- Filling Form ---\n');

emailField.setValue('test'); // Invalid email
passwordField.setValue('12345'); // Too short
confirmPasswordField.setValue('12345');

console.log('\n--- Correcting Email ---\n');
emailField.setValue('user@example.com'); // Valid

console.log('\n--- Correcting Password ---\n');
passwordField.setValue('SecurePass123'); // Valid pero no coincide

console.log('\n--- Matching Password ---\n');
confirmPasswordField.setValue('SecurePass123'); // Now matches

console.log('\n--- Attempt Submit ---\n');
submitButton.click();
```

### Ventajas y Desventajas

**Ventajas:**
✅ Reduce acoplamiento entre objetos
✅ Centraliza control de comunicación
✅ Simplifica protocolos de comunicación
✅ Fácil agregar nuevos participantes
✅ Componentes más reutilizables

**Desventajas:**
❌ Mediator puede volverse muy complejo (God Object)
❌ Punto único de falla
❌ Puede reducir rendimiento (overhead)

---

## 🎓 TABLA COMPARATIVA COMPLETA DE LOS 16 PATRONES

| Categoría          | Patrón               | Propósito                  | Cuándo Usar                      | Complejidad |
| ------------------ | -------------------- | -------------------------- | -------------------------------- | ----------- |
| **CREACIONALES**   |                      |                            |                                  |             |
|                    | **Singleton**        | Única instancia            | Config, Logger, Cache            | ⭐ Baja     |
|                    | **Factory**          | Creación dinámica          | Crear objetos según tipo         | ⭐⭐ Media  |
|                    | **Abstract Factory** | Familias de objetos        | Temas, plataformas compatibles   | ⭐⭐⭐ Alta |
|                    | **Builder**          | Construcción fluida        | Objetos complejos, muchos params | ⭐⭐ Media  |
|                    | **Prototype**        | Clonación                  | Copiar objetos costosos          | ⭐⭐ Media  |
| **ESTRUCTURALES**  |                      |                            |                                  |             |
|                    | **Adapter**          | Compatibilidad             | Integrar código legacy           | ⭐ Baja     |
|                    | **Decorator**        | Comportamiento dinámico    | Extender sin herencia            | ⭐⭐ Media  |
|                    | **Facade**           | Simplificar interfaz       | Subsistemas complejos            | ⭐ Baja     |
|                    | **Proxy**            | Control de acceso          | Lazy loading, seguridad, cache   | ⭐⭐ Media  |
|                    | **Composite**        | Estructura árbol           | Jerarquías, UI components        | ⭐⭐ Media  |
|                    | **Module**           | Encapsulación              | Organizar código, privacidad     | ⭐ Baja     |
| **COMPORTAMIENTO** |                      |                            |                                  |             |
|                    | **Observer**         | Pub/Sub                    | Eventos, notificaciones          | ⭐⭐ Media  |
|                    | **Strategy**         | Algoritmos intercambiables | Evitar if/else complejos         | ⭐ Baja     |
|                    | **Command**          | Encapsular acciones        | Undo/Redo, transacciones         | ⭐⭐ Media  |
|                    | **Iterator**         | Recorrer colecciones       | Ocultar estructura interna       | ⭐⭐ Media  |
|                    | **Mediator**         | Comunicación centralizada  | Muchos objetos interactuando     | ⭐⭐⭐ Alta |

---

## 🎯 GUÍA DE DECISIÓN: ¿CUÁNDO USAR CADA PATRÓN?

### Problemas de Creación de Objetos

**"Necesito una única instancia global"**
→ **Singleton** (Logger, Config, Cache)

**"Necesito crear objetos sin especificar su clase exacta"**
→ **Factory** (crear Users, Products según tipo)

**"Necesito crear familias de objetos relacionados"**
→ **Abstract Factory** (Light/Dark theme components)

**"Tengo un constructor con demasiados parámetros"**
→ **Builder** (UserBuilder con fluent API)

**"Crear objetos es muy costoso"**
→ **Prototype** (clonar en vez de crear desde cero)

### Problemas de Estructura

**"Tengo interfaces incompatibles"**
→ **Adapter** (integrar API legacy con nueva)

**"Necesito agregar funcionalidad sin modificar código existente"**
→ **Decorator** (agregar logging, validation)

**"Tengo un sistema muy complejo para el usuario"**
→ **Facade** (API simple sobre subsistema complejo)

**"Necesito controlar el acceso a un objeto"**
→ **Proxy** (lazy loading, seguridad, caching)

**"Tengo jerarquías de objetos (árbol)"**
→ **Composite** (File/Folder, UI components)

**"Necesito encapsular y organizar código"**
→ **Module** (ES6 modules, namespaces)

### Problemas de Comportamiento

**"Un cambio debe notificar a múltiples objetos"**
→ **Observer** (pub/sub, eventos, reactive UI)

**"Tengo muchos if/else o switch con algoritmos"**
→ **Strategy** (payment methods, sorting algorithms)

**"Necesito hacer undo/redo o encolar operaciones"**
→ **Command** (editor de texto, transacciones)

**"Necesito recorrer una colección de formas personalizadas"**
→ **Iterator** (custom traversal, lazy evaluation)

**"Muchos objetos se comunican caóticamente"**
→ **Mediator** (chat room, form validation)

---

## ⚠️ ANTI-PATRONES A EVITAR

### 1. **Singleton Overuse** ❌

```javascript
// ❌ MAL - Todo es Singleton sin razón
class DatabaseSingleton {}
class CacheSingleton {}
class LoggerSingleton {}
class UserServiceSingleton {} // ¿Realmente necesita ser Singleton?
```

**Problema**: Dificulta testing, acoplamiento global, state compartido.

**Solución**: Usa Singleton solo cuando realmente necesites UNA instancia (config, logger).

### 2. **God Object** ❌

```javascript
// ❌ MAL - Mediator que hace todo
class GodMediator {
	// 50+ métodos
	// Maneja autenticación, validación, UI, network, storage...
}
```

**Problema**: Viola Single Responsibility, difícil de mantener.

**Solución**: Divide en múltiples mediators especializados.

### 3. **Anemic Domain Model** ❌

```javascript
// ❌ MAL - Clases sin comportamiento (solo getters/setters)
class User {
	constructor() {
		this.name = '';
		this.email = '';
	}
	getName() {
		return this.name;
	}
	setName(name) {
		this.name = name;
	}
	// ... solo getters/setters
}

class UserService {
	validateUser(user) {
		/* toda la lógica aquí */
	}
	saveUser(user) {
		/* ... */
	}
}
```

**Problema**: Lógica separada de datos, no OOP.

**Solución**: Encapsula comportamiento EN la clase.

```javascript
// ✅ BIEN
class User {
	constructor(name, email) {
		this.setName(name);
		this.setEmail(email);
	}

	setEmail(email) {
		if (!this.isValidEmail(email)) {
			throw new Error('Invalid email');
		}
		this.email = email;
	}

	isValidEmail(email) {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	}

	save() {
		// Lógica de persistencia
	}
}
```

### 4. **Overengineering** ❌

```javascript
// ❌ MAL - Usar patrones complejos para problemas simples
// Solo necesitas sumar dos números:
class CalculatorFactory {
	createCalculator() {
		return new CalculatorBuilder()
			.withStrategy(new AdditionStrategy())
			.withObserver(new ResultObserver())
			.withMediator(new CalculationMediator())
			.build();
	}
}
```

**Problema**: Complejidad innecesaria, difícil de entender.

**Solución**: Keep it simple. Usa patrones cuando realmente los necesites.

```javascript
// ✅ BIEN - Simple y directo
function add(a, b) {
	return a + b;
}
```

### 5. **Copy-Paste Programming** ❌

```javascript
// ❌ MAL - Duplicar código en vez de usar Factory o Builder
function createAdminUser(name, email) {
	const user = { name, email, role: 'admin', permissions: [...] };
	// 50 líneas de código duplicado
	return user;
}

function createRegularUser(name, email) {
	const user = { name, email, role: 'user', permissions: [...] };
	// Las mismas 50 líneas de código duplicado
	return user;
}
```

**Problema**: Violates DRY, difícil de mantener.

**Solución**: Usa Factory Pattern.

```javascript
// ✅ BIEN
class UserFactory {
	static create(type, name, email) {
		const roles = {
			admin: {
				role: 'admin',
				permissions: ['read', 'write', 'delete'],
			},
			user: { role: 'user', permissions: ['read'] },
		};

		return {
			name,
			email,
			...roles[type],
		};
	}
}
```

---

## ✅ MEJORES PRÁCTICAS

### 1. **Favor Composition Over Inheritance**

```javascript
// ❌ Herencia rígida
class Animal {}
class Dog extends Animal {}
class Cat extends Animal {}

// ✅ Composición flexible (Strategy, Decorator)
class Animal {
	constructor(movementStrategy, soundStrategy) {
		this.movementStrategy = movementStrategy;
		this.soundStrategy = soundStrategy;
	}

	move() {
		this.movementStrategy.move();
	}

	makeSound() {
		this.soundStrategy.makeSound();
	}
}
```

### 2. **Program to an Interface, Not an Implementation**

```javascript
// ❌ Acoplado a implementación concreta
class OrderService {
	constructor() {
		this.emailSender = new GmailSender(); // Acoplamiento fuerte
	}
}

// ✅ Programar a interfaz (Dependency Injection)
class OrderService {
	constructor(emailSender) {
		// Cualquier implementación de EmailSender
		this.emailSender = emailSender;
	}
}

// Puedes usar Gmail, SendGrid, Amazon SES, etc.
const service = new OrderService(new GmailSender());
```

### 3. **Single Responsibility Principle (SRP)**

```javascript
// ❌ Clase que hace demasiado
class User {
	saveToDatabase() {}
	sendEmail() {}
	generateReport() {}
	validateInput() {}
}

// ✅ Cada clase una responsabilidad
class User {
	/* solo datos y lógica de usuario */
}
class UserRepository {
	saveToDatabase() {}
}
class EmailService {
	sendEmail() {}
}
class ReportGenerator {
	generateReport() {}
}
class UserValidator {
	validate() {}
}
```

### 4. **Open/Closed Principle**

```javascript
// ❌ Cerrado para extensión
class PaymentProcessor {
	process(type, amount) {
		if (type === 'credit') {
			/* ... */
		} else if (type === 'paypal') {
			/* ... */
		}
		// Cada nuevo método de pago modifica esta clase
	}
}

// ✅ Abierto para extensión, cerrado para modificación (Strategy)
class PaymentProcessor {
	constructor(strategy) {
		this.strategy = strategy;
	}

	process(amount) {
		return this.strategy.pay(amount);
	}
}

// Agregar nuevos métodos SIN modificar PaymentProcessor
```

### 5. **Dependency Inversion Principle**

```javascript
// ❌ Alto nivel depende de bajo nivel
class OrderService {
	constructor() {
		this.db = new MySQL(); // Dependencia concreta
	}
}

// ✅ Alto nivel depende de abstracción
class OrderService {
	constructor(database) {
		// Abstracción
		this.database = database;
	}
}

// Puedes inyectar MySQL, PostgreSQL, MongoDB, etc.
```

### 6. **Keep It Simple (KISS)**

- No uses patrones si no los necesitas
- Empieza simple, refactoriza a patrones cuando el código se vuelva complejo
- La simplicidad es mejor que la complejidad innecesaria

### 7. **You Ain't Gonna Need It (YAGNI)**

- No implementes patrones "por si acaso"
- Implementa solo lo que necesitas HOY
- Refactoriza cuando realmente necesites flexibilidad

### 8. **Don't Repeat Yourself (DRY)**

- Si ves código duplicado, considera Factory, Builder o Template Method
- Extrae lógica común en funciones/clases reutilizables

---

## 🎯 COMBINACIÓN DE PATRONES

En proyectos reales, frecuentemente combinas múltiples patrones:

### Ejemplo: Sistema de E-Commerce

```javascript
// Singleton (Config)
const config = new Config();

// Factory (crear productos)
const productFactory = new ProductFactory();

// Observer (notificaciones de stock)
class Product extends EventEmitter {
	// ...
}

// Strategy (métodos de pago)
const paymentStrategy = new CreditCardStrategy();

// Command (carrito de compras con undo)
const addToCartCommand = new AddToCartCommand(product);

// Facade (simplificar checkout)
const checkoutFacade = new CheckoutFacade(cart, payment, shipping);

// Decorator (agregar descuentos)
const discountedProduct = new DiscountDecorator(product, 0.1);

// Mediator (coordinar componentes UI)
const formMediator = new FormMediator();
```

---

## 🎓 CONCLUSIÓN

### Lo que aprendiste:

✅ **16 Patrones de Diseño** fundamentales en JavaScript
✅ **5 Patrones Creacionales**: control de creación de objetos
✅ **6 Patrones Estructurales**: organización de código
✅ **5 Patrones de Comportamiento**: comunicación entre objetos
✅ **Cuándo usar** cada patrón (guía de decisión)
✅ **Anti-patrones** a evitar
✅ **Mejores prácticas** de diseño
✅ **Principios SOLID** aplicados a JavaScript

### Próximos Pasos:

1. **Practica**: Implementa cada patrón en tus proyectos
2. **Refactoriza**: Identifica código que se beneficiaría de patrones
3. **Combina**: Usa múltiples patrones juntos
4. **Lee código**: Estudia cómo frameworks (React, Vue, Angular) usan estos patrones
5. **Comparte**: Enseña estos conceptos a otros desarrolladores

### Recursos Adicionales:

📚 **Libros recomendados**:

- "Design Patterns" - Gang of Four (GoF)
- "Head First Design Patterns" - Freeman & Freeman
- "JavaScript Patterns" - Stoyan Stefanov
- "Learning JavaScript Design Patterns" - Addy Osmani

🔗 **Referencias online**:

- Refactoring Guru: https://refactoring.guru/design-patterns
- Patterns.dev: https://www.patterns.dev/
- JavaScript Design Patterns: https://addyosmani.com/resources/essentialjsdesignpatterns/

---

**🎉 ¡Felicitaciones! Has completado el Módulo 03: Patrones de Diseño**

> "Los patrones de diseño no son fórmulas mágicas, son soluciones probadas a problemas comunes. Úsalos sabiamente, no dogmáticamente."

**Siguiente módulo**: Web APIs Avanzadas 🚀

---

**Última actualización**: 19 de octubre de 2025
**Autor**: Deepening JavaScript Journey
**Versión**: 1.0.0
