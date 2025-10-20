/*
 * ========================================
 * PROYECTO FINAL: Sistema de Gestión de Empleados y Proyectos
 * ========================================
 *
 * Descripción:
 * Sistema completo de gestión empresarial que integra todos los conceptos de POO:
 * - Herencia multinivel (Persona → Empleado → [EmpleadoPorHora, EmpleadoAsalariado])
 * - Private fields y encapsulación
 * - Getters y Setters con validación
 * - Static methods y properties
 * - Singleton pattern (Empresa)
 * - Factory pattern (crear empleados desde diferentes fuentes)
 * - Observer pattern (notificaciones)
 * - Method chaining
 * - Polimorfismo
 *
 * Funcionalidades:
 * 1. Gestión de empleados (agregar, eliminar, buscar)
 * 2. Gestión de proyectos (crear, asignar empleados)
 * 3. Cálculo de nómina
 * 4. Sistema de notificaciones
 * 5. Reportes y estadísticas
 * 6. Validaciones y manejo de errores
 *
 * Instrucciones:
 * 1. Lee el código completo para entender la estructura
 * 2. Completa los TODOs marcados
 * 3. Prueba el sistema con los casos de prueba al final
 * 4. Extiende el sistema con tus propias ideas
 */

// ============================================
// UTILIDADES Y VALIDACIONES
// ============================================

/**
 * Clase de utilidades para validaciones comunes
 */
class Validador {
	static esStringNoVacio(valor) {
		return typeof valor === 'string' && valor.trim().length > 0;
	}

	static esNumeroPositivo(valor) {
		return typeof valor === 'number' && valor > 0 && !isNaN(valor);
	}

	static esEmail(email) {
		const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return regex.test(email);
	}

	static esFechaValida(fecha) {
		return fecha instanceof Date && !isNaN(fecha);
	}

	static validarRango(valor, min, max) {
		return valor >= min && valor <= max;
	}
}

/**
 * Mixin para agregar timestamps a las clases
 */
const TimestampMixin = (Base) => {
	return class extends Base {
		constructor(...args) {
			super(...args);
			this.createdAt = new Date();
			this.updatedAt = new Date();
		}

		actualizarTimestamp() {
			this.updatedAt = new Date();
			return this; // Para method chaining
		}
	};
};

// ============================================
// SISTEMA DE NOTIFICACIONES (Observer Pattern)
// ============================================

/**
 * TODO 1: Completa la clase Observable
 *
 * Implementa el patrón Observer para manejar notificaciones del sistema.
 *
 * Pistas:
 * - Usa un array privado para guardar observadores
 * - subscribe() debe agregar un observador
 * - unsubscribe() debe remover un observador
 * - notify() debe llamar a update() en cada observador
 */
class Observable {
	#observers = [];

	subscribe(observer) {
		// TODO: Validar que el observer tenga método update()
		// TODO: Agregarlo al array de observers si no existe
	}

	unsubscribe(observer) {
		// TODO: Remover el observer del array
	}

	notify(data) {
		// TODO: Llamar a update(data) en cada observer
	}
}

/**
 * Logger - Observer concreto que registra eventos
 */
class Logger {
	update(data) {
		const timestamp = new Date().toLocaleString('es-ES');
		console.log(`[${timestamp}] ${data.tipo}: ${data.mensaje}`);
	}
}

/**
 * NotificadorEmail - Observer que simula envío de emails
 */
class NotificadorEmail {
	update(data) {
		if (data.tipo === 'CRITICO' || data.tipo === 'NOMINA') {
			console.log(`📧 Email enviado: ${data.mensaje}`);
		}
	}
}

// ============================================
// JERARQUÍA DE PERSONAS
// ============================================

/**
 * Clase base Persona
 */
class Persona {
	#nombre;
	#email;
	#telefono;

