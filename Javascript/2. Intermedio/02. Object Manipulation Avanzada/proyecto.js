/*
 * ========================================
 * PROYECTO FINAL: Sistema de Validación y ORM (Object-Relational Mapping)
 * ========================================
 *
 * Descripción:
 * Sistema completo de validación, transformación y persistencia de datos que
 * integra todos los conceptos de Object Manipulation Avanzada:
 *
 * - Proxy para interceptar y validar operaciones
 * - Reflect API para operaciones seguras
 * - Property Descriptors para propiedades computadas
 * - Symbol para metadata privada
 * - WeakMap para datos privados
 * - Object.freeze/seal para inmutabilidad
 * - Iteration protocols para queries
 * - Getters/Setters avanzados
 *
 * Funcionalidades:
 * 1. Definición de esquemas con validaciones
 * 2. Transformación automática de datos
 * 3. Validación en tiempo real con Proxy
 * 4. CRUD completo (Create, Read, Update, Delete)
 * 5. Queries con iteradores personalizados
 * 6. Relaciones entre modelos
 * 7. Eventos y hooks (beforeSave, afterSave, etc.)
 * 8. Serialización/Deserialización
 *
 * Instrucciones:
 * 1. Lee el código completo para entender la estructura
 * 2. Completa los TODOs marcados
 * 3. Prueba el sistema con los casos de prueba al final
 * 4. Extiende el sistema con tus propias ideas
 */

// ============================================
// SYMBOLS PARA METADATA (Privados)
// ============================================

const SCHEMA = Symbol('schema');
const VALIDATORS = Symbol('validators');
const TRANSFORMS = Symbol('transforms');
const METADATA = Symbol('metadata');
const ORIGINAL_DATA = Symbol('originalData');
const IS_DIRTY = Symbol('isDirty');

// ============================================
// UTILIDADES DE VALIDACIÓN
// ============================================

/**
 * Validadores predefinidos
 */
const Validadores = {
	required(value) {
		if (value === undefined || value === null || value === '') {
			throw new Error('Campo requerido');
		}
		return true;
	},

	minLength(min) {
		return (value) => {
			if (typeof value === 'string' && value.length < min) {
				throw new Error(`Debe tener al menos ${min} caracteres`);
			}
			return true;
		};
	},

	maxLength(max) {
		return (value) => {
			if (typeof value === 'string' && value.length > max) {
				throw new Error(`Debe tener máximo ${max} caracteres`);
			}
			return true;
		};
	},

	min(minVal) {
		return (value) => {
			if (typeof value === 'number' && value < minVal) {
				throw new Error(`Debe ser mayor o igual a ${minVal}`);
			}
			return true;
		};
	},

	max(maxVal) {
		return (value) => {
			if (typeof value === 'number' && value > maxVal) {
				throw new Error(`Debe ser menor o igual a ${maxVal}`);
			}
			return true;
		};
	},

	pattern(regex) {
		return (value) => {
			if (typeof value === 'string' && !regex.test(value)) {
				throw new Error(`No cumple con el patrón requerido`);
			}
			return true;
		};
	},

	email(value) {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		if (!emailRegex.test(value)) {
			throw new Error('Email inválido');
		}
		return true;
	},

	url(value) {
		try {
			new URL(value);
			return true;
		} catch {
			throw new Error('URL inválida');
		}
	},

	oneOf(opciones) {
		return (value) => {
			if (!opciones.includes(value)) {
				throw new Error(`Debe ser uno de: ${opciones.join(', ')}`);
			}
			return true;
		};
	},

	custom(fn) {
		return fn;
	},
};

/**
 * Transformadores predefinidos
 */
const Transformadores = {
	trim(value) {
		return typeof value === 'string' ? value.trim() : value;
	},

	uppercase(value) {
		return typeof value === 'string' ? value.toUpperCase() : value;
	},

	lowercase(value) {
		return typeof value === 'string' ? value.toLowerCase() : value;
	},

	capitalize(value) {
		if (typeof value !== 'string') return value;
		return (
			value.charAt(0).toUpperCase() + value.slice(1).toLowerCase()
		);
	},

	truncate(maxLength) {
		return (value) => {
			if (typeof value === 'string' && value.length > maxLength) {
				return value.substring(0, maxLength) + '...';
			}
			return value;
		};
	},

	default(defaultValue) {
		return (value) => {
			return value === undefined || value === null
				? defaultValue
				: value;
		};
	},

	custom(fn) {
		return fn;
	},
};

