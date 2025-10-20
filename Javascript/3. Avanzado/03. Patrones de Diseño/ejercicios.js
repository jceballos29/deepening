/**
 * ============================================
 * EJERCICIOS: PATRONES DE DISEÑO
 * ============================================
 *
 * Módulo 03 - JavaScript Avanzado
 *
 * Instrucciones:
 * - Completa cada ejercicio implementando el patrón de diseño indicado
 * - Usa ES6+ syntax (clases, arrow functions, destructuring, etc.)
 * - Ejecuta las pruebas para validar tu solución
 * - Los TODOs indican dónde debes escribir tu código
 *
 * Categorías:
 * - Ejercicios 1-5: Patrones Creacionales
 * - Ejercicios 6-11: Patrones Estructurales
 * - Ejercicios 12-20: Patrones de Comportamiento
 */

// ============================================
// PATRONES CREACIONALES (1-5)
// ============================================

/**
 * Ejercicio 1: Singleton - Theme Manager
 *
 * Implementa un ThemeManager usando el patrón Singleton que:
 * - Solo permita una instancia
 * - Gestione el tema actual (light/dark)
 * - Permita cambiar entre temas
 * - Guarde preferencias
 */

// TODO: Implementa ThemeManager como Singleton
class ThemeManager {
	constructor() {
		// TODO: Implementar lógica de Singleton
		// Si ya existe una instancia, retornarla
		// Inicializar: currentTheme = 'light', preferences = {}
	}

	// TODO: Implementar método setTheme(theme)
	// Debe cambiar currentTheme y guardar en preferences

	// TODO: Implementar método getTheme()
	// Debe retornar el tema actual

	// TODO: Implementar método toggleTheme()
	// Debe alternar entre 'light' y 'dark'

	// TODO: Implementar método getPreferences()
	// Debe retornar una copia de preferences
}

// Pruebas Ejercicio 1
console.log('\n=== Ejercicio 1: Singleton - Theme Manager ===');
try {
	const theme1 = new ThemeManager();
	const theme2 = new ThemeManager();

	console.assert(theme1 === theme2, '❌ Debe ser la misma instancia');
	console.assert(
		theme1.getTheme() === 'light',
		'❌ Tema inicial debe ser light',
	);

	theme1.setTheme('dark');
	console.assert(
		theme2.getTheme() === 'dark',
		'❌ Ambas instancias deben compartir estado',
	);

	theme1.toggleTheme();
	console.assert(
		theme1.getTheme() === 'light',
		'❌ Toggle debe cambiar tema',
	);

	console.log('✅ Ejercicio 1 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 1:', error.message);
}

/**
 * Ejercicio 2: Factory - Vehicle Factory
 *
 * Implementa un VehicleFactory que cree diferentes tipos de vehículos:
 * - Car: { type: 'car', wheels: 4, engine: 'gasoline' }
 * - Motorcycle: { type: 'motorcycle', wheels: 2, engine: 'gasoline' }
 * - Bicycle: { type: 'bicycle', wheels: 2, engine: 'none' }
 * - Truck: { type: 'truck', wheels: 6, engine: 'diesel' }
 */

// TODO: Implementa clases para cada tipo de vehículo
class Car {
	// TODO: Constructor que inicialice type, wheels, engine
	// TODO: Método describe() que retorne string descriptivo
}

class Motorcycle {
	// TODO: Similar a Car
}

class Bicycle {
	// TODO: Similar a Car
}

class Truck {
	// TODO: Similar a Car
}

// TODO: Implementa VehicleFactory
class VehicleFactory {
	// TODO: Método estático createVehicle(type)
	// Debe retornar instancia del vehículo correspondiente
	// Lanzar error si el tipo no existe
}

// Pruebas Ejercicio 2
console.log('\n=== Ejercicio 2: Factory - Vehicle Factory ===');
try {
	const car = VehicleFactory.createVehicle('car');
	const bike = VehicleFactory.createVehicle('bicycle');
	const truck = VehicleFactory.createVehicle('truck');

	console.assert(car.wheels === 4, '❌ Car debe tener 4 ruedas');
	console.assert(
		bike.engine === 'none',
		'❌ Bicycle no debe tener motor',
	);
	console.assert(truck.wheels === 6, '❌ Truck debe tener 6 ruedas');
	console.assert(
		typeof car.describe === 'function',
		'❌ Debe tener método describe',
	);

	console.log('✅ Ejercicio 2 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 2:', error.message);
}

/**
 * Ejercicio 3: Builder - Email Builder
 *
 * Implementa un EmailBuilder que construya objetos Email con:
 * - from (requerido)
 * - to (requerido)
 * - subject (opcional)
 * - body (opcional)
 * - attachments (array, opcional)
 * - priority (opcional: 'low', 'normal', 'high')
 *
 * Debe usar fluent API y validar campos requeridos en build()
 */

// TODO: Implementa clase Email
class Email {
	constructor(builder) {
		// TODO: Asignar propiedades desde builder
	}

	// TODO: Método send() que retorne mensaje de confirmación
}

// TODO: Implementa EmailBuilder
class EmailBuilder {
	constructor(from, to) {
		// TODO: Inicializar from y to (requeridos)
		// TODO: Inicializar otras propiedades como undefined o arrays vacíos
	}

	// TODO: Método setSubject(subject) - retorna this
	// TODO: Método setBody(body) - retorna this
	// TODO: Método addAttachment(filename) - retorna this
	// TODO: Método setPriority(priority) - retorna this
	//       Validar que sea 'low', 'normal' o 'high'

	// TODO: Método build()
	// Validar que from y to existan
	// Retornar nueva instancia de Email
}

// Pruebas Ejercicio 3
console.log('\n=== Ejercicio 3: Builder - Email Builder ===');
try {
	const email = new EmailBuilder(
		'sender@example.com',
		'receiver@example.com',
	)
		.setSubject('Test Email')
		.setBody('This is a test')
		.addAttachment('document.pdf')
		.addAttachment('image.jpg')
		.setPriority('high')
		.build();

	console.assert(
		email.from === 'sender@example.com',
		'❌ From incorrecto',
	);
	console.assert(
		email.subject === 'Test Email',
		'❌ Subject incorrecto',
	);
	console.assert(
		email.attachments.length === 2,
		'❌ Debe tener 2 attachments',
	);
	console.assert(email.priority === 'high', '❌ Priority incorrecta');

	console.log('✅ Ejercicio 3 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 3:', error.message);
}

