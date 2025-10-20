// ══════════════════════════════════════════════════════════════════════════════
// 🎯 PROYECTO: SISTEMA DE GESTIÓN DE TAREAS CON CLOSURES
// ══════════════════════════════════════════════════════════════════════════════

/*
📋 DESCRIPCIÓN DEL PROYECTO:
Crear un sistema avanzado de gestión de tareas que use closures, scope
y execution context para mantener datos privados y controlar el acceso
a la funcionalidad.

🎯 OBJETIVOS DE APRENDIZAJE:
- Aplicar closures para encapsulación de datos
- Usar scope para mantener datos privados
- Implementar módulos con IIFE
- Aplicar strict mode
- Gestionar contextos de ejecución
- Crear factory functions con state privado

💼 CASO DE USO REAL:
Sistema de gestión de proyectos donde múltiples usuarios tienen diferentes
permisos y acceso a tareas. El sistema usa closures para mantener datos
seguros y privados, evitando manipulación directa del estado.

📚 ESTRUCTURA DEL PROYECTO:
1. TaskManager Module (IIFE) - Módulo principal con scope privado
2. User Factory - Crea usuarios con datos privados
3. Task Factory - Crea tareas con validación privada
4. Permission System - Sistema de permisos usando closures
5. Demostración - Prueba completa del sistema

⏱️ TIEMPO ESTIMADO: 2-3 horas
🔧 DIFICULTAD: Intermedia-Avanzada
*/

'use strict';

console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('📝 SISTEMA DE GESTIÓN DE TAREAS CON CLOSURES');
console.log(
	'═══════════════════════════════════════════════════════════\n',
);

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 1: USER FACTORY - USUARIOS CON DATOS PRIVADOS
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 1:

📌 OBJETIVO: Crear factory function que genere usuarios con datos privados

🏗️ ESTRUCTURA:

function crearUsuario(nombre, email, rol) {
	// Variables privadas (solo accesibles dentro del closure)
	let _nombre = nombre;
	let _email = email;
	let _rol = rol;
	let _fechaCreacion = new Date();
	let _activo = true;
	
	// Objeto público (lo que se devuelve)
	return {
		// Métodos públicos que pueden acceder a variables privadas
	};
}

🔧 MÉTODOS A IMPLEMENTAR:

1. getNombre()
   💡 PISTA: Devuelve _nombre (variable privada)

2. getEmail()
   💡 PISTA: Devuelve _email

3. getRol()
   💡 PISTA: Devuelve _rol

4. setRol(nuevoRol)
   💡 PISTA:
   - Valida que nuevoRol sea 'admin', 'editor' o 'viewer'
   - Si es válido, actualiza _rol
   - Devuelve true si éxito, false si no

5. isAdmin()
   💡 PISTA: Devuelve true si _rol === 'admin'

6. isActive()
   💡 PISTA: Devuelve _activo

7. desactivar()
   💡 PISTA: Cambia _activo a false

8. activar()
   💡 PISTA: Cambia _activo a true

9. getInfo()
   💡 PISTA:
   - Devuelve objeto con información pública
   - NO incluye datos sensibles completos
   - Ejemplo: {nombre: _nombre, rol: _rol, activo: _activo}
   - Email debe estar ofuscado: "a***@email.com"

✅ EJEMPLO DE USO:
let usuario = crearUsuario('Ana García', 'ana@email.com', 'admin');
console.log(usuario.getNombre());     // "Ana García"
console.log(usuario._nombre);         // undefined (privado!)
console.log(usuario.isAdmin());       // true
usuario.setRol('editor');             // Cambia rol
console.log(usuario.getRol());        // "editor"
*/

function crearUsuario(nombre, email, rol) {
	'use strict';

	// TODO: Declara variables privadas con let
	// _nombre, _email, _rol, _fechaCreacion, _activo

	// TODO: Valida que rol sea válido (admin, editor, viewer)
	// Si no es válido, usa 'viewer' por defecto

	// TODO: Devuelve objeto con métodos públicos:
	// getNombre, getEmail, getRol, setRol, isAdmin, isActive,
	// desactivar, activar, getInfo
}

