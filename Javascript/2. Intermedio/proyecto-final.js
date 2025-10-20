/*
 * ═══════════════════════════════════════════════════════════════════════════
 * PROYECTO FINAL - NIVEL 2: INTERMEDIO
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 📋 SISTEMA DE GESTIÓN DE PROYECTOS Y TAREAS (PROJECT MANAGEMENT SYSTEM)
 *
 * Este proyecto integra TODOS los conceptos del Nivel 2: Intermedio:
 *
 * ✅ POO en JavaScript
 *    - Clases, Herencia, Getters/Setters
 *    - Métodos estáticos, Campos privados
 *    - Prototypes, this keyword
 *
 * ✅ Object Manipulation Avanzada
 *    - Object.freeze/seal
 *    - Property descriptors
 *    - Proxy para validaciones
 *
 * ✅ Regular Expressions
 *    - Validación de emails, URLs, tags
 *    - Parsing de texto
 *    - Búsqueda avanzada
 *
 * ✅ Asincronía
 *    - Promises y Async/Await
 *    - Promise.all, Promise.race
 *    - Event Loop
 *    - Manejo de errores async
 *
 * ✅ DOM y Browser APIs
 *    - Manipulación del DOM
 *    - Event Handling
 *    - LocalStorage
 *    - Fetch API
 *    - Observers
 *
 * ✅ Módulos
 *    - Arquitectura modular
 *    - Import/Export
 *    - Singleton pattern
 *    - Module pattern
 *
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🎯 FUNCIONALIDADES DEL SISTEMA:
 *
 * 1. Gestión de Usuarios (autenticación, permisos)
 * 2. Gestión de Proyectos (crear, editar, eliminar)
 * 3. Gestión de Tareas (CRUD completo)
 * 4. Sistema de notificaciones en tiempo real
 * 5. Búsqueda y filtrado avanzado
 * 6. Persistencia con LocalStorage
 * 7. Sincronización con API REST
 * 8. Interfaz de usuario interactiva
 * 9. Sistema de métricas y reportes
 * 10. Validaciones complejas con RegExp
 *
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 📁 ESTRUCTURA MODULAR:
 *
 * ├── Core/
 * │   ├── EventBus (Sistema de eventos global)
 * │   ├── Validator (Validaciones con RegExp)
 * │   └── Config (Configuración global)
 * │
 * ├── Services/
 * │   ├── StorageService (LocalStorage wrapper)
 * │   ├── APIService (Fetch API wrapper)
 * │   └── AuthService (Autenticación)
 * │
 * ├── Models/
 * │   ├── User (POO - Herencia)
 * │   ├── Project (POO - Encapsulación)
 * │   └── Task (POO - Getters/Setters)
 * │
 * ├── Controllers/
 * │   ├── ProjectController
 * │   └── TaskController
 * │
 * ├── Views/
 * │   └── UIManager (DOM Manipulation)
 * │
 * └── Utils/
 *     ├── DateUtils
 *     └── SearchEngine
 *
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 🔧 INSTRUCCIONES:
 *
 * 1. Lee todo el código primero para entender la arquitectura
 * 2. Implementa cada TODO en orden numérico
 * 3. Prueba cada funcionalidad antes de continuar
 * 4. Al final, ejecuta las pruebas completas
 * 5. Extiende con tus propias funcionalidades
 *
 * ⏱️ Tiempo estimado: 8-12 horas
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */

