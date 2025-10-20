/*
 * =====================================================
 * PROYECTO: Dashboard Interactivo con Componentes Web
 * =====================================================
 *
 * Este proyecto implementa un dashboard completo usando DOM y Browser APIs.
 * Incluye componentes reutilizables, manejo de eventos, storage, y más.
 *
 * COMPONENTES A IMPLEMENTAR:
 *
 * 1. COMPONENT BASE:
 *    - Clase base para todos los componentes
 *    - Lifecycle hooks (mount, unmount, update)
 *    - Event delegation
 *
 * 2. NOTIFICATION SYSTEM:
 *    - Toast notifications
 *    - Auto-dismiss con timer
 *    - Tipos: success, error, warning, info
 *
 * 3. MODAL:
 *    - Modal dialog reutilizable
 *    - Backdrop con close al hacer click
 *    - Animaciones CSS
 *
 * 4. DATA TABLE:
 *    - Tabla con datos dinámicos
 *    - Sorting, filtering, pagination
 *    - Row actions
 *
 * 5. CHART:
 *    - Gráfico simple con Canvas
 *    - Bar chart y line chart
 *
 * 6. TODO LIST:
 *    - CRUD de tareas
 *    - Drag & drop para reordenar
 *    - LocalStorage persistence
 *
 * 7. IMAGE GALLERY:
 *    - Galería con lazy loading
 *    - Lightbox para zoom
 *    - Intersection Observer
 *
 * 8. DASHBOARD:
 *    - Integra todos los componentes
 *    - Layout responsivo
 *    - Theme switcher (dark/light)
 *
 * INSTRUCCIONES:
 * 1. Lee cada TODO cuidadosamente
 * 2. Implementa usando vanilla JavaScript
 * 3. Usa querySelector, addEventListener, classList, etc.
 * 4. Prueba en el navegador (abrir index.html)
 */

// =====================================================
// 1. COMPONENT BASE
// =====================================================

class Component {
	constructor(selector) {
		this.selector = selector;
		this.el = null;
		this.state = {};
		this.eventListeners = [];
	}

	/**
	 * TODO 1: Implementar mount (montar componente)
	 *
	 * Debe:
	 * - Encontrar elemento en DOM (querySelector)
	 * - Guardar en this.el
	 * - Llamar render()
	 * - Llamar attachEvents()
	 *
	 * Pista:
	 * this.el = document.querySelector(this.selector);
	 * if (!this.el) throw new Error(`Elemento ${this.selector} no encontrado`);
	 * this.render();
	 * this.attachEvents();
	 */
	mount() {
		// TODO: Implementar mount
	}

	/**
	 * TODO 2: Implementar render (debe ser sobrescrito por subclases)
	 */
	render() {
		// TODO: Sobrescribir en subclases
	}

	/**
	 * TODO 3: Implementar attachEvents (debe ser sobrescrito)
	 */
	attachEvents() {
		// TODO: Sobrescribir en subclases
	}

	/**
	 * TODO 4: Implementar unmount (desmontar componente)
	 *
	 * Debe:
	 * - Remover todos los event listeners
	 * - Limpiar el contenido del elemento
	 * - Resetear this.el a null
	 *
	 * Pista:
	 * this.eventListeners.forEach(({ el, event, handler }) => {
	 *   el.removeEventListener(event, handler);
	 * });
	 * this.eventListeners = [];
	 */
	unmount() {
		// TODO: Implementar unmount
	}

	/**
	 * TODO 5: Implementar setState (actualizar estado y re-renderizar)
	 *
	 * Debe:
	 * - Merge newState con this.state
	 * - Llamar render() de nuevo
	 *
	 * Pista:
	 * this.state = { ...this.state, ...newState };
	 * this.render();
	 */
	setState(newState) {
		// TODO: Implementar setState
	}

	/**
	 * Helper: addEventListener con tracking
	 */
	addEvent(el, event, handler) {
		el.addEventListener(event, handler);
		this.eventListeners.push({ el, event, handler });
	}
}

// =====================================================
// 2. NOTIFICATION SYSTEM
// =====================================================

