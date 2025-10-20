/*
 * ===============================================
 * EJERCICIOS: DOM y Browser APIs
 * ===============================================
 *
 * Instrucciones:
 * 1. Lee cuidadosamente cada ejercicio
 * 2. Implementa la solución debajo del comentario TODO
 * 3. Prueba tu código ejecutándolo en un navegador (crea un HTML si es necesario)
 * 4. Los ejercicios están ordenados por dificultad: Básico → Intermedio → Avanzado → Desafío
 */

// ===============================================
// EJERCICIOS BÁSICOS (1-5)
// ===============================================

/*
 * Ejercicio 1: Selección y Manipulación Básica
 * Dificultad: ⭐ Básico
 *
 * Dado el siguiente HTML (imagínalo en tu mente o créalo):
 * <div id="contenedor">
 *   <h1 id="titulo">Título Original</h1>
 *   <p class="texto">Párrafo 1</p>
 *   <p class="texto">Párrafo 2</p>
 *   <button id="boton">Click me</button>
 * </div>
 *
 * Crea una función que:
 * 1. Cambie el texto del h1 a "Nuevo Título"
 * 2. Cambie el texto de todos los párrafos a "Texto modificado"
 * 3. Agregue un event listener al botón que muestre una alerta
 */

// TODO: Implementa la función
function ejercicio1() {
	// Tu código aquí
}

// Pista: Usa getElementById, querySelectorAll, forEach, addEventListener

/*
 * Ejercicio 2: Crear Elementos Dinámicamente
 * Dificultad: ⭐ Básico
 *
 * Crea una función que genere una lista no ordenada (<ul>) con 5 items (<li>)
 * Los items deben tener el texto "Item 1", "Item 2", etc.
 * La función debe retornar el elemento <ul> creado (sin agregarlo al DOM aún)
 */

// TODO: Implementa la función
function crearLista() {
	// Tu código aquí
}

// Ejemplo de uso:
// const lista = crearLista();
// document.body.appendChild(lista);

// Pista: createElement, appendChild, textContent, loop

/*
 * Ejercicio 3: Toggle de Clase
 * Dificultad: ⭐ Básico
 *
 * Crea una función que reciba un selector CSS y una clase.
 * La función debe hacer toggle de esa clase en TODOS los elementos que coincidan.
 *
 * Ejemplo: toggleClase('.item', 'activo') → todos los .item togglean la clase 'activo'
 */

// TODO: Implementa la función
function toggleClase(selector, clase) {
	// Tu código aquí
}

// Pista: querySelectorAll, forEach, classList.toggle

/*
 * Ejercicio 4: Contador de Clicks
 * Dificultad: ⭐ Básico
 *
 * Crea una función que:
 * 1. Cree un botón con el texto "Clicks: 0"
 * 2. Cada vez que se haga click, incremente el contador
 * 3. Actualice el texto del botón con el nuevo contador
 * 4. Retorne el botón creado
 */

// TODO: Implementa la función
function crearContador() {
	// Tu código aquí
}

// Ejemplo de uso:
// const contador = crearContador();
// document.body.appendChild(contador);

// Pista: createElement, addEventListener, closure para mantener el estado

/*
 * Ejercicio 5: LocalStorage Básico
 * Dificultad: ⭐ Básico
 *
 * Crea una función que:
 * 1. Guarde un objeto usuario en localStorage
 * 2. Recupere el usuario de localStorage
 * 3. Retorne el usuario recuperado o null si no existe
 *
 * El objeto usuario tiene: { nombre, edad, email }
 */

// TODO: Implementa la función
function guardarYRecuperarUsuario(usuario) {
	// Tu código aquí
}

// Ejemplo de uso:
// const usuario = guardarYRecuperarUsuario({ nombre: 'Ana', edad: 25, email: 'ana@email.com' });
// console.log(usuario);

// Pista: JSON.stringify, JSON.parse, localStorage.setItem, localStorage.getItem

// ===============================================
// EJERCICIOS INTERMEDIOS (6-12)
// ===============================================

