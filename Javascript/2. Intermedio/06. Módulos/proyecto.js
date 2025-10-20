/*
 * =====================================================
 * PROYECTO: Sistema Modular de E-Commerce
 * =====================================================
 *
 * Este proyecto implementa una aplicación de e-commerce completamente modular
 * usando patrones de módulos, lazy loading, y arquitectura escalable.
 *
 * ESTRUCTURA DEL PROYECTO:
 *
 * src/
 * ├── core/              # Núcleo del sistema
 * │   ├── App.js         # Aplicación principal
 * │   ├── Router.js      # Sistema de rutas
 * │   └── EventBus.js    # Sistema de eventos
 * │
 * ├── services/          # Servicios
 * │   ├── API.js         # Cliente HTTP
 * │   ├── Auth.js        # Autenticación
 * │   └── Storage.js     # LocalStorage wrapper
 * │
 * ├── modules/           # Módulos de la app
 * │   ├── products/      # Gestión de productos
 * │   ├── cart/          # Carrito de compras
 * │   └── user/          # Perfil de usuario
 * │
 * ├── utils/             # Utilidades
 * │   ├── validation.js
 * │   ├── formatting.js
 * │   └── index.js       # Barrel export
 * │
 * └── config/            # Configuración
 *     └── config.js
 *
 * CARACTERÍSTICAS A IMPLEMENTAR:
 * 1. Sistema de módulos con lazy loading
 * 2. Dependency injection
 * 3. Plugin system
 * 4. Event-driven architecture
 * 5. Service layer
 * 6. Module registry
 * 7. Router con code splitting
 * 8. State management simple
 *
 * INSTRUCCIONES:
 * 1. Implementa todos los TODOs
 * 2. Respeta la arquitectura modular
 * 3. Usa ES modules (import/export)
 * 4. Sigue los patrones sugeridos
 */

// =====================================================
// CORE: EventBus (Sistema de eventos global)
// =====================================================

/**
 * TODO 1: Implementar EventBus
 *
 * El EventBus permite comunicación desacoplada entre módulos.
 *
 * Debe:
 * - on(event, callback) - Suscribirse a evento
 * - off(event, callback) - Desuscribirse
 * - emit(event, data) - Emitir evento
 * - once(event, callback) - Suscribirse una vez
 *
 * Pista:
 * class EventBus {
 *   constructor() {
 *     this.events = {};
 *   }
 *
 *   on(event, callback) {
 *     if (!this.events[event]) this.events[event] = [];
 *     this.events[event].push(callback);
 *     return () => this.off(event, callback);
 *   }
 * }
 */

export class EventBus {
	constructor() {
		// TODO: Implementar
	}

	on(event, callback) {
		// TODO: Implementar
	}

	off(event, callback) {
		// TODO: Implementar
	}

	emit(event, data) {
		// TODO: Implementar
	}

	once(event, callback) {
		// TODO: Implementar usando wrapper
	}
}

// Singleton
export const eventBus = new EventBus();

// =====================================================
// CORE: Router (Sistema de rutas con lazy loading)
// =====================================================

/**
 * TODO 2: Implementar Router con lazy loading
 *
 * Debe:
 * - Registrar rutas con componentes
 * - navigate(path) para cambiar de ruta
 * - Lazy loading de componentes (dynamic import)
 * - History API (pushState)
 * - Emitir evento 'route:change'
 *
 * Pista:
 * routes = {
 *   '/': () => import('./pages/Home.js'),
 *   '/products': () => import('./pages/Products.js')
 * }
 */

export class Router {
	constructor(eventBus) {
		this.eventBus = eventBus;
		this.routes = new Map();
		this.currentRoute = null;
		this.moduleCache = new Map();
	}

	/**
	 * TODO 3: Implementar register (registrar ruta)
	 *
	 * Debe guardar la ruta y su factory (función que retorna dynamic import)
	 */
	register(path, componentFactory) {
		// TODO: Implementar
	}

	/**
	 * TODO 4: Implementar navigate (navegar a ruta)
	 *
	 * Debe:
	 * - Verificar si ruta existe
	 * - Ejecutar componentFactory para cargar módulo
	 * - Cachear módulo cargado
	 * - Actualizar URL con pushState
	 * - Emitir evento 'route:change'
	 */
	async navigate(path) {
		// TODO: Implementar
	}

