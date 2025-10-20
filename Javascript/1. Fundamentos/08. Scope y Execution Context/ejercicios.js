// ══════════════════════════════════════════════════════════════════════════════
// 🔍 EJERCICIOS: SCOPE Y EXECUTION CONTEXT EN JAVASCRIPT
// ══════════════════════════════════════════════════════════════════════════════

/*
📋 INSTRUCCIONES:
- Completa cada ejercicio siguiendo las indicaciones
- Usa console.log() para verificar tus resultados
- Los ejercicios están ordenados de básico a avanzado
- Practica scope, hoisting, TDZ y strict mode
*/

console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('🔍 EJERCICIOS: SCOPE Y EXECUTION CONTEXT');
console.log(
	'═══════════════════════════════════════════════════════════\n',
);

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL BÁSICO - Scope Básico
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 1: ¿Qué se imprimirá?
// Predice la salida antes de ejecutar
console.log('--- EJERCICIO 1: Scope Básico ---');

let mensaje = 'Global';

function mostrarMensaje() {
	console.log(mensaje);
}

mostrarMensaje();
// ¿Qué imprime? Escribe tu respuesta y luego verifica
console.log('\n');

// EJERCICIO 2: Variable Local vs Global
// Predice qué se imprime en cada console.log
console.log('--- EJERCICIO 2: Variable Local vs Global ---');

let numero = 10; // Global

function modificarNumero() {
	let numero = 20; // Local
	console.log('Dentro:', numero);
}

modificarNumero();
console.log('Fuera:', numero);
// ¿Qué valores se imprimen?
console.log('\n');

// EJERCICIO 3: Scope Chain
// Completa la función para que acceda a variables en diferentes scopes
console.log('--- EJERCICIO 3: Scope Chain ---');

let nivel1 = 'Nivel 1';

function funcionNivel2() {
	let nivel2 = 'Nivel 2';

	function funcionNivel3() {
		let nivel3 = 'Nivel 3';
		// Tu código aquí: imprime nivel1, nivel2 y nivel3
	}

	funcionNivel3();
}

funcionNivel2();
console.log('\n');

// EJERCICIO 4: Block Scope con let
// Predice qué se imprime
console.log('--- EJERCICIO 4: Block Scope con let ---');

let x = 1;

if (true) {
	let x = 2;
	console.log('Dentro del if:', x);
}

console.log('Fuera del if:', x);
// ¿Qué valores se imprimen?
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL BÁSICO-INTERMEDIO - var vs let vs const
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 5: Diferencias var vs let en Loops
// Analiza y predice la salida
console.log('--- EJERCICIO 5: var vs let en Loops ---');

// Con var
for (var i = 0; i < 3; i++) {
	// setTimeout ejecuta después del loop
	setTimeout(function () {
		console.log('var i:', i);
	}, 100);
}

// Con let
for (let j = 0; j < 3; j++) {
	setTimeout(function () {
		console.log('let j:', j);
	}, 150);
}

// ¿Qué imprime cada loop?
console.log('\n');

// EJERCICIO 6: Function Scope con var
// Predice la salida
console.log('--- EJERCICIO 6: Function Scope con var ---');

function ejemploVar() {
	if (true) {
		var dentroIf = 'Variable con var';
	}
	console.log(dentroIf); // ¿Funciona o da error?
}

ejemploVar();
console.log('\n');

// EJERCICIO 7: Block Scope con let
// Predice la salida
console.log('--- EJERCICIO 7: Block Scope con let ---');

function ejemploLet() {
	if (true) {
		let dentroIf = 'Variable con let';
		console.log('Dentro:', dentroIf);
	}
	// console.log("Fuera:", dentroIf);  // ¿Qué pasa si descomentamos?
}

ejemploLet();
console.log('\n');

// EJERCICIO 8: Const y Reasignación
// Indica cuáles líneas dan error
console.log('--- EJERCICIO 8: Const y Reasignación ---');

const edad = 25;
// edad = 30;  // ¿Error o funciona?

const persona = { nombre: 'Ana' };
persona.nombre = 'Carlos'; // ¿Error o funciona?
console.log(persona.nombre);

