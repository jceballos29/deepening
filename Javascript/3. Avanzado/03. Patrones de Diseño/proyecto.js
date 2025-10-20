/**
 * ============================================
 * PROYECTO: COMPONENT FRAMEWORK
 * ============================================
 *
 * Framework de UI Components que integra múltiples patrones de diseño:
 *
 * Patrones Implementados:
 * 1. Singleton - ComponentRegistry (registro global único)
 * 2. Factory - ComponentFactory (crear componentes dinámicamente)
 * 3. Builder - ComponentBuilder (construcción fluida)
 * 4. Prototype - Component cloning
 * 5. Adapter - ThemeAdapter (adaptar diferentes sistemas de temas)
 * 6. Decorator - ComponentDecorator (agregar funcionalidad)
 * 7. Facade - FrameworkFacade (API simplificada)
 * 8. Proxy - LazyComponent (carga diferida)
 * 9. Composite - ComponentTree (jerarquía de componentes)
 * 10. Observer - EventSystem (pub/sub)
 * 11. Strategy - RenderStrategy (diferentes motores de renderizado)
 * 12. Command - ActionSystem (undo/redo)
 * 13. Iterator - ComponentIterator
 * 14. Mediator - ComponentMediator (comunicación entre componentes)
 *
 * Funcionalidades:
 * - Sistema de componentes reutilizables
 * - Event system completo
 * - Sistema de temas
 * - Undo/Redo de acciones
 * - Renderizado con diferentes estrategias
 * - Lazy loading de componentes
 * - Plugin system
 *
 * TODOs: ~120 para implementar funcionalidad completa
 */

'use strict';

// ============================================
// UTILIDADES Y HELPERS
// ============================================

/**
 * Genera ID único para componentes
 */
const generateId = (() => {
	let counter = 0;
	return (prefix = 'component') =>
		`${prefix}-${++counter}-${Date.now()}`;
})();

/**
 * Deep clone helper
 */
function deepClone(obj) {
	if (obj === null || typeof obj !== 'object') return obj;
	if (obj instanceof Date) return new Date(obj);
	if (obj instanceof Array) return obj.map((item) => deepClone(item));

	const cloned = {};
	for (const key in obj) {
		if (obj.hasOwnProperty(key)) {
			cloned[key] = deepClone(obj[key]);
		}
	}
	return cloned;
}

// ============================================
// 1. SINGLETON - Component Registry
// ============================================

/**
 * TODO: Implementa ComponentRegistry como Singleton
 *
 * Debe:
 * - Ser una única instancia global
 * - Registrar definiciones de componentes
 * - Permitir obtener componentes por nombre
 * - Listar todos los componentes registrados
 */
class ComponentRegistry {
	constructor() {
		// TODO: Implementar patrón Singleton
		// Si ya existe una instancia, retornarla
		// Sino, crear nueva instancia y guardarla
		// TODO: Inicializar Map de componentes
		// this.components = new Map();
		// TODO: Inicializar estadísticas
		// this.stats = { registered: 0, created: 0 };
	}

	/**
	 * TODO: Registrar un componente
	 * @param {string} name - Nombre del componente
	 * @param {Function} componentClass - Clase del componente
	 */
	register(name, componentClass) {
		// TODO: Validar que name y componentClass existan
		// TODO: Guardar en Map
		// this.components.set(name, componentClass);
		// TODO: Incrementar stats.registered
		// TODO: Retornar this (para chaining)
	}

	/**
	 * TODO: Obtener definición de componente
	 * @param {string} name - Nombre del componente
	 */
	get(name) {
		// TODO: Buscar en Map y retornar
		// Si no existe, lanzar error
	}

	/**
	 * TODO: Verificar si componente existe
	 * @param {string} name - Nombre del componente
	 */
	has(name) {
		// TODO: Retornar boolean si existe
	}

	/**
	 * TODO: Listar todos los componentes registrados
	 */
	list() {
		// TODO: Retornar array con nombres de componentes
		// return Array.from(this.components.keys());
	}

	/**
	 * TODO: Obtener estadísticas
	 */
	getStats() {
		// TODO: Retornar copia de stats
	}

	/**
	 * TODO: Incrementar contador de componentes creados
	 */
	incrementCreated() {
		// TODO: stats.created++
	}
}

// ============================================
// 2. COMPONENT BASE (Prototype Pattern)
// ============================================

/**
 * TODO: Implementa Component base con patrón Prototype
 *
 * Debe:
 * - Tener id único
 * - Almacenar props y state
 * - Soportar clonación (método clone)
 * - Métodos: render, mount, unmount, update
 */
class Component {
	constructor(props = {}) {
		// TODO: Generar id único
		// this.id = generateId('component');
		// TODO: Inicializar props (copia profunda)
		// this.props = deepClone(props);
		// TODO: Inicializar state
		// this.state = {};
		// TODO: Inicializar children array
		// this.children = [];
		// TODO: Inicializar parent
		// this.parent = null;
		// TODO: Inicializar isMounted flag
		// this.isMounted = false;
		// TODO: Inicializar metadata
		// this.metadata = {};
	}

	/**
	 * TODO: Método setState para actualizar estado
	 * @param {Object} newState - Nuevo estado (merge con actual)
	 */
	setState(newState) {
		// TODO: Hacer merge de newState con this.state
		// this.state = { ...this.state, ...newState };
		// TODO: Si está mounted, llamar update()
	}