class NotificationSystem extends Component {
	constructor(selector) {
		super(selector);
		this.notifications = [];
	}

	/**
	 * TODO 6: Implementar show (mostrar notificación)
	 *
	 * Debe:
	 * - Crear objeto de notificación con id, mensaje, tipo, timestamp
	 * - Agregar a this.notifications
	 * - Renderizar
	 * - Auto-dismiss después de `duration` ms
	 *
	 * Pista:
	 * const notification = {
	 *   id: Date.now(),
	 *   mensaje,
	 *   tipo: tipo || 'info', // success, error, warning, info
	 *   timestamp: Date.now()
	 * };
	 *
	 * this.notifications.push(notification);
	 * this.render();
	 *
	 * setTimeout(() => this.hide(notification.id), duration);
	 */
	show(mensaje, tipo = 'info', duration = 3000) {
		// TODO: Implementar show
	}

	/**
	 * TODO 7: Implementar hide (ocultar notificación)
	 *
	 * Debe:
	 * - Remover notificación de array por id
	 * - Re-renderizar
	 */
	hide(id) {
		// TODO: Implementar hide
	}

	/**
	 * TODO 8: Implementar render
	 *
	 * Debe:
	 * - Generar HTML para todas las notificaciones
	 * - Cada notificación debe tener clase según tipo
	 * - Botón X para cerrar
	 *
	 * Pista HTML:
	 * <div class="notification notification-${tipo}">
	 *   <span>${mensaje}</span>
	 *   <button class="close" data-id="${id}">×</button>
	 * </div>
	 */
	render() {
		// TODO: Implementar render
	}

	/**
	 * TODO 9: Implementar attachEvents
	 *
	 * Debe:
	 * - Event delegation en el contenedor
	 * - Click en botón close → hide(id)
	 */
	attachEvents() {
		// TODO: Implementar attachEvents
	}
}

// =====================================================
// 3. MODAL
// =====================================================

class Modal extends Component {
	constructor(selector) {
		super(selector);
		this.state = {
			isOpen: false,
			title: '',
			content: '',
		};
	}

	/**
	 * TODO 10: Implementar open (abrir modal)
	 *
	 * Debe:
	 * - Actualizar state con title y content
	 * - Agregar clase 'open' al modal
	 * - Prevenir scroll del body
	 *
	 * Pista:
	 * this.setState({ isOpen: true, title, content });
	 * this.el.classList.add('open');
	 * document.body.style.overflow = 'hidden';
	 */
	open(title, content) {
		// TODO: Implementar open
	}

	/**
	 * TODO 11: Implementar close (cerrar modal)
	 */
	close() {
		// TODO: Implementar close
		// Remover clase 'open'
		// Restaurar scroll del body
	}

	/**
	 * TODO 12: Implementar render
	 *
	 * HTML esperado:
	 * <div class="modal-backdrop">
	 *   <div class="modal-content">
	 *     <div class="modal-header">
	 *       <h3>${title}</h3>
	 *       <button class="close">×</button>
	 *     </div>
	 *     <div class="modal-body">
	 *       ${content}
	 *     </div>
	 *   </div>
	 * </div>
	 */
	render() {
		// TODO: Implementar render
	}

	/**
	 * TODO 13: Implementar attachEvents
	 *
	 * Debe:
	 * - Click en botón close → close()
	 * - Click en backdrop → close()
	 * - ESC key → close()
	 */
	attachEvents() {
		// TODO: Implementar attachEvents
	}
}

// =====================================================
// 4. DATA TABLE
// =====================================================

class DataTable extends Component {
	constructor(selector, columns, data) {
		super(selector);
		this.columns = columns; // [{ key: 'nombre', label: 'Nombre', sortable: true }]
		this.state = {
			data: data || [],
			sortKey: null,
			sortOrder: 'asc',
			filterText: '',
			currentPage: 1,
			pageSize: 10,
		};
	}