/*
 * Ejercicio 6: Event Delegation
 * Dificultad: ⭐⭐ Intermedio
 *
 * Crea una función que genere una lista de tareas (TODO list básica):
 * 1. Crea un <ul> con 3 <li> que contengan texto de tareas
 * 2. Cada <li> debe tener un botón "Eliminar" al lado
 * 3. Usa EVENT DELEGATION para manejar los clicks de eliminar
 * 4. Al hacer click en "Eliminar", remueve el <li> completo
 * 5. Retorna el <ul> creado
 */

// TODO: Implementa la función
function crearListaTareas() {
	// Tu código aquí
}

// Pista: Event delegation en el <ul>, e.target.closest('button'), remove()

/*
 * Ejercicio 7: Formulario Dinámico
 * Dificultad: ⭐⭐ Intermedio
 *
 * Crea una función que genere un formulario de registro:
 * 1. Crea un <form> con inputs para: nombre, email, password
 * 2. Agrega un botón de submit
 * 3. Al hacer submit, previene el comportamiento por defecto
 * 4. Valida que todos los campos tengan valor
 * 5. Si es válido, retorna un objeto con los datos; si no, muestra alert con error
 * 6. La función debe retornar el formulario creado
 */

// TODO: Implementa la función
function crearFormularioRegistro() {
	// Tu código aquí
}

// Pista: createElement, setAttribute, addEventListener('submit'), preventDefault, value

/*
 * Ejercicio 8: Filtro en Tiempo Real
 * Dificultad: ⭐⭐ Intermedio
 *
 * Crea una función que genere un buscador con filtro:
 * 1. Crea un input de búsqueda
 * 2. Crea una lista (<ul>) con 10 items de frutas
 * 3. Al escribir en el input, filtra los items en tiempo real
 * 4. Los items que NO coincidan deben ocultarse (display: none)
 * 5. Los que SÍ coincidan deben mostrarse
 * 6. Retorna un div contenedor con el input y la lista
 */

// TODO: Implementa la función
function crearBuscadorFrutas() {
	const frutas = [
		'Manzana',
		'Pera',
		'Banana',
		'Naranja',
		'Uva',
		'Sandía',
		'Melón',
		'Fresa',
		'Kiwi',
		'Mango',
	];

	// Tu código aquí
}

// Pista: addEventListener('input'), toLowerCase(), includes(), style.display

/*
 * Ejercicio 9: Tabs (Pestañas)
 * Dificultad: ⭐⭐ Intermedio
 *
 * Crea una función que genere un sistema de pestañas:
 * 1. Crea 3 botones de pestañas: "Tab 1", "Tab 2", "Tab 3"
 * 2. Crea 3 divs de contenido correspondientes
 * 3. Solo un contenido debe estar visible a la vez
 * 4. Al hacer click en un botón, muestra su contenido y oculta los demás
 * 5. La pestaña activa debe tener una clase 'activo'
 * 6. Retorna el contenedor completo
 */

// TODO: Implementa la función
function crearTabs() {
	// Tu código aquí
}

// Pista: data-tab para relacionar botones con contenido, classList

/*
 * Ejercicio 10: Modal/Diálogo
 * Dificultad: ⭐⭐ Intermedio
 *
 * Crea una función que genere un modal:
 * 1. Crea un botón "Abrir Modal"
 * 2. Crea un div modal con overlay, contenido y botón cerrar
 * 3. El modal está oculto por defecto (display: none)
 * 4. Al hacer click en "Abrir Modal", muestra el modal
 * 5. Al hacer click en el botón cerrar o en el overlay, cierra el modal
 * 6. Retorna el contenedor completo
 */

// TODO: Implementa la función
function crearModal() {
	// Tu código aquí
}

// Pista: style.display, addEventListener en múltiples elementos

/*
 * Ejercicio 11: Drag and Drop Simple
 * Dificultad: ⭐⭐ Intermedio
 *
 * Crea una función que implemente drag and drop básico:
 * 1. Crea dos divs: "Área Origen" y "Área Destino"
 * 2. En el área origen, crea 3 elementos arrastrables
 * 3. Los elementos deben poder arrastrarse al área destino
 * 4. Usa los eventos: dragstart, dragover, drop
 * 5. Retorna el contenedor completo
 */

// TODO: Implementa la función
function crearDragAndDrop() {
	// Tu código aquí
}

// Pista: draggable="true", eventos drag, preventDefault en dragover