	/**
	 * TODO: Método render abstracto
	 * Debe ser implementado por subclases
	 */
	render() {
		// TODO: Lanzar error si no está implementado
		// throw new Error('render() must be implemented');
	}

	/**
	 * TODO: Método mount
	 * Marca componente como mounted
	 */
	mount() {
		// TODO: Marcar isMounted = true
		// TODO: Llamar onMount() si existe
	}

	/**
	 * TODO: Método unmount
	 * Marca componente como unmounted
	 */
	unmount() {
		// TODO: Marcar isMounted = false
		// TODO: Llamar onUnmount() si existe
		// TODO: Unmount todos los children
	}

	/**
	 * TODO: Método update
	 * Fuerza re-render del componente
	 */
	update() {
		// TODO: Si está mounted, llamar render()
		// TODO: Update todos los children
	}

	/**
	 * TODO: Agregar child component
	 * @param {Component} child - Componente hijo
	 */
	addChild(child) {
		// TODO: Agregar a children array
		// TODO: Establecer this como parent del child
		// TODO: Retornar this (chaining)
	}

	/**
	 * TODO: Remover child component
	 * @param {Component} child - Componente hijo a remover
	 */
	removeChild(child) {
		// TODO: Buscar y remover de children array
		// TODO: Establecer parent del child a null
		// TODO: Unmount el child
	}

	/**
	 * TODO: Método clone (Prototype Pattern)
	 * Crea copia profunda del componente
	 */
	clone() {
		// TODO: Crear nueva instancia con mismo constructor
		// const cloned = new this.constructor(this.props);
		// TODO: Copiar state
		// cloned.state = deepClone(this.state);
		// TODO: Copiar metadata
		// cloned.metadata = deepClone(this.metadata);
		// TODO: NO copiar children ni parent (referencias)
		// TODO: Retornar cloned
	}

	/**
	 * TODO: Establecer metadata
	 * @param {string} key
	 * @param {*} value
	 */
	setMetadata(key, value) {
		// TODO: Guardar en metadata object
	}

	/**
	 * TODO: Obtener metadata
	 * @param {string} key
	 */
	getMetadata(key) {
		// TODO: Retornar valor de metadata
	}

	/**
	 * TODO: Serializar componente a JSON
	 */
	toJSON() {
		// TODO: Retornar objeto con id, props, state, children (recursivo)
	}
}

// ============================================
// 3. COMPONENTES CONCRETOS
// ============================================

/**
 * TODO: Implementa Button component
 */
class Button extends Component {
	constructor(props) {
		// TODO: Llamar super(props)
		// TODO: Validar que props.text exista
		// TODO: Inicializar state con clicked: false
	}

	/**
	 * TODO: Override render method
	 */
	render() {
		// TODO: Retornar string HTML del button
		// Incluir: text, onClick, disabled, className
		// return `<button id="${this.id}" class="${this.props.className || ''}">${this.props.text}</button>`;
	}

	/**
	 * TODO: Método click
	 * Simula click del botón
	 */
	click() {
		// TODO: Incrementar state.clicked
		// TODO: Llamar props.onClick si existe
	}
}

/**
 * TODO: Implementa Input component
 */
class Input extends Component {
	constructor(props) {
		// TODO: Llamar super(props)
		// TODO: Inicializar state con value: props.value || ''
	}

	/**
	 * TODO: Override render
	 */
	render() {
		// TODO: Retornar string HTML del input
		// Incluir: type, placeholder, value, className
	}

	/**
	 * TODO: Método setValue
	 * @param {string} value
	 */
	setValue(value) {
		// TODO: Actualizar state.value
		// TODO: Llamar props.onChange si existe
	}

	/**
	 * TODO: Método getValue
	 */
	getValue() {
		// TODO: Retornar state.value
	}
}

/**
 * TODO: Implementa Panel component (Composite Pattern)
 * Panel puede contener múltiples componentes
 */
class Panel extends Component {
	constructor(props) {
		// TODO: Llamar super(props)
		// TODO: Panel es un container (puede tener children)
	}

	/**
	 * TODO: Override render
	 */
	render() {
		// TODO: Renderizar panel como <div>
		// TODO: Renderizar todos los children dentro
		// const childrenHTML = this.children.map(child => child.render()).join('\n');
		// return `<div id="${this.id}" class="panel ${this.props.className || ''}">\n${childrenHTML}\n</div>`;
	}
}

/**
 * TODO: Implementa Form component (Composite Pattern)
 */
class Form extends Component {
	constructor(props) {
		// TODO: Llamar super(props)
		// TODO: Validar que props.action exista
		// TODO: Inicializar state con submitted: false
	}

	/**
	 * TODO: Override render
	 */
	render() {
		// TODO: Renderizar form con action y method
		// TODO: Incluir todos los children
	}

	/**
	 * TODO: Método submit
	 * Simula submit del formulario
	 */
	submit() {
		// TODO: Marcar state.submitted = true
		// TODO: Recopilar valores de todos los inputs
		// TODO: Llamar props.onSubmit con valores
	}

	/**
	 * TODO: Método getValues
	 * Recopila valores de todos los inputs hijos
	 */
	getValues() {
		// TODO: Recorrer children
		// TODO: Si es Input, obtener su valor
		// TODO: Retornar objeto con valores
	}
}

// ============================================
// 4. FACTORY PATTERN - Component Factory
// ============================================

/**
 * TODO: Implementa ComponentFactory
 *
 * Debe:
 * - Crear componentes dinámicamente por nombre
 * - Registrar automáticamente en ComponentRegistry
 * - Soportar configuración de componentes
 */