	/**
	 * TODO 14: Implementar sort (ordenar datos)
	 *
	 * Debe:
	 * - Si es la misma columna, invertir orden
	 * - Si es columna nueva, ordenar ascendente
	 * - Actualizar state y re-renderizar
	 *
	 * Pista:
	 * const sortOrder = this.state.sortKey === key && this.state.sortOrder === 'asc' ? 'desc' : 'asc';
	 * const sorted = [...this.state.data].sort((a, b) => {
	 *   if (sortOrder === 'asc') return a[key] > b[key] ? 1 : -1;
	 *   return a[key] < b[key] ? 1 : -1;
	 * });
	 * this.setState({ data: sorted, sortKey: key, sortOrder });
	 */
	sort(key) {
		// TODO: Implementar sort
	}

	/**
	 * TODO 15: Implementar filter (filtrar datos)
	 *
	 * Debe:
	 * - Actualizar state.filterText
	 * - Re-renderizar (el filtro se aplica en getFilteredData)
	 */
	filter(text) {
		// TODO: Implementar filter
	}

	/**
	 * TODO 16: Implementar getFilteredData
	 *
	 * Debe:
	 * - Filtrar data según filterText
	 * - Buscar en todas las columnas
	 * - Retornar array filtrado
	 */
	getFilteredData() {
		// TODO: Implementar getFilteredData
	}

	/**
	 * TODO 17: Implementar getPaginatedData
	 *
	 * Debe:
	 * - Obtener datos filtrados
	 * - Aplicar paginación (slice)
	 * - Retornar página actual
	 */
	getPaginatedData() {
		// TODO: Implementar getPaginatedData
	}

	/**
	 * TODO 18: Implementar render
	 *
	 * Debe:
	 * - Renderizar input de búsqueda
	 * - Renderizar tabla con headers (sortable)
	 * - Renderizar filas paginadas
	 * - Renderizar controles de paginación
	 */
	render() {
		// TODO: Implementar render
	}

	attachEvents() {
		// TODO: Implementar eventos para sort, filter, pagination
	}
}

// =====================================================
// 5. SIMPLE CHART (Canvas)
// =====================================================

class SimpleChart extends Component {
	constructor(selector, data, options = {}) {
		super(selector);
		this.data = data; // [{ label: 'Ene', value: 100 }, ...]
		this.options = {
			type: options.type || 'bar', // 'bar' o 'line'
			color: options.color || '#3498db',
			width: options.width || 600,
			height: options.height || 400,
		};
		this.canvas = null;
		this.ctx = null;
	}

	/**
	 * TODO 19: Implementar render (crear canvas)
	 *
	 * Debe:
	 * - Crear elemento <canvas>
	 * - Configurar width y height
	 * - Obtener contexto 2D
	 * - Llamar drawChart()
	 */
	render() {
		// TODO: Crear canvas y dibujar
	}

	/**
	 * TODO 20: Implementar drawChart
	 *
	 * Debe:
	 * - Si type es 'bar', llamar drawBarChart()
	 * - Si type es 'line', llamar drawLineChart()
	 */
	drawChart() {
		// TODO: Implementar según tipo
	}

	/**
	 * TODO 21: Implementar drawBarChart
	 *
	 * Debe:
	 * - Calcular ancho de cada barra
	 * - Calcular altura proporcional al valor
	 * - Dibujar barras con ctx.fillRect()
	 * - Dibujar labels con ctx.fillText()
	 *
	 * Pista:
	 * const barWidth = this.canvas.width / this.data.length;
	 * const maxValue = Math.max(...this.data.map(d => d.value));
	 * this.data.forEach((item, index) => {
	 *   const barHeight = (item.value / maxValue) * (this.canvas.height - 40);
	 *   const x = index * barWidth;
	 *   const y = this.canvas.height - barHeight - 20;
	 *   this.ctx.fillStyle = this.options.color;
	 *   this.ctx.fillRect(x, y, barWidth - 10, barHeight);
	 * });
	 */
	drawBarChart() {
		// TODO: Implementar bar chart
	}

	/**
	 * TODO 22: Implementar drawLineChart
	 *
	 * Debe:
	 * - Calcular posiciones de puntos
	 * - Dibujar línea con ctx.beginPath(), lineTo(), stroke()
	 * - Dibujar puntos con ctx.arc()
	 */
	drawLineChart() {
		// TODO: Implementar line chart
	}
}