/**
 * Ejercicio 4: Prototype - Shape Cloning
 *
 * Implementa el patrón Prototype para clonar shapes:
 * - Clase Shape base con método clone()
 * - Circle con radius y color
 * - Rectangle con width, height y color
 * - Implementar deep cloning
 */

// TODO: Implementa clase Shape con método clone abstracto
class Shape {
	constructor() {
		// TODO: Inicializar color y metadata (objeto)
	}

	// TODO: Método clone() que debe ser implementado por subclases
	// Lanzar error si no está implementado

	// TODO: Método setMetadata(key, value)
	// TODO: Método getMetadata(key)
}

// TODO: Implementa Circle que extiende Shape
class Circle extends Shape {
	constructor(radius) {
		// TODO: Llamar super()
		// TODO: Inicializar radius
	}

	// TODO: Implementar clone()
	// Crear nueva instancia con mismo radius
	// Copiar color y metadata (deep clone de metadata)

	// TODO: Método area() que calcule área del círculo
}

// TODO: Implementa Rectangle que extiende Shape
class Rectangle extends Shape {
	constructor(width, height) {
		// TODO: Similar a Circle
	}

	// TODO: Implementar clone()
	// TODO: Método area()
}

// Pruebas Ejercicio 4
console.log('\n=== Ejercicio 4: Prototype - Shape Cloning ===');
try {
	const circle1 = new Circle(10);
	circle1.color = 'red';
	circle1.setMetadata('created', '2025-10-19');

	const circle2 = circle1.clone();
	circle2.color = 'blue';

	console.assert(
		circle1.color === 'red',
		'❌ Original no debe cambiar',
	);
	console.assert(
		circle2.color === 'blue',
		'❌ Clone debe tener nuevo color',
	);
	console.assert(
		circle2.radius === 10,
		'❌ Clone debe tener mismo radius',
	);
	console.assert(
		circle2.getMetadata('created') === '2025-10-19',
		'❌ Metadata debe clonarse',
	);

	const rect1 = new Rectangle(5, 10);
	const rect2 = rect1.clone();
	console.assert(rect1 !== rect2, '❌ Debe ser una nueva instancia');

	console.log('✅ Ejercicio 4 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 4:', error.message);
}

/**
 * Ejercicio 5: Abstract Factory - UI Theme Factory
 *
 * Implementa Abstract Factory para crear componentes UI de diferentes temas:
 * - LightThemeFactory crea: LightButton, LightInput
 * - DarkThemeFactory crea: DarkButton, DarkInput
 * - Cada componente debe tener método render() que retorne string HTML
 */

// TODO: Implementa componentes Light Theme
class LightButton {
	constructor(text) {
		// TODO: Guardar text
	}

	render() {
		// TODO: Retornar HTML: <button class="light-btn">text</button>
	}
}

class LightInput {
	constructor(placeholder) {
		// TODO: Guardar placeholder
	}

	render() {
		// TODO: Retornar HTML: <input class="light-input" placeholder="..." />
	}
}

// TODO: Implementa componentes Dark Theme
class DarkButton {
	// TODO: Similar a LightButton pero con class="dark-btn"
}

class DarkInput {
	// TODO: Similar a LightInput pero con class="dark-input"
}

// TODO: Implementa Abstract Factory
class UIFactory {
	createButton(text) {
		throw new Error('Must implement createButton');
	}

	createInput(placeholder) {
		throw new Error('Must implement createInput');
	}
}

// TODO: Implementa Concrete Factories
class LightThemeFactory extends UIFactory {
	// TODO: Implementar createButton y createInput
	// Retornar instancias de Light components
}

class DarkThemeFactory extends UIFactory {
	// TODO: Implementar createButton y createInput
	// Retornar instancias de Dark components
}

// Pruebas Ejercicio 5
console.log('\n=== Ejercicio 5: Abstract Factory - UI Theme ===');
try {
	const lightFactory = new LightThemeFactory();
	const darkFactory = new DarkThemeFactory();

	const lightBtn = lightFactory.createButton('Click me');
	const darkBtn = darkFactory.createButton('Click me');

	console.assert(
		lightBtn.render().includes('light-btn'),
		'❌ Light button debe tener clase light-btn',
	);
	console.assert(
		darkBtn.render().includes('dark-btn'),
		'❌ Dark button debe tener clase dark-btn',
	);

	const lightInput = lightFactory.createInput('Enter text');
	console.assert(
		lightInput.render().includes('light-input'),
		'❌ Light input incorrecto',
	);

	console.log('✅ Ejercicio 5 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 5:', error.message);
}

// ============================================
// PATRONES ESTRUCTURALES (6-11)
// ============================================

/**
 * Ejercicio 6: Adapter - Temperature Adapter
 *
 * Crea adaptadores para convertir entre sistemas de temperatura:
 * - CelsiusThermometer: getTemperature() retorna en Celsius
 * - FahrenheitAdapter: adapta para trabajar con interface Celsius
 * - KelvinAdapter: adapta para trabajar con interface Celsius
 */

// TODO: Implementa CelsiusThermometer
class CelsiusThermometer {
	constructor(temperature) {
		// TODO: Guardar temperatura en Celsius
	}

	getTemperature() {
		// TODO: Retornar temperatura en Celsius
	}

	setTemperature(temp) {
		// TODO: Establecer temperatura en Celsius
	}
}

// TODO: Implementa FahrenheitAdapter
class FahrenheitAdapter {
	constructor(fahrenheitTemp) {
		// TODO: Guardar temperatura en Fahrenheit internamente
	}

	getTemperature() {
		// TODO: Convertir de Fahrenheit a Celsius y retornar
		// Formula: (F - 32) * 5/9
	}

	setTemperature(celsius) {
		// TODO: Convertir de Celsius a Fahrenheit y guardar
		// Formula: C * 9/5 + 32
	}
}