class ComponentFactory {
	constructor() {
		// TODO: Obtener instancia de ComponentRegistry
		// this.registry = new ComponentRegistry();
	}

	/**
	 * TODO: Crear componente por nombre
	 * @param {string} type - Tipo de componente (button, input, panel, form)
	 * @param {Object} props - Props del componente
	 */
	create(type, props = {}) {
		// TODO: Obtener clase del componente desde registry
		// const ComponentClass = this.registry.get(type);
		// TODO: Crear instancia
		// const instance = new ComponentClass(props);
		// TODO: Incrementar contador en registry
		// this.registry.incrementCreated();
		// TODO: Retornar instancia
	}

	/**
	 * TODO: Registrar componente en factory
	 * @param {string} name
	 * @param {Function} componentClass
	 */
	register(name, componentClass) {
		// TODO: Delegar a registry.register
		// TODO: Retornar this (chaining)
	}

	/**
	 * TODO: Crear múltiples componentes
	 * @param {Array} configs - Array de { type, props }
	 */
	createMany(configs) {
		// TODO: Mapear configs y crear cada componente
		// return configs.map(config => this.create(config.type, config.props));
	}
}

// ============================================
// 5. BUILDER PATTERN - Component Builder
// ============================================

/**
 * TODO: Implementa ComponentBuilder
 *
 * Construcción fluida de componentes complejos
 */
class ComponentBuilder {
	constructor(componentType) {
		// TODO: Guardar componentType
		// TODO: Inicializar props = {}
		// TODO: Inicializar children = []
		// TODO: Obtener factory
		// this.factory = new ComponentFactory();
	}

	/**
	 * TODO: Establecer prop
	 * @param {string} key
	 * @param {*} value
	 */
	setProp(key, value) {
		// TODO: Guardar en props object
		// this.props[key] = value;
		// TODO: Retornar this (chaining)
	}

	/**
	 * TODO: Establecer múltiples props
	 * @param {Object} props
	 */
	setProps(props) {
		// TODO: Merge props con this.props
		// this.props = { ...this.props, ...props };
		// TODO: Retornar this (chaining)
	}

	/**
	 * TODO: Agregar child component
	 * @param {Component} child
	 */
	addChild(child) {
		// TODO: Agregar a children array
		// TODO: Retornar this (chaining)
	}

	/**
	 * TODO: Método build
	 * Construye el componente final
	 */
	build() {
		// TODO: Crear componente usando factory
		// const component = this.factory.create(this.componentType, this.props);
		// TODO: Agregar todos los children
		// this.children.forEach(child => component.addChild(child));
		// TODO: Retornar component
	}
}

// ============================================
// 6. OBSERVER PATTERN - Event System
// ============================================

/**
 * TODO: Implementa EventEmitter (Observer Pattern)
 *
 * Sistema de eventos para componentes
 */
class EventEmitter {
	constructor() {
		// TODO: Inicializar Map de eventos
		// this.events = new Map();
	}

	/**
	 * TODO: Suscribirse a evento
	 * @param {string} eventName
	 * @param {Function} callback
	 */
	on(eventName, callback) {
		// TODO: Si no existe array para este evento, crearlo
		// if (!this.events.has(eventName)) {
		//   this.events.set(eventName, []);
		// }
		// TODO: Agregar callback al array
		// this.events.get(eventName).push(callback);
		// TODO: Retornar función de unsuscribe
		// return () => this.off(eventName, callback);
	}

	/**
	 * TODO: Suscribirse una sola vez
	 * @param {string} eventName
	 * @param {Function} callback
	 */
	once(eventName, callback) {
		// TODO: Crear wrapper que se desucriba después de ejecutar
		// const wrapper = (...args) => {
		//   callback(...args);
		//   this.off(eventName, wrapper);
		// };
		// TODO: Suscribir wrapper
	}

	/**
	 * TODO: Desuscribirse de evento
	 * @param {string} eventName
	 * @param {Function} callback
	 */
	off(eventName, callback) {
		// TODO: Si no existe el evento, retornar
		// TODO: Filtrar callback del array
		// TODO: Si el array queda vacío, eliminar entrada del Map
	}

	/**
	 * TODO: Emitir evento
	 * @param {string} eventName
	 * @param {...*} args - Argumentos para callbacks
	 */
	emit(eventName, ...args) {
		// TODO: Si no hay callbacks, retornar
		// TODO: Ejecutar todos los callbacks con args
		// this.events.get(eventName)?.forEach(callback => callback(...args));
	}

	/**
	 * TODO: Limpiar todos los eventos
	 */
	clear() {
		// TODO: Limpiar Map
		// this.events.clear();
	}
}

// ============================================
// 7. STRATEGY PATTERN - Render Strategies
// ============================================

/**
 * TODO: Implementa RenderStrategy base
 */
class RenderStrategy {
	render(component) {
		throw new Error('render() must be implemented');
	}
}

/**
 * TODO: Implementa HTMLRenderStrategy
 * Renderiza componentes como HTML strings
 */
class HTMLRenderStrategy extends RenderStrategy {
	render(component) {
		// TODO: Llamar component.render()
		// TODO: Retornar HTML string
	}
}

/**
 * TODO: Implementa JSONRenderStrategy
 * Renderiza componentes como JSON
 */