// 🧪 Prueba la función aquí
console.log('--- PARTE 1: User Factory ---');
// Descomenta para probar:
// let usuario1 = crearUsuario('Ana García', 'ana@email.com', 'admin');
// console.log(usuario1.getNombre());
// console.log(usuario1._nombre);  // ¿Qué pasa? (debe ser undefined)
// console.log(usuario1.isAdmin());
// console.log(usuario1.getInfo());
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 2: TASK FACTORY - TAREAS CON VALIDACIÓN PRIVADA
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 2:

📌 OBJETIVO: Crear factory function para tareas con estado privado

🏗️ ESTRUCTURA:

function crearTarea(titulo, descripcion, prioridad) {
	// Variables privadas
	let _id = generarId();  // Función privada
	let _titulo = titulo;
	let _descripcion = descripcion;
	let _prioridad = prioridad;
	let _completada = false;
	let _fechaCreacion = new Date();
	let _fechaCompletada = null;
	
	// Funciones privadas (solo existen dentro del closure)
	function generarId() {
		return 'TASK-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
	}
	
	function validarPrioridad(prio) {
		return ['baja', 'media', 'alta', 'urgente'].includes(prio.toLowerCase());
	}
	
	// Objeto público
	return {
		// Métodos públicos
	};
}

🔧 MÉTODOS A IMPLEMENTAR:

1. getId()
   💡 PISTA: Devuelve _id (solo lectura, no se puede cambiar)

2. getTitulo()
   💡 PISTA: Devuelve _titulo

3. setTitulo(nuevoTitulo)
   💡 PISTA:
   - Valida que nuevoTitulo no esté vacío (trim)
   - Si es válido, actualiza _titulo
   - Devuelve true/false

4. getDescripcion()
   💡 PISTA: Devuelve _descripcion

5. setDescripcion(nuevaDesc)
   💡 PISTA: Actualiza _descripcion

6. getPrioridad()
   💡 PISTA: Devuelve _prioridad

7. setPrioridad(nuevaPrioridad)
   💡 PISTA:
   - Valida con validarPrioridad() (función privada)
   - Si válida, actualiza _prioridad
   - Devuelve true/false

8. completar()
   💡 PISTA:
   - Si ya está completada, devuelve false
   - Marca _completada = true
   - Guarda _fechaCompletada = new Date()
   - Devuelve true

9. descompletar()
   💡 PISTA:
   - Marca _completada = false
   - Limpia _fechaCompletada = null
   - Devuelve true

10. isCompletada()
    💡 PISTA: Devuelve _completada

11. getDiasAbierta()
    💡 PISTA:
    - Si completada, calcula días entre creación y completada
    - Si no completada, calcula días desde creación hasta hoy
    - Usa Math.floor para redondear

12. toJSON()
    💡 PISTA:
    - Devuelve objeto plano con todos los datos
    - Útil para serialización
    - Convierte fechas a strings (toISOString())

✅ EJEMPLO DE USO:
let tarea = crearTarea('Implementar login', 'Crear sistema de auth', 'alta');
console.log(tarea.getId());           // "TASK-1234567890-abc123"
console.log(tarea._id);               // undefined (privado!)
tarea.completar();
console.log(tarea.isCompletada());    // true
console.log(tarea.getDiasAbierta());  // 0 (recién completada hoy)
*/

function crearTarea(titulo, descripcion, prioridad) {
	'use strict';

	// TODO: Implementa función privada generarId()
	// Genera ID único usando timestamp + aleatorio

	// TODO: Implementa función privada validarPrioridad(prio)
	// Verifica que sea 'baja', 'media', 'alta' o 'urgente'

	// TODO: Declara variables privadas
	// _id, _titulo, _descripcion, _prioridad, _completada,
	// _fechaCreacion, _fechaCompletada

	// TODO: Valida que prioridad sea válida, usa 'media' por defecto

	// TODO: Devuelve objeto con métodos públicos:
	// getId, getTitulo, setTitulo, getDescripcion, setDescripcion,
	// getPrioridad, setPrioridad, completar, descompletar,
	// isCompletada, getDiasAbierta, toJSON
}

