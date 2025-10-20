/*
 * ========================================
 * EJERCICIOS: Object Manipulation Avanzada
 * ========================================
 *
 * Temas cubiertos:
 * - Object methods avanzados (assign, entries, fromEntries, etc.)
 * - Property Descriptors
 * - Object.seal, freeze, preventExtensions
 * - Prototipos avanzados
 * - Proxy
 * - Reflect API
 * - Symbol
 * - WeakMap y WeakSet
 * - Iteration Protocols
 *
 * Instrucciones:
 * 1. Lee cada ejercicio cuidadosamente
 * 2. Implementa la solución debajo del comentario "// Tu código aquí"
 * 3. Verifica tu solución con los casos de prueba
 * 4. No mires la pista a menos que estés atascado
 */

// ============================================
// NIVEL BÁSICO - Object Methods
// ============================================

/**
 * Ejercicio 1: Object.assign y Clonación
 *
 * Crea una función 'mergeConfig' que:
 * - Reciba un objeto de configuración por defecto y uno del usuario
 * - Retorne un nuevo objeto con la configuración combinada
 * - Las propiedades del usuario sobrescriben las por defecto
 * - NO debe modificar los objetos originales
 *
 * Ejemplo:
 * const defaults = { timeout: 5000, retries: 3, cache: true };
 * const user = { timeout: 10000, debug: true };
 * mergeConfig(defaults, user) → { timeout: 10000, retries: 3, cache: true, debug: true }
 */

function mergeConfig(defaults, userConfig) {
	// Tu código aquí
}

// Pista: Object.assign({}, defaults, userConfig)

// Pruebas
console.log('--- Ejercicio 1 ---');
// const defaults = { timeout: 5000, retries: 3, cache: true };
// const user = { timeout: 10000, debug: true };
// const config = mergeConfig(defaults, user);
// console.log(config); // { timeout: 10000, retries: 3, cache: true, debug: true }
// console.log(defaults.timeout); // 5000 (no modificado)

/**
 * Ejercicio 2: Object.entries y Transformación
 *
 * Crea una función 'filtrarPorValor' que:
 * - Reciba un objeto y un predicado (función)
 * - Retorne un nuevo objeto solo con las propiedades donde el predicado retorne true
 *
 * Ejemplo:
 * filtrarPorValor({ a: 1, b: 2, c: 3, d: 4 }, val => val > 2) → { c: 3, d: 4 }
 */

function filtrarPorValor(obj, predicado) {
	// Tu código aquí
}

// Pista: Object.entries() → filter() → Object.fromEntries()

// Pruebas
console.log('\n--- Ejercicio 2 ---');
// const numeros = { a: 1, b: 2, c: 3, d: 4, e: 5 };
// console.log(filtrarPorValor(numeros, val => val > 2)); // { c: 3, d: 4, e: 5 }
// console.log(filtrarPorValor(numeros, val => val % 2 === 0)); // { b: 2, d: 4 }

/**
 * Ejercicio 3: Object.keys y Estadísticas
 *
 * Crea una función 'estadisticasObjeto' que reciba un objeto y retorne:
 * {
 *   totalPropiedades: número,
 *   tipos: { string: cantidad, number: cantidad, ... },
 *   claves: array de claves
 * }
 */

function estadisticasObjeto(obj) {
	// Tu código aquí
}

// Pista: Object.keys() para claves, Object.values() para valores, typeof para tipos

// Pruebas
console.log('\n--- Ejercicio 3 ---');
// const obj = { nombre: 'Ana', edad: 25, activo: true, ciudad: 'Madrid' };
// console.log(estadisticasObjeto(obj));
// {
//   totalPropiedades: 4,
//   tipos: { string: 2, number: 1, boolean: 1 },
//   claves: ['nombre', 'edad', 'activo', 'ciudad']
// }