class JSONRenderStrategy extends RenderStrategy {
	render(component) {
		// TODO: Llamar component.toJSON()
		// TODO: Convertir a JSON string
		// return JSON.stringify(component.toJSON(), null, 2);
	}
}

/**
 * TODO: Implementa VirtualDOMStrategy
 * Renderiza como estructura de Virtual DOM
 */
class VirtualDOMStrategy extends RenderStrategy {
	render(component) {
		// TODO: Crear objeto Virtual DOM
		// return {
		//   type: component.constructor.name,
		//   props: component.props,
		//   children: component.children.map(child => this.render(child))
		// };
	}
}

/**
 * TODO: Implementa Renderer
 * Context para Strategy Pattern
 */
class Renderer {
	constructor(strategy) {
		// TODO: Guardar strategy
		// this.strategy = strategy || new HTMLRenderStrategy();
	}

	/**
	 * TODO: Cambiar estrategia
	 * @param {RenderStrategy} strategy
	 */
	setStrategy(strategy) {
		// TODO: Actualizar strategy
	}

	/**
	 * TODO: Renderizar componente
	 * @param {Component} component
	 */
	render(component) {
		// TODO: Delegar a strategy.render(component)
	}
}

// ============================================
// 8. COMMAND PATTERN - Action System
// ============================================

/**
 * TODO: Implementa Command base
 */
class Command {
	execute() {
		throw new Error('execute() must be implemented');
	}

	undo() {
		throw new Error('undo() must be implemented');
	}

	getDescription() {
		return 'Command';
	}
}

/**
 * TODO: Implementa CreateComponentCommand
 */
class CreateComponentCommand extends Command {
	constructor(parent, component) {
		super();
		// TODO: Guardar parent y component
		// this.parent = parent;
		// this.component = component;
	}

	execute() {
		// TODO: Agregar component a parent
		// this.parent.addChild(this.component);
	}

	undo() {
		// TODO: Remover component de parent
		// this.parent.removeChild(this.component);
	}

	getDescription() {
		return `Create ${this.component.constructor.name}`;
	}
}

/**
 * TODO: Implementa RemoveComponentCommand
 */
class RemoveComponentCommand extends Command {
	constructor(parent, component) {
		super();
		// TODO: Guardar parent y component
		// TODO: Guardar index donde estaba
	}

	execute() {
		// TODO: Remover component de parent
		// TODO: Guardar index para undo
	}

	undo() {
		// TODO: Re-agregar component en index original
	}

	getDescription() {
		return `Remove ${this.component.constructor.name}`;
	}
}

/**
 * TODO: Implementa UpdatePropsCommand
 */
class UpdatePropsCommand extends Command {
	constructor(component, newProps) {
		super();
		// TODO: Guardar component y newProps
		// TODO: Guardar oldProps para undo
	}

	execute() {
		// TODO: Guardar props actuales en oldProps
		// TODO: Actualizar props del component
		// TODO: Llamar update()
	}

	undo() {
		// TODO: Restaurar oldProps
		// TODO: Llamar update()
	}

	getDescription() {
		return `Update props of ${this.component.constructor.name}`;
	}
}

/**
 * TODO: Implementa CommandHistory
 * Gestiona undo/redo de comandos
 */
class CommandHistory {
	constructor() {
		// TODO: Inicializar array history
		// TODO: Inicializar currentIndex = -1
	}

	/**
	 * TODO: Ejecutar comando
	 * @param {Command} command
	 */
	execute(command) {
		// TODO: Eliminar comandos después de currentIndex (si hicimos undo)
		// this.history = this.history.slice(0, this.currentIndex + 1);
		// TODO: Ejecutar comando
		// command.execute();
		// TODO: Agregar a history
		// TODO: Incrementar currentIndex
	}

	/**
	 * TODO: Deshacer último comando
	 */
	undo() {
		// TODO: Verificar que hay comandos para deshacer
		// if (this.currentIndex < 0) return false;
		// TODO: Obtener comando actual
		// TODO: Llamar undo()
		// TODO: Decrementar currentIndex
		// TODO: Retornar true
	}

	/**
	 * TODO: Rehacer comando
	 */
	redo() {
		// TODO: Verificar que hay comandos para rehacer
		// if (this.currentIndex >= this.history.length - 1) return false;
		// TODO: Incrementar currentIndex
		// TODO: Obtener comando
		// TODO: Llamar execute()
		// TODO: Retornar true
	}

	/**
	 * TODO: Obtener historial
	 */
	getHistory() {
		// TODO: Retornar array con descripción de comandos
		// return this.history.map((cmd, i) => ({
		//   index: i,
		//   description: cmd.getDescription(),
		//   active: i <= this.currentIndex
		// }));
	}

	/**
	 * TODO: Limpiar historial
	 */
	clear() {
		// TODO: Vaciar history
		// TODO: Resetear currentIndex
	}
}

// ============================================
// 9. DECORATOR PATTERN - Component Decorators
// ============================================

/**
 * TODO: Implementa ComponentDecorator base
 * Envuelve un componente y agrega funcionalidad
 */
class ComponentDecorator extends Component {
	constructor(component) {
		super(component.props);
		// TODO: Guardar componente decorado
		// this.component = component;
	}

	/**
	 * TODO: Delegar render al componente decorado
	 */
	render() {
		// TODO: Retornar this.component.render()
	}
}

/**
 * TODO: Implementa LoggingDecorator
 * Agrega logging a componente
 */