// 🧪 Prueba la función aquí
console.log('--- PARTE 2: Task Factory ---');
// Descomenta para probar:
// let tarea1 = crearTarea('Implementar login', 'Crear sistema de auth', 'alta');
// console.log(tarea1.getId());
// console.log(tarea1.getTitulo());
// tarea1.completar();
// console.log(tarea1.isCompletada());
// console.log(tarea1.toJSON());
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 3: TASK MANAGER MODULE - MÓDULO PRINCIPAL CON IIFE
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 3:

📌 OBJETIVO: Crear módulo usando IIFE que gestione tareas y usuarios

🏗️ ESTRUCTURA:

const TaskManager = (function() {
	"use strict";
	
	// Variables privadas del módulo
	let tareas = [];
	let usuarios = [];
	let usuarioActual = null;
	
	// Funciones privadas
	function buscarTareaPorId(id) {
		return tareas.find(t => t.getId() === id);
	}
	
	function buscarUsuarioPorEmail(email) {
		return usuarios.find(u => u.getEmail() === email);
	}
	
	function tienePermiso(accion) {
		if (!usuarioActual) return false;
		
		// Admin puede todo
		if (usuarioActual.isAdmin()) return true;
		
		// Editor puede crear/editar/completar
		if (usuarioActual.getRol() === 'editor') {
			return ['crear', 'editar', 'completar'].includes(accion);
		}
		
		// Viewer solo puede ver
		return accion === 'ver';
	}
	
	// API pública
	return {
		// Métodos públicos
	};
})();

🔧 MÉTODOS A IMPLEMENTAR:

SECCIÓN: GESTIÓN DE USUARIOS

1. registrarUsuario(nombre, email, rol)
   💡 PISTA:
   - Verifica que email no esté registrado
   - Crea usuario con crearUsuario()
   - Agrega a array usuarios
   - Devuelve {exito: true, usuario: usuario}

2. login(email)
   💡 PISTA:
   - Busca usuario por email
   - Si no existe, devuelve {exito: false, mensaje: 'Usuario no encontrado'}
   - Verifica que esté activo
   - Guarda en usuarioActual
   - Devuelve {exito: true, usuario: usuario}

3. logout()
   💡 PISTA:
   - Limpia usuarioActual = null
   - Devuelve {exito: true}

4. getUsuarioActual()
   💡 PISTA:
   - Devuelve usuarioActual o null si no hay sesión

SECCIÓN: GESTIÓN DE TAREAS

5. crearTarea(titulo, descripcion, prioridad)
   💡 PISTA:
   - Verifica que haya usuario logueado
   - Verifica permisos con tienePermiso('crear')
   - Crea tarea con crearTarea()
   - Agrega a array tareas
   - Devuelve {exito: true, tarea: tarea}

6. listarTareas(filtro)
   💡 PISTA:
   - Verifica permisos con tienePermiso('ver')
   - filtro puede ser: 'todas', 'completadas', 'pendientes', 'alta', 'media', 'baja'
   - Filtra array tareas según filtro
   - Devuelve array de tareas (usa toJSON() de cada tarea)

7. completarTarea(idTarea)
   💡 PISTA:
   - Verifica permisos con tienePermiso('completar')
   - Busca tarea por ID
   - Llama tarea.completar()
   - Devuelve resultado

8. eliminarTarea(idTarea)
   💡 PISTA:
   - Solo admin puede eliminar
   - Verifica permisos con tienePermiso('eliminar')
   - Busca índice de tarea
   - Elimina con splice
   - Devuelve {exito: true}