/**
 * Ejercicio 4: Object.fromEntries
 *
 * Crea una función 'invertirObjeto' que:
 * - Reciba un objeto { clave: valor }
 * - Retorne un objeto con valores y claves invertidas { valor: clave }
 *
 * Ejemplo:
 * invertirObjeto({ a: 1, b: 2, c: 3 }) → { 1: 'a', 2: 'b', 3: 'c' }
 */

function invertirObjeto(obj) {
	// Tu código aquí
}

// Pista: Object.entries() → map([key, val] => [val, key]) → Object.fromEntries()

// Pruebas
console.log('\n--- Ejercicio 4 ---');
// console.log(invertirObjeto({ a: 1, b: 2, c: 3 })); // { 1: 'a', 2: 'b', 3: 'c' }
// console.log(invertirObjeto({ nombre: 'Ana', edad: 25 })); // { Ana: 'nombre', 25: 'edad' }

/**
 * Ejercicio 5: Property Descriptors Básico
 *
 * Crea un objeto 'producto' usando Object.defineProperties con:
 * - 'nombre': writable y enumerable
 * - 'precio': writable y enumerable
 * - 'id': NO writable, NO enumerable
 * - 'precioConIVA': getter que calcule precio * 1.21
 *
 * El objeto debe permitir modificar nombre y precio, pero no id.
 */

// Tu código aquí

// Pista: Object.defineProperties(obj, { prop: { value, writable, enumerable } })

// Pruebas
console.log('\n--- Ejercicio 5 ---');
// producto.nombre = 'Laptop';
// producto.precio = 1000;
// console.log(producto.precioConIVA); // 1210
// console.log(Object.keys(producto)); // ['nombre', 'precio', 'precioConIVA']
// producto.id = 'otro'; // No cambia
// console.log(producto.id); // 'PROD-001'

// ============================================
// NIVEL INTERMEDIO - Descriptors y Prototipos
// ============================================

/**
 * Ejercicio 6: Object.freeze vs Object.seal
 *
 * Crea dos funciones:
 * - 'crearConfigSellada': retorna objeto sellado con Object.seal()
 * - 'crearConfigCongelada': retorna objeto congelado con Object.freeze()
 *
 * Ambas deben recibir un objeto y aplicar la restricción correspondiente.
 * Retorna también un objeto con métodos para verificar si el objeto es
 * extensible, sellado o congelado.
 */

function crearConfigSellada(config) {
	// Tu código aquí
}

function crearConfigCongelada(config) {
	// Tu código aquí
}

function verificarEstado(obj) {
	// Tu código aquí
	// Retorna { extensible: bool, sellado: bool, congelado: bool }
}

// Pista: Object.seal(), Object.freeze(), Object.isSealed(), Object.isFrozen()

// Pruebas
console.log('\n--- Ejercicio 6 ---');
// const sellada = crearConfigSellada({ a: 1, b: 2 });
// const congelada = crearConfigCongelada({ x: 10, y: 20 });
// console.log(verificarEstado(sellada)); // { extensible: false, sellado: true, congelado: false }
// console.log(verificarEstado(congelada)); // { extensible: false, sellado: true, congelado: true }

/**
 * Ejercicio 7: Deep Freeze
 *
 * Implementa una función 'deepFreeze' que congele un objeto
 * y todos sus objetos anidados recursivamente.
 *
 * Debe manejar:
 * - Objetos anidados
 * - Arrays
 * - Valores primitivos
 */

function deepFreeze(obj) {
	// Tu código aquí
}

// Pista: Object.freeze() + recursión en Object.values()

// Pruebas
console.log('\n--- Ejercicio 7 ---');
// const config = {
//   database: {
//     host: 'localhost',
//     credentials: {
//       user: 'admin',
//       password: 'secret'
//     }
//   }
// };
// deepFreeze(config);
// config.database.host = 'otro'; // No cambia
// config.database.credentials.password = 'nuevo'; // No cambia
// console.log(config.database.credentials.password); // 'secret'