class LoggingDecorator extends ComponentDecorator {
	constructor(component) {
		super(component);
		// TODO: Inicializar array de logs
		// this.logs = [];
	}

	/**
	 * TODO: Override render con logging
	 */
	render() {
		// TODO: Log antes de render
		// this.logs.push({ action: 'render', timestamp: Date.now() });
		// TODO: Llamar render del component
		// const result = this.component.render();
		// TODO: Log después de render
		// TODO: Retornar result
	}

	/**
	 * TODO: Método para obtener logs
	 */
	getLogs() {
		// TODO: Retornar copia de logs
	}
}

/**
 * TODO: Implementa ValidationDecorator
 * Valida props del componente
 */
class ValidationDecorator extends ComponentDecorator {
	constructor(component, validationRules) {
		super(component);
		// TODO: Guardar validationRules
		// this.validationRules = validationRules;
		// TODO: Inicializar errors array
		// this.errors = [];
	}

	/**
	 * TODO: Override render con validación
	 */
	render() {
		// TODO: Limpiar errors
		// this.errors = [];
		// TODO: Validar props según rules
		// for (const [key, rule] of Object.entries(this.validationRules)) {
		//   const result = rule(this.component.props[key]);
		//   if (result !== true) {
		//     this.errors.push({ prop: key, error: result });
		//   }
		// }
		// TODO: Si hay errores, lanzar o retornar mensaje
		// if (this.errors.length > 0) {
		//   throw new Error(`Validation failed: ${JSON.stringify(this.errors)}`);
		// }
		// TODO: Si no hay errores, renderizar
	}

	/**
	 * TODO: Obtener errores de validación
	 */
	getErrors() {
		// TODO: Retornar errors
	}
}

/**
 * TODO: Implementa CachingDecorator
 * Cachea resultado de render
 */
class CachingDecorator extends ComponentDecorator {
	constructor(component) {
		super(component);
		// TODO: Inicializar cache
		// this.cache = null;
		// TODO: Inicializar cacheTime
		// this.cacheTime = null;
		// TODO: Configurar TTL (time to live) en ms
		// this.ttl = 5000; // 5 segundos
	}

	/**
	 * TODO: Override render con caching
	 */
	render() {
		// TODO: Verificar si hay cache válido
		// const now = Date.now();
		// if (this.cache && this.cacheTime && (now - this.cacheTime < this.ttl)) {
		//   return this.cache;
		// }
		// TODO: Si no hay cache o expiró, renderizar
		// this.cache = this.component.render();
		// this.cacheTime = now;
		// TODO: Retornar cache
	}

	/**
	 * TODO: Método para invalidar cache
	 */
	invalidateCache() {
		// TODO: Limpiar cache
		// this.cache = null;
		// this.cacheTime = null;
	}
}

// ============================================
// 10. PROXY PATTERN - Lazy Component
// ============================================

/**
 * TODO: Implementa LazyComponent (Virtual Proxy)
 * Carga componente solo cuando se necesita
 */
class LazyComponent {
	constructor(componentType, props, factory) {
		// TODO: Guardar componentType, props, factory
		// TODO: Inicializar realComponent = null (no creado todavía)
		// TODO: Inicializar isLoaded = false
	}

	/**
	 * TODO: Método load
	 * Crea el componente real
	 */
	load() {
		// TODO: Si ya está loaded, retornar
		// if (this.isLoaded) return;
		// TODO: Crear componente usando factory
		// this.realComponent = this.factory.create(this.componentType, this.props);
		// TODO: Marcar isLoaded = true
	}

	/**
	 * TODO: Método render
	 * Carga automáticamente si es necesario
	 */
	render() {
		// TODO: Si no está loaded, cargar
		// if (!this.isLoaded) this.load();
		// TODO: Delegar render a realComponent
		// return this.realComponent.render();
	}

	/**
	 * TODO: Proxy para otros métodos
	 * Interceptar llamadas y cargar si es necesario
	 */
	addChild(child) {
		// TODO: Cargar si es necesario
		// TODO: Delegar a realComponent
	}

	mount() {
		// TODO: Cargar si es necesario
		// TODO: Delegar a realComponent
	}
}

// ============================================
// 11. ADAPTER PATTERN - Theme Adapter
// ============================================

/**
 * TODO: Implementa ThemeAdapter
 * Adapta diferentes sistemas de temas
 */

/**
 * Sistema de tema antiguo (legacy)
 */
class LegacyTheme {
	constructor() {
		this.background_color = '#ffffff';
		this.text_color = '#000000';
		this.button_bg = '#007bff';
	}

	get_background() {
		return this.background_color;
	}

	get_text() {
		return this.text_color;
	}
}

/**
 * Sistema de tema moderno (nuevo)
 */
class ModernTheme {
	constructor() {
		this.colors = {
			background: '#ffffff',
			text: '#000000',
			primary: '#007bff',
			secondary: '#6c757d',
		};
	}

	getColor(key) {
		return this.colors[key];
	}
}

/**
 * TODO: Implementa ThemeAdapter
 * Adapta LegacyTheme a interfaz moderna
 */
class ThemeAdapter {
	constructor(legacyTheme) {
		// TODO: Guardar legacyTheme
		// this.legacyTheme = legacyTheme;
	}

	/**
	 * TODO: Método getColor (interfaz moderna)
	 * Adapta llamadas legacy
	 */
	getColor(key) {
		// TODO: Mapear keys modernos a métodos legacy
		// switch (key) {
		//   case 'background':
		//     return this.legacyTheme.get_background();
		//   case 'text':
		//     return this.legacyTheme.get_text();
		//   case 'primary':
		//     return this.legacyTheme.button_bg;
		//   default:
		//     return '#000000';
		// }
	}
}