	/**
	 * TODO 5: Implementar init (inicializar router)
	 *
	 * Debe:
	 * - Escuchar eventos popstate (botón back)
	 * - Navegar a ruta actual al inicio
	 */
	init() {
		// TODO: Implementar
	}

	getCurrentRoute() {
		return this.currentRoute;
	}
}

// =====================================================
// CORE: DI Container (Dependency Injection)
// =====================================================

/**
 * TODO 6: Implementar DIContainer
 *
 * Container para gestionar dependencias de forma centralizada.
 *
 * Debe:
 * - register(name, factory) - Registrar servicio
 * - resolve(name) - Resolver servicio (singleton)
 * - has(name) - Verificar si existe
 *
 * Pista:
 * El factory puede recibir el container para resolver dependencias:
 * container.register('api', (c) => new API(c.resolve('config')))
 */

export class DIContainer {
	constructor() {
		this.services = new Map();
		this.instances = new Map();
	}

	register(name, factory) {
		// TODO: Implementar
	}

	resolve(name) {
		// TODO: Implementar patrón singleton
		// Si ya existe instancia, retornarla
		// Si no, crear nueva ejecutando factory
	}

	has(name) {
		// TODO: Implementar
	}
}

// =====================================================
// CONFIG: Configuración global
// =====================================================

/**
 * TODO 7: Crear objeto de configuración
 *
 * Debe incluir:
 * - API base URL
 * - Timeouts
 * - Features flags
 * - etc.
 */

export const config = {
	api: {
		baseURL: '', // TODO: Agregar URL
		timeout: 5000,
	},
	features: {
		darkMode: true,
		analytics: false,
	},
	pagination: {
		pageSize: 10,
	},
};

// =====================================================
// SERVICES: Storage (Wrapper de localStorage)
// =====================================================

/**
 * TODO 8: Implementar StorageService
 *
 * Debe:
 * - get(key, defaultValue)
 * - set(key, value)
 * - remove(key)
 * - clear()
 * - Serializar/deserializar JSON automáticamente
 * - Manejo de errores (localStorage puede fallar)
 */

export class StorageService {
	constructor(prefix = 'app_') {
		this.prefix = prefix;
	}

	get(key, defaultValue = null) {
		// TODO: Implementar
		// 1. Obtener item de localStorage
		// 2. Parsear JSON
		// 3. Retornar valor o defaultValue si falla
	}

	set(key, value) {
		// TODO: Implementar
		// 1. Stringify JSON
		// 2. Guardar en localStorage
		// 3. Manejar errores
	}

	remove(key) {
		// TODO: Implementar
	}

	clear() {
		// TODO: Limpiar todo con el prefix
	}

	has(key) {
		// TODO: Implementar
	}
}

// =====================================================
// SERVICES: API Client
// =====================================================

/**
 * TODO 9: Implementar APIClient
 *
 * Cliente HTTP completo con:
 * - Métodos GET, POST, PUT, DELETE
 * - Interceptors
 * - Cache
 * - Error handling
 * - Timeout
 */

export class APIClient {
	constructor(config, storage) {
		this.baseURL = config.api.baseURL;
		this.timeout = config.api.timeout;
		this.storage = storage;
		this.cache = new Map();
		this.requestInterceptors = [];
		this.responseInterceptors = [];
	}

	/**
	 * TODO 10: Implementar GET con cache
	 */
	async get(endpoint, options = {}) {
		// TODO: Implementar
		// 1. Verificar cache
		// 2. Hacer request si no hay cache
		// 3. Guardar en cache
		// 4. Aplicar interceptors
	}

	/**
	 * TODO 11: Implementar POST
	 */
	async post(endpoint, data, options = {}) {
		// TODO: Implementar
	}

	/**
	 * TODO 12: Implementar PUT
	 */
	async put(endpoint, data, options = {}) {
		// TODO: Implementar
	}

	/**
	 * TODO 13: Implementar DELETE
	 */
	async delete(endpoint, options = {}) {
		// TODO: Implementar
	}

	/**
	 * TODO 14: Implementar request genérico
	 */
	async request(endpoint, options = {}) {
		// TODO: Implementar
		// 1. Construir URL
		// 2. Aplicar request interceptors
		// 3. Hacer fetch con timeout
		// 4. Aplicar response interceptors
		// 5. Parsear respuesta
	}

	addRequestInterceptor(fn) {
		this.requestInterceptors.push(fn);
	}