// ============================================
// FIELD DEFINITION (Definición de Campo)
// ============================================

/**
 * TODO 1: Completa la clase FieldDefinition
 *
 * Representa la definición de un campo en el esquema.
 * Debe almacenar: nombre, tipo, validaciones, transformaciones, opciones.
 */
class FieldDefinition {
	constructor(nombre, tipo, opciones = {}) {
		this.nombre = nombre;
		this.tipo = tipo;
		this.required = opciones.required || false;
		this.default = opciones.default;
		this.unique = opciones.unique || false;
		this.immutable = opciones.immutable || false;

		// Arrays de validadores y transformadores
		this[VALIDATORS] = [];
		this[TRANSFORMS] = [];

		// TODO: Agregar validador 'required' si opciones.required es true

		// TODO: Agregar validaciones adicionales desde opciones
		// opciones.validations puede ser un array de funciones o un objeto

		// TODO: Agregar transformaciones desde opciones
		// opciones.transforms puede ser un array de funciones o un objeto
	}

	/**
	 * TODO: Implementar addValidator
	 * Debe agregar un validador al array de validadores
	 */
	addValidator(validator) {}

	/**
	 * TODO: Implementar addTransform
	 * Debe agregar un transformador al array de transformadores
	 */
	addTransform(transform) {}

	/**
	 * TODO: Implementar validate
	 * Debe ejecutar todos los validadores sobre un valor
	 * Si alguno falla, debe propagar el error con contexto del campo
	 */
	validate(value) {}

	/**
	 * TODO: Implementar transform
	 * Debe aplicar todas las transformaciones al valor en orden
	 */
	transform(value) {}

	/**
	 * Validar tipo de dato
	 */
	validateType(value) {
		if (value === null || value === undefined) return;

		const tipo = typeof value;

		switch (this.tipo) {
			case 'string':
				if (tipo !== 'string')
					throw new Error(`${this.nombre} debe ser string`);
				break;
			case 'number':
				if (tipo !== 'number')
					throw new Error(`${this.nombre} debe ser number`);
				break;
			case 'boolean':
				if (tipo !== 'boolean')
					throw new Error(`${this.nombre} debe ser boolean`);
				break;
			case 'date':
				if (!(value instanceof Date))
					throw new Error(`${this.nombre} debe ser Date`);
				break;
			case 'array':
				if (!Array.isArray(value))
					throw new Error(`${this.nombre} debe ser array`);
				break;
			case 'object':
				if (tipo !== 'object')
					throw new Error(`${this.nombre} debe ser object`);
				break;
		}
	}
}

// ============================================
// SCHEMA (Esquema de Modelo)
// ============================================

/**
 * TODO 2: Completa la clase Schema
 *
 * Define la estructura y reglas de validación para un modelo.
 */
class Schema {
	constructor(definicion = {}) {
		this[SCHEMA] = new Map();
		this[METADATA] = {
			timestamps: definicion.timestamps !== false, // Por defecto true
			softDelete: definicion.softDelete || false,
		};

		// TODO: Procesar definición de campos
		// definicion puede ser: { nombreCampo: { tipo, validations, transforms, ... } }
	}

	/**
	 * TODO: Implementar addField
	 * Agrega un campo al esquema
	 */
	addField(nombre, tipo, opciones = {}) {}

	/**
	 * TODO: Implementar getField
	 * Retorna la definición de un campo
	 */
	getField(nombre) {}

	/**
	 * TODO: Implementar getFields
	 * Retorna todos los campos como array
	 */
	getFields() {}

	/**
	 * TODO: Implementar validate
	 * Valida un objeto completo contra el esquema
	 */
	validate(data) {}

	/**
	 * TODO: Implementar transform
	 * Aplica todas las transformaciones a un objeto
	 */
	transform(data) {}

	/**
	 * Obtener metadata
	 */
	getMetadata() {
		return { ...this[METADATA] };
	}
}

// ============================================
// MODEL (Modelo con Proxy)
// ============================================

/**
 * TODO 3: Completa la clase Model
 *
 * Representa una instancia de datos con validación automática.
 * Usa Proxy para interceptar operaciones.
 */

// WeakMap para datos privados de cada instancia
const modelPrivateData = new WeakMap();