// TODO: Implementa KelvinAdapter
class KelvinAdapter {
	constructor(kelvinTemp) {
		// TODO: Similar a FahrenheitAdapter
		// Formula K a C: K - 273.15
		// Formula C a K: C + 273.15
	}

	getTemperature() {
		// TODO: Convertir de Kelvin a Celsius
	}

	setTemperature(celsius) {
		// TODO: Convertir de Celsius a Kelvin
	}
}

// Pruebas Ejercicio 6
console.log('\n=== Ejercicio 6: Adapter - Temperature ===');
try {
	const celsiusThermo = new CelsiusThermometer(25);
	const fahrenheitThermo = new FahrenheitAdapter(77); // 77°F = 25°C
	const kelvinThermo = new KelvinAdapter(298.15); // 298.15K = 25°C

	console.assert(
		Math.abs(celsiusThermo.getTemperature() - 25) < 0.1,
		'❌ Celsius incorrecto',
	);
	console.assert(
		Math.abs(fahrenheitThermo.getTemperature() - 25) < 0.1,
		'❌ Fahrenheit adapter incorrecto',
	);
	console.assert(
		Math.abs(kelvinThermo.getTemperature() - 25) < 0.1,
		'❌ Kelvin adapter incorrecto',
	);

	console.log('✅ Ejercicio 6 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 6:', error.message);
}

/**
 * Ejercicio 7: Decorator - Pizza Decorator
 *
 * Implementa decoradores para agregar ingredientes a una pizza:
 * - BasePizza: costo $10, descripción "Base pizza"
 * - CheeseDecorator: +$2
 * - PepperoniDecorator: +$3
 * - MushroomDecorator: +$1.5
 * - Cada decorator debe poder envolver cualquier pizza
 */

// TODO: Implementa BasePizza
class BasePizza {
	getCost() {
		// TODO: Retornar 10
	}

	getDescription() {
		// TODO: Retornar "Base pizza"
	}
}

// TODO: Implementa PizzaDecorator base
class PizzaDecorator {
	constructor(pizza) {
		// TODO: Guardar pizza a decorar
	}

	getCost() {
		// TODO: Retornar costo de pizza decorada
	}

	getDescription() {
		// TODO: Retornar descripción de pizza decorada
	}
}

// TODO: Implementa CheeseDecorator
class CheeseDecorator extends PizzaDecorator {
	getCost() {
		// TODO: Retornar costo base + 2
	}

	getDescription() {
		// TODO: Retornar descripción base + ", cheese"
	}
}

// TODO: Implementa PepperoniDecorator
class PepperoniDecorator extends PizzaDecorator {
	// TODO: Similar a CheeseDecorator pero +3 y ", pepperoni"
}

// TODO: Implementa MushroomDecorator
class MushroomDecorator extends PizzaDecorator {
	// TODO: Similar pero +1.5 y ", mushrooms"
}

// Pruebas Ejercicio 7
console.log('\n=== Ejercicio 7: Decorator - Pizza ===');
try {
	let pizza = new BasePizza();
	console.assert(
		pizza.getCost() === 10,
		'❌ Base pizza debe costar $10',
	);

	pizza = new CheeseDecorator(pizza);
	pizza = new PepperoniDecorator(pizza);
	pizza = new MushroomDecorator(pizza);

	console.assert(
		pizza.getCost() === 16.5,
		'❌ Costo total incorrecto',
	);
	console.assert(
		pizza.getDescription().includes('cheese'),
		'❌ Descripción debe incluir cheese',
	);
	console.assert(
		pizza.getDescription().includes('pepperoni'),
		'❌ Descripción debe incluir pepperoni',
	);

	console.log('✅ Ejercicio 7 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 7:', error.message);
}

/**
 * Ejercicio 8: Facade - Smart Home Facade
 *
 * Crea un facade que simplifique el control de una casa inteligente:
 * - Subsistemas: Lights, Thermostat, SecuritySystem, TV
 * - SmartHomeFacade debe tener métodos: leaveHome(), arriveHome(), movieMode()
 */

// TODO: Implementa subsistemas
class Lights {
	turnOn() {
		return 'Lights ON';
	}

	turnOff() {
		return 'Lights OFF';
	}

	dim(level) {
		return `Lights dimmed to ${level}%`;
	}
}

class Thermostat {
	setTemperature(temp) {
		return `Temperature set to ${temp}°C`;
	}
}

class SecuritySystem {
	arm() {
		return 'Security system ARMED';
	}

	disarm() {
		return 'Security system DISARMED';
	}
}

class TV {
	turnOn() {
		return 'TV ON';
	}

	turnOff() {
		return 'TV OFF';
	}

	setChannel(channel) {
		return `TV channel set to ${channel}`;
	}
}

// TODO: Implementa SmartHomeFacade
class SmartHomeFacade {
	constructor() {
		// TODO: Inicializar todos los subsistemas
	}

	// TODO: Método leaveHome()
	// Apagar luces, ajustar temperatura a 18°C, armar seguridad, apagar TV
	// Retornar array con todos los mensajes

	// TODO: Método arriveHome()
	// Encender luces, ajustar temperatura a 22°C, desarmar seguridad
	// Retornar array con todos los mensajes

	// TODO: Método movieMode()
	// Atenuar luces al 20%, encender TV en canal 50, ajustar temperatura a 20°C
	// Retornar array con todos los mensajes
}

// Pruebas Ejercicio 8
console.log('\n=== Ejercicio 8: Facade - Smart Home ===');
try {
	const home = new SmartHomeFacade();

	const leaveActions = home.leaveHome();
	console.assert(
		Array.isArray(leaveActions),
		'❌ Debe retornar array',
	);
	console.assert(
		leaveActions.length >= 4,
		'❌ Debe ejecutar al menos 4 acciones',
	);

	const movieActions = home.movieMode();
	console.assert(
		movieActions.some((msg) => msg.includes('dimmed')),
		'❌ Movie mode debe atenuar luces',
	);

	console.log('✅ Ejercicio 8 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 8:', error.message);
}