/*
 * Ejercicio 12: LocalStorage con Array de Objetos
 * Dificultad: ⭐⭐ Intermedio
 *
 * Crea una clase StorageManager que:
 * 1. Tenga métodos: agregar(item), obtenerTodos(), eliminar(id), actualizar(id, datos)
 * 2. Los items son objetos con { id, nombre, completado }
 * 3. Todo debe persistir en localStorage
 * 4. El key en localStorage debe ser configurable en el constructor
 */

// TODO: Implementa la clase
class StorageManager {
	constructor(storageKey) {
		// Tu código aquí
	}

	agregar(item) {
		// Tu código aquí
	}

	obtenerTodos() {
		// Tu código aquí
	}

	eliminar(id) {
		// Tu código aquí
	}

	actualizar(id, datos) {
		// Tu código aquí
	}
}

// Ejemplo de uso:
// const tareas = new StorageManager('tareas');
// tareas.agregar({ id: 1, nombre: 'Tarea 1', completado: false });
// console.log(tareas.obtenerTodos());

// ===============================================
// EJERCICIOS AVANZADOS (13-19)
// ===============================================

/*
 * Ejercicio 13: Tabla Dinámica con Ordenamiento
 * Dificultad: ⭐⭐⭐ Avanzado
 *
 * Crea una función que genere una tabla ordenable:
 * 1. Recibe un array de objetos con datos (ej: usuarios)
 * 2. Genera una <table> con headers y filas de datos
 * 3. Al hacer click en un header, ordena la tabla por esa columna
 * 4. Debe alternar entre ascendente y descendente
 * 5. Indica visualmente qué columna está ordenada (↑ ↓)
 * 6. Retorna la tabla creada
 */

// TODO: Implementa la función
function crearTablaOrdenable(datos) {
	// datos es un array como: [{ nombre: 'Ana', edad: 25, ciudad: 'CDMX' }, ...]
	// Tu código aquí
}

// Pista: sort(), data-column, textContent para ↑↓

/*
 * Ejercicio 14: Infinite Scroll con Intersection Observer
 * Dificultad: ⭐⭐⭐ Avanzado
 *
 * Crea una función que implemente scroll infinito:
 * 1. Crea un contenedor con 20 items iniciales
 * 2. Agrega un "centinela" al final de la lista (div invisible)
 * 3. Usa IntersectionObserver para detectar cuando el centinela es visible
 * 4. Cuando es visible, carga 20 items más
 * 5. Simula un pequeño delay (setTimeout 500ms) para "cargar datos"
 * 6. Muestra un indicador de "Cargando..." mientras carga
 * 7. Retorna el contenedor
 */

// TODO: Implementa la función
function crearInfiniteScroll() {
	// Tu código aquí
}

// Pista: IntersectionObserver, appendChild para agregar items

/*
 * Ejercicio 15: Editor de Texto Rico (Básico)
 * Dificultad: ⭐⭐⭐ Avanzado
 *
 * Crea una función que implemente un editor de texto simple:
 * 1. Crea un div editable (contenteditable="true")
 * 2. Crea botones para: Negrita, Cursiva, Subrayado
 * 3. Al seleccionar texto y hacer click en un botón, aplica el formato
 * 4. Usa document.execCommand() (deprecated pero funcional para práctica)
 * 5. Agrega un botón "Obtener HTML" que muestre el HTML generado
 * 6. Retorna el contenedor completo
 */

// TODO: Implementa la función
function crearEditorTexto() {
	// Tu código aquí
}

// Pista: contenteditable, document.execCommand('bold'), innerHTML

/*
 * Ejercicio 16: Sistema de Notificaciones
 * Dificultad: ⭐⭐⭐ Avanzado
 *
 * Crea una clase NotificationManager que:
 * 1. Tenga un método show(mensaje, tipo, duracion)
 * 2. tipo puede ser: 'success', 'error', 'warning', 'info'
 * 3. Crea un div de notificación con estilos según el tipo
 * 4. La notificación aparece en la esquina superior derecha
 * 5. Se auto-elimina después de 'duracion' ms (default: 3000)
 * 6. Puede haber múltiples notificaciones apiladas
 * 7. Cada notificación tiene un botón × para cerrar manualmente
 */

// TODO: Implementa la clase
class NotificationManager {
	constructor() {
		// Tu código aquí
	}