// persona = { };  // ¿Error o funciona?
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO - Hoisting
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 9: Hoisting con var
// Predice la salida
console.log('--- EJERCICIO 9: Hoisting con var ---');

console.log(nombre); // ¿Qué imprime?
var nombre = 'Ana';
console.log(nombre); // ¿Qué imprime?
console.log('\n');

// EJERCICIO 10: Hoisting con let
// ¿Qué pasa si descomentamos?
console.log('--- EJERCICIO 10: Hoisting con let ---');

// console.log(ciudad);  // ¿Qué pasa?
let ciudad = 'Madrid';
console.log(ciudad);
console.log('\n');

// EJERCICIO 11: Hoisting de Funciones
// Predice la salida
console.log('--- EJERCICIO 11: Hoisting de Funciones ---');

saludar(); // ¿Funciona?

function saludar() {
	console.log('Hola desde función declarada');
}

// despedir();  // ¿Funciona?

var despedir = function () {
	console.log('Adiós desde función expresión');
};

despedir(); // ¿Ahora funciona?
console.log('\n');

// EJERCICIO 12: Orden de Hoisting
// Predice qué imprime cada console.log
console.log('--- EJERCICIO 12: Orden de Hoisting ---');

function ejemploHoisting() {
	console.log(a); // ¿?
	console.log(b); // ¿?

	var a = 1;
	function b() {
		return 'función';
	}

	console.log(a); // ¿?
	console.log(b); // ¿?
}

ejemploHoisting();
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO - Temporal Dead Zone (TDZ)
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 13: TDZ Básico
// ¿Qué pasa si descomentamos?
console.log('--- EJERCICIO 13: TDZ Básico ---');

{
	// console.log(valor);  // ¿Error o funciona?
	let valor = 10;
	console.log(valor); // ¿Error o funciona?
}
console.log('\n');

// EJERCICIO 14: TDZ en Parámetros
// Analiza estos ejemplos
console.log('--- EJERCICIO 14: TDZ en Parámetros ---');

// function ejemplo1(x = y, y = 2) {  // ¿Funciona?
//     console.log(x, y);
// }
// ejemplo1();

function ejemplo2(y = 2, x = y) {
	// ¿Funciona?
	console.log(x, y);
}
ejemplo2();
console.log('\n');

// EJERCICIO 15: TDZ con typeof
// Predice la salida
console.log('--- EJERCICIO 15: TDZ con typeof ---');

console.log(typeof variableNoDeclarada); // ¿?

// console.log(typeof variableEnTDZ);  // ¿?
// let variableEnTDZ = 10;
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO-AVANZADO - Strict Mode
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 16: Variables sin Declarar
// Compara modo normal vs strict mode
console.log('--- EJERCICIO 16: Variables sin Declarar ---');

function modoNormal() {
	resultado = 100; // ¿Crea variable global?
	console.log(resultado);
}

modoNormal();
console.log(typeof resultado); // ¿Existe globalmente?

function modoEstricto() {
	'use strict';
	// valor = 200;  // ¿Qué pasa si descomentamos?
	let valor = 200;
	console.log(valor);
}

modoEstricto();
console.log('\n');

// EJERCICIO 17: this en Strict Mode
// Compara el valor de this
console.log('--- EJERCICIO 17: this en Strict Mode ---');

function sinStrictMode() {
	console.log('Sin strict:', typeof this);
}

function conStrictMode() {
	'use strict';
	console.log('Con strict:', typeof this);
}

sinStrictMode();
conStrictMode();
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL AVANZADO - Closures y Scope
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 18: Crear un Contador con Closure
// Implementa un contador que use closure para mantener estado privado
console.log('--- EJERCICIO 18: Contador con Closure ---');

function crearContador() {
	// Tu código aquí
	// Debe retornar un objeto con métodos: incrementar, decrementar, obtenerValor
	// El valor debe ser privado (no accesible desde fuera)
}

// Prueba tu contador
let contador = crearContador();
// contador.incrementar();
// contador.incrementar();
// console.log(contador.obtenerValor());  // Debe mostrar 2
// contador.decrementar();
// console.log(contador.obtenerValor());  // Debe mostrar 1
console.log('\n');