/**
 * Ejercicio 9: Proxy - Image Lazy Loading Proxy
 *
 * Implementa un proxy que cargue imágenes solo cuando se necesiten:
 * - RealImage: carga imagen inmediatamente (simular con mensaje)
 * - ImageProxy: carga imagen solo cuando se llama display()
 */

// TODO: Implementa RealImage
class RealImage {
	constructor(filename) {
		// TODO: Guardar filename
		// TODO: Simular carga (agregar mensaje a loadLog)
		this.loadLog = `Loading image: ${filename}`;
	}

	display() {
		// TODO: Retornar string "Displaying: filename"
	}

	getLoadLog() {
		return this.loadLog;
	}
}

// TODO: Implementa ImageProxy
class ImageProxy {
	constructor(filename) {
		// TODO: Guardar filename
		// TODO: NO crear RealImage todavía (lazy loading)
	}

	display() {
		// TODO: Si no existe realImage, crear ahora
		// TODO: Llamar display() de realImage y retornar resultado
	}

	getLoadLog() {
		// TODO: Si realImage existe, retornar su loadLog
		// TODO: Si no, retornar "Not loaded yet"
	}
}

// Pruebas Ejercicio 9
console.log('\n=== Ejercicio 9: Proxy - Image Lazy Loading ===');
try {
	const realImage = new RealImage('photo1.jpg');
	console.assert(
		realImage.getLoadLog().includes('Loading'),
		'❌ RealImage debe cargar inmediatamente',
	);

	const proxyImage = new ImageProxy('photo2.jpg');
	console.assert(
		proxyImage.getLoadLog() === 'Not loaded yet',
		'❌ Proxy no debe cargar hasta display()',
	);

	proxyImage.display();
	console.assert(
		proxyImage.getLoadLog().includes('Loading'),
		'❌ Proxy debe cargar después de display()',
	);

	console.log('✅ Ejercicio 9 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 9:', error.message);
}

/**
 * Ejercicio 10: Composite - Menu System
 *
 * Implementa un sistema de menús jerárquico:
 * - MenuItem (leaf): nombre, precio
 * - MenuCategory (composite): nombre, puede contener items y subcategorías
 * - Ambos deben tener método getPrice() para calcular precio total
 */

// TODO: Implementa MenuComponent base
class MenuComponent {
	constructor(name) {
		this.name = name;
	}

	getPrice() {
		throw new Error('Must implement getPrice');
	}

	print(indent = '') {
		throw new Error('Must implement print');
	}
}

// TODO: Implementa MenuItem (leaf)
class MenuItem extends MenuComponent {
	constructor(name, price) {
		// TODO: Llamar super con name
		// TODO: Guardar price
	}

	getPrice() {
		// TODO: Retornar price
	}

	print(indent = '') {
		// TODO: Retornar string: `${indent}- ${name}: $${price}`
	}
}

// TODO: Implementa MenuCategory (composite)
class MenuCategory extends MenuComponent {
	constructor(name) {
		// TODO: Llamar super con name
		// TODO: Inicializar array de items
	}

	add(component) {
		// TODO: Agregar component al array
		// TODO: Retornar this (para chaining)
	}

	getPrice() {
		// TODO: Sumar precios de todos los items
		// TODO: Usar reduce
	}

	print(indent = '') {
		// TODO: Retornar string con categoría y todos sus items
		// Ejemplo:
		// ${indent}[Category Name]
		// ${indent}  - Item 1: $10
		// ${indent}  - Item 2: $15
	}
}

// Pruebas Ejercicio 10
console.log('\n=== Ejercicio 10: Composite - Menu System ===');
try {
	const menu = new MenuCategory('Restaurant Menu');

	const breakfast = new MenuCategory('Breakfast');
	breakfast.add(new MenuItem('Pancakes', 8));
	breakfast.add(new MenuItem('Omelette', 10));

	const lunch = new MenuCategory('Lunch');
	lunch.add(new MenuItem('Burger', 12));
	lunch.add(new MenuItem('Salad', 9));

	menu.add(breakfast);
	menu.add(lunch);

	console.assert(
		breakfast.getPrice() === 18,
		'❌ Breakfast total incorrecto',
	);
	console.assert(
		lunch.getPrice() === 21,
		'❌ Lunch total incorrecto',
	);
	console.assert(menu.getPrice() === 39, '❌ Menu total incorrecto');

	console.log('✅ Ejercicio 10 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 10:', error.message);
}

/**
 * Ejercicio 11: Module - Counter Module
 *
 * Implementa un módulo contador usando Revealing Module Pattern:
 * - Variable privada: count (inicial: 0)
 * - Métodos públicos: increment(), decrement(), getValue(), reset()
 */

// TODO: Implementa CounterModule usando IIFE
const CounterModule = (function () {
	// TODO: Variable privada count = 0
	// TODO: Función privada log(action) que registre la acción
	// TODO: Función pública increment() que incremente count y llame log
	// TODO: Función pública decrement() que decremente count y llame log
	// TODO: Función pública getValue() que retorne count
	// TODO: Función pública reset() que ponga count en 0
	// TODO: Revelar API pública
	// return { increment, decrement, getValue, reset };
})();

// Pruebas Ejercicio 11
console.log('\n=== Ejercicio 11: Module - Counter ===');
try {
	console.assert(
		CounterModule.getValue() === 0,
		'❌ Valor inicial debe ser 0',
	);

	CounterModule.increment();
	CounterModule.increment();
	console.assert(
		CounterModule.getValue() === 2,
		'❌ Después de 2 increments debe ser 2',
	);

	CounterModule.decrement();
	console.assert(
		CounterModule.getValue() === 1,
		'❌ Después de 1 decrement debe ser 1',
	);

	CounterModule.reset();
	console.assert(
		CounterModule.getValue() === 0,
		'❌ Reset debe volver a 0',
	);

	console.assert(
		typeof CounterModule.count === 'undefined',
		'❌ count debe ser privado',
	);

	console.log('✅ Ejercicio 11 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 11:', error.message);
}

// ============================================
// PATRONES DE COMPORTAMIENTO (12-20)
// ============================================

/**
 * Ejercicio 12: Observer - News Publisher
 *
 * Implementa un sistema de noticias con patrón Observer:
 * - NewsPublisher: puede publicar noticias y gestionar suscriptores
 * - Subscriber: recibe notificaciones cuando hay noticias nuevas
 */