// =====================================================
// 6. TODO LIST
// =====================================================

class TodoList extends Component {
	constructor(selector) {
		super(selector);
		this.state = {
			todos: this.loadFromStorage() || [],
		};
	}

	/**
	 * TODO 23: Implementar add (agregar tarea)
	 *
	 * Debe:
	 * - Crear objeto todo con id, texto, completado, timestamp
	 * - Agregar a state.todos
	 * - Guardar en localStorage
	 * - Re-renderizar
	 */
	add(texto) {
		// TODO: Implementar add
	}

	/**
	 * TODO 24: Implementar toggle (marcar como completado)
	 */
	toggle(id) {
		// TODO: Implementar toggle
	}

	/**
	 * TODO 25: Implementar delete (eliminar tarea)
	 */
	delete(id) {
		// TODO: Implementar delete
	}

	/**
	 * TODO 26: Implementar saveToStorage
	 *
	 * Pista: localStorage.setItem('todos', JSON.stringify(this.state.todos))
	 */
	saveToStorage() {
		// TODO: Implementar saveToStorage
	}

	/**
	 * Cargar desde localStorage
	 */
	loadFromStorage() {
		const data = localStorage.getItem('todos');
		return data ? JSON.parse(data) : [];
	}

	/**
	 * TODO 27: Implementar render
	 *
	 * Debe:
	 * - Input para nueva tarea
	 * - Lista de tareas
	 * - Checkbox para completar
	 * - Botón delete
	 */
	render() {
		// TODO: Implementar render
	}

	attachEvents() {
		// TODO: Eventos para add, toggle, delete
	}
}

// =====================================================
// 7. IMAGE GALLERY (con Lazy Loading)
// =====================================================

class ImageGallery extends Component {
	constructor(selector, images) {
		super(selector);
		this.images = images; // [{ src: 'url', alt: 'descripción' }]
		this.observer = null;
	}

	/**
	 * TODO 28: Implementar render
	 *
	 * Debe:
	 * - Crear grid de imágenes
	 * - Usar data-src en lugar de src para lazy loading
	 * - Agregar clase 'lazy' para identificar
	 *
	 * HTML:
	 * <div class="gallery-item">
	 *   <img data-src="${src}" alt="${alt}" class="lazy" />
	 * </div>
	 */
	render() {
		// TODO: Implementar render
	}

	/**
	 * TODO 29: Implementar setupLazyLoading
	 *
	 * Debe:
	 * - Crear IntersectionObserver
	 * - Cuando imagen entra en viewport, cargar src
	 * - Remover clase 'lazy', agregar 'loaded'
	 * - Dejar de observar la imagen
	 *
	 * Pista:
	 * this.observer = new IntersectionObserver((entries) => {
	 *   entries.forEach(entry => {
	 *     if (entry.isIntersecting) {
	 *       const img = entry.target;
	 *       img.src = img.dataset.src;
	 *       img.classList.remove('lazy');
	 *       img.classList.add('loaded');
	 *       this.observer.unobserve(img);
	 *     }
	 *   });
	 * });
	 *
	 * const lazyImages = this.el.querySelectorAll('.lazy');
	 * lazyImages.forEach(img => this.observer.observe(img));
	 */
	setupLazyLoading() {
		// TODO: Implementar Intersection Observer
	}

	/**
	 * Montar y configurar lazy loading
	 */
	mount() {
		super.mount();
		this.setupLazyLoading();
	}
}

// =====================================================
// 8. DASHBOARD (Integración)
// =====================================================

class Dashboard {
	constructor() {
		this.components = {};
		this.theme = localStorage.getItem('theme') || 'light';
	}

	/**
	 * TODO 30: Implementar init (inicializar dashboard)
	 *
	 * Debe:
	 * - Crear instancias de todos los componentes
	 * - Montar cada componente
	 * - Configurar theme switcher
	 * - Aplicar theme inicial
	 */
	init() {
		// TODO: Inicializar componentes
		// this.components.notifications = new NotificationSystem('#notifications');
		// this.components.notifications.mount();
		// ... otros componentes
	}