/**
 * Ejercicio 8: Prototipos con Object.create()
 *
 * Crea una jerarquía de prototipos:
 * - 'vehiculoProto' con método mover()
 * - 'cocheProto' que herede de vehiculoProto y agregue método arrancar()
 * - Función 'crearCoche(marca, modelo)' que cree objetos usando Object.create()
 */

// Tu código aquí

// Pista: Object.create(proto, { prop: { value, writable, enumerable } })

// Pruebas
console.log('\n--- Ejercicio 8 ---');
// const coche = crearCoche('Toyota', 'Corolla');
// coche.mover(); // 'Moviéndose...'
// coche.arrancar(); // 'Arrancando...'
// console.log(coche.marca); // 'Toyota'

/**
 * Ejercicio 9: Getters y Setters con Validación
 *
 * Crea un objeto 'usuario' usando Object.defineProperty con:
 * - Getter/Setter 'email' que valide formato de email
 * - Getter/Setter 'edad' que valide rango 0-150
 * - Getter 'info' que retorne string "nombre (edad años)"
 *
 * Los setters deben lanzar Error si la validación falla.
 */

// Tu código aquí

// Pista: get() { return ... }, set(value) { if (!valid) throw Error; this._prop = value }

// Pruebas
console.log('\n--- Ejercicio 9 ---');
// usuario.nombre = 'Ana';
// usuario.email = 'ana@mail.com'; // ✅ OK
// usuario.edad = 25; // ✅ OK
// console.log(usuario.info); // 'Ana (25 años)'
// usuario.email = 'invalido'; // ❌ Error: Email inválido
// usuario.edad = -5; // ❌ Error: Edad debe estar entre 0 y 150

/**
 * Ejercicio 10: hasOwnProperty y Cadena de Prototipos
 *
 * Crea una función 'obtenerPropiasPropiedades' que:
 * - Reciba un objeto
 * - Retorne un nuevo objeto solo con las propiedades propias (no heredadas)
 *
 * Y una función 'obtenerTodasPropiedades' que retorne también las heredadas.
 */

function obtenerPropiasPropiedades(obj) {
	// Tu código aquí
}

function obtenerTodasPropiedades(obj) {
	// Tu código aquí
}

// Pista: hasOwnProperty() y for...in

// Pruebas
console.log('\n--- Ejercicio 10 ---');
// const padre = { a: 1, b: 2 };
// const hijo = Object.create(padre);
// hijo.c = 3;
// hijo.d = 4;
// console.log(obtenerPropiasPropiedades(hijo)); // { c: 3, d: 4 }
// console.log(obtenerTodasPropiedades(hijo)); // { c: 3, d: 4, a: 1, b: 2 }

// ============================================
// NIVEL AVANZADO - Proxy y Reflect
// ============================================

/**
 * Ejercicio 11: Proxy de Validación
 *
 * Crea una función 'crearObjetoValidado' que retorne un Proxy con:
 * - Trap 'set' que valide según un schema
 * - Schema: { nombreProp: 'tipoDato' }
 * - Si el tipo no coincide, lanzar TypeError
 *
 * Ejemplo de schema: { nombre: 'string', edad: 'number', activo: 'boolean' }
 */

function crearObjetoValidado(schema) {
	// Tu código aquí
}

// Pista: new Proxy({}, { set(target, prop, value) { if (typeof value !== schema[prop]) throw ... } })

// Pruebas
console.log('\n--- Ejercicio 11 ---');
// const user = crearObjetoValidado({
//   nombre: 'string',
//   edad: 'number',
//   activo: 'boolean'
// });
// user.nombre = 'Ana'; // ✅ OK
// user.edad = 25; // ✅ OK
// user.activo = true; // ✅ OK
// user.edad = 'treinta'; // ❌ Error: edad debe ser number

/**
 * Ejercicio 12: Proxy con Valores por Defecto
 *
 * Crea una función 'crearConDefectos' que retorne un Proxy que:
 * - Si la propiedad no existe, retorne un valor por defecto según el tipo
 * - Tipos: string → '', number → 0, boolean → false, object → {}
 * - Usa un Map para guardar los valores establecidos
 */