class Model {
	constructor(schema, data = {}) {
		// TODO: Guardar datos privados en WeakMap
		// Debe incluir: schema, originalData, isDirty, changes

		// TODO: Aplicar transformaciones a los datos

		// TODO: Validar datos

		// TODO: Agregar timestamps si está configurado

		// TODO: Retornar un Proxy que intercepte get y set
		return new Proxy(this, {
			get(target, prop, receiver) {
				// TODO: Implementar get trap
				// - Si es un método de la clase, retornarlo
				// - Si es una propiedad del schema, retornar del objeto de datos
				// - Manejar propiedades especiales (toJSON, etc.)
			},

			set(target, prop, value, receiver) {
				// TODO: Implementar set trap
				// - Validar que el campo existe en el schema
				// - Verificar si el campo es immutable
				// - Transformar el valor
				// - Validar el valor
				// - Marcar como dirty si cambió
				// - Guardar el cambio
			},

			deleteProperty(target, prop) {
				// TODO: Implementar deleteProperty trap
				// - Verificar que el campo no sea required
				// - Eliminar del objeto de datos
			},

			has(target, prop) {
				const privado = modelPrivateData.get(target);
				return Reflect.has(privado.data, prop);
			},
		});
	}

	/**
	 * TODO: Implementar save
	 * Simula guardar el modelo (podrías implementar persistencia real)
	 */
	async save() {}

	/**
	 * TODO: Implementar toJSON
	 * Serializa el modelo a JSON
	 */
	toJSON() {}

	/**
	 * TODO: Implementar isDirty
	 * Verifica si el modelo ha sido modificado
	 */
	isDirty() {}

	/**
	 * TODO: Implementar getChanges
	 * Retorna los campos que han cambiado
	 */
	getChanges() {}

	/**
	 * TODO: Implementar reset
	 * Resetea el modelo a su estado original
	 */
	reset() {}
}

// ============================================
// DATA STORE (Almacenamiento de Modelos)
// ============================================

/**
 * TODO 4: Completa la clase DataStore
 *
 * Almacena y gestiona múltiples instancias de modelos.
 * Implementa CRUD y queries.
 */
class DataStore {
	constructor(schema) {
		this[SCHEMA] = schema;
		this.data = new Map(); // id → model
		this.indexes = new Map(); // campo → Map(valor → Set(ids))
		this.nextId = 1;

		// Crear índices para campos unique
		for (const field of schema.getFields()) {
			if (field.unique) {
				this.indexes.set(field.nombre, new Map());
			}
		}
	}

	/**
	 * TODO 5: Implementar create
	 * Crea un nuevo modelo y lo agrega al store
	 */
	create(data) {
		// TODO: Asignar ID único
		// TODO: Crear instancia de Model
		// TODO: Verificar campos unique
		// TODO: Agregar a this.data
		// TODO: Actualizar índices
		// TODO: Retornar el modelo
	}

	/**
	 * TODO 6: Implementar findById
	 * Busca un modelo por ID
	 */
	findById(id) {}

	/**
	 * TODO 7: Implementar find
	 * Busca modelos que cumplan un predicado
	 * Retorna un iterador
	 */
	*find(predicado) {
		// TODO: Iterar sobre this.data y yield los que cumplan el predicado
	}

	/**
	 * TODO 8: Implementar findOne
	 * Busca el primer modelo que cumpla el predicado
	 */
	findOne(predicado) {}

	/**
	 * TODO 9: Implementar update
	 * Actualiza un modelo por ID
	 */
	update(id, cambios) {
		// TODO: Buscar el modelo
		// TODO: Aplicar cambios
		// TODO: Actualizar índices si cambió un campo unique
		// TODO: Retornar el modelo actualizado
	}

	/**
	 * TODO 10: Implementar delete
	 * Elimina un modelo por ID
	 */
	delete(id) {
		// TODO: Buscar el modelo
		// TODO: Eliminar de this.data
		// TODO: Actualizar índices
		// TODO: Retornar true si se eliminó
	}

	/**
	 * Obtener todos los modelos
	 */
	all() {
		return Array.from(this.data.values());
	}

	/**
	 * Contar modelos
	 */
	count() {
		return this.data.size;
	}

	/**
	 * Limpiar todo
	 */
	clear() {
		this.data.clear();
		this.indexes.forEach((index) => index.clear());
		this.nextId = 1;
	}

	/**
	 * Implementar Symbol.iterator para hacer el store iterable
	 */
	*[Symbol.iterator]() {
		for (const model of this.data.values()) {
			yield model;
		}
	}
}

// ============================================
// QUERY BUILDER (Constructor de Queries)
// ============================================