// TODO: Implementa NewsPublisher
class NewsPublisher {
	constructor() {
		// TODO: Inicializar array de subscribers
		// TODO: Inicializar array de news
	}

	subscribe(subscriber) {
		// TODO: Agregar subscriber al array
	}

	unsubscribe(subscriber) {
		// TODO: Remover subscriber del array
	}

	publish(news) {
		// TODO: Agregar news al array
		// TODO: Notificar a todos los subscribers llamando su método update
	}

	getNewsCount() {
		// TODO: Retornar cantidad de noticias publicadas
	}
}

// TODO: Implementa Subscriber
class Subscriber {
	constructor(name) {
		// TODO: Guardar name
		// TODO: Inicializar array de receivedNews
	}

	update(news) {
		// TODO: Agregar news a receivedNews
	}

	getReceivedNews() {
		// TODO: Retornar receivedNews
	}
}

// Pruebas Ejercicio 12
console.log('\n=== Ejercicio 12: Observer - News Publisher ===');
try {
	const publisher = new NewsPublisher();
	const sub1 = new Subscriber('Alice');
	const sub2 = new Subscriber('Bob');

	publisher.subscribe(sub1);
	publisher.subscribe(sub2);

	publisher.publish('Breaking News: JavaScript is awesome!');
	console.assert(
		sub1.getReceivedNews().length === 1,
		'❌ Sub1 debe recibir 1 noticia',
	);
	console.assert(
		sub2.getReceivedNews().length === 1,
		'❌ Sub2 debe recibir 1 noticia',
	);

	publisher.unsubscribe(sub2);
	publisher.publish('Another news');
	console.assert(
		sub1.getReceivedNews().length === 2,
		'❌ Sub1 debe recibir 2 noticias',
	);
	console.assert(
		sub2.getReceivedNews().length === 1,
		'❌ Sub2 debe seguir con 1 noticia',
	);

	console.log('✅ Ejercicio 12 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 12:', error.message);
}

/**
 * Ejercicio 13: Strategy - Shipping Calculator
 *
 * Implementa diferentes estrategias de cálculo de envío:
 * - StandardShipping: $5 base
 * - ExpressShipping: $10 base + $2 por kg
 * - OvernightShipping: $20 base + $5 por kg
 * - ShippingCalculator: usa la estrategia seleccionada
 */

// TODO: Implementa clase base ShippingStrategy
class ShippingStrategy {
	calculate(weight) {
		throw new Error('Must implement calculate');
	}
}

// TODO: Implementa StandardShipping
class StandardShipping extends ShippingStrategy {
	calculate(weight) {
		// TODO: Retornar $5 siempre (no importa el peso)
	}
}

// TODO: Implementa ExpressShipping
class ExpressShipping extends ShippingStrategy {
	calculate(weight) {
		// TODO: Retornar $10 + ($2 * weight)
	}
}

// TODO: Implementa OvernightShipping
class OvernightShipping extends ShippingStrategy {
	calculate(weight) {
		// TODO: Retornar $20 + ($5 * weight)
	}
}

// TODO: Implementa ShippingCalculator
class ShippingCalculator {
	constructor(strategy) {
		// TODO: Guardar strategy
	}

	setStrategy(strategy) {
		// TODO: Cambiar strategy
	}

	calculateCost(weight) {
		// TODO: Delegar cálculo a la strategy
	}
}

// Pruebas Ejercicio 13
console.log('\n=== Ejercicio 13: Strategy - Shipping ===');
try {
	const calculator = new ShippingCalculator(new StandardShipping());
	console.assert(
		calculator.calculateCost(10) === 5,
		'❌ Standard debe ser $5',
	);

	calculator.setStrategy(new ExpressShipping());
	console.assert(
		calculator.calculateCost(3) === 16,
		'❌ Express: $10 + $2*3 = $16',
	);

	calculator.setStrategy(new OvernightShipping());
	console.assert(
		calculator.calculateCost(2) === 30,
		'❌ Overnight: $20 + $5*2 = $30',
	);

	console.log('✅ Ejercicio 13 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 13:', error.message);
}

/**
 * Ejercicio 14: Command - Text Editor Commands
 *
 * Implementa comandos de edición de texto con undo:
 * - TextDocument: contenido editable
 * - InsertTextCommand: inserta texto
 * - DeleteTextCommand: elimina últimos N caracteres
 * - CommandHistory: gestiona undo/redo
 */

// TODO: Implementa TextDocument
class TextDocument {
	constructor() {
		// TODO: Inicializar content = ''
	}

	insertText(text) {
		// TODO: Agregar text al final de content
	}

	deleteText(length) {
		// TODO: Eliminar últimos `length` caracteres
	}

	getContent() {
		// TODO: Retornar content
	}

	setContent(content) {
		// TODO: Establecer content
	}
}

// TODO: Implementa Command base
class Command {
	execute() {
		throw new Error('Must implement execute');
	}

	undo() {
		throw new Error('Must implement undo');
	}
}

// TODO: Implementa InsertTextCommand
class InsertTextCommand extends Command {
	constructor(document, text) {
		super();
		// TODO: Guardar document y text
	}

	execute() {
		// TODO: Llamar document.insertText(text)
	}

	undo() {
		// TODO: Llamar document.deleteText(text.length)
	}
}

// TODO: Implementa DeleteTextCommand
class DeleteTextCommand extends Command {
	constructor(document, length) {
		super();
		// TODO: Guardar document y length
		// TODO: Inicializar deletedText = ''
	}

	execute() {
		// TODO: Guardar texto que se va a eliminar en deletedText
		// TODO: Llamar document.deleteText(length)
	}

	undo() {
		// TODO: Restaurar deletedText con insertText
	}
}

// TODO: Implementa CommandHistory
class CommandHistory {
	constructor() {
		// TODO: Inicializar array history
	}

	execute(command) {
		// TODO: Ejecutar command
		// TODO: Agregar a history
	}

	undo() {
		// TODO: Si hay comandos en history, hacer undo del último
		// TODO: Remover de history
	}
}