function crearConDefectos() {
	// Tu código aquí
}

// Pista: get trap que verifique si existe la propiedad, sino retornar default

// Pruebas
console.log('\n--- Ejercicio 12 ---');
// const obj = crearConDefectos();
// console.log(obj.nombre); // '' (default string)
// console.log(obj.edad); // 0 (default number)
// obj.nombre = 'Ana';
// console.log(obj.nombre); // 'Ana' (valor establecido)

/**
 * Ejercicio 13: Proxy de Logging
 *
 * Crea una función 'crearConLogging' que envuelva un objeto en un Proxy
 * que loguee todas las operaciones:
 * - get: "GET propiedad"
 * - set: "SET propiedad = valor"
 * - deleteProperty: "DELETE propiedad"
 *
 * Debe retornar el valor/resultado de la operación normalmente.
 */

function crearConLogging(obj, nombre = 'Objeto') {
	// Tu código aquí
}

// Pista: Usa console.log en cada trap y Reflect para la operación real

// Pruebas
console.log('\n--- Ejercicio 13 ---');
// const obj = crearConLogging({ a: 1, b: 2 }, 'MiObj');
// obj.a; // Log: '[MiObj] GET: a'
// obj.c = 3; // Log: '[MiObj] SET: c = 3'
// delete obj.b; // Log: '[MiObj] DELETE: b'

/**
 * Ejercicio 14: Reflect API
 *
 * Crea una función 'operacionesSeguras' que use Reflect para:
 * - Establecer propiedad (Reflect.set)
 * - Obtener propiedad (Reflect.get)
 * - Eliminar propiedad (Reflect.deleteProperty)
 * - Verificar existencia (Reflect.has)
 *
 * Cada operación debe retornar un objeto { success: bool, value?: any }
 */

const operacionesSeguras = {
	establecer(obj, prop, valor) {
		// Tu código aquí
	},

	obtener(obj, prop) {
		// Tu código aquí
	},

	eliminar(obj, prop) {
		// Tu código aquí
	},

	existe(obj, prop) {
		// Tu código aquí
	},
};

// Pista: Reflect.set retorna boolean, Reflect.get retorna valor

// Pruebas
console.log('\n--- Ejercicio 14 ---');
// const obj = { a: 1 };
// console.log(operacionesSeguras.establecer(obj, 'b', 2)); // { success: true }
// console.log(operacionesSeguras.obtener(obj, 'a')); // { success: true, value: 1 }
// console.log(operacionesSeguras.existe(obj, 'b')); // { success: true, value: true }
// console.log(operacionesSeguras.eliminar(obj, 'a')); // { success: true }

/**
 * Ejercicio 15: Proxy de Array con Validación
 *
 * Crea una función 'crearArrayTipado' que retorne un Proxy de array
 * que solo permita elementos del tipo especificado.
 *
 * crearArrayTipado('number') → Solo acepta números
 * crearArrayTipado('string') → Solo acepta strings
 */

function crearArrayTipado(tipo) {
	// Tu código aquí
}

// Pista: Proxy sobre [], trap set valida que value sea del tipo correcto

// Pruebas
console.log('\n--- Ejercicio 15 ---');
// const numeros = crearArrayTipado('number');
// numeros.push(1, 2, 3); // ✅ OK
// console.log(numeros); // [1, 2, 3]
// numeros.push('texto'); // ❌ Error: Solo se permiten number

// ============================================
// NIVEL AVANZADO - Symbol y WeakMap
// ============================================

/**
 * Ejercicio 16: Propiedades Privadas con Symbol
 *
 * Crea una clase 'CuentaBancaria' que use Symbols para propiedades privadas:
 * - #saldo (Symbol)
 * - #titular (Symbol)
 * - Métodos públicos: depositar, retirar, getSaldo
 *
 * Las propiedades privadas NO deben aparecer en Object.keys()
 */

// Tu código aquí