SECCIÓN: ESTADÍSTICAS

9. getEstadisticas()
   💡 PISTA:
   - Verifica permisos
   - Calcula:
     - Total de tareas
     - Tareas completadas
     - Tareas pendientes
     - Por prioridad (alta, media, baja, urgente)
     - Promedio de días para completar
   - Devuelve objeto con estadísticas

10. getTareasPorPrioridad()
    💡 PISTA:
    - Agrupa tareas por prioridad
    - Devuelve objeto: {alta: [...], media: [...], baja: [...], urgente: [...]}

✅ EJEMPLO DE USO:
TaskManager.registrarUsuario('Ana', 'ana@email.com', 'admin');
TaskManager.login('ana@email.com');
TaskManager.crearTarea('Tarea 1', 'Descripción', 'alta');
let tareas = TaskManager.listarTareas('todas');
console.log(tareas);
*/

const TaskManager = (function () {
	'use strict';

	// TODO: Declara variables privadas del módulo
	// tareas = [], usuarios = [], usuarioActual = null

	// TODO: Implementa funciones privadas
	// buscarTareaPorId(id)
	// buscarUsuarioPorEmail(email)
	// tienePermiso(accion)

	// TODO: Devuelve API pública con métodos:
	// USUARIOS: registrarUsuario, login, logout, getUsuarioActual
	// TAREAS: crearTarea, listarTareas, completarTarea, eliminarTarea
	// ESTADÍSTICAS: getEstadisticas, getTareasPorPrioridad

	return {
		// Tu implementación aquí
	};
})();

// 🧪 Prueba el módulo aquí
console.log('--- PARTE 3: Task Manager Module ---');
// Descomenta para probar:
// TaskManager.registrarUsuario('Ana García', 'ana@email.com', 'admin');
// TaskManager.registrarUsuario('Carlos López', 'carlos@email.com', 'editor');
// TaskManager.login('ana@email.com');
// console.log(TaskManager.getUsuarioActual().getNombre());
// TaskManager.crearTarea('Implementar login', 'Sistema de auth', 'alta');
// TaskManager.crearTarea('Diseñar UI', 'Interfaz de usuario', 'media');
// console.log(TaskManager.listarTareas('todas'));
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 4: SISTEMA DE NOTIFICACIONES CON CLOSURE
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 4:

📌 OBJETIVO: Crear sistema de notificaciones que use closures para callbacks

🏗️ ESTRUCTURA:

function crearSistemaNotificaciones() {
	let suscriptores = [];  // Array privado de callbacks
	
	return {
		suscribir(callback) {
			// Agrega callback a suscriptores
		},
		
		notificar(evento, datos) {
			// Llama a todos los callbacks con evento y datos
		},
		
		desuscribir(callback) {
			// Elimina callback de suscriptores
		}
	};
}

🔧 IMPLEMENTACIÓN:

1. suscribir(callback)
   💡 PISTA:
   - Valida que callback sea función (typeof callback === 'function')
   - Agrega a array suscriptores
   - Devuelve función para desuscribir (closure!)

2. notificar(evento, datos)
   💡 PISTA:
   - Recorre todos los suscriptores
   - Llama a cada callback con (evento, datos)
   - Maneja errores con try/catch

3. desuscribir(callback)
   💡 PISTA:
   - Busca índice del callback en suscriptores
   - Elimina con splice

✅ EJEMPLO DE USO:
let notificaciones = crearSistemaNotificaciones();

let desuscribir = notificaciones.suscribir((evento, datos) => {
	console.log(`Evento: ${evento}`, datos);
});

notificaciones.notificar('TAREA_CREADA', {id: 1, titulo: 'Nueva tarea'});
notificaciones.notificar('TAREA_COMPLETADA', {id: 1});

desuscribir();  // Ya no recibirá notificaciones
*/

function crearSistemaNotificaciones() {
	'use strict';

	// TODO: Implementa sistema de notificaciones
	// Array privado de suscriptores
	// Métodos: suscribir, notificar, desuscribir
}