	constructor(nombre, email, telefono = '') {
		// Validaciones
		if (!Validador.esStringNoVacio(nombre)) {
			throw new Error('El nombre es obligatorio');
		}
		if (!Validador.esEmail(email)) {
			throw new Error('Email inválido');
		}

		this.#nombre = nombre;
		this.#email = email;
		this.#telefono = telefono;
	}

	// Getters
	get nombre() {
		return this.#nombre;
	}

	get email() {
		return this.#email;
	}

	get telefono() {
		return this.#telefono;
	}

	// Setter con validación
	set telefono(nuevoTelefono) {
		if (nuevoTelefono && !Validador.esStringNoVacio(nuevoTelefono)) {
			throw new Error('Teléfono inválido');
		}
		this.#telefono = nuevoTelefono;
	}

	toString() {
		return `${this.#nombre} (${this.#email})`;
	}
}

/**
 * TODO 2: Completa la clase Empleado
 *
 * Clase que extiende de Persona y agrega funcionalidad de empleado.
 *
 * Debe tener:
 * - Propiedades privadas: #id, #fechaContratacion, #departamento, #activo
 * - Constructor que llame a super() y valide los datos
 * - Getters para todas las propiedades
 * - Setter para departamento con validación
 * - Método abstracto: calcularSalario() que lance error
 * - Método: getInfo() que retorne información formateada
 * - Método: activar() y desactivar() para cambiar estado
 */
class Empleado extends Persona {
	// TODO: Declarar propiedades privadas

	constructor(
		nombre,
		email,
		id,
		departamento,
		fechaContratacion = new Date(),
		telefono = '',
	) {
		// TODO: Llamar a super()
		// TODO: Validar id (debe ser string no vacío)
		// TODO: Validar departamento (debe ser string no vacío)
		// TODO: Validar fechaContratacion (debe ser Date válida)
		// TODO: Asignar propiedades privadas
	}

	// TODO: Implementar getters

	// TODO: Implementar setter para departamento

	// Método abstracto
	calcularSalario() {
		throw new Error(
			'El método calcularSalario() debe ser implementado por la subclase',
		);
	}

	// TODO: Implementar getInfo()
	getInfo() {
		// Debe retornar string con: ID, Nombre, Email, Departamento, Fecha de contratación
	}

	// TODO: Implementar activar() y desactivar()
	activar() {}

	desactivar() {}

	toString() {
		return `[${this.id}] ${this.nombre} - ${this.departamento}`;
	}
}

/**
 * EmpleadoPorHora - Empleado que cobra por hora trabajada
 */
class EmpleadoPorHora extends Empleado {
	#horasTrabajadas;
	#tarifaPorHora;

	constructor(
		nombre,
		email,
		id,
		departamento,
		tarifaPorHora,
		fechaContratacion,
		telefono,
	) {
		super(
			nombre,
			email,
			id,
			departamento,
			fechaContratacion,
			telefono,
		);

		if (!Validador.esNumeroPositivo(tarifaPorHora)) {
			throw new Error(
				'La tarifa por hora debe ser un número positivo',
			);
		}

		this.#tarifaPorHora = tarifaPorHora;
		this.#horasTrabajadas = 0;
	}

	get tarifaPorHora() {
		return this.#tarifaPorHora;
	}

	get horasTrabajadas() {
		return this.#horasTrabajadas;
	}

	set tarifaPorHora(nuevaTarifa) {
		if (!Validador.esNumeroPositivo(nuevaTarifa)) {
			throw new Error('La tarifa debe ser un número positivo');
		}
		this.#tarifaPorHora = nuevaTarifa;
	}

	/**
	 * TODO 3: Implementa registrarHoras()
	 *
	 * Debe:
	 * - Validar que horas sea un número positivo
	 * - Sumar las horas a #horasTrabajadas
	 * - Retornar this para method chaining
	 */
	registrarHoras(horas) {
		// TODO: Tu código aquí
	}