	show(mensaje, tipo = 'info', duracion = 3000) {
		// Tu código aquí
	}
}

// Ejemplo de uso:
// const notificaciones = new NotificationManager();
// notificaciones.show('Operación exitosa', 'success');
// notificaciones.show('Error al guardar', 'error', 5000);

/*
 * Ejercicio 17: Carrusel de Imágenes
 * Dificultad: ⭐⭐⭐ Avanzado
 *
 * Crea una función que genere un carrusel de imágenes:
 * 1. Recibe un array de URLs de imágenes
 * 2. Muestra una imagen a la vez
 * 3. Botones "Anterior" y "Siguiente" para navegar
 * 4. Indicadores (puntos) que muestran qué imagen está activa
 * 5. Auto-avance cada 3 segundos (debe detenerse al interactuar)
 * 6. Animación suave entre transiciones (CSS transitions)
 * 7. Retorna el carrusel completo
 */

// TODO: Implementa la función
function crearCarrusel(imagenes) {
	// imagenes es un array de URLs: ['img1.jpg', 'img2.jpg', ...]
	// Tu código aquí
}

// Pista: setInterval, clearInterval, classList para animaciones

/*
 * Ejercicio 18: Autocomplete
 * Dificultad: ⭐⭐⭐ Avanzado
 *
 * Crea una función que implemente un autocomplete:
 * 1. Crea un input de búsqueda
 * 2. Recibe un array de sugerencias
 * 3. Al escribir, filtra y muestra las sugerencias que coincidan
 * 4. Muestra máximo 5 sugerencias
 * 5. Al hacer click en una sugerencia, llena el input
 * 6. Las sugerencias deben ocultarse al hacer click fuera
 * 7. Debe tener debounce (espera 300ms después de dejar de escribir)
 * 8. Retorna el contenedor completo
 */

// TODO: Implementa la función
function crearAutocomplete(sugerencias) {
	// sugerencias es un array: ['JavaScript', 'Java', 'Python', ...]
	// Tu código aquí
}

// Pista: setTimeout para debounce, addEventListener('blur') o click en document

/*
 * Ejercicio 19: Virtual Scroll (Renderizado Virtualizado)
 * Dificultad: ⭐⭐⭐ Avanzado
 *
 * Crea una función que implemente scroll virtualizado:
 * 1. Recibe un array de 10,000 items
 * 2. Solo renderiza los items visibles en el viewport (~20)
 * 3. Al hacer scroll, actualiza qué items se muestran
 * 4. Calcula el índice de inicio según el scrollTop
 * 5. Mantiene la altura total correcta (scrollbar proporcional)
 * 6. Debe ser fluido sin lag
 * 7. Retorna el contenedor
 */

// TODO: Implementa la función
function crearVirtualScroll(items) {
	// items es un array de 10,000 elementos
	// Tu código aquí
}

// Pista: addEventListener('scroll'), scrollTop, clientHeight, offsetHeight

// ===============================================
// DESAFÍO FINAL (20)
// ===============================================

/*
 * Ejercicio 20: Aplicación de Notas Completa
 * Dificultad: ⭐⭐⭐⭐ Desafío
 *
 * Crea una aplicación completa de notas que incluya:
 *
 * FUNCIONALIDADES:
 * 1. Lista de notas con título, contenido y fecha
 * 2. Crear nueva nota (modal con formulario)
 * 3. Editar nota existente
 * 4. Eliminar nota (con confirmación)
 * 5. Buscar/filtrar notas en tiempo real
 * 6. Marcar notas como favoritas (estrella)
 * 7. Filtros: Todas / Favoritas
 * 8. Persistencia en localStorage
 * 9. Drag and drop para reordenar
 * 10. Export a JSON (botón de descarga)
 * 11. Import desde JSON (file input)
 *
 * ESTRUCTURA:
 * - Clase Note: representa una nota
 * - Clase NotesApp: maneja toda la lógica
 * - Método render(): renderiza toda la UI
 * - Eventos: todos los listeners necesarios
 *
 * EXTRA (opcional):
 * - Dark mode toggle
 * - Categorías/tags
 * - Markdown support en el contenido
 */