// Pruebas Ejercicio 14
console.log('\n=== Ejercicio 14: Command - Text Editor ===');
try {
	const doc = new TextDocument();
	const history = new CommandHistory();

	history.execute(new InsertTextCommand(doc, 'Hello'));
	console.assert(
		doc.getContent() === 'Hello',
		'❌ Debe insertar Hello',
	);

	history.execute(new InsertTextCommand(doc, ' World'));
	console.assert(
		doc.getContent() === 'Hello World',
		'❌ Debe insertar World',
	);

	history.undo();
	console.assert(
		doc.getContent() === 'Hello',
		'❌ Undo debe eliminar World',
	);

	history.execute(new DeleteTextCommand(doc, 2));
	console.assert(
		doc.getContent() === 'Hel',
		'❌ Debe eliminar 2 chars',
	);

	history.undo();
	console.assert(
		doc.getContent() === 'Hello',
		'❌ Undo debe restaurar',
	);

	console.log('✅ Ejercicio 14 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 14:', error.message);
}

/**
 * Ejercicio 15: Iterator - Playlist Iterator
 *
 * Implementa un iterador para una playlist de canciones:
 * - Playlist: colección de canciones
 * - Debe ser iterable con for...of
 * - Implementar Symbol.iterator
 */

// TODO: Implementa Song
class Song {
	constructor(title, artist) {
		// TODO: Guardar title y artist
	}

	toString() {
		// TODO: Retornar "title - artist"
	}
}

// TODO: Implementa Playlist
class Playlist {
	constructor(name) {
		// TODO: Guardar name
		// TODO: Inicializar array songs
	}

	addSong(song) {
		// TODO: Agregar song al array
		// TODO: Retornar this (chaining)
	}

	// TODO: Implementar Symbol.iterator
	[Symbol.iterator]() {
		// TODO: Retornar objeto con método next()
		// next() debe retornar { value, done }
	}

	// TODO: Método reverseIterator usando generator
	*reverseIterator() {
		// TODO: Usar yield para iterar en orden inverso
	}
}

// Pruebas Ejercicio 15
console.log('\n=== Ejercicio 15: Iterator - Playlist ===');
try {
	const playlist = new Playlist('My Playlist');
	playlist
		.addSong(new Song('Song 1', 'Artist 1'))
		.addSong(new Song('Song 2', 'Artist 2'))
		.addSong(new Song('Song 3', 'Artist 3'));

	// Probar for...of
	const songs = [];
	for (const song of playlist) {
		songs.push(song.title);
	}
	console.assert(songs.length === 3, '❌ Debe iterar 3 canciones');
	console.assert(
		songs[0] === 'Song 1',
		'❌ Primer canción incorrecta',
	);

	// Probar reverse iterator
	const reverseSongs = [];
	for (const song of playlist.reverseIterator()) {
		reverseSongs.push(song.title);
	}
	console.assert(
		reverseSongs[0] === 'Song 3',
		'❌ Reverse debe empezar por Song 3',
	);

	console.log('✅ Ejercicio 15 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 15:', error.message);
}

/**
 * Ejercicio 16: Mediator - Chat Room
 *
 * Implementa un chat room con patrón Mediator:
 * - ChatRoom: mediador que gestiona mensajes entre usuarios
 * - User: envía y recibe mensajes a través del mediador
 */

// TODO: Implementa ChatRoom (Mediator)
class ChatRoom {
	constructor() {
		// TODO: Inicializar Map de users (username -> user)
	}

	register(user) {
		// TODO: Agregar user al Map
		// TODO: Establecer this como mediator del user
	}

	send(from, to, message) {
		// TODO: Si 'to' es null, broadcast a todos (excepto from)
		// TODO: Si 'to' existe, enviar solo a ese usuario
		// TODO: Llamar receive(from, message) del/los destinatario/s
	}
}

// TODO: Implementa User (Colleague)
class User {
	constructor(name) {
		// TODO: Guardar name
		// TODO: Inicializar mediator = null
		// TODO: Inicializar array receivedMessages
	}

	setMediator(mediator) {
		// TODO: Establecer mediator
	}

	send(message, to = null) {
		// TODO: Llamar mediator.send(this.name, to, message)
	}

	receive(from, message) {
		// TODO: Agregar { from, message } a receivedMessages
	}

	getMessages() {
		// TODO: Retornar receivedMessages
	}
}

// Pruebas Ejercicio 16
console.log('\n=== Ejercicio 16: Mediator - Chat Room ===');
try {
	const chatRoom = new ChatRoom();
	const alice = new User('Alice');
	const bob = new User('Bob');
	const charlie = new User('Charlie');

	chatRoom.register(alice);
	chatRoom.register(bob);
	chatRoom.register(charlie);

	alice.send('Hello everyone!'); // Broadcast
	console.assert(
		bob.getMessages().length === 1,
		'❌ Bob debe recibir 1 mensaje',
	);
	console.assert(
		charlie.getMessages().length === 1,
		'❌ Charlie debe recibir 1 mensaje',
	);

	bob.send('Hi Alice!', 'Alice'); // Mensaje privado
	console.assert(
		alice.getMessages().length === 1,
		'❌ Alice debe recibir mensaje de Bob',
	);
	console.assert(
		charlie.getMessages().length === 1,
		'❌ Charlie no debe recibir mensaje privado',
	);

	console.log('✅ Ejercicio 16 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 16:', error.message);
}

/**
 * Ejercicio 17: Combinación - E-commerce Cart
 *
 * Combina múltiples patrones:
 * - Singleton: CartManager (una instancia global)
 * - Observer: Notificar cuando cambia el carrito
 * - Strategy: Diferentes estrategias de descuento
 *
 * Implementa un carrito de compras que:
 * - Sea singleton
 * - Notifique a observers cuando se agregan/eliminan items
 * - Aplique diferentes estrategias de descuento
 */

// TODO: Implementa DiscountStrategy
class DiscountStrategy {
	calculate(total) {
		throw new Error('Must implement calculate');
	}
}

class NoDiscount extends DiscountStrategy {
	calculate(total) {
		return total;
	}
}

class PercentageDiscount extends DiscountStrategy {
	constructor(percentage) {
		super();
		this.percentage = percentage;
	}