	/**
	 * Calcula el salario basado en horas trabajadas
	 */
	calcularSalario() {
		return this.#horasTrabajadas * this.#tarifaPorHora;
	}

	/**
	 * Resetea las horas (útil después de pagar nómina)
	 */
	resetearHoras() {
		this.#horasTrabajadas = 0;
		return this;
	}

	getInfo() {
		return `${super.getInfo()}
Tipo: Por Hora
Tarifa: $${this.#tarifaPorHora}/hora
Horas trabajadas: ${this.#horasTrabajadas}
Salario a pagar: $${this.calcularSalario()}`;
	}
}

/**
 * TODO 4: Completa la clase EmpleadoAsalariado
 *
 * Empleado con salario fijo mensual.
 *
 * Debe tener:
 * - Propiedad privada: #salarioMensual
 * - Constructor que valide salarioMensual > 0
 * - Getter y setter para salarioMensual (con validación)
 * - Método calcularSalario() que retorne el salario mensual
 * - Sobrescribir getInfo() con información del salario
 */
class EmpleadoAsalariado extends Empleado {
	// TODO: Implementar clase completa
}

/**
 * EmpleadoComision - Empleado con salario base + comisión por ventas
 */
class EmpleadoComision extends EmpleadoAsalariado {
	#ventasMes;
	#porcentajeComision;

	constructor(
		nombre,
		email,
		id,
		departamento,
		salarioBase,
		porcentajeComision,
		fechaContratacion,
		telefono,
	) {
		super(
			nombre,
			email,
			id,
			departamento,
			salarioBase,
			fechaContratacion,
			telefono,
		);

		if (
			!Validador.esNumeroPositivo(porcentajeComision) ||
			porcentajeComision > 1
		) {
			throw new Error(
				'El porcentaje de comisión debe estar entre 0 y 1',
			);
		}

		this.#porcentajeComision = porcentajeComision;
		this.#ventasMes = 0;
	}

	get ventasMes() {
		return this.#ventasMes;
	}

	get porcentajeComision() {
		return this.#porcentajeComision;
	}

	registrarVenta(monto) {
		if (!Validador.esNumeroPositivo(monto)) {
			throw new Error('El monto debe ser positivo');
		}
		this.#ventasMes += monto;
		return this;
	}

	calcularComision() {
		return this.#ventasMes * this.#porcentajeComision;
	}

	calcularSalario() {
		return super.calcularSalario() + this.calcularComision();
	}

	resetearVentas() {
		this.#ventasMes = 0;
		return this;
	}

	getInfo() {
		return `${super.getInfo()}
Tipo: Asalariado + Comisión
Porcentaje comisión: ${(this.#porcentajeComision * 100).toFixed(1)}%
Ventas del mes: $${this.#ventasMes}
Comisión ganada: $${this.calcularComision()}
Salario total: $${this.calcularSalario()}`;
	}
}

// ============================================
// PROYECTOS
// ============================================

/**
 * TODO 5: Completa la clase Proyecto
 *
 * Representa un proyecto de la empresa con empleados asignados.
 *
 * Debe tener:
 * - Propiedades privadas: #nombre, #descripcion, #empleadosAsignados (Set), #estado, #presupuesto
 * - Estados válidos: 'PLANIFICACION', 'EN_PROGRESO', 'COMPLETADO', 'CANCELADO'
 * - Constructor que valide nombre, presupuesto y estado inicial
 * - Método: asignarEmpleado(empleado) - validar que sea instancia de Empleado
 * - Método: removerEmpleado(empleadoId)
 * - Método: cambiarEstado(nuevoEstado) - validar estados válidos
 * - Método: getEmpleados() - retornar array de empleados
 * - Getters para todas las propiedades
 */
class Proyecto {
	static ESTADOS = {
		PLANIFICACION: 'PLANIFICACION',
		EN_PROGRESO: 'EN_PROGRESO',
		COMPLETADO: 'COMPLETADO',
		CANCELADO: 'CANCELADO',
	};