/**
 * Query builder fluido para búsquedas avanzadas
 */
class QueryBuilder {
	constructor(store) {
		this.store = store;
		this.predicados = [];
		this.ordenamiento = null;
		this.limite = null;
		this.salto = null;
	}

	where(predicado) {
		this.predicados.push(predicado);
		return this;
	}

	orderBy(campo, direccion = 'asc') {
		this.ordenamiento = { campo, direccion };
		return this;
	}

	limit(n) {
		this.limite = n;
		return this;
	}

	skip(n) {
		this.salto = n;
		return this;
	}

	*execute() {
		let resultados = this.store.all();

		// Aplicar predicados
		for (const predicado of this.predicados) {
			resultados = resultados.filter(predicado);
		}

		// Ordenar
		if (this.ordenamiento) {
			const { campo, direccion } = this.ordenamiento;
			resultados.sort((a, b) => {
				const aVal = a[campo];
				const bVal = b[campo];
				if (aVal < bVal) return direccion === 'asc' ? -1 : 1;
				if (aVal > bVal) return direccion === 'asc' ? 1 : -1;
				return 0;
			});
		}

		// Saltar
		if (this.salto) {
			resultados = resultados.slice(this.salto);
		}

		// Limitar
		if (this.limite) {
			resultados = resultados.slice(0, this.limite);
		}

		// Yield resultados
		for (const resultado of resultados) {
			yield resultado;
		}
	}

	toArray() {
		return Array.from(this.execute());
	}