// ============================================
// 12. MEDIATOR PATTERN - Component Mediator
// ============================================

/**
 * TODO: Implementa ComponentMediator
 * Centraliza comunicación entre componentes
 */
class ComponentMediator {
	constructor() {
		// TODO: Inicializar Map de componentes
		// this.components = new Map();
		// TODO: Inicializar EventEmitter para comunicación
		// this.eventBus = new EventEmitter();
	}

	/**
	 * TODO: Registrar componente
	 * @param {string} name - Nombre del componente
	 * @param {Component} component - Instancia del componente
	 */
	register(name, component) {
		// TODO: Guardar en Map
		// TODO: Retornar this (chaining)
	}

	/**
	 * TODO: Enviar mensaje entre componentes
	 * @param {string} from - Nombre del remitente
	 * @param {string} to - Nombre del destinatario
	 * @param {string} message - Mensaje
	 * @param {*} data - Datos adicionales
	 */
	send(from, to, message, data) {
		// TODO: Obtener componente destinatario
		// const recipient = this.components.get(to);
		// TODO: Si existe, emitir evento
		// if (recipient) {
		//   this.eventBus.emit(`message:${to}`, { from, message, data });
		// }
	}

	/**
	 * TODO: Broadcast a todos los componentes
	 * @param {string} from - Remitente
	 * @param {string} message - Mensaje
	 * @param {*} data - Datos
	 */
	broadcast(from, message, data) {
		// TODO: Emitir evento global
		// this.eventBus.emit('broadcast', { from, message, data });
	}

	/**
	 * TODO: Suscribirse a mensajes para un componente
	 * @param {string} componentName
	 * @param {Function} callback
	 */
	subscribe(componentName, callback) {
		// TODO: Suscribirse al eventBus
		// return this.eventBus.on(`message:${componentName}`, callback);
	}

	/**
	 * TODO: Suscribirse a broadcasts
	 * @param {Function} callback
	 */
	subscribeToBroadcast(callback) {
		// TODO: Suscribirse a evento broadcast
		// return this.eventBus.on('broadcast', callback);
	}
}

// ============================================
// 13. ITERATOR PATTERN - Component Iterator
// ============================================

/**
 * TODO: Implementa ComponentIterator
 * Itera sobre árbol de componentes
 */
class ComponentIterator {
	constructor(rootComponent) {
		// TODO: Guardar rootComponent
		// this.root = rootComponent;
	}

	/**
	 * TODO: Implementar Symbol.iterator para for...of
	 */
	*[Symbol.iterator]() {
		// TODO: Usar generator para iterar recursivamente
		// TODO: Yield root primero
		// yield this.root;
		// TODO: Yield cada child recursivamente
		// for (const child of this.root.children) {
		//   yield* new ComponentIterator(child);
		// }
	}

	/**
	 * TODO: Implementar breadth-first iterator
	 */
	*breadthFirst() {
		// TODO: Usar queue (FIFO)
		// const queue = [this.root];
		// TODO: Mientras haya elementos en queue
		// while (queue.length > 0) {
		//   const current = queue.shift();
		//   yield current;
		//   queue.push(...current.children);
		// }
	}

	/**
	 * TODO: Implementar depth-first iterator
	 */
	*depthFirst() {
		// TODO: Usar stack (LIFO) o recursión
		// yield this.root;
		// for (const child of this.root.children) {
		//   yield* new ComponentIterator(child).depthFirst();
		// }
	}

	/**
	 * TODO: Filtrar componentes por tipo
	 * @param {string} type - Nombre del tipo (Button, Input, etc.)
	 */
	*filterByType(type) {
		// TODO: Iterar y filtrar por constructor.name
		// for (const component of this) {
		//   if (component.constructor.name === type) {
		//     yield component;
		//   }
		// }
	}
}

// ============================================
// 14. FACADE PATTERN - Framework Facade
// ============================================

/**
 * TODO: Implementa FrameworkFacade
 * API simplificada para todo el framework
 */
class FrameworkFacade {
	constructor() {
		// TODO: Inicializar todos los subsistemas
		// this.registry = new ComponentRegistry();
		// this.factory = new ComponentFactory();
		// this.renderer = new Renderer();
		// this.commandHistory = new CommandHistory();
		// this.mediator = new ComponentMediator();
		// this.eventBus = new EventEmitter();
		// TODO: Registrar componentes básicos
		// this.registerDefaultComponents();
	}

	/**
	 * TODO: Registrar componentes por defecto
	 */
	registerDefaultComponents() {
		// TODO: Registrar Button, Input, Panel, Form
		// this.factory.register('button', Button);
		// this.factory.register('input', Input);
		// this.factory.register('panel', Panel);
		// this.factory.register('form', Form);
	}

	/**
	 * TODO: Crear componente (método simplificado)
	 * @param {string} type
	 * @param {Object} props
	 */
	create(type, props) {
		// TODO: Delegar a factory
		// return this.factory.create(type, props);
	}

	/**
	 * TODO: Crear componente con builder
	 * @param {string} type
	 */
	build(type) {
		// TODO: Retornar nuevo ComponentBuilder
		// return new ComponentBuilder(type);
	}