	// TODO: Implementar propiedades privadas
	#nombre;
	#descripcion;
	#empleadosAsignados;
	#estado;
	#presupuesto;

	// TODO: Implementar constructor

	// TODO: Implementar getters

	// TODO: Implementar asignarEmpleado()
	asignarEmpleado(empleado) {}

	// TODO: Implementar removerEmpleado()
	removerEmpleado(empleadoId) {}

	// TODO: Implementar cambiarEstado()
	cambiarEstado(nuevoEstado) {}

	// TODO: Implementar getEmpleados()
	getEmpleados() {}

	getResumen() {
		return `Proyecto: ${this.nombre}
Estado: ${this.estado}
Presupuesto: $${this.presupuesto}
Empleados asignados: ${this.#empleadosAsignados.size}`;
	}
}

// ============================================
// EMPRESA (Singleton Pattern)
// ============================================

/**
 * TODO 6: Completa la clase Empresa (Singleton)
 *
 * Clase principal que gestiona empleados y proyectos.
 * Debe implementar el patrón Singleton.
 *
 * Debe tener:
 * - Propiedad estática privada: #instancia
 * - Propiedades privadas: #nombre, #empleados (Map), #proyectos (Map)
 * - Propiedades: observable (para notificaciones)
 * - Constructor privado que lance error si ya existe instancia
 * - Método estático: getInstance(nombre?) - retorna única instancia
 * - Método: agregarEmpleado(empleado) - validar y agregar
 * - Método: eliminarEmpleado(id) - remover y notificar
 * - Método: buscarEmpleado(id) - retornar empleado o null
 * - Método: listarEmpleados(filtros?) - retornar array
 * - Método: crearProyecto(nombre, descripcion, presupuesto)
 * - Método: calcularNominaTotal() - polimorfismo
 * - Método: generarReporte() - estadísticas completas
 */
class Empresa extends Observable {
	static #instancia = null;

	#nombre;
	#empleados;
	#proyectos;

	constructor(nombre) {
		// TODO: Validar que no exista instancia previa
		// TODO: Si existe, lanzar error

		super();

		if (!Validador.esStringNoVacio(nombre)) {
			throw new Error('El nombre de la empresa es obligatorio');
		}

		this.#nombre = nombre;
		this.#empleados = new Map();
		this.#proyectos = new Map();

		// Guardar instancia
		Empresa.#instancia = this;
	}

	/**
	 * TODO: Implementar getInstance()
	 * Si no existe instancia y se proporciona nombre, crear nueva
	 * Si existe, retornar la existente
	 * Si no existe y no hay nombre, lanzar error
	 */
	static getInstance(nombre) {
		// TODO: Tu código aquí
	}

	get nombre() {
		return this.#nombre;
	}

	/**
	 * TODO: Implementar agregarEmpleado()
	 */
	agregarEmpleado(empleado) {
		// TODO: Validar que sea instancia de Empleado
		// TODO: Validar que no exista el ID
		// TODO: Agregar al Map
		// TODO: Notificar observers
		// TODO: Retornar this para chaining
	}

	/**
	 * TODO: Implementar eliminarEmpleado()
	 */
	eliminarEmpleado(id) {
		// TODO: Validar que exista el empleado
		// TODO: Eliminar del Map
		// TODO: Notificar observers
		// TODO: Retornar empleado eliminado
	}

	/**
	 * Buscar empleado por ID
	 */
	buscarEmpleado(id) {
		return this.#empleados.get(id) || null;
	}

	/**
	 * TODO 7: Implementar listarEmpleados con filtros opcionales
	 *
	 * Parámetro filtros puede tener:
	 * - departamento: string
	 * - activo: boolean
	 * - tipo: 'PorHora' | 'Asalariado' | 'Comision'
	 *
	 * Debe retornar array de empleados que cumplan los filtros
	 */
	listarEmpleados(filtros = {}) {
		// TODO: Obtener todos los empleados como array
		// TODO: Aplicar filtros si existen
		// TODO: Retornar array filtrado
	}