// 🧪 Prueba el sistema aquí
console.log('--- PARTE 4: Sistema de Notificaciones ---');
// Descomenta para probar:
// let notificaciones = crearSistemaNotificaciones();
// let desuscribir = notificaciones.suscribir((evento, datos) => {
//     console.log(`📢 ${evento}:`, datos);
// });
// notificaciones.notificar('TAREA_CREADA', {titulo: 'Nueva tarea'});
// notificaciones.notificar('USUARIO_LOGIN', {nombre: 'Ana'});
// desuscribir();
// notificaciones.notificar('TAREA_COMPLETADA', {id: 1}); // No se imprime
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 5: DEMOSTRACIÓN COMPLETA DEL SISTEMA
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARA LA DEMOSTRACIÓN:

Crea un flujo completo que demuestre todas las funcionalidades:

1. Configurar sistema de notificaciones
2. Registrar usuarios (admin, editor, viewer)
3. Login como admin
4. Crear varias tareas
5. Login como editor
6. Completar algunas tareas
7. Login como viewer
8. Intentar crear tarea (debe fallar por permisos)
9. Ver estadísticas
10. Exportar/importar datos

Ejemplo:

// Sistema de notificaciones
let notif = crearSistemaNotificaciones();
notif.suscribir((evento, datos) => {
	console.log(`📢 ${evento}:`, datos.mensaje || datos);
});

// Registrar usuarios
TaskManager.registrarUsuario('Ana García', 'ana@email.com', 'admin');
TaskManager.registrarUsuario('Carlos López', 'carlos@email.com', 'editor');
TaskManager.registrarUsuario('María Pérez', 'maria@email.com', 'viewer');

// Login como admin
let loginResult = TaskManager.login('ana@email.com');
console.log('Login:', loginResult.exito);
console.log('Usuario:', TaskManager.getUsuarioActual().getNombre());

// Crear tareas
TaskManager.crearTarea('Implementar login', 'Sistema de autenticación', 'alta');
TaskManager.crearTarea('Diseñar UI', 'Interfaz de usuario', 'media');
TaskManager.crearTarea('Testing', 'Pruebas unitarias', 'baja');

// Listar tareas
console.log('Tareas pendientes:', TaskManager.listarTareas('pendientes').length);

// Completar tarea
let tareas = TaskManager.listarTareas('todas');
TaskManager.completarTarea(tareas[0].id);

// Ver estadísticas
let stats = TaskManager.getEstadisticas();
console.log('Estadísticas:', stats);
*/

console.log('--- PARTE 5: Demostración Completa ---');
console.log('Implementa un flujo completo de uso del sistema:\n');

// TODO: Implementa demostración completa aquí

// 1. Crear sistema de notificaciones
// let notif = crearSistemaNotificaciones();

// 2. Registrar usuarios
// TaskManager.registrarUsuario(...)

// 3. Login y crear tareas
// TaskManager.login(...)

// 4. Probar permisos (diferentes roles)
// TaskManager.logout()
// TaskManager.login('editor@email.com')

// 5. Ver estadísticas
// console.log(TaskManager.getEstadisticas())

// 6. Demostrar que datos privados NO son accesibles
// console.log(TaskManager.tareas)        // undefined (privado!)
// console.log(TaskManager.usuarios)      // undefined (privado!)
// console.log(TaskManager.usuarioActual) // undefined (privado!)

// ══════════════════════════════════════════════════════════════════════════════
console.log('\n✅ ¡Proyecto de Gestión de Tareas Completo!');
console.log(
	'💡 Has trabajado con: Closures, Scope, IIFE, Factory Functions',
);
console.log(
	'🔒 Datos privados protegidos, sin acceso directo desde fuera',
);
console.log(
	'🎯 Sistema robusto con encapsulación y control de permisos',
);
// ══════════════════════════════════════════════════════════════════════════════