// TODO: Implementa las clases
class Note {
	constructor(titulo, contenido, opciones = {}) {
		this.id = opciones.id || Date.now().toString();
		this.titulo = titulo;
		this.contenido = contenido;
		this.favorito = opciones.favorito || false;
		this.fechaCreacion =
			opciones.fechaCreacion || new Date().toISOString();
		this.fechaModificacion = new Date().toISOString();
		// Tu código adicional aquí
	}

	toJSON() {
		// Tu código aquí
	}

	static fromJSON(json) {
		// Tu código aquí
	}
}

class NotesApp {
	constructor(contenedor) {
		this.contenedor = contenedor;
		this.notas = [];
		this.filtroActual = 'todas'; // 'todas' | 'favoritas'
		this.terminoBusqueda = '';
		this.storageKey = 'notas-app';

		// Tu código aquí: inicialización
	}

	cargarNotas() {
		// Cargar desde localStorage
		// Tu código aquí
	}

	guardarNotas() {
		// Guardar en localStorage
		// Tu código aquí
	}

	crearNota(titulo, contenido) {
		// Tu código aquí
	}

	editarNota(id, datos) {
		// Tu código aquí
	}

	eliminarNota(id) {
		// Tu código aquí
	}

	toggleFavorito(id) {
		// Tu código aquí
	}

	obtenerNotasFiltradas() {
		// Filtrar por favoritos y búsqueda
		// Tu código aquí
	}

	exportarNotas() {
		// Crear archivo JSON para descarga
		// Tu código aquí
	}

	importarNotas(archivo) {
		// Leer archivo y cargar notas
		// Tu código aquí
	}

	render() {
		// Renderizar toda la UI
		// Tu código aquí
		// Componentes a renderizar:
		// - Header con título y botones (nueva nota, export, import)
		// - Barra de búsqueda
		// - Filtros (Todas / Favoritas)
		// - Lista de notas
		// - Modal para crear/editar
	}

	renderHeader() {
		// Tu código aquí
	}

	renderBusqueda() {
		// Tu código aquí
	}

	renderFiltros() {
		// Tu código aquí
	}

	renderListaNotas() {
		// Tu código aquí
	}

	renderNota(nota) {
		// Renderizar una nota individual
		// Tu código aquí
	}

	renderModal(nota = null) {
		// Modal para crear o editar (si nota es null, es crear)
		// Tu código aquí
	}

	setupEventListeners() {
		// Configurar todos los event listeners
		// Tu código aquí
	}
}

// Ejemplo de uso:
// const app = new NotesApp(document.getElementById('app'));

/*
 * TESTING DEL DESAFÍO:
 *
 * Crea un archivo HTML con:
 *
 * <!DOCTYPE html>
 * <html>
 * <head>
 *   <meta charset="UTF-8">
 *   <title>Notes App</title>
 *   <style>
 *     * { margin: 0; padding: 0; box-sizing: border-box; }
 *     body { font-family: Arial, sans-serif; }
 *     #app { max-width: 800px; margin: 0 auto; padding: 20px; }
 *     // Agrega tus estilos aquí
 *   </style>
 * </head>
 * <body>
 *   <div id="app"></div>
 *   <script src="ejercicios.js"></script>
 *   <script>
 *     const app = new NotesApp(document.getElementById('app'));
 *   </script>
 * </body>
 * </html>
 */

// ===============================================
// SOLUCIONES (Descomenta para ver las soluciones)
// ===============================================