	/**
	 * Crear y agregar proyecto
	 */
	crearProyecto(nombre, descripcion, presupuesto) {
		const proyecto = new Proyecto(nombre, descripcion, presupuesto);
		this.#proyectos.set(nombre, proyecto);

		this.notify({
			tipo: 'INFO',
			mensaje: `Proyecto creado: ${nombre}`,
		});

		return proyecto;
	}

	buscarProyecto(nombre) {
		return this.#proyectos.get(nombre) || null;
	}

	/**
	 * TODO 8: Implementar calcularNominaTotal()
	 *
	 * Debe:
	 * - Usar polimorfismo (llamar calcularSalario() en cada empleado)
	 * - Solo contar empleados activos
	 * - Retornar objeto con: { total, desglose[] }
	 * - Notificar observers del cálculo
	 */
	calcularNominaTotal() {
		// TODO: Tu código aquí
	}

	/**
	 * TODO 9: Implementar generarReporte()
	 *
	 * Debe retornar objeto con estadísticas:
	 * - totalEmpleados
	 * - empleadosActivos
	 * - empleadosInactivos
	 * - porDepartamento: { [depto]: cantidad }
	 * - porTipo: { PorHora, Asalariado, Comision }
	 * - nominaTotal
	 * - totalProyectos
	 * - proyectosPorEstado
	 */
	generarReporte() {
		// TODO: Tu código aquí
	}

	/**
	 * Resetear singleton (útil para testing)
	 */
	static resetear() {
		Empresa.#instancia = null;
	}
}

// ============================================
// FACTORY METHODS
// ============================================

/**
 * Factory para crear empleados desde diferentes fuentes
 */
class EmpleadoFactory {
	/**
	 * TODO 10: Implementar fromJSON()
	 *
	 * Debe parsear JSON y crear el tipo correcto de empleado:
	 * - Si tiene 'tarifaPorHora' → EmpleadoPorHora
	 * - Si tiene 'porcentajeComision' → EmpleadoComision
	 * - Si tiene 'salarioMensual' → EmpleadoAsalariado
	 */
	static fromJSON(jsonString) {
		// TODO: Tu código aquí
	}

	/**
	 * Crear desde CSV (simulado)
	 */
	static fromCSV(csvLine) {
		const campos = csvLine.split(',').map((c) => c.trim());
		const [tipo, nombre, email, id, departamento, ...resto] = campos;

		switch (tipo.toUpperCase()) {
			case 'HORA':
				return new EmpleadoPorHora(
					nombre,
					email,
					id,
					departamento,
					parseFloat(resto[0]),
				);
			case 'ASALARIADO':
				return new EmpleadoAsalariado(
					nombre,
					email,
					id,
					departamento,
					parseFloat(resto[0]),
				);
			case 'COMISION':
				return new EmpleadoComision(
					nombre,
					email,
					id,
					departamento,
					parseFloat(resto[0]),
					parseFloat(resto[1]),
				);
			default:
				throw new Error(`Tipo de empleado desconocido: ${tipo}`);
		}
	}

	/**
	 * Crear empleado genérico rápido
	 */
	static crear(tipo, datos) {
		const { nombre, email, id, departamento } = datos;

		switch (tipo.toUpperCase()) {
			case 'HORA':
				return new EmpleadoPorHora(
					nombre,
					email,
					id,
					departamento,
					datos.tarifa || 15,
				);
			case 'ASALARIADO':
				return new EmpleadoAsalariado(
					nombre,
					email,
					id,
					departamento,
					datos.salario || 3000,
				);
			case 'COMISION':
				return new EmpleadoComision(
					nombre,
					email,
					id,
					departamento,
					datos.salario || 2000,
					datos.comision || 0.05,
				);
			default:
				throw new Error(`Tipo desconocido: ${tipo}`);
		}
	}
}