	/**
	 * TODO 31: Implementar toggleTheme
	 *
	 * Debe:
	 * - Alternar entre 'light' y 'dark'
	 * - Aplicar clase al body
	 * - Guardar en localStorage
	 *
	 * Pista:
	 * this.theme = this.theme === 'light' ? 'dark' : 'light';
	 * document.body.className = `theme-${this.theme}`;
	 * localStorage.setItem('theme', this.theme);
	 */
	toggleTheme() {
		// TODO: Implementar toggle theme
	}

	/**
	 * Destruir dashboard
	 */
	destroy() {
		Object.values(this.components).forEach((component) => {
			if (component.unmount) component.unmount();
		});
	}
}

// =====================================================
// HTML DE EJEMPLO (index.html)
// =====================================================

/*
<!DOCTYPE html>
<html lang="es">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<title>Dashboard Interactivo</title>
	<style>
		* { margin: 0; padding: 0; box-sizing: border-box; }
		body { font-family: Arial, sans-serif; }
		
		.theme-light { background: #f5f5f5; color: #333; }
		.theme-dark { background: #1a1a1a; color: #fff; }
		
		.container { max-width: 1200px; margin: 0 auto; padding: 20px; }
		.header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px; }
		
		#notifications { position: fixed; top: 20px; right: 20px; z-index: 1000; }
		.notification { padding: 15px; margin-bottom: 10px; border-radius: 5px; }
		.notification-success { background: #2ecc71; color: white; }
		.notification-error { background: #e74c3c; color: white; }
		.notification-warning { background: #f39c12; color: white; }
		.notification-info { background: #3498db; color: white; }
		
		.modal { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; }
		.modal.open { display: flex; align-items: center; justify-content: center; }
		.modal-backdrop { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); }
		.modal-content { position: relative; background: white; padding: 20px; border-radius: 10px; max-width: 500px; }
		
		.table { width: 100%; border-collapse: collapse; margin: 20px 0; }
		.table th, .table td { padding: 10px; border: 1px solid #ddd; text-align: left; }
		
		.gallery { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 15px; }
		.gallery-item img { width: 100%; height: 200px; object-fit: cover; }
		.lazy { filter: blur(10px); }
		.loaded { filter: none; transition: filter 0.3s; }
	</style>
</head>
<body class="theme-light">
	<div class="container">
		<div class="header">
			<h1>Dashboard Interactivo</h1>
			<button id="theme-toggle">Cambiar Tema</button>
		</div>
		
		<div id="notifications"></div>
		<div id="modal"></div>
		<div id="table"></div>
		<div id="chart"></div>
		<div id="todos"></div>
		<div id="gallery"></div>
	</div>
	
	<script src="proyecto.js"></script>
	<script>
		// Inicializar dashboard
		const dashboard = new Dashboard();
		dashboard.init();
	</script>
</body>
</html>
*/

// =====================================================
// INICIALIZACIÓN Y PRUEBAS
// =====================================================

console.log('='.repeat(60));
console.log('DASHBOARD INTERACTIVO - PROYECTO DOM');
console.log('='.repeat(60));
console.log('\nPara ver el proyecto:');
console.log('1. Crea un archivo index.html con el HTML de arriba');
console.log('2. Abre index.html en tu navegador');
console.log('3. Implementa todos los TODOs');
console.log('4. ¡Disfruta tu dashboard!');
console.log('='.repeat(60));

/*
 * 🎯 RETOS ADICIONALES (Opcional):
 *
 * 1. Agregar drag & drop en la tabla
 * 2. Implementar virtual scrolling para listas grandes
 * 3. Agregar animaciones con Web Animations API
 * 4. Implementar Service Worker para offline
 * 5. Agregar notificaciones del navegador (Notification API)
 * 6. Implementar copy to clipboard
 * 7. Agregar charts más avanzados (pie, donut)
 * 8. Implementar infinite scroll en la galería
 * 9. Agregar soporte para touch gestures
 * 10. Implementar exportar tabla a CSV/Excel
 */