/*

// SOLUCIÓN EJERCICIO 1
function ejercicio1_solucion() {
  // 1. Cambiar título
  document.getElementById('titulo').textContent = 'Nuevo Título';
  
  // 2. Cambiar todos los párrafos
  const parrafos = document.querySelectorAll('.texto');
  parrafos.forEach(p => {
    p.textContent = 'Texto modificado';
  });
  
  // 3. Event listener al botón
  document.getElementById('boton').addEventListener('click', () => {
    alert('Botón clickeado!');
  });
}

// SOLUCIÓN EJERCICIO 2
function crearLista_solucion() {
  const ul = document.createElement('ul');
  
  for (let i = 1; i <= 5; i++) {
    const li = document.createElement('li');
    li.textContent = `Item ${i}`;
    ul.appendChild(li);
  }
  
  return ul;
}

// SOLUCIÓN EJERCICIO 3
function toggleClase_solucion(selector, clase) {
  const elementos = document.querySelectorAll(selector);
  elementos.forEach(el => {
    el.classList.toggle(clase);
  });
}

// SOLUCIÓN EJERCICIO 4
function crearContador_solucion() {
  let contador = 0;
  const boton = document.createElement('button');
  boton.textContent = `Clicks: ${contador}`;
  
  boton.addEventListener('click', () => {
    contador++;
    boton.textContent = `Clicks: ${contador}`;
  });
  
  return boton;
}

// SOLUCIÓN EJERCICIO 5
function guardarYRecuperarUsuario_solucion(usuario) {
  // Guardar
  localStorage.setItem('usuario', JSON.stringify(usuario));
  
  // Recuperar
  const usuarioGuardado = localStorage.getItem('usuario');
  return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
}

// SOLUCIÓN EJERCICIO 6
function crearListaTareas_solucion() {
  const ul = document.createElement('ul');
  const tareas = ['Comprar leche', 'Estudiar JavaScript', 'Hacer ejercicio'];
  
  tareas.forEach(tarea => {
    const li = document.createElement('li');
    li.innerHTML = `${tarea} <button class="eliminar">Eliminar</button>`;
    ul.appendChild(li);
  });
  
  // Event delegation
  ul.addEventListener('click', (e) => {
    if (e.target.classList.contains('eliminar')) {
      e.target.closest('li').remove();
    }
  });
  
  return ul;
}

// SOLUCIÓN EJERCICIO 7
function crearFormularioRegistro_solucion() {
  const form = document.createElement('form');
  
  // Crear inputs
  const campos = ['nombre', 'email', 'password'];
  campos.forEach(campo => {
    const input = document.createElement('input');
    input.type = campo === 'password' ? 'password' : 'text';
    input.name = campo;
    input.placeholder = campo.charAt(0).toUpperCase() + campo.slice(1);
    input.required = true;
    form.appendChild(input);
    form.appendChild(document.createElement('br'));
  });
  
  // Botón submit
  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Registrar';
  form.appendChild(button);
  
  // Evento submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(form);
    const datos = Object.fromEntries(formData);
    
    // Validar
    if (Object.values(datos).some(val => !val)) {
      alert('Todos los campos son requeridos');
      return;
    }
    
    console.log('Datos del formulario:', datos);
    alert('Registro exitoso!');
  });
  
  return form;
}

// SOLUCIÓN EJERCICIO 8
function crearBuscadorFrutas_solucion() {
  const frutas = ['Manzana', 'Pera', 'Banana', 'Naranja', 'Uva', 
                  'Sandía', 'Melón', 'Fresa', 'Kiwi', 'Mango'];
  
  const container = document.createElement('div');
  
  // Input
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Buscar fruta...';
  container.appendChild(input);
  
  // Lista
  const ul = document.createElement('ul');
  frutas.forEach(fruta => {
    const li = document.createElement('li');
    li.textContent = fruta;
    ul.appendChild(li);
  });
  container.appendChild(ul);
  
  // Filtro
  input.addEventListener('input', (e) => {
    const termino = e.target.value.toLowerCase();
    const items = ul.querySelectorAll('li');
    
    items.forEach(item => {
      const texto = item.textContent.toLowerCase();
      item.style.display = texto.includes(termino) ? '' : 'none';
    });
  });
  
  return container;
}

// SOLUCIÓN EJERCICIO 12
class StorageManager_solucion {
  constructor(storageKey) {
    this.storageKey = storageKey;
  }
  
  _getData() {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
  
  _saveData(data) {
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }
  
  agregar(item) {
    const data = this._getData();
    data.push(item);
    this._saveData(data);
  }
  
  obtenerTodos() {
    return this._getData();
  }
  
  eliminar(id) {
    const data = this._getData();
    const filtered = data.filter(item => item.id !== id);
    this._saveData(filtered);
  }
  
  actualizar(id, datos) {
    const data = this._getData();
    const index = data.findIndex(item => item.id === id);
    if (index !== -1) {
      data[index] = { ...data[index], ...datos };
      this._saveData(data);
    }
  }
}

// SOLUCIÓN EJERCICIO 16
class NotificationManager_solucion {
  constructor() {
    this.container = document.createElement('div');
    this.container.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
    `;
    document.body.appendChild(this.container);
  }
  
  show(mensaje, tipo = 'info', duracion = 3000) {
    const notification = document.createElement('div');
    notification.style.cssText = `
      padding: 15px 20px;
      border-radius: 5px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.2);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 15px;
      min-width: 300px;
      animation: slideIn 0.3s ease;
    `;
    
    // Colores según tipo
    const colores = {
      success: '#4caf50',
      error: '#f44336',
      warning: '#ff9800',
      info: '#2196f3'
    };
    notification.style.backgroundColor = colores[tipo] || colores.info;
    notification.style.color = 'white';
    
    notification.innerHTML = `
      <span>${mensaje}</span>
      <button style="background: none; border: none; color: white; font-size: 20px; cursor: pointer;">×</button>
    `;
    
    // Cerrar manualmente
    const closeBtn = notification.querySelector('button');
    closeBtn.addEventListener('click', () => {
      notification.remove();
    });
    
    this.container.appendChild(notification);
    
    // Auto-eliminar
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, duracion);
  }
}

// SOLUCIÓN EJERCICIO 20 (Simplificada)
class Note_solucion {
  constructor(titulo, contenido, opciones = {}) {
    this.id = opciones.id || Date.now().toString() + Math.random();
    this.titulo = titulo;
    this.contenido = contenido;
    this.favorito = opciones.favorito || false;
    this.fechaCreacion = opciones.fechaCreacion || new Date().toISOString();
    this.fechaModificacion = new Date().toISOString();
  }
  
  toJSON() {
    return {
      id: this.id,
      titulo: this.titulo,
      contenido: this.contenido,
      favorito: this.favorito,
      fechaCreacion: this.fechaCreacion,
      fechaModificacion: this.fechaModificacion
    };
  }
  
  static fromJSON(json) {
    return new Note(json.titulo, json.contenido, json);
  }
}

class NotesApp_solucion {
  constructor(contenedor) {
    this.contenedor = contenedor;
    this.notas = [];
    this.filtroActual = 'todas';
    this.terminoBusqueda = '';
    this.storageKey = 'notas-app';
    
    this.cargarNotas();
    this.render();
  }
  
  cargarNotas() {
    const data = localStorage.getItem(this.storageKey);
    if (data) {
      const notasJSON = JSON.parse(data);
      this.notas = notasJSON.map(n => Note.fromJSON(n));
    }
  }
  
  guardarNotas() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.notas));
  }
  
  crearNota(titulo, contenido) {
    const nota = new Note(titulo, contenido);
    this.notas.unshift(nota);
    this.guardarNotas();
    this.render();
  }
  
  editarNota(id, datos) {
    const nota = this.notas.find(n => n.id === id);
    if (nota) {
      Object.assign(nota, datos);
      nota.fechaModificacion = new Date().toISOString();
      this.guardarNotas();
      this.render();
    }
  }
  
  eliminarNota(id) {
    if (confirm('¿Eliminar esta nota?')) {
      this.notas = this.notas.filter(n => n.id !== id);
      this.guardarNotas();
      this.render();
    }
  }
  
  toggleFavorito(id) {
    const nota = this.notas.find(n => n.id === id);
    if (nota) {
      nota.favorito = !nota.favorito;
      this.guardarNotas();
      this.render();
    }
  }
  
  obtenerNotasFiltradas() {
    let resultado = this.notas;
    
    if (this.filtroActual === 'favoritas') {
      resultado = resultado.filter(n => n.favorito);
    }
    
    if (this.terminoBusqueda) {
      const termino = this.terminoBusqueda.toLowerCase();
      resultado = resultado.filter(n => 
        n.titulo.toLowerCase().includes(termino) ||
        n.contenido.toLowerCase().includes(termino)
      );
    }
    
    return resultado;
  }
  
  exportarNotas() {
    const dataStr = JSON.stringify(this.notas, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'notas.json';
    a.click();
  }
  
  render() {
    this.contenedor.innerHTML = '';
    
    const app = document.createElement('div');
    app.className = 'notes-app';
    
    app.appendChild(this.renderHeader());
    app.appendChild(this.renderBusqueda());
    app.appendChild(this.renderFiltros());
    app.appendChild(this.renderListaNotas());
    
    this.contenedor.appendChild(app);
  }
  
  renderHeader() {
    const header = document.createElement('div');
    header.innerHTML = `
      <h1>📝 Mis Notas</h1>
      <div>
        <button id="nueva-nota">+ Nueva Nota</button>
        <button id="exportar">⬇ Exportar</button>
      </div>
    `;
    
    header.querySelector('#nueva-nota').addEventListener('click', () => {
      this.renderModal();
    });
    
    header.querySelector('#exportar').addEventListener('click', () => {
      this.exportarNotas();
    });
    
    return header;
  }
  
  renderBusqueda() {
    const search = document.createElement('input');
    search.type = 'text';
    search.placeholder = 'Buscar notas...';
    search.value = this.terminoBusqueda;
    
    search.addEventListener('input', (e) => {
      this.terminoBusqueda = e.target.value;
      this.render();
    });
    
    return search;
  }
  
  renderFiltros() {
    const filtros = document.createElement('div');
    filtros.innerHTML = `
      <button class="${this.filtroActual === 'todas' ? 'activo' : ''}" data-filtro="todas">
        Todas (${this.notas.length})
      </button>
      <button class="${this.filtroActual === 'favoritas' ? 'activo' : ''}" data-filtro="favoritas">
        Favoritas (${this.notas.filter(n => n.favorito).length})
      </button>
    `;
    
    filtros.addEventListener('click', (e) => {
      if (e.target.dataset.filtro) {
        this.filtroActual = e.target.dataset.filtro;
        this.render();
      }
    });
    
    return filtros;
  }
  
  renderListaNotas() {
    const lista = document.createElement('div');
    lista.className = 'notas-lista';
    
    const notasFiltradas = this.obtenerNotasFiltradas();
    
    if (notasFiltradas.length === 0) {
      lista.innerHTML = '<p>No hay notas</p>';
    } else {
      notasFiltradas.forEach(nota => {
        lista.appendChild(this.renderNota(nota));
      });
    }
    
    return lista;
  }
  
  renderNota(nota) {
    const div = document.createElement('div');
    div.className = 'nota';
    div.innerHTML = `
      <div class="nota-header">
        <h3>${nota.titulo}</h3>
        <button class="favorito" data-id="${nota.id}">
          ${nota.favorito ? '⭐' : '☆'}
        </button>
      </div>
      <p>${nota.contenido}</p>
      <div class="nota-footer">
        <small>${new Date(nota.fechaCreacion).toLocaleDateString()}</small>
        <div>
          <button class="editar" data-id="${nota.id}">✏️ Editar</button>
          <button class="eliminar" data-id="${nota.id}">🗑️ Eliminar</button>
        </div>
      </div>
    `;
    
    // Event listeners
    div.querySelector('.favorito').addEventListener('click', () => {
      this.toggleFavorito(nota.id);
    });
    
    div.querySelector('.editar').addEventListener('click', () => {
      this.renderModal(nota);
    });
    
    div.querySelector('.eliminar').addEventListener('click', () => {
      this.eliminarNota(nota.id);
    });
    
    return div;
  }
  
  renderModal(nota = null) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-contenido">
        <h2>${nota ? 'Editar Nota' : 'Nueva Nota'}</h2>
        <form>
          <input type="text" name="titulo" placeholder="Título" value="${nota ? nota.titulo : ''}" required>
          <textarea name="contenido" placeholder="Contenido" required>${nota ? nota.contenido : ''}</textarea>
          <div>
            <button type="submit">Guardar</button>
            <button type="button" class="cancelar">Cancelar</button>
          </div>
        </form>
      </div>
    `;
    
    const form = modal.querySelector('form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const datos = Object.fromEntries(formData);
      
      if (nota) {
        this.editarNota(nota.id, datos);
      } else {
        this.crearNota(datos.titulo, datos.contenido);
      }
      
      modal.remove();
    });
    
    modal.querySelector('.cancelar').addEventListener('click', () => {
      modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
    
    document.body.appendChild(modal);
  }
}

*/

console.log('✅ Ejercicios de DOM y Browser APIs cargados');
console.log('💡 Crea un archivo HTML para probar los ejercicios');
console.log('📚 Consulta la teoría en teoria.md para referencia');