// Pista: const _saldo = Symbol('saldo'); this[_saldo] = valor

// Pruebas
console.log('\n--- Ejercicio 16 ---');
// const cuenta = new CuentaBancaria('Ana', 1000);
// cuenta.depositar(500);
// console.log(cuenta.getSaldo()); // 1500
// console.log(Object.keys(cuenta)); // [] (vacío, symbols no aparecen)

/**
 * Ejercicio 17: Symbol.iterator Personalizado
 *
 * Crea un objeto 'rango' que sea iterable usando Symbol.iterator.
 * Debe tener propiedades inicio y fin, y cuando se itere debe
 * generar todos los números entre inicio y fin (inclusive).
 *
 * Ejemplo:
 * const rango = crearRango(1, 5);
 * [...rango] → [1, 2, 3, 4, 5]
 */

function crearRango(inicio, fin) {
	// Tu código aquí
}

// Pista: [Symbol.iterator]() { return { next() { ... } } }

// Pruebas
console.log('\n--- Ejercicio 17 ---');
// const rango = crearRango(1, 5);
// for (const num of rango) {
//   console.log(num); // 1, 2, 3, 4, 5
// }
// console.log([...rango]); // [1, 2, 3, 4, 5]

/**
 * Ejercicio 18: WeakMap para Datos Privados
 *
 * Crea una clase 'Usuario' que use WeakMap para almacenar
 * datos privados (password, loginAttempts).
 *
 * Métodos:
 * - login(password): valida password, incrementa intentos si falla
 * - resetIntentos(): pone intentos en 0
 * - getIntentos(): retorna número de intentos fallidos
 */

// Tu código aquí

// Pista: const datosPrivados = new WeakMap(); datosPrivados.set(this, { ... })

// Pruebas
console.log('\n--- Ejercicio 18 ---');
// const user = new Usuario('Ana', 'secret123');
// console.log(user.login('wrong')); // false
// console.log(user.getIntentos()); // 1
// console.log(user.login('secret123')); // true
// console.log(user.getIntentos()); // 0

/**
 * Ejercicio 19: WeakSet para Marcar Objetos
 *
 * Crea un sistema de procesamiento que use WeakSet para
 * evitar procesar el mismo objeto dos veces:
 *
 * - Función 'procesar(obj)': procesa el objeto y lo marca como procesado
 * - Función 'estaProcesado(obj)': verifica si el objeto ya fue procesado
 * - Función 'resetear()': limpia el WeakSet
 */

// Tu código aquí

// Pista: const procesados = new WeakSet(); procesados.add(obj), procesados.has(obj)

// Pruebas
console.log('\n--- Ejercicio 19 ---');
// const obj1 = { id: 1 };
// const obj2 = { id: 2 };
// procesar(obj1); // 'Procesando objeto...'
// procesar(obj1); // 'Objeto ya procesado'
// console.log(estaProcesado(obj2)); // false

/**
 * Ejercicio 20: Generator Function para Iteración
 *
 * Crea una clase 'Coleccion' con:
 * - Array interno de items
 * - Método add(item) para agregar
 * - Generator method [Symbol.iterator] para iterar
 * - Generator method reverse() para iterar en reversa
 * - Generator method filter(predicado) para iterar filtrado
 */

// Tu código aquí

// Pista: *[Symbol.iterator]() { for (const item of this.items) yield item; }

// Pruebas
console.log('\n--- Ejercicio 20 ---');
// const col = new Coleccion();
// col.add(1).add(2).add(3).add(4).add(5);
// console.log([...col]); // [1, 2, 3, 4, 5]
// console.log([...col.reverse()]); // [5, 4, 3, 2, 1]
// console.log([...col.filter(x => x > 2)]); // [3, 4, 5]

// ============================================
// 🎯 DESAFÍO FINAL - Sistema de Validación y Transformación
// ============================================