// ═══════════════════════════════════════════════════════════════════════════
// CORE: Validator (Regular Expressions)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 1: Implementar clase Validator con validaciones usando RegExp
 *
 * Debe validar:
 * - Email (formato válido)
 * - URL (http/https)
 * - Nombres (solo letras y espacios)
 * - Contraseña (mínimo 8 chars, 1 mayúscula, 1 número)
 * - Tags (#tag formato)
 * - Fecha (formato YYYY-MM-DD)
 *
 * Pista:
 * class Validator {
 *   static isEmail(email) {
 *     const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 *     return regex.test(email);
 *   }
 * }
 */

export class Validator {
	// TODO 1.1: Implementar isEmail
	static isEmail(email) {
		// TODO: Regex para email válido
	}

	// TODO 1.2: Implementar isURL
	static isURL(url) {
		// TODO: Regex para URL válida (http/https)
	}

	// TODO 1.3: Implementar isValidName
	static isValidName(name) {
		// TODO: Solo letras, espacios, mínimo 2 caracteres
	}

	// TODO 1.4: Implementar isStrongPassword
	static isStrongPassword(password) {
		// TODO: Mínimo 8 chars, 1 mayúscula, 1 número, 1 especial
	}

	// TODO 1.5: Implementar isValidTag
	static isValidTag(tag) {
		// TODO: Formato #palabra (sin espacios)
	}

	// TODO 1.6: Implementar isValidDate
	static isValidDate(dateString) {
		// TODO: Formato YYYY-MM-DD
	}

	// TODO 1.7: Implementar extractTags
	static extractTags(text) {
		// TODO: Extraer todos los #tags de un texto
		// Retornar array de tags únicos
	}

	// TODO 1.8: Implementar sanitizeHTML
	static sanitizeHTML(html) {
		// TODO: Remover tags HTML peligrosos (<script>, <iframe>, etc.)
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// CORE: EventBus (Observer Pattern)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 2: Implementar EventBus para comunicación entre módulos
 *
 * Patrón Observer para eventos globales.
 *
 * Métodos:
 * - on(event, callback) - Suscribirse
 * - off(event, callback) - Desuscribirse
 * - emit(event, data) - Emitir evento
 * - once(event, callback) - Suscribirse una vez
 */

class EventBus {
	#listeners;

	constructor() {
		this.#listeners = new Map();
	}

	// TODO 2.1: Implementar on
	on(event, callback) {
		// TODO: Agregar callback a la lista de listeners del evento
		// Retornar función para desuscribir
	}

	// TODO 2.2: Implementar off
	off(event, callback) {
		// TODO: Remover callback de los listeners
	}

	// TODO 2.3: Implementar emit
	emit(event, data) {
		// TODO: Ejecutar todos los callbacks del evento con los datos
	}

	// TODO 2.4: Implementar once
	once(event, callback) {
		// TODO: Crear wrapper que se ejecute solo una vez
	}

	// TODO 2.5: Implementar clear
	clear(event) {
		// TODO: Limpiar todos los listeners de un evento
	}
}

// Singleton del EventBus
export const eventBus = new EventBus();

// ═══════════════════════════════════════════════════════════════════════════
// CORE: Config (Configuración Global)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 3: Crear objeto de configuración inmutable
 *
 * Usar Object.freeze para hacerlo inmutable.
 */

export const CONFIG = Object.freeze({
	// TODO 3.1: Agregar configuración de API
	API: {
		BASE_URL: 'https://api.projectmanager.com',
		TIMEOUT: 5000,
		ENDPOINTS: {
			// TODO: Definir endpoints
		},
	},

	// TODO 3.2: Agregar configuración de Storage
	STORAGE: {
		PREFIX: 'pm_',
		KEYS: {
			// TODO: Definir keys
		},
	},

	// TODO 3.3: Agregar validaciones
	VALIDATION: {
		PASSWORD_MIN_LENGTH: 8,
		NAME_MIN_LENGTH: 2,
		// TODO: Más reglas
	},

	// TODO 3.4: Agregar prioridades de tareas
	TASK_PRIORITIES: Object.freeze({
		LOW: 'low',
		MEDIUM: 'medium',
		HIGH: 'high',
		URGENT: 'urgent',
	}),

	// TODO 3.5: Agregar estados de tareas
	TASK_STATUSES: Object.freeze({
		TODO: 'todo',
		IN_PROGRESS: 'in_progress',
		REVIEW: 'review',
		DONE: 'done',
	}),
});

// ═══════════════════════════════════════════════════════════════════════════
// SERVICES: StorageService (LocalStorage + Object Manipulation)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 4: Implementar StorageService con Object.defineProperty
 *
 * Wrapper para LocalStorage con:
 * - Serialización/Deserialización automática
 * - Prefix para keys
 * - Manejo de errores
 * - Validación con Property Descriptors
 */

export class StorageService {
	#prefix;
	#storage;

	constructor(prefix = CONFIG.STORAGE.PREFIX) {
		this.#prefix = prefix;
		this.#storage = window.localStorage;

		// TODO 4.1: Usar Object.defineProperty para crear propiedad read-only 'available'
		// que verifique si localStorage está disponible
	}

	// TODO 4.2: Implementar get
	get(key, defaultValue = null) {
		// TODO:
		// 1. Obtener valor de localStorage con prefix
		// 2. Parsear JSON
		// 3. Retornar defaultValue si no existe o hay error
	}

	// TODO 4.3: Implementar set
	set(key, value) {
		// TODO:
		// 1. Stringify el valor
		// 2. Guardar en localStorage con prefix
		// 3. Emitir evento 'storage:changed'
		// 4. Manejar errores (quota exceeded)
	}

	// TODO 4.4: Implementar remove
	remove(key) {
		// TODO: Remover item y emitir evento
	}

	// TODO 4.5: Implementar clear
	clear() {
		// TODO: Limpiar solo items con el prefix
	}

	// TODO 4.6: Implementar has
	has(key) {
		// TODO: Verificar si existe la key
	}

	// TODO 4.7: Implementar keys
	keys() {
		// TODO: Retornar array de todas las keys con el prefix
	}

	// TODO 4.8: Implementar getAll
	getAll() {
		// TODO: Retornar objeto con todos los items
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// SERVICES: APIService (Fetch API + Async/Await)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 5: Implementar APIService con Fetch y manejo async
 *
 * Cliente HTTP completo con:
 * - Métodos GET, POST, PUT, DELETE
 * - Interceptors
 * - Cache
 * - Retry logic
 * - Timeout
 * - Error handling
 */

export class APIService {
	#baseURL;
	#timeout;
	#cache;
	#requestInterceptors;
	#responseInterceptors;

	constructor(
		baseURL = CONFIG.API.BASE_URL,
		timeout = CONFIG.API.TIMEOUT,
	) {
		this.#baseURL = baseURL;
		this.#timeout = timeout;
		this.#cache = new Map();
		this.#requestInterceptors = [];
		this.#responseInterceptors = [];
	}

	// TODO 5.1: Implementar request genérico
	async request(endpoint, options = {}) {
		// TODO:
		// 1. Construir URL completa
		// 2. Aplicar request interceptors
		// 3. Crear AbortController para timeout
		// 4. Hacer fetch
		// 5. Aplicar response interceptors
		// 6. Parsear respuesta
		// 7. Manejar errores HTTP
	}

	// TODO 5.2: Implementar GET con cache
	async get(endpoint, options = {}) {
		// TODO:
		// 1. Verificar cache si options.cache = true
		// 2. Si hay cache y no expiró, retornar
		// 3. Hacer request
		// 4. Guardar en cache
	}

	// TODO 5.3: Implementar POST
	async post(endpoint, data, options = {}) {
		// TODO: Request con method POST y body
	}

	// TODO 5.4: Implementar PUT
	async put(endpoint, data, options = {}) {
		// TODO: Request con method PUT y body
	}

	// TODO 5.5: Implementar DELETE
	async delete(endpoint, options = {}) {
		// TODO: Request con method DELETE
	}

	// TODO 5.6: Implementar retry logic
	async requestWithRetry(endpoint, options = {}, retries = 3) {
		// TODO:
		// Intentar request, si falla, reintentar hasta 'retries' veces
		// Esperar entre intentos (exponential backoff)
	}

	// TODO 5.7: Implementar addRequestInterceptor
	addRequestInterceptor(fn) {
		// TODO: Agregar interceptor que modifica request antes de enviarlo
	}

	// TODO 5.8: Implementar addResponseInterceptor
	addResponseInterceptor(fn) {
		// TODO: Agregar interceptor que modifica response
	}

	// TODO 5.9: Implementar clearCache
	clearCache(pattern) {
		// TODO: Limpiar cache (todo o por patrón)
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// SERVICES: AuthService (Singleton + Async)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 6: Implementar AuthService como Singleton
 *
 * Gestión de autenticación con:
 * - Login/Logout
 * - Token management
 * - User session
 * - Permisos
 */

export class AuthService {
	static #instance = null;
	#storage;
	#api;
	#currentUser;
	#token;

	constructor(storage, api) {
		// TODO 6.1: Implementar patrón Singleton
		// Si ya existe instancia, retornar la existente
		// Si no, crear nueva
	}

	static getInstance(storage, api) {
		// TODO 6.2: Implementar getInstance
	}

	// TODO 6.3: Implementar login
	async login(email, password) {
		// TODO:
		// 1. Validar email y password
		// 2. POST a /auth/login
		// 3. Guardar token en storage
		// 4. Guardar currentUser
		// 5. Emitir evento 'auth:login'
		// 6. Retornar usuario
	}

	// TODO 6.4: Implementar logout
	logout() {
		// TODO:
		// 1. Limpiar token
		// 2. Limpiar currentUser
		// 3. Limpiar storage
		// 4. Emitir evento 'auth:logout'
	}

	// TODO 6.5: Implementar isAuthenticated
	isAuthenticated() {
		// TODO: Verificar si hay token válido
	}

	// TODO 6.6: Implementar getUser
	getUser() {
		// TODO: Retornar usuario actual o null
	}

	// TODO 6.7: Implementar refreshToken
	async refreshToken() {
		// TODO: Renovar token antes de que expire
	}

	// TODO 6.8: Implementar hasPermission
	hasPermission(permission) {
		// TODO: Verificar si usuario tiene permiso
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// MODELS: User (POO - Herencia + Private Fields)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 7: Implementar jerarquía de usuarios con POO
 *
 * Clase base: User
 * Subclases: Admin, Manager, Developer
 *
 * Características:
 * - Private fields para datos sensibles
 * - Getters/Setters con validación
 * - Métodos estáticos
 * - toString personalizado
 */

export class User {
	#id;
	#email;
	#passwordHash;
	#name;
	#role;
	#createdAt;
	#permissions;

	// TODO 7.1: Implementar constructor
	constructor(email, name, role = 'developer') {
		// TODO:
		// 1. Validar email con Validator
		// 2. Validar name
		// 3. Asignar ID único
		// 4. Inicializar propiedades
		// 5. Usar Object.seal para prevenir extensión
	}

	// TODO 7.2: Implementar getters
	get id() {}
	get email() {}
	get name() {}
	get role() {}
	get createdAt() {}
	get permissions() {}

	// TODO 7.3: Implementar setters con validación
	set name(value) {
		// TODO: Validar con Validator.isValidName
	}

	set email(value) {
		// TODO: Validar con Validator.isEmail
	}

	// TODO 7.4: Implementar setPassword
	setPassword(password) {
		// TODO:
		// 1. Validar con Validator.isStrongPassword
		// 2. Hash password (simulado)
		// 3. Guardar en #passwordHash
	}

	// TODO 7.5: Implementar verifyPassword
	verifyPassword(password) {
		// TODO: Comparar hash (simulado)
	}

	// TODO 7.6: Implementar hasPermission
	hasPermission(permission) {
		// TODO: Verificar si tiene el permiso
	}

	// TODO 7.7: Implementar toJSON
	toJSON() {
		// TODO: Serializar sin datos sensibles (sin password)
	}

	// TODO 7.8: Implementar método estático fromJSON
	static fromJSON(json) {
		// TODO: Crear instancia desde JSON
	}
}

/**
 * TODO 8: Implementar Admin (hereda de User)
 */
export class Admin extends User {
	// TODO 8.1: Constructor
	constructor(email, name) {
		// TODO: Llamar super con role 'admin'
		// TODO: Asignar permisos de admin
	}

	// TODO 8.2: Implementar deleteUser
	deleteUser(userId) {
		// TODO: Solo admin puede eliminar usuarios
	}

	// TODO 8.3: Implementar viewAllProjects
	viewAllProjects() {
		// TODO: Admin ve todos los proyectos
	}
}

/**
 * TODO 9: Implementar Manager (hereda de User)
 */
export class Manager extends User {
	#projects;

	constructor(email, name) {
		// TODO: Implementar similar a Admin pero con role 'manager'
		// TODO: Inicializar #projects como Set
	}

	// TODO 9.1: Implementar assignProject
	assignProject(projectId) {
		// TODO: Agregar proyecto a su lista
	}

	// TODO 9.2: Implementar removeProject
	removeProject(projectId) {
		// TODO: Remover proyecto de su lista
	}

	// TODO 9.3: Getter para projects
	get projects() {
		return Array.from(this.#projects);
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// MODELS: Project (POO + Proxy para validación)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 10: Implementar clase Project con Proxy
 *
 * Usar Proxy para:
 * - Validar propiedades al asignarlas
 * - Logging de cambios
 * - Prevenir modificaciones no autorizadas
 */

export class Project {
	#id;
	#name;
	#description;
	#ownerId;
	#members;
	#tasks;
	#createdAt;
	#updatedAt;
	#status;
	#tags;

	// TODO 10.1: Implementar constructor
	constructor(name, description, ownerId) {
		// TODO:
		// 1. Validar datos
		// 2. Inicializar propiedades
		// 3. Retornar Proxy del objeto con validaciones
	}

	// TODO 10.2: Implementar getters

	// TODO 10.3: Implementar addMember
	addMember(userId) {
		// TODO:
		// 1. Validar que no exista
		// 2. Agregar a Set de members
		// 3. Actualizar updatedAt
		// 4. Emitir evento 'project:member_added'
	}

	// TODO 10.4: Implementar removeMember
	removeMember(userId) {}

	// TODO 10.5: Implementar addTask
	addTask(task) {
		// TODO: Agregar tarea al proyecto
	}

	// TODO 10.6: Implementar removeTask
	removeTask(taskId) {}

	// TODO 10.7: Implementar updateStatus
	updateStatus(newStatus) {
		// TODO: Cambiar estado y emitir evento
	}

	// TODO 10.8: Implementar getTasksByStatus
	getTasksByStatus(status) {
		// TODO: Filtrar tareas por estado
	}

	// TODO 10.9: Implementar getProgress
	getProgress() {
		// TODO: Calcular % de tareas completadas
	}

	// TODO 10.10: Implementar toJSON
	toJSON() {
		// TODO: Serializar proyecto
	}

	// TODO 10.11: Método estático fromJSON
	static fromJSON(json) {}

	// TODO 10.12: Implementar createProxy
	static createProxy(project) {
		// TODO:
		// Crear Proxy con handler que:
		// - Valide en 'set'
		// - Loguee cambios
		// - Emita eventos
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// MODELS: Task (POO + Getters/Setters + Validación)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 11: Implementar clase Task
 *
 * Con validaciones estrictas y property descriptors.
 */

export class Task {
	#id;
	#title;
	#description;
	#assigneeId;
	#projectId;
	#status;
	#priority;
	#dueDate;
	#createdAt;
	#updatedAt;
	#tags;
	#comments;

	constructor(title, description, projectId, assigneeId) {
		// TODO 11.1: Implementar constructor con validaciones
	}

	// TODO 11.2: Implementar getters

	// TODO 11.3: Implementar setters con validación
	set title(value) {
		// TODO: Validar longitud mínima
	}

	set status(value) {
		// TODO: Validar que sea un estado válido
	}

	set priority(value) {
		// TODO: Validar que sea una prioridad válida
	}

	set dueDate(value) {
		// TODO: Validar que sea fecha futura
	}

	// TODO 11.4: Implementar addComment
	addComment(userId, text) {
		// TODO:
		// 1. Crear objeto comment
		// 2. Agregar a #comments
		// 3. Emitir evento
	}

	// TODO 11.5: Implementar addTag
	addTag(tag) {
		// TODO: Validar formato de tag y agregar
	}

	// TODO 11.6: Implementar removeTag
	removeTag(tag) {}

	// TODO 11.7: Implementar isOverdue
	isOverdue() {
		// TODO: Verificar si está vencida
	}

	// TODO 11.8: Implementar getDaysUntilDue
	getDaysUntilDue() {
		// TODO: Calcular días hasta vencimiento
	}

	// TODO 11.9: Implementar toJSON
	toJSON() {}

	// TODO 11.10: Método estático fromJSON
	static fromJSON(json) {}
}

// ═══════════════════════════════════════════════════════════════════════════
// CONTROLLERS: ProjectController (Async + Error Handling)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 12: Implementar ProjectController
 *
 * Controlador para gestionar proyectos con:
 * - Operaciones CRUD
 * - Sincronización con API
 * - Cache local
 * - Error handling completo
 */

export class ProjectController {
	#storage;
	#api;
	#projects;

	constructor(storage, api) {
		this.#storage = storage;
		this.#api = api;
		this.#projects = new Map();

		// TODO 12.1: Cargar proyectos del storage al inicializar
	}

	// TODO 12.2: Implementar createProject
	async createProject(name, description, ownerId) {
		// TODO:
		// 1. Crear instancia de Project
		// 2. Guardar en Map local
		// 3. POST a API
		// 4. Guardar en storage
		// 5. Emitir evento 'project:created'
		// 6. Manejar errores
	}

	// TODO 12.3: Implementar getProject
	async getProject(projectId, forceRefresh = false) {
		// TODO:
		// 1. Buscar en cache local si no es forceRefresh
		// 2. Si no existe, GET de API
		// 3. Guardar en cache
		// 4. Retornar proyecto
	}

	// TODO 12.4: Implementar updateProject
	async updateProject(projectId, updates) {
		// TODO:
		// 1. Obtener proyecto
		// 2. Aplicar updates
		// 3. PUT a API
		// 4. Actualizar cache
		// 5. Emitir evento
	}

	// TODO 12.5: Implementar deleteProject
	async deleteProject(projectId) {
		// TODO:
		// 1. DELETE en API
		// 2. Remover de cache
		// 3. Remover de storage
		// 4. Emitir evento
	}

	// TODO 12.6: Implementar listProjects
	async listProjects(filters = {}) {
		// TODO:
		// 1. GET de API con filtros
		// 2. Actualizar cache
		// 3. Retornar array filtrado
	}

	// TODO 12.7: Implementar syncProjects
	async syncProjects() {
		// TODO:
		// Sincronizar proyectos locales con API
		// Usar Promise.all para batch operations
	}

	// TODO 12.8: Implementar searchProjects
	searchProjects(query) {
		// TODO:
		// Buscar en cache usando RegExp
		// Buscar en name, description, tags
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// CONTROLLERS: TaskController (Similar a ProjectController)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 13: Implementar TaskController
 *
 * Similar a ProjectController pero para tareas.
 */

export class TaskController {
	#storage;
	#api;
	#tasks;

	constructor(storage, api) {
		// TODO 13.1: Implementar constructor
	}

	// TODO 13.2 - 13.10: Implementar métodos CRUD similares a ProjectController
	// createTask, getTask, updateTask, deleteTask, listTasks, etc.
}

// ═══════════════════════════════════════════════════════════════════════════
// VIEWS: UIManager (DOM Manipulation + Event Handling)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 14: Implementar UIManager
 *
 * Gestión completa de la interfaz con:
 * - Manipulación del DOM
 * - Event delegation
 * - Templates dinámicos
 * - Animaciones
 * - Observers (Intersection, Mutation)
 */

export class UIManager {
	#projectController;
	#taskController;
	#authService;
	#observers;

	constructor(projectController, taskController, authService) {
		this.#projectController = projectController;
		this.#taskController = taskController;
		this.#authService = authService;
		this.#observers = new Map();

		// TODO 14.1: Inicializar observers
		this.initializeObservers();

		// TODO 14.2: Setup event delegation
		this.setupEventDelegation();
	}

	// TODO 14.3: Implementar initializeObservers
	initializeObservers() {
		// TODO:
		// 1. Crear IntersectionObserver para lazy loading
		// 2. Crear MutationObserver para detectar cambios
		// 3. Crear ResizeObserver para responsive
	}

	// TODO 14.4: Implementar setupEventDelegation
	setupEventDelegation() {
		// TODO:
		// Event delegation en contenedor principal
		// Manejar clicks, inputs, submits
	}

	// TODO 14.5: Implementar renderProjects
	renderProjects(projects) {
		// TODO:
		// 1. Obtener contenedor
		// 2. Limpiar contenido
		// 3. Crear elementos con createElement
		// 4. Agregar event listeners
		// 5. Append al DOM
	}

	// TODO 14.6: Implementar renderTasks
	renderTasks(tasks) {
		// TODO: Similar a renderProjects
	}

	// TODO 14.7: Implementar createProjectCard
	createProjectCard(project) {
		// TODO:
		// Crear card HTML para proyecto con:
		// - Nombre, descripción
		// - Progress bar
		// - Botones de acción
		// - Tags
	}

	// TODO 14.8: Implementar createTaskCard
	createTaskCard(task) {
		// TODO: Similar a createProjectCard
	}

	// TODO 14.9: Implementar showModal
	showModal(title, content, actions) {
		// TODO:
		// Crear modal dinámico
		// Agregar overlay
		// Event listeners para cerrar
	}

	// TODO 14.10: Implementar showNotification
	showNotification(message, type = 'info', duration = 3000) {
		// TODO:
		// Toast notification
		// Auto-remove después de duration
		// Diferentes estilos según type
	}

	// TODO 14.11: Implementar updateProgress
	updateProgress(projectId, percentage) {
		// TODO: Actualizar progress bar
	}

	// TODO 14.12: Implementar handleSearch
	handleSearch(query) {
		// TODO:
		// 1. Usar controladores para buscar
		// 2. Highlight resultados
		// 3. Renderizar resultados
	}

	// TODO 14.13: Implementar filterTasks
	filterTasks(filters) {
		// TODO:
		// Filtrar por status, priority, assignee
		// Actualizar vista
	}

	// TODO 14.14: Implementar sortTasks
	sortTasks(field, order = 'asc') {
		// TODO: Ordenar tareas y re-renderizar
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// UTILS: DateUtils (Helpers)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 15: Implementar utilidades de fechas
 */

export class DateUtils {
	// TODO 15.1: Implementar formatDate
	static formatDate(date, format = 'YYYY-MM-DD') {
		// TODO: Formatear fecha según formato
	}

	// TODO 15.2: Implementar parseDate
	static parseDate(dateString) {
		// TODO: Parsear string a Date
	}

	// TODO 15.3: Implementar isValidDate
	static isValidDate(date) {
		// TODO: Validar que sea Date válida
	}

	// TODO 15.4: Implementar addDays
	static addDays(date, days) {
		// TODO: Agregar días a fecha
	}

	// TODO 15.5: Implementar getDaysDifference
	static getDaysDifference(date1, date2) {
		// TODO: Diferencia en días entre fechas
	}

	// TODO 15.6: Implementar isOverdue
	static isOverdue(dueDate) {
		// TODO: Verificar si fecha ya pasó
	}

	// TODO 15.7: Implementar getRelativeTime
	static getRelativeTime(date) {
		// TODO: "hace 2 horas", "en 3 días", etc.
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// UTILS: SearchEngine (RegExp + Algoritmos)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 16: Implementar motor de búsqueda con RegExp
 */

export class SearchEngine {
	// TODO 16.1: Implementar search
	static search(items, query, fields = []) {
		// TODO:
		// 1. Escapar caracteres especiales de RegExp
		// 2. Crear regex con flags 'gi'
		// 3. Buscar en fields especificados
		// 4. Retornar matches con score
	}

	// TODO 16.2: Implementar highlightMatches
	static highlightMatches(text, query) {
		// TODO:
		// Envolver matches en <mark> tags
		// Retornar HTML seguro
	}

	// TODO 16.3: Implementar fuzzySearch
	static fuzzySearch(items, query) {
		// TODO:
		// Búsqueda aproximada (tolerante a typos)
		// Calcular similarity score
	}

	// TODO 16.4: Implementar filterByTags
	static filterByTags(items, tags) {
		// TODO:
		// Filtrar items que tengan todos los tags
		// Usar Set operations
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// APP: Aplicación Principal (Integración de todo)
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 17: Implementar clase App principal
 *
 * Orquesta todos los módulos.
 */

export class App {
	#storage;
	#api;
	#auth;
	#projectController;
	#taskController;
	#uiManager;
	#isInitialized;

	constructor() {
		this.#isInitialized = false;

		// TODO 17.1: Inicializar servicios
		this.#storage = new StorageService();
		this.#api = new APIService();
		this.#auth = AuthService.getInstance(this.#storage, this.#api);

		// TODO 17.2: Inicializar controladores
		this.#projectController = new ProjectController(
			this.#storage,
			this.#api,
		);
		this.#taskController = new TaskController(
			this.#storage,
			this.#api,
		);

		// TODO 17.3: Inicializar UI Manager
		this.#uiManager = new UIManager(
			this.#projectController,
			this.#taskController,
			this.#auth,
		);

		// TODO 17.4: Setup global event listeners
		this.setupGlobalEvents();
	}

	// TODO 17.5: Implementar init
	async init() {
		// TODO:
		// 1. Verificar autenticación
		// 2. Cargar datos iniciales
		// 3. Renderizar UI
		// 4. Setup Service Workers (si disponible)
		// 5. Marcar como inicializado
	}

	// TODO 17.6: Implementar setupGlobalEvents
	setupGlobalEvents() {
		// TODO:
		// 1. Suscribirse a eventos del EventBus
		// 2. Window events (resize, beforeunload)
		// 3. Network events (online/offline)
	}

	// TODO 17.7: Implementar handleError
	handleError(error) {
		// TODO:
		// 1. Log error
		// 2. Mostrar notificación
		// 3. Enviar a error tracking (opcional)
	}

	// TODO 17.8: Implementar destroy
	destroy() {
		// TODO:
		// Cleanup: remover listeners, clear cache, etc.
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// TESTING: Suite de Pruebas
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 18: Implementar funciones de testing
 */

export class TestSuite {
	static async runAllTests() {
		console.log('🧪 Ejecutando suite de pruebas...\n');

		// TODO 18.1: Test Validator
		await this.testValidator();

		// TODO 18.2: Test EventBus
		await this.testEventBus();

		// TODO 18.3: Test StorageService
		await this.testStorageService();

		// TODO 18.4: Test APIService
		await this.testAPIService();

		// TODO 18.5: Test Models
		await this.testModels();

		// TODO 18.6: Test Controllers
		await this.testControllers();

		// TODO 18.7: Test Integration
		await this.testIntegration();

		console.log('\n✅ Todas las pruebas completadas');
	}

	static async testValidator() {
		console.log('Testing Validator...');
		// TODO: Implementar tests
	}

	static async testEventBus() {
		console.log('Testing EventBus...');
		// TODO: Implementar tests
	}

	static async testStorageService() {
		console.log('Testing StorageService...');
		// TODO: Implementar tests
	}

	static async testAPIService() {
		console.log('Testing APIService...');
		// TODO: Implementar tests
	}

	static async testModels() {
		console.log('Testing Models...');
		// TODO: Implementar tests
	}

	static async testControllers() {
		console.log('Testing Controllers...');
		// TODO: Implementar tests
	}

	static async testIntegration() {
		console.log('Testing Integration...');
		// TODO: Implementar tests
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// DEMO: Datos de demostración
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 19: Crear datos de demo
 */

export class DemoData {
	static async populate() {
		console.log('📊 Poblando datos de demostración...\n');

		// TODO 19.1: Crear usuarios de demo
		const users = this.createDemoUsers();

		// TODO 19.2: Crear proyectos de demo
		const projects = this.createDemoProjects();

		// TODO 19.3: Crear tareas de demo
		const tasks = this.createDemoTasks();

		console.log('✅ Datos de demo creados');
		return { users, projects, tasks };
	}

	static createDemoUsers() {
		// TODO: Crear varios usuarios de ejemplo
		return [];
	}

	static createDemoProjects() {
		// TODO: Crear varios proyectos de ejemplo
		return [];
	}

	static createDemoTasks() {
		// TODO: Crear varias tareas de ejemplo
		return [];
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN: Punto de entrada
// ═══════════════════════════════════════════════════════════════════════════

/**
 * TODO 20: Implementar función main
 */

async function main() {
	console.log('═'.repeat(80));
	console.log('🚀 SISTEMA DE GESTIÓN DE PROYECTOS Y TAREAS');
	console.log('═'.repeat(80));
	console.log();

	try {
		// TODO 20.1: Crear instancia de App
		const app = new App();

		// TODO 20.2: Inicializar
		await app.init();

		// TODO 20.3: Poblar con datos de demo (opcional)
		// await DemoData.populate();

		// TODO 20.4: Ejecutar tests (en modo desarrollo)
		// await TestSuite.runAllTests();

		console.log('\n✅ Aplicación inicializada correctamente');
		console.log('📝 La aplicación está lista para usar');

		// TODO 20.5: Exponer app globalmente para debugging
		if (typeof window !== 'undefined') {
			window.app = app;
			console.log('💡 Accede a la app desde: window.app');
		}
	} catch (error) {
		console.error('❌ Error al inicializar la aplicación:', error);
		throw error;
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// EJECUCIÓN
// ═══════════════════════════════════════════════════════════════════════════

// Ejecutar cuando el DOM esté listo
if (typeof document !== 'undefined') {
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', main);
	} else {
		main();
	}
}

// ═══════════════════════════════════════════════════════════════════════════
// EXPORTS
// ═══════════════════════════════════════════════════════════════════════════

export default {
	App,
	Validator,
	EventBus,
	CONFIG,
	StorageService,
	APIService,
	AuthService,
	User,
	Admin,
	Manager,
	Project,
	Task,
	ProjectController,
	TaskController,
	UIManager,
	DateUtils,
	SearchEngine,
	TestSuite,
	DemoData,
};

/*
 * ═══════════════════════════════════════════════════════════════════════════
 * 🎯 RETOS ADICIONALES (Opcional)
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 1. WEBSOCKETS:
 *    - Implementar sincronización en tiempo real
 *    - Notificaciones push cuando otros usuarios modifican datos
 *
 * 2. SERVICE WORKERS:
 *    - Cache de assets para funcionamiento offline
 *    - Background sync
 *
 * 3. DRAG & DROP:
 *    - Tablero Kanban con drag & drop de tareas
 *    - Cambio de estado arrastrando
 *
 * 4. CHARTS:
 *    - Gráficos de progreso por proyecto
 *    - Timeline de tareas
 *    - Burndown charts
 *
 * 5. EXPORT/IMPORT:
 *    - Exportar proyectos a JSON/CSV
 *    - Importar desde Excel
 *
 * 6. ADVANCED SEARCH:
 *    - Búsqueda por rangos de fecha
 *    - Filtros combinados (AND/OR)
 *    - Saved searches
 *
 * 7. COLLABORATION:
 *    - Chat en tiempo real por proyecto
 *    - Menciones (@usuario)
 *    - Actividad reciente
 *
 * 8. NOTIFICATIONS:
 *    - Browser notifications
 *    - Email notifications (con API)
 *    - Preferencias de notificación
 *
 * 9. THEMING:
 *    - Dark mode
 *    - Temas personalizables
 *    - Preferencias guardadas
 *
 * 10. ANALYTICS:
 *     - Dashboard con métricas
 *     - Productividad por usuario
 *     - Tiempo estimado vs real
 *
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 📚 CONCEPTOS INTEGRADOS EN ESTE PROYECTO:
 *
 * ✅ POO: Clases, Herencia, Encapsulación, Polimorfismo
 * ✅ Object Manipulation: freeze, seal, defineProperty, Proxy
 * ✅ RegExp: Validaciones, Parsing, Búsqueda
 * ✅ Asincronía: Promises, Async/Await, Promise.all, Error handling
 * ✅ DOM: Manipulation, Events, Delegation, Observers
 * ✅ Módulos: Import/Export, Singleton, Module pattern
 * ✅ Storage: LocalStorage, Serialización
 * ✅ Fetch: HTTP requests, Error handling, Retry logic
 * ✅ Events: EventBus, Custom events
 * ✅ Validación: RegExp, Property descriptors
 *
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * ¡Buena suerte con el proyecto! 🚀
 *
 * ═══════════════════════════════════════════════════════════════════════════
 */