// ============================================
// CASOS DE PRUEBA
// ============================================

/**
 * Función principal para probar el sistema
 */
function probarSistema() {
	console.log('='.repeat(60));
	console.log('SISTEMA DE GESTIÓN DE EMPLEADOS Y PROYECTOS');
	console.log('='.repeat(60));

	try {
		// 1. Crear empresa (Singleton)
		console.log('\n📌 1. Creando empresa...');
		const empresa = Empresa.getInstance('TechCorp SA');
		console.log(`✓ Empresa creada: ${empresa.nombre}`);

		// 2. Configurar observers
		console.log('\n📌 2. Configurando sistema de notificaciones...');
		const logger = new Logger();
		const emailer = new NotificadorEmail();
		empresa.subscribe(logger);
		empresa.subscribe(emailer);
		console.log('✓ Observers configurados');

		// 3. Crear empleados
		console.log('\n📌 3. Agregando empleados...');

		const emp1 = new EmpleadoPorHora(
			'Ana García',
			'ana.garcia@techcorp.com',
			'E001',
			'Desarrollo',
			25, // $25/hora
		);
		emp1.registrarHoras(160); // Mes completo

		const emp2 = new EmpleadoAsalariado(
			'Carlos Ruiz',
			'carlos.ruiz@techcorp.com',
			'E002',
			'Desarrollo',
			4000, // $4000 fijos
		);

		const emp3 = new EmpleadoComision(
			'María López',
			'maria.lopez@techcorp.com',
			'E003',
			'Ventas',
			2500, // Base
			0.08, // 8% comisión
		);
		emp3.registrarVenta(50000);

		empresa
			.agregarEmpleado(emp1)
			.agregarEmpleado(emp2)
			.agregarEmpleado(emp3);

		// 4. Crear desde factory
		console.log('\n📌 4. Creando empleados con Factory...');

		const emp4 = EmpleadoFactory.crear('HORA', {
			nombre: 'Pedro Sánchez',
			email: 'pedro@techcorp.com',
			id: 'E004',
			departamento: 'Soporte',
			tarifa: 20,
		});
		empresa.agregarEmpleado(emp4);

		// 5. Crear proyectos
		console.log('\n📌 5. Creando proyectos...');

		const proyecto1 = empresa.crearProyecto(
			'App Móvil',
			'Desarrollo de app para clientes',
			100000,
		);
		proyecto1.asignarEmpleado(emp1);
		proyecto1.asignarEmpleado(emp2);
		proyecto1.cambiarEstado(Proyecto.ESTADOS.EN_PROGRESO);

		const proyecto2 = empresa.crearProyecto(
			'Sitio Web Corporativo',
			'Rediseño del sitio web',
			50000,
		);
		proyecto2.asignarEmpleado(emp2);

		// 6. Listar empleados
		console.log('\n📌 6. Listando empleados...');
		const todosEmpleados = empresa.listarEmpleados();
		console.log(`Total empleados: ${todosEmpleados.length}`);

		const empleadosDesarrollo = empresa.listarEmpleados({
			departamento: 'Desarrollo',
		});
		console.log(
			`Empleados en Desarrollo: ${empleadosDesarrollo.length}`,
		);

		// 7. Calcular nómina
		console.log('\n📌 7. Calculando nómina...');
		const nomina = empresa.calcularNominaTotal();
		console.log(`\n💰 NÓMINA TOTAL: $${nomina.total.toFixed(2)}`);
		console.log('\nDesglose:');
		nomina.desglose.forEach((item) => {
			console.log(
				`  - ${item.empleado}: $${item.salario.toFixed(2)}`,
			);
		});

		// 8. Generar reporte
		console.log('\n📌 8. Generando reporte...');
		const reporte = empresa.generarReporte();
		console.log('\n📊 REPORTE EMPRESARIAL');
		console.log('─'.repeat(60));
		console.log(`Empleados totales: ${reporte.totalEmpleados}`);
		console.log(`  - Activos: ${reporte.empleadosActivos}`);
		console.log(`  - Inactivos: ${reporte.empleadosInactivos}`);
		console.log('\nPor departamento:');
		Object.entries(reporte.porDepartamento).forEach(
			([depto, cant]) => {
				console.log(`  - ${depto}: ${cant}`);
			},
		);
		console.log('\nPor tipo de empleado:');
		Object.entries(reporte.porTipo).forEach(([tipo, cant]) => {
			console.log(`  - ${tipo}: ${cant}`);
		});
		console.log(
			`\nNómina mensual: $${reporte.nominaTotal.toFixed(2)}`,
		);
		console.log(`\nProyectos totales: ${reporte.totalProyectos}`);
		console.log('Por estado:');
		Object.entries(reporte.proyectosPorEstado).forEach(
			([estado, cant]) => {
				console.log(`  - ${estado}: ${cant}`);
			},
		);

		// 9. Probar información individual
		console.log('\n📌 9. Información de empleado individual...');
		console.log('\n' + emp3.getInfo());

		// 10. Verificar Singleton
		console.log('\n📌 10. Verificando Singleton...');
		const empresa2 = Empresa.getInstance();
		console.log(
			`¿Misma instancia? ${empresa === empresa2 ? '✓ SÍ' : '✗ NO'}`,
		);

		console.log('\n' + '='.repeat(60));
		console.log('✅ TODAS LAS PRUEBAS COMPLETADAS');
		console.log('='.repeat(60));
	} catch (error) {
		console.error('\n❌ ERROR:', error.message);
		console.error(error.stack);
	}
}