	addResponseInterceptor(fn) {
		this.responseInterceptors.push(fn);
	}

	clearCache() {
		this.cache.clear();
	}
}

// =====================================================
// SERVICES: Auth
// =====================================================

/**
 * TODO 15: Implementar AuthService
 *
 * Debe:
 * - login(credentials)
 * - logout()
 * - isAuthenticated()
 * - getUser()
 * - Guardar token en storage
 * - Emitir eventos 'auth:login', 'auth:logout'
 */

export class AuthService {
	constructor(api, storage, eventBus) {
		this.api = api;
		this.storage = storage;
		this.eventBus = eventBus;
		this.currentUser = null;
	}

	async login(email, password) {
		// TODO: Implementar
		// 1. Hacer POST a /auth/login
		// 2. Guardar token en storage
		// 3. Guardar usuario en this.currentUser
		// 4. Emitir evento 'auth:login'
	}

	logout() {
		// TODO: Implementar
		// 1. Limpiar token de storage
		// 2. Limpiar currentUser
		// 3. Emitir evento 'auth:logout'
	}

	isAuthenticated() {
		// TODO: Verificar si hay token válido
	}

	getUser() {
		return this.currentUser;
	}

	getToken() {
		return this.storage.get('auth_token');
	}
}

// =====================================================
// MODULES: Products Module
// =====================================================

/**
 * TODO 16: Implementar ProductsModule
 *
 * Módulo para gestión de productos.
 *
 * Debe:
 * - fetchProducts()
 * - fetchProduct(id)
 * - searchProducts(query)
 * - filterByCategory(category)
 */

export class ProductsModule {
	constructor(api, eventBus) {
		this.api = api;
		this.eventBus = eventBus;
		this.products = [];
		this.currentProduct = null;
	}

	async fetchProducts(page = 1, limit = 10) {
		// TODO: Implementar
		// 1. GET /products?page=x&limit=y
		// 2. Guardar en this.products
		// 3. Emitir evento 'products:loaded'
	}

	async fetchProduct(id) {
		// TODO: Implementar
		// GET /products/:id
	}

	async searchProducts(query) {
		// TODO: Implementar
		// GET /products/search?q=query
	}

	filterByCategory(category) {
		// TODO: Filtrar this.products por categoría
	}

	getProducts() {
		return this.products;
	}
}

// =====================================================
// MODULES: Cart Module
// =====================================================

/**
 * TODO 17: Implementar CartModule
 *
 * Carrito de compras con persistencia.
 *
 * Debe:
 * - addItem(product, quantity)
 * - removeItem(productId)
 * - updateQuantity(productId, quantity)
 * - clear()
 * - getTotal()
 * - Persistir en storage
 * - Emitir eventos 'cart:updated'
 */

export class CartModule {
	constructor(storage, eventBus) {
		this.storage = storage;
		this.eventBus = eventBus;
		this.items = this.loadFromStorage();
	}

	addItem(product, quantity = 1) {
		// TODO: Implementar
		// 1. Verificar si producto ya está en carrito
		// 2. Si está, incrementar quantity
		// 3. Si no, agregar nuevo item
		// 4. Guardar en storage
		// 5. Emitir evento 'cart:updated'
	}

	removeItem(productId) {
		// TODO: Implementar
	}

	updateQuantity(productId, quantity) {
		// TODO: Implementar
	}

	clear() {
		// TODO: Implementar
	}

	getTotal() {
		// TODO: Calcular total sumando precio * quantity de cada item
	}

	getItemCount() {
		// TODO: Contar total de items
	}

	getItems() {
		return this.items;
	}

	loadFromStorage() {
		return this.storage.get('cart', []);
	}

	saveToStorage() {
		this.storage.set('cart', this.items);
	}
}

// =====================================================
// MODULES: User Module
// =====================================================

/**
 * TODO 18: Implementar UserModule
 *
 * Gestión de perfil de usuario.
 *
 * Debe:
 * - fetchProfile()
 * - updateProfile(data)
 * - fetchOrders()
 */

export class UserModule {
	constructor(api, auth, eventBus) {
		this.api = api;
		this.auth = auth;
		this.eventBus = eventBus;
		this.profile = null;
		this.orders = [];
	}

	async fetchProfile() {
		// TODO: Implementar
		// GET /user/profile
	}

	async updateProfile(data) {
		// TODO: Implementar
		// PUT /user/profile
	}