/**
 * Crea un sistema completo de validación y transformación de objetos que combine
 * todos los conceptos aprendidos:
 *
 * Clase 'Schema':
 * - Define un esquema de validación para objetos
 * - Usa Symbols para metadata interna
 * - Métodos: addField(nombre, tipo, validaciones, transformaciones)
 *
 * Clase 'Validator':
 * - Usa Proxy para interceptar operaciones
 * - Valida automáticamente en set
 * - Transforma valores antes de guardar
 * - Loguea operaciones (opcional)
 * - Usa WeakMap para guardar metadata
 *
 * Clase 'DataStore':
 * - Usa Object.freeze() para configuración
 * - Usa Property Descriptors para propiedades calculadas
 * - Implementa Symbol.iterator para iterar datos
 * - Métodos: save, find, update, delete
 *
 * Funcionalidades requeridas:
 * 1. Validaciones: required, min/max, pattern (regex), custom
 * 2. Transformaciones: uppercase, lowercase, trim, custom
 * 3. Tipos soportados: string, number, boolean, date, object, array
 * 4. Propiedades computadas (getters)
 * 5. Validación profunda (objetos anidados)
 * 6. Eventos/notificaciones al cambiar datos
 * 7. Serialización/deserialización (JSON)
 * 8. Inmutabilidad opcional (freeze después de crear)
 *
 * Ejemplo de uso:
 *
 * const userSchema = new Schema();
 * userSchema.addField('nombre', 'string', {
 *   required: true,
 *   minLength: 3
 * }, {
 *   trim: true,
 *   uppercase: true
 * });
 *
 * userSchema.addField('email', 'string', {
 *   required: true,
 *   pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
 * }, {
 *   trim: true,
 *   lowercase: true
 * });
 *
 * userSchema.addField('edad', 'number', {
 *   min: 0,
 *   max: 150
 * });
 *
 * const store = new DataStore(userSchema);
 * const user = store.create({
 *   nombre: '  ana  ',
 *   email: 'ANA@MAIL.COM',
 *   edad: 25
 * });
 *
 * // Resultado después de validación y transformación:
 * // { nombre: 'ANA', email: 'ana@mail.com', edad: 25 }
 */

// Tu código aquí para el desafío final

// Pruebas del desafío
console.log('\n--- DESAFÍO FINAL ---');
// const userSchema = new Schema();
// userSchema.addField('nombre', 'string', { required: true, minLength: 3 }, { trim: true, uppercase: true });
// userSchema.addField('email', 'string', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ }, { trim: true, lowercase: true });
// userSchema.addField('edad', 'number', { min: 0, max: 150 });

// const store = new DataStore(userSchema);
// const user = store.create({ nombre: '  ana  ', email: 'ANA@MAIL.COM', edad: 25 });
// console.log(user); // { nombre: 'ANA', email: 'ana@mail.com', edad: 25 }

// // Validaciones
// store.create({ nombre: 'AB' }); // ❌ Error: nombre debe tener al menos 3 caracteres
// store.create({ email: 'invalido' }); // ❌ Error: email no cumple el patrón
// store.create({ edad: 200 }); // ❌ Error: edad debe ser menor o igual a 150

// ============================================
// 🎉 ¡Felicitaciones!
// ============================================

/*
 * Has completado los ejercicios de Object Manipulation Avanzada.
 *
 * Conceptos dominados:
 * ✅ Object methods (assign, entries, fromEntries, keys, values)
 * ✅ Property Descriptors (writable, enumerable, configurable)
 * ✅ Object.seal, freeze, preventExtensions
 * ✅ Prototipos avanzados (Object.create, setPrototypeOf)
 * ✅ Proxy (interceptar operaciones)
 * ✅ Reflect API (operaciones reflexivas)
 * ✅ Symbol (propiedades únicas y privadas)
 * ✅ WeakMap y WeakSet (colecciones débiles)
 * ✅ Iteration Protocols (Symbol.iterator, generators)
 *
 * Siguiente paso:
 * - Implementa el proyecto.js
 * - Combina estos conceptos con POO
 * - Avanza al siguiente tema: Regular Expressions
 */