// ============================================
// EXTENSIONES SUGERIDAS
// ============================================

/*
 * IDEAS PARA EXTENDER EL PROYECTO:
 *
 * 1. Sistema de Permisos:
 *    - Clase Permiso con fechas de inicio/fin
 *    - Tipos: vacaciones, enfermedad, personal
 *    - Método en Empleado para solicitar permiso
 *
 * 2. Evaluaciones de Desempeño:
 *    - Clase Evaluacion con puntuación y comentarios
 *    - Historial de evaluaciones por empleado
 *    - Método para calcular promedio
 *
 * 3. Departamentos como Clase:
 *    - Clase Departamento con jefe y presupuesto
 *    - Métodos para gestionar empleados del departamento
 *    - Estadísticas por departamento
 *
 * 4. Sistema de Tareas:
 *    - Clase Tarea con prioridad y estado
 *    - Asignar tareas a empleados
 *    - Tracking de tiempo en tareas
 *
 * 5. Historial de Cambios:
 *    - Patrón Memento para deshacer cambios
 *    - Log de todas las operaciones
 *    - Auditoría completa
 *
 * 6. Reportes Avanzados:
 *    - Exportar a JSON/CSV
 *    - Gráficas de nómina por mes
 *    - Análisis de productividad
 *
 * 7. Bonos y Beneficios:
 *    - Sistema de bonos por desempeño
 *    - Beneficios (seguro, transporte, comida)
 *    - Cálculo de compensación total
 *
 * 8. Persistencia:
 *    - Guardar estado en localStorage/archivo
 *    - Cargar datos previos
 *    - Backup automático
 */

// ============================================
// EJECUTAR PRUEBAS
// ============================================

// Descomentar para ejecutar:
// probarSistema();

// ============================================
// EXPORT (si usas módulos)
// ============================================

// export {
//   Empresa,
//   EmpleadoPorHora,
//   EmpleadoAsalariado,
//   EmpleadoComision,
//   Proyecto,
//   EmpleadoFactory,
//   Logger,
//   NotificadorEmail
// };