// EJERCICIO 19: Factory Function con Scope Privado
// Crea una función factory que genere objetos con propiedades privadas
console.log('--- EJERCICIO 19: Factory Function ---');

function crearPersona(nombreInicial, edadInicial) {
	// Tu código aquí
	// Debe retornar un objeto con métodos públicos pero datos privados
	// Métodos: getNombre, setNombre, getEdad, setEdad, cumplirAnios
}

// Prueba tu factory
let persona1 = crearPersona('Ana', 25);
// console.log(persona1.getNombre());  // "Ana"
// persona1.cumplirAnios();
// console.log(persona1.getEdad());    // 26
// console.log(persona1.nombreInicial); // undefined (privado)
console.log('\n');

// EJERCICIO 20: Análisis Completo de Scope
// Analiza este código y predice todas las salidas
console.log('--- EJERCICIO 20: Análisis Completo de Scope ---');

let global = 'Global';

function funcionA() {
	let local = 'Local A';

	function funcionB() {
		let anidado = 'Anidado B';
		console.log('B puede ver:', global, local, anidado);
	}

	funcionB();
	console.log('A puede ver:', global, local);
	// console.log(anidado);  // ¿Funciona?
}

funcionA();
console.log('Global puede ver:', global);
// console.log(local);     // ¿Funciona?
// console.log(anidado);   // ¿Funciona?
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// 🎯 DESAFÍO FINAL
// ══════════════════════════════════════════════════════════════════════════════

console.log('=== 🎯 DESAFÍO FINAL ===');
console.log('Crea un Módulo de Configuración con Scope Privado\n');

/*
DESAFÍO: Módulo de Configuración

Crea un módulo que gestione configuraciones de una aplicación usando:
- Closure para mantener datos privados
- Strict mode
- Block scope
- Getters y setters

El módulo debe tener:

1. Configuraciones privadas (no accesibles desde fuera)
2. Método get(clave) - obtiene un valor de configuración
3. Método set(clave, valor) - establece un valor de configuración
4. Método has(clave) - verifica si existe una configuración
5. Método reset() - resetea todas las configuraciones a valores por defecto
6. Método getAll() - retorna COPIA de todas las configuraciones (no el original)

Valores por defecto:
{
	tema: "claro",
	idioma: "es",
	notificaciones: true,
	volumen: 50
}

Ejemplo de uso:

let config = crearModuloConfig();

config.set("tema", "oscuro");
console.log(config.get("tema"));        // "oscuro"
console.log(config.has("idioma"));      // true
console.log(config.has("noExiste"));    // false

let todasConfig = config.getAll();
todasConfig.tema = "modificado";
console.log(config.get("tema"));        // "oscuro" (no cambió, es una copia)

config.reset();
console.log(config.get("tema"));        // "claro" (valor por defecto)
*/

function crearModuloConfig() {
	'use strict';

	// Tu código aquí
	// Implementa el módulo completo con todas las funcionalidades

	// Recuerda:
	// - Usar closure para datos privados
	// - Validar que clave existe antes de get
	// - getAll debe retornar COPIA, no el objeto original
	// - reset debe restaurar valores por defecto
}

// Prueba tu módulo
let config = crearModuloConfig();

console.log('Configuración inicial:');
console.log(config.getAll());

config.set('tema', 'oscuro');
config.set('volumen', 80);
console.log('\nDespués de cambios:');
console.log(config.getAll());

console.log('\nVerificar has():');
console.log("¿Existe 'tema'?:", config.has('tema'));
console.log("¿Existe 'noExiste'?:", config.has('noExiste'));

console.log('\nPrueba de copia:');
let copia = config.getAll();
copia.tema = 'modificado desde copia';
console.log('Tema en config:', config.get('tema'));
console.log('Tema en copia:', copia.tema);

console.log('\nDespués de reset:');
config.reset();
console.log(config.getAll());

// ══════════════════════════════════════════════════════════════════════════════
console.log('\n🎉 ¡Ejercicios completados!');
console.log(
	'💡 Recuerda: Entender scope es fundamental para JavaScript',
);
// ══════════════════════════════════════════════════════════════════════════════