	async fetchOrders() {
		// TODO: Implementar
		// GET /user/orders
	}

	getProfile() {
		return this.profile;
	}

	getOrders() {
		return this.orders;
	}
}

// =====================================================
// UTILS: Validation
// =====================================================

/**
 * TODO 19: Implementar funciones de validación
 */

export const validation = {
	isEmail(email) {
		// TODO: Implementar regex
	},

	isPhone(phone) {
		// TODO: Implementar
	},

	isRequired(value) {
		// TODO: Verificar que no esté vacío
	},

	minLength(value, length) {
		// TODO: Verificar longitud mínima
	},

	maxLength(value, length) {
		// TODO: Verificar longitud máxima
	},

	isNumber(value) {
		// TODO: Verificar que sea número
	},

	inRange(value, min, max) {
		// TODO: Verificar rango
	},
};

// =====================================================
// UTILS: Formatting
// =====================================================

/**
 * TODO 20: Implementar funciones de formato
 */

export const formatting = {
	currency(value, currency = 'USD') {
		// TODO: Formatear como moneda
		// Ejemplo: 1234.56 -> "$1,234.56"
	},

	date(date, format = 'YYYY-MM-DD') {
		// TODO: Formatear fecha
	},

	truncate(text, maxLength, ellipsis = '...') {
		// TODO: Truncar texto
	},

	capitalize(text) {
		// TODO: Capitalizar primera letra
	},

	slug(text) {
		// TODO: Convertir a slug
		// "Hello World!" -> "hello-world"
	},
};

// =====================================================
// UTILS: Barrel Export
// =====================================================

export const utils = {
	validation,
	formatting,
};

// =====================================================
// CORE: Plugin System
// =====================================================

/**
 * TODO 21: Implementar sistema de plugins
 *
 * Permite extender la aplicación con plugins.
 *
 * Plugin example:
 * {
 *   name: 'analytics',
 *   install(app) {
 *     app.analytics = new Analytics();
 *   }
 * }
 */

export class PluginSystem {
	constructor(app) {
		this.app = app;
		this.plugins = new Map();
	}

	use(plugin) {
		// TODO: Implementar
		// 1. Validar que plugin tenga método install
		// 2. Ejecutar plugin.install(this.app)
		// 3. Guardar plugin en Map
		// 4. Retornar this para chaining
	}

	has(pluginName) {
		// TODO: Implementar
	}

	getPlugin(pluginName) {
		// TODO: Implementar
	}
}

// =====================================================
// CORE: App Principal
// =====================================================

/**
 * TODO 22: Implementar clase App principal
 *
 * Orquesta toda la aplicación.
 *
 * Debe:
 * - Inicializar todos los servicios
 * - Configurar DI container
 * - Inicializar router
 * - Inicializar módulos
 * - Soporte para plugins
 */

export class App {
	constructor(config) {
		this.config = config;
		this.container = new DIContainer();
		this.eventBus = eventBus;
		this.pluginSystem = new PluginSystem(this);
		this.modules = new Map();
		this.isInitialized = false;
	}

	/**
	 * TODO 23: Implementar registerServices
	 *
	 * Registra todos los servicios en el DI container.
	 */
	registerServices() {
		// TODO: Implementar
		// Ejemplo:
		// this.container.register('storage', () => new StorageService());
		// this.container.register('api', (c) => new APIClient(
		//   this.config,
		//   c.resolve('storage')
		// ));
		// this.container.register('auth', (c) => new AuthService(
		//   c.resolve('api'),
		//   c.resolve('storage'),
		//   this.eventBus
		// ));
	}

	/**
	 * TODO 24: Implementar registerModules
	 *
	 * Registra todos los módulos de la aplicación.
	 */
	registerModules() {
		// TODO: Implementar
		// this.modules.set('products', new ProductsModule(...));
		// this.modules.set('cart', new CartModule(...));
		// this.modules.set('user', new UserModule(...));
	}

	/**
	 * TODO 25: Implementar setupRouter
	 *
	 * Configura rutas de la aplicación.
	 */
	setupRouter() {
		// TODO: Implementar
		// const router = new Router(this.eventBus);
		// router.register('/', () => import('./pages/Home.js'));
		// router.register('/products', () => import('./pages/Products.js'));
		// router.register('/cart', () => import('./pages/Cart.js'));
		// router.init();
		// this.router = router;
	}