	calculate(total) {
		return total * (1 - this.percentage / 100);
	}
}

class FixedDiscount extends DiscountStrategy {
	constructor(amount) {
		super();
		this.amount = amount;
	}

	calculate(total) {
		return Math.max(0, total - this.amount);
	}
}

// TODO: Implementa CartManager (Singleton + Observer)
class CartManager {
	constructor() {
		// TODO: Implementar Singleton
		// TODO: Inicializar items = []
		// TODO: Inicializar observers = []
		// TODO: Inicializar discountStrategy = new NoDiscount()
	}

	subscribe(observer) {
		// TODO: Agregar observer
	}

	notify(event, data) {
		// TODO: Notificar a todos los observers
	}

	addItem(item) {
		// TODO: Agregar item
		// TODO: Notificar con evento 'itemAdded'
	}

	removeItem(itemName) {
		// TODO: Eliminar item por nombre
		// TODO: Notificar con evento 'itemRemoved'
	}

	setDiscountStrategy(strategy) {
		// TODO: Establecer strategy
	}

	getTotal() {
		// TODO: Sumar precios de todos los items
		// TODO: Aplicar discountStrategy
	}

	getItems() {
		// TODO: Retornar copia de items
	}
}

// Pruebas Ejercicio 17
console.log('\n=== Ejercicio 17: Combinación - E-commerce Cart ===');
try {
	const cart1 = new CartManager();
	const cart2 = new CartManager();
	console.assert(cart1 === cart2, '❌ Debe ser Singleton');

	let notifications = 0;
	const observer = {
		update: (event, data) => {
			notifications++;
		},
	};

	cart1.subscribe(observer);
	cart1.addItem({ name: 'Laptop', price: 1000 });
	cart1.addItem({ name: 'Mouse', price: 50 });
	console.assert(notifications === 2, '❌ Debe notificar 2 veces');

	console.assert(
		cart1.getTotal() === 1050,
		'❌ Total sin descuento debe ser 1050',
	);

	cart1.setDiscountStrategy(new PercentageDiscount(10));
	console.assert(
		cart1.getTotal() === 945,
		'❌ Total con 10% descuento debe ser 945',
	);

	cart1.setDiscountStrategy(new FixedDiscount(50));
	console.assert(
		cart1.getTotal() === 1000,
		'❌ Total con $50 descuento debe ser 1000',
	);

	console.log('✅ Ejercicio 17 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 17:', error.message);
}

/**
 * Ejercicio 18: Proxy + Decorator - API Client
 *
 * Combina Proxy (caching) y Decorator (logging):
 * - APIClient: cliente real de API
 * - CachingProxy: cachea respuestas
 * - LoggingDecorator: registra llamadas
 */

// TODO: Implementa APIClient
class APIClient {
	fetch(endpoint) {
		// TODO: Simular llamada API
		// Retornar objeto: { endpoint, data: 'Data from ' + endpoint, timestamp: Date.now() }
	}
}

// TODO: Implementa CachingProxy
class CachingProxy {
	constructor(apiClient) {
		// TODO: Guardar apiClient
		// TODO: Inicializar cache = new Map()
	}

	fetch(endpoint) {
		// TODO: Si está en cache, retornar de cache
		// TODO: Si no, llamar apiClient.fetch y guardar en cache
	}

	clearCache() {
		// TODO: Limpiar cache
	}
}

// TODO: Implementa LoggingDecorator
class LoggingDecorator {
	constructor(client) {
		// TODO: Guardar client
		// TODO: Inicializar logs = []
	}

	fetch(endpoint) {
		// TODO: Registrar en logs: { endpoint, timestamp }
		// TODO: Llamar client.fetch y retornar resultado
	}

	getLogs() {
		// TODO: Retornar logs
	}
}

// Pruebas Ejercicio 18
console.log('\n=== Ejercicio 18: Proxy + Decorator - API Client ===');
try {
	const apiClient = new APIClient();
	const cachingProxy = new CachingProxy(apiClient);
	const loggedClient = new LoggingDecorator(cachingProxy);

	const result1 = loggedClient.fetch('/users');
	const result2 = loggedClient.fetch('/users'); // Desde cache

	console.assert(
		result1.endpoint === '/users',
		'❌ Debe retornar endpoint correcto',
	);
	console.assert(
		loggedClient.getLogs().length === 2,
		'❌ Debe registrar 2 llamadas',
	);

	console.log('✅ Ejercicio 18 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 18:', error.message);
}

/**
 * Ejercicio 19: Builder + Strategy - Query Builder
 *
 * Combina Builder (construcción fluida) y Strategy (diferentes DBs):
 * - QueryBuilder: construye queries
 * - SQLStrategy: genera SQL
 * - MongoDBStrategy: genera MongoDB query
 */

// TODO: Implementa QueryStrategy
class QueryStrategy {
	build(query) {
		throw new Error('Must implement build');
	}
}

class SQLStrategy extends QueryStrategy {
	build(query) {
		// TODO: Construir query SQL desde objeto query
		// Ejemplo: SELECT fields FROM table WHERE conditions
		// query tiene: { fields, table, where }
	}
}

class MongoDBStrategy extends QueryStrategy {
	build(query) {
		// TODO: Construir query MongoDB
		// Ejemplo: db.table.find({ conditions })
	}
}

// TODO: Implementa QueryBuilder
class QueryBuilder {
	constructor(strategy) {
		// TODO: Guardar strategy
		// TODO: Inicializar query = { fields: [], table: null, where: {} }
	}

	select(...fields) {
		// TODO: Establecer fields
		// TODO: Retornar this
	}

	from(table) {
		// TODO: Establecer table
		// TODO: Retornar this
	}

	where(conditions) {
		// TODO: Establecer where
		// TODO: Retornar this
	}

	build() {
		// TODO: Llamar strategy.build(this.query)
	}
}