	/**
	 * TODO: Renderizar componente
	 * @param {Component} component
	 * @param {string} format - 'html', 'json', 'vdom'
	 */
	render(component, format = 'html') {
		// TODO: Configurar strategy según format
		// switch (format) {
		//   case 'html':
		//     this.renderer.setStrategy(new HTMLRenderStrategy());
		//     break;
		//   case 'json':
		//     this.renderer.setStrategy(new JSONRenderStrategy());
		//     break;
		//   case 'vdom':
		//     this.renderer.setStrategy(new VirtualDOMStrategy());
		//     break;
		// }
		// TODO: Renderizar
		// return this.renderer.render(component);
	}

	/**
	 * TODO: Ejecutar comando
	 * @param {Command} command
	 */
	execute(command) {
		// TODO: Delegar a commandHistory
		// this.commandHistory.execute(command);
	}

	/**
	 * TODO: Deshacer última acción
	 */
	undo() {
		// TODO: Delegar a commandHistory
		// return this.commandHistory.undo();
	}

	/**
	 * TODO: Rehacer acción
	 */
	redo() {
		// TODO: Delegar a commandHistory
		// return this.commandHistory.redo();
	}

	/**
	 * TODO: Obtener estadísticas del framework
	 */
	getStats() {
		// TODO: Recopilar stats de todos los subsistemas
		// return {
		//   registry: this.registry.getStats(),
		//   commands: this.commandHistory.getHistory().length,
		//   components: this.registry.list()
		// };
	}

	/**
	 * TODO: Limpiar todo
	 */
	clear() {
		// TODO: Limpiar commandHistory
		// TODO: Limpiar eventBus
	}
}

// ============================================
// TESTING & DEMO
// ============================================

/**
 * TODO: Implementa función de demostración
 * Prueba todas las funcionalidades del framework
 */
function runDemo() {
	console.log('='.repeat(60));
	console.log('🎨 COMPONENT FRAMEWORK - DEMO');
	console.log('='.repeat(60));

	// TODO: 1. Crear instancia de FrameworkFacade
	console.log('\n1️⃣  Inicializando Framework...');
	// const framework = new FrameworkFacade();

	// TODO: 2. Crear componentes usando Factory
	console.log('\n2️⃣  Creando componentes con Factory...');
	// const button = framework.create('button', { text: 'Click me', className: 'btn-primary' });
	// const input = framework.create('input', { placeholder: 'Enter text', type: 'text' });

	// TODO: 3. Construir componente complejo con Builder
	console.log('\n3️⃣  Construyendo formulario con Builder...');
	// const form = framework.build('form')
	//   .setProps({ action: '/submit', method: 'POST' })
	//   .addChild(input)
	//   .addChild(button)
	//   .build();

	// TODO: 4. Renderizar con diferentes estrategias
	console.log('\n4️⃣  Renderizando componentes...');
	// console.log('HTML:', framework.render(form, 'html'));
	// console.log('JSON:', framework.render(form, 'json'));

	// TODO: 5. Probar Command Pattern (undo/redo)
	console.log('\n5️⃣  Probando sistema de comandos...');
	// const panel = framework.create('panel', { className: 'container' });
	// const createCmd = new CreateComponentCommand(panel, button);
	// framework.execute(createCmd);
	// console.log('Componentes en panel:', panel.children.length);
	// framework.undo();
	// console.log('Después de undo:', panel.children.length);
	// framework.redo();
	// console.log('Después de redo:', panel.children.length);

	// TODO: 6. Probar Observer Pattern (eventos)
	console.log('\n6️⃣  Probando sistema de eventos...');
	// const eventBus = new EventEmitter();
	// eventBus.on('buttonClick', (data) => {
	//   console.log('Button clicked:', data);
	// });
	// eventBus.emit('buttonClick', { buttonId: button.id });

	// TODO: 7. Probar Decorator Pattern
	console.log('\n7️⃣  Probando decoradores...');
	// const loggedButton = new LoggingDecorator(button);
	// loggedButton.render();
	// console.log('Logs:', loggedButton.getLogs());

	// TODO: 8. Probar Iterator Pattern
	console.log('\n8️⃣  Probando iteradores...');
	// const iterator = new ComponentIterator(form);
	// console.log('Todos los componentes:');
	// for (const component of iterator) {
	//   console.log('-', component.constructor.name, component.id);
	// }

	// TODO: 9. Probar Mediator Pattern
	console.log('\n9️⃣  Probando mediator...');
	// const mediator = new ComponentMediator();
	// mediator.register('button1', button);
	// mediator.register('input1', input);
	// mediator.subscribe('input1', (msg) => {
	//   console.log('Input recibió:', msg);
	// });
	// mediator.send('button1', 'input1', 'Hello from button!', { value: 123 });

	// TODO: 10. Mostrar estadísticas finales
	console.log('\n🔟 Estadísticas del Framework:');
	// console.log(framework.getStats());

	console.log('\n' + '='.repeat(60));
	console.log('✅ DEMO COMPLETADO');
	console.log('='.repeat(60));
}

/**
 * TODO: Implementa tests unitarios básicos
 */