	/**
	 * TODO 26: Implementar init
	 *
	 * Inicializa toda la aplicación.
	 */
	async init() {
		// TODO: Implementar
		// 1. Registrar servicios
		// 2. Registrar módulos
		// 3. Configurar router
		// 4. Emitir evento 'app:ready'
		// 5. Marcar isInitialized = true
	}

	/**
	 * Usar plugin
	 */
	use(plugin) {
		return this.pluginSystem.use(plugin);
	}

	/**
	 * Obtener módulo
	 */
	getModule(name) {
		return this.modules.get(name);
	}

	/**
	 * Obtener servicio
	 */
	getService(name) {
		return this.container.resolve(name);
	}
}

// =====================================================
// PLUGINS: Ejemplos de plugins
// =====================================================

/**
 * TODO 27: Implementar Analytics Plugin
 */

export const AnalyticsPlugin = {
	name: 'analytics',
	install(app) {
		// TODO: Implementar
		// 1. Crear instancia de analytics
		// 2. Agregar a app.analytics
		// 3. Escuchar eventos y trackear
		// Ejemplo:
		// app.eventBus.on('route:change', (route) => {
		//   app.analytics.pageView(route);
		// });
	},
};

/**
 * TODO 28: Implementar Logger Plugin
 */

export const LoggerPlugin = {
	name: 'logger',
	install(app) {
		// TODO: Implementar
		// Agregar sistema de logging a la app
	},
};

// =====================================================
// INICIALIZACIÓN
// =====================================================

/**
 * TODO 29: Crear instancia de la aplicación e inicializar
 */

// Crear app
export const app = new App(config);

// Usar plugins
// app.use(LoggerPlugin);
// app.use(AnalyticsPlugin);

// Inicializar
// (async () => {
//   await app.init();
//   console.log('App initialized!');
// })();

// =====================================================
// TESTING
// =====================================================

console.log('='.repeat(60));
console.log('PROYECTO: SISTEMA MODULAR DE E-COMMERCE');
console.log('='.repeat(60));

/**
 * TODO 30: Implementar pruebas básicas
 *
 * Descomentar y verificar que todo funcione:
 */

/*
async function testApp() {
	console.log('\n--- Test 1: Servicios ---');
	const storage = app.getService('storage');
	storage.set('test', { value: 123 });
	console.log('Storage test:', storage.get('test'));

	console.log('\n--- Test 2: Auth ---');
	const auth = app.getService('auth');
	await auth.login('test@example.com', 'password');
	console.log('Authenticated:', auth.isAuthenticated());

	console.log('\n--- Test 3: Products ---');
	const products = app.getModule('products');
	await products.fetchProducts();
	console.log('Products:', products.getProducts().length);

	console.log('\n--- Test 4: Cart ---');
	const cart = app.getModule('cart');
	cart.addItem({ id: 1, name: 'Product 1', price: 29.99 }, 2);
	console.log('Cart total:', cart.getTotal());
	console.log('Cart items:', cart.getItemCount());

	console.log('\n--- Test 5: Router ---');
	await app.router.navigate('/products');
	console.log('Current route:', app.router.getCurrentRoute());

	console.log('\n--- Test 6: Events ---');
	app.eventBus.on('test:event', (data) => {
		console.log('Event received:', data);
	});
	app.eventBus.emit('test:event', { message: 'Hello!' });
}

testApp().catch(console.error);
*/

console.log('\n' + '='.repeat(60));
console.log('INSTRUCCIONES:');
console.log('1. Implementa todos los TODOs (30 en total)');
console.log('2. Sigue la arquitectura modular propuesta');
console.log('3. Prueba cada módulo individualmente');
console.log('4. Descomenta las pruebas al final');
console.log('5. Extiende con tus propios módulos y plugins');
console.log('='.repeat(60));

/*
 * 🎯 EXTENSIONES SUGERIDAS:
 *
 * 1. Agregar módulo de Wishlist
 * 2. Implementar sistema de Reviews
 * 3. Agregar filtros avanzados de productos
 * 4. Implementar sistema de notificaciones
 * 5. Agregar soporte para múltiples idiomas (i18n)
 * 6. Implementar búsqueda con debounce
 * 7. Agregar sistema de caché avanzado
 * 8. Implementar optimistic UI updates
 * 9. Agregar soporte offline (Service Workers)
 * 10. Implementar analytics detallados
 */