// Pruebas Ejercicio 19
console.log(
	'\n=== Ejercicio 19: Builder + Strategy - Query Builder ===',
);
try {
	const sqlBuilder = new QueryBuilder(new SQLStrategy());
	const sqlQuery = sqlBuilder
		.select('id', 'name')
		.from('users')
		.where({ age: 25 })
		.build();

	console.assert(
		sqlQuery.includes('SELECT'),
		'❌ SQL debe incluir SELECT',
	);
	console.assert(
		sqlQuery.includes('users'),
		'❌ SQL debe incluir tabla users',
	);

	const mongoBuilder = new QueryBuilder(new MongoDBStrategy());
	const mongoQuery = mongoBuilder
		.select('id', 'name')
		.from('users')
		.where({ age: 25 })
		.build();

	console.assert(
		mongoQuery.includes('find'),
		'❌ MongoDB debe incluir find',
	);

	console.log('✅ Ejercicio 19 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 19:', error.message);
}

/**
 * Ejercicio 20: Factory + Observer + Command - Task Manager
 *
 * Sistema completo de gestión de tareas que combine:
 * - Factory: Crear diferentes tipos de tareas
 * - Observer: Notificar cambios en tareas
 * - Command: Ejecutar y deshacer acciones en tareas
 *
 * Implementa:
 * - TaskFactory: crea tasks de diferentes tipos (todo, bug, feature)
 * - TaskManager: gestiona tasks y notifica observers
 * - TaskCommand: comandos para crear/completar/eliminar tasks con undo
 */

// TODO: Implementa Task base
class Task {
	constructor(type, title) {
		this.id = Date.now() + Math.random();
		this.type = type;
		this.title = title;
		this.completed = false;
	}

	complete() {
		this.completed = true;
	}

	uncomplete() {
		this.completed = false;
	}
}

// TODO: Implementa tipos específicos de Task
class TodoTask extends Task {
	constructor(title) {
		super('todo', title);
		this.priority = 'normal';
	}
}

class BugTask extends Task {
	constructor(title) {
		super('bug', title);
		this.severity = 'medium';
	}
}

class FeatureTask extends Task {
	constructor(title) {
		super('feature', title);
		this.complexity = 'medium';
	}
}

// TODO: Implementa TaskFactory
class TaskFactory {
	static createTask(type, title) {
		// TODO: Retornar instancia correcta según type
	}
}

// TODO: Implementa TaskManager (Observer pattern)
class TaskManager {
	constructor() {
		// TODO: Inicializar tasks = []
		// TODO: Inicializar observers = []
	}

	subscribe(observer) {
		// TODO: Agregar observer
	}

	notify(event, data) {
		// TODO: Notificar observers
	}

	addTask(task) {
		// TODO: Agregar task
		// TODO: Notificar 'taskAdded'
	}

	removeTask(taskId) {
		// TODO: Eliminar task
		// TODO: Notificar 'taskRemoved'
	}

	completeTask(taskId) {
		// TODO: Marcar task como completed
		// TODO: Notificar 'taskCompleted'
	}

	getTasks() {
		// TODO: Retornar copia de tasks
	}

	getTaskById(taskId) {
		// TODO: Buscar y retornar task
	}
}

// TODO: Implementa TaskCommand (Command pattern)
class TaskCommand {
	execute() {
		throw new Error('Must implement execute');
	}

	undo() {
		throw new Error('Must implement undo');
	}
}

class CreateTaskCommand extends TaskCommand {
	constructor(manager, type, title) {
		super();
		this.manager = manager;
		this.type = type;
		this.title = title;
		this.createdTask = null;
	}

	execute() {
		// TODO: Crear task con factory
		// TODO: Agregar a manager
		// TODO: Guardar en createdTask
	}

	undo() {
		// TODO: Remover task del manager
	}
}

class CompleteTaskCommand extends TaskCommand {
	constructor(manager, taskId) {
		super();
		this.manager = manager;
		this.taskId = taskId;
	}

	execute() {
		// TODO: Completar task en manager
	}

	undo() {
		// TODO: Desmarcar task como completed
	}
}

// TODO: Implementa CommandHistory
class TaskCommandHistory {
	constructor() {
		// TODO: Inicializar history = []
	}

	execute(command) {
		// TODO: Ejecutar command
		// TODO: Agregar a history
	}

	undo() {
		// TODO: Deshacer último comando
		// TODO: Remover de history
	}
}

// Pruebas Ejercicio 20
console.log('\n=== Ejercicio 20: Factory + Observer + Command ===');
try {
	const manager = new TaskManager();
	const history = new TaskCommandHistory();

	let eventCount = 0;
	const observer = {
		update: (event, data) => {
			eventCount++;
		},
	};
	manager.subscribe(observer);

	// Crear task con Factory y Command
	const createCmd = new CreateTaskCommand(
		manager,
		'todo',
		'Learn patterns',
	);
	history.execute(createCmd);

	console.assert(
		manager.getTasks().length === 1,
		'❌ Debe haber 1 task',
	);
	console.assert(eventCount === 1, '❌ Debe notificar 1 evento');

	// Completar task
	const task = manager.getTasks()[0];
	const completeCmd = new CompleteTaskCommand(manager, task.id);
	history.execute(completeCmd);

	console.assert(
		task.completed === true,
		'❌ Task debe estar completed',
	);
	console.assert(eventCount === 2, '❌ Debe notificar 2 eventos');

	// Undo complete
	history.undo();
	console.assert(
		task.completed === false,
		'❌ Undo debe desmarcar completed',
	);

	// Undo create
	history.undo();
	console.assert(
		manager.getTasks().length === 0,
		'❌ Undo debe eliminar task',
	);

	console.log('✅ Ejercicio 20 completado correctamente');
} catch (error) {
	console.error('❌ Error en Ejercicio 20:', error.message);
}

// ============================================
// RESUMEN FINAL
// ============================================

console.log('\n'.repeat(2));
console.log('='.repeat(50));
console.log('🎉 TODOS LOS EJERCICIOS COMPLETADOS');
console.log('='.repeat(50));
console.log('\n📚 Has practicado:');
console.log('  ✅ 5 Patrones Creacionales');
console.log('  ✅ 6 Patrones Estructurales');
console.log('  ✅ 9 Patrones de Comportamiento');
console.log('  ✅ Combinaciones de patrones');
console.log('\n🚀 ¡Excelente trabajo!');
console.log('='.repeat(50));