	first() {
		for (const item of this.execute()) {
			return item;
		}
		return null;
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
	console.log('SISTEMA DE VALIDACIÓN Y ORM');
	console.log('='.repeat(60));

	try {
		// 1. Definir esquema de Usuario
		console.log('\n📌 1. Definiendo esquema de Usuario...');

		const userSchema = new Schema({
			timestamps: true,
		});

		userSchema.addField('nombre', 'string', {
			required: true,
			validations: [
				Validadores.minLength(3),
				Validadores.maxLength(50),
			],
			transforms: [Transformadores.trim, Transformadores.capitalize],
		});

		userSchema.addField('email', 'string', {
			required: true,
			unique: true,
			validations: [Validadores.email],
			transforms: [Transformadores.trim, Transformadores.lowercase],
		});

		userSchema.addField('edad', 'number', {
			validations: [Validadores.min(0), Validadores.max(150)],
		});

		userSchema.addField('rol', 'string', {
			default: 'user',
			validations: [
				Validadores.oneOf(['user', 'admin', 'moderator']),
			],
		});

		console.log('✓ Esquema creado con 4 campos');

		// 2. Crear DataStore
		console.log('\n📌 2. Creando DataStore...');
		const userStore = new DataStore(userSchema);
		console.log('✓ DataStore inicializado');

		// 3. Crear usuarios
		console.log('\n📌 3. Creando usuarios...');

		const user1 = userStore.create({
			nombre: '  ana garcía  ',
			email: 'ANA@MAIL.COM',
			edad: 25,
			rol: 'admin',
		});

		console.log('Usuario 1 creado:', user1.toJSON());
		// Nombre transformado: 'Ana garcía' (capitalize)
		// Email transformado: 'ana@mail.com' (lowercase)

		const user2 = userStore.create({
			nombre: 'carlos ruiz',
			email: 'carlos@mail.com',
			edad: 30,
		});

		console.log('Usuario 2 creado:', user2.toJSON());

		const user3 = userStore.create({
			nombre: 'María López',
			email: 'maria@mail.com',
			edad: 28,
			rol: 'moderator',
		});

		console.log(`✓ ${userStore.count()} usuarios creados`);

		// 4. Validaciones
		console.log('\n📌 4. Probando validaciones...');

		try {
			userStore.create({
				nombre: 'AB', // Muy corto
				email: 'test@mail.com',
			});
		} catch (error) {
			console.log('✓ Validación minLength funciona:', error.message);
		}

		try {
			userStore.create({
				nombre: 'Test',
				email: 'invalido', // Email inválido
			});
		} catch (error) {
			console.log('✓ Validación email funciona:', error.message);
		}

		try {
			userStore.create({
				nombre: 'Test',
				email: 'ana@mail.com', // Email duplicado (unique)
			});
		} catch (error) {
			console.log('✓ Validación unique funciona:', error.message);
		}

		// 5. Modificar datos
		console.log('\n📌 5. Modificando datos...');

		console.log('User1 antes:', user1.toJSON());
		console.log('¿Está sucio?', user1.isDirty()); // false

		user1.edad = 26;
		console.log('¿Está sucio después de modificar?', user1.isDirty()); // true
		console.log('Cambios:', user1.getChanges()); // { edad: { old: 25, new: 26 } }

		console.log('User1 después:', user1.toJSON());

		// 6. Buscar usuarios
		console.log('\n📌 6. Buscando usuarios...');

		const usuarioEncontrado = userStore.findById(2);
		console.log('findById(2):', usuarioEncontrado?.toJSON());

		const admins = Array.from(
			userStore.find((u) => u.rol === 'admin'),
		);
		console.log(`Administradores encontrados: ${admins.length}`);

		const mayoresDe25 = Array.from(
			userStore.find((u) => u.edad > 25),
		);
		console.log(`Usuarios mayores de 25: ${mayoresDe25.length}`);

		// 7. Query Builder
		console.log('\n📌 7. Usando Query Builder...');

		const query = new QueryBuilder(userStore);
		const resultados = query
			.where((u) => u.edad >= 25)
			.orderBy('edad', 'desc')
			.limit(2)
			.toArray();

		console.log('Query (edad >= 25, ordenado desc, límite 2):');
		resultados.forEach((u) => {
			console.log(`  - ${u.nombre}: ${u.edad} años`);
		});

		// 8. Actualizar
		console.log('\n📌 8. Actualizando usuario...');

		userStore.update(1, { edad: 27, rol: 'user' });
		const actualizado = userStore.findById(1);
		console.log('Usuario actualizado:', actualizado.toJSON());

		// 9. Iterar sobre el store
		console.log('\n📌 9. Iterando sobre todos los usuarios...');

		for (const usuario of userStore) {
			console.log(`  - ${usuario.nombre} (${usuario.email})`);
		}

		// 10. Eliminar
		console.log('\n📌 10. Eliminando usuario...');

		console.log('Usuarios antes de eliminar:', userStore.count());
		userStore.delete(2);
		console.log('Usuarios después de eliminar:', userStore.count());

		// 11. Serialización
		console.log('\n📌 11. Serialización JSON...');

		const todosUsuarios = userStore.all().map((u) => u.toJSON());
		const json = JSON.stringify(todosUsuarios, null, 2);
		console.log('Usuarios como JSON:');
		console.log(json);

		// 12. Reset de modelo
		console.log('\n📌 12. Reset de modelo...');

		const user = userStore.findById(1);
		console.log('Antes del reset:', user.toJSON());

		user.nombre = 'Otro Nombre';
		user.edad = 100;
		console.log('Después de modificar:', user.toJSON());
		console.log('¿Está sucio?', user.isDirty());

		user.reset();
		console.log('Después del reset:', user.toJSON());
		console.log('¿Está sucio?', user.isDirty());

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
 * 1. Relaciones entre Modelos:
 *    - hasOne, hasMany, belongsTo
 *    - Eager loading y lazy loading
 *    - Cascading deletes
 *
 * 2. Hooks/Lifecycle Events:
 *    - beforeValidate, afterValidate
 *    - beforeSave, afterSave
 *    - beforeDelete, afterDelete
 *    - beforeUpdate, afterUpdate
 *
 * 3. Validaciones Asíncronas:
 *    - Validar con API externa
 *    - Verificar existencia en base de datos
 *
 * 4. Persistencia Real:
 *    - localStorage/sessionStorage
 *    - IndexedDB
 *    - API REST
 *
 * 5. Migrations:
 *    - Sistema de versionado de esquemas
 *    - Migración automática de datos
 *
 * 6. Transacciones:
 *    - Begin, commit, rollback
 *    - Atomic operations
 *
 * 7. Middleware/Plugins:
 *    - Sistema extensible de plugins
 *    - Logging automático
 *    - Caching
 *
 * 8. Query Avanzado:
 *    - Joins entre modelos
 *    - Agregaciones (sum, avg, count, group by)
 *    - Subqueries
 *
 * 9. Observabilidad:
 *    - Sistema de eventos global
 *    - Métricas de performance
 *    - Debugging tools
 *
 * 10. Validaciones Complejas:
 *     - Validación cruzada entre campos
 *     - Validaciones condicionales
 *     - Validación de objetos anidados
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
//   Schema,
//   Model,
//   DataStore,
//   QueryBuilder,
//   FieldDefinition,
//   Validadores,
//   Transformadores
// };