function runTests() {
	console.log('\n' + '='.repeat(60));
	console.log('🧪 RUNNING TESTS');
	console.log('='.repeat(60));

	let passed = 0;
	let failed = 0;

	// TODO: Test 1 - Singleton Pattern
	console.log('\nTest 1: ComponentRegistry Singleton');
	try {
		// const registry1 = new ComponentRegistry();
		// const registry2 = new ComponentRegistry();
		// console.assert(registry1 === registry2, 'Should be same instance');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	// TODO: Test 2 - Factory Pattern
	console.log('\nTest 2: ComponentFactory');
	try {
		// const factory = new ComponentFactory();
		// factory.register('button', Button);
		// const btn = factory.create('button', { text: 'Test' });
		// console.assert(btn instanceof Button, 'Should create Button instance');
		// console.assert(btn.props.text === 'Test', 'Should have correct props');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	// TODO: Test 3 - Builder Pattern
	console.log('\nTest 3: ComponentBuilder');
	try {
		// const builder = new ComponentBuilder('panel');
		// const panel = builder
		//   .setProp('className', 'test')
		//   .build();
		// console.assert(panel instanceof Panel, 'Should create Panel');
		// console.assert(panel.props.className === 'test', 'Should have props');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	// TODO: Test 4 - Prototype Pattern
	console.log('\nTest 4: Component Cloning');
	try {
		// const button = new Button({ text: 'Original' });
		// const clone = button.clone();
		// console.assert(clone !== button, 'Should be different instance');
		// console.assert(clone.props.text === 'Original', 'Should have same props');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	// TODO: Test 5 - Observer Pattern
	console.log('\nTest 5: EventEmitter');
	try {
		// const emitter = new EventEmitter();
		// let triggered = false;
		// emitter.on('test', () => { triggered = true; });
		// emitter.emit('test');
		// console.assert(triggered === true, 'Should trigger event');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	// TODO: Test 6 - Command Pattern
	console.log('\nTest 6: CommandHistory');
	try {
		// const history = new CommandHistory();
		// const parent = new Panel({});
		// const child = new Button({ text: 'Test' });
		// const cmd = new CreateComponentCommand(parent, child);
		// history.execute(cmd);
		// console.assert(parent.children.length === 1, 'Should add child');
		// history.undo();
		// console.assert(parent.children.length === 0, 'Should remove child');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	// TODO: Test 7 - Strategy Pattern
	console.log('\nTest 7: RenderStrategy');
	try {
		// const button = new Button({ text: 'Test' });
		// const renderer = new Renderer(new HTMLRenderStrategy());
		// const html = renderer.render(button);
		// console.assert(typeof html === 'string', 'Should return HTML string');
		// console.assert(html.includes('Test'), 'Should include button text');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	// TODO: Test 8 - Composite Pattern
	console.log('\nTest 8: Component Tree');
	try {
		// const parent = new Panel({});
		// const child1 = new Button({ text: 'Child 1' });
		// const child2 = new Button({ text: 'Child 2' });
		// parent.addChild(child1);
		// parent.addChild(child2);
		// console.assert(parent.children.length === 2, 'Should have 2 children');
		// console.assert(child1.parent === parent, 'Child should have parent ref');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	// TODO: Test 9 - Iterator Pattern
	console.log('\nTest 9: ComponentIterator');
	try {
		// const parent = new Panel({});
		// parent.addChild(new Button({ text: 'Btn1' }));
		// parent.addChild(new Button({ text: 'Btn2' }));
		// const iterator = new ComponentIterator(parent);
		// const components = [...iterator];
		// console.assert(components.length === 3, 'Should iterate all components');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	// TODO: Test 10 - Facade Pattern
	console.log('\nTest 10: FrameworkFacade');
	try {
		// const framework = new FrameworkFacade();
		// const button = framework.create('button', { text: 'Test' });
		// console.assert(button instanceof Button, 'Should create via facade');
		// const html = framework.render(button);
		// console.assert(typeof html === 'string', 'Should render via facade');
		// passed++;
		// console.log('✅ PASS');
	} catch (error) {
		failed++;
		console.log('❌ FAIL:', error.message);
	}

	console.log('\n' + '='.repeat(60));
	console.log(`📊 TEST RESULTS: ${passed} passed, ${failed} failed`);
	console.log('='.repeat(60));
}

// ============================================
// EXPORT & RUN
// ============================================

// Si se ejecuta directamente (no como módulo)
if (typeof module !== 'undefined' && require.main === module) {
	console.log('\n🚀 Starting Component Framework Project...\n');

	// Descomentar para ejecutar demo
	// runDemo();

	// Descomentar para ejecutar tests
	// runTests();

	console.log(
		'\n💡 TIP: Implementa todos los TODOs y luego descomenta runDemo() y runTests()',
	);
	console.log('📝 Total TODOs: ~120');
	console.log('🎯 Patrones implementados: 14');
	console.log('✨ ¡Buena suerte!\n');
}

// Exportar para uso como módulo
if (typeof module !== 'undefined' && module.exports) {
	module.exports = {
		// Core
		Component,
		Button,
		Input,
		Panel,
		Form,

		// Patterns
		ComponentRegistry,
		ComponentFactory,
		ComponentBuilder,
		EventEmitter,
		Renderer,
		HTMLRenderStrategy,
		JSONRenderStrategy,
		VirtualDOMStrategy,
		Command,
		CommandHistory,
		CreateComponentCommand,
		RemoveComponentCommand,
		UpdatePropsCommand,
		ComponentDecorator,
		LoggingDecorator,
		ValidationDecorator,
		CachingDecorator,
		LazyComponent,
		ThemeAdapter,
		ComponentMediator,
		ComponentIterator,
		FrameworkFacade,

		// Utils
		generateId,
		deepClone,

		// Demo & Tests
		runDemo,
		runTests,
	};
}
