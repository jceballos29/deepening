# 🔍 Scope y Execution Context en JavaScript

## 🎯 Introducción

El **scope** (alcance) determina qué variables son accesibles en diferentes partes del código. El **execution context** (contexto de ejecución) es el entorno donde se ejecuta el código JavaScript. Entender estos conceptos es fundamental para escribir código sin errores y aprovechar características avanzadas como closures.

En este tema aprenderemos:

- **Lexical Scope**: Alcance léxico y cadena de alcance
- **Tipos de Scope**: Global, Function, Block
- **Hoisting**: Elevación de variables y funciones
- **Temporal Dead Zone (TDZ)**: Zona muerta temporal
- **Strict Mode**: Modo estricto de JavaScript

---

## 📚 Lexical Scope (Alcance Léxico)

JavaScript usa **lexical scope** (también llamado **static scope**), donde el alcance de una variable se determina por su ubicación en el código fuente.

### ¿Qué es Lexical Scope?

```javascript
// El scope se determina por DÓNDE se declara la variable, no dónde se ejecuta

let mensaje = 'Hola desde global'; // Scope global

function saludar() {
	let nombre = 'Ana'; // Scope de función
	console.log(mensaje); // Puede acceder a variable global
	console.log(nombre); // Puede acceder a variable local
}

saludar(); // "Hola desde global", "Ana"
console.log(mensaje); // "Hola desde global"
console.log(nombre); // ❌ ReferenceError: nombre is not defined
```

### Scope Chain (Cadena de Alcance)

Cuando JavaScript busca una variable, sigue la **scope chain** desde el scope actual hacia afuera.

```javascript
let nivelGlobal = 'Nivel 1: Global';

function nivel2() {
	let nivelFuncion = 'Nivel 2: Función';

	function nivel3() {
		let nivelAnidado = 'Nivel 3: Anidado';

		// Tiene acceso a TODOS los scopes superiores
		console.log(nivelAnidado); // ✅ Propio scope
		console.log(nivelFuncion); // ✅ Scope padre
		console.log(nivelGlobal); // ✅ Scope global
	}

	nivel3();

	// Solo tiene acceso a su scope y superiores
	console.log(nivelFuncion); // ✅ Propio scope
	console.log(nivelGlobal); // ✅ Scope global
	console.log(nivelAnidado); // ❌ ReferenceError
}

nivel2();
```

### Ejemplo Visual de Scope Chain

```javascript
/*
SCOPE CHAIN VISUAL:

Global Scope
├─ variable1 (global)
└─ funcionA()
   ├─ variable2 (local a funcionA)
   └─ funcionB()
      └─ variable3 (local a funcionB)
      
funcionB puede acceder a: variable3, variable2, variable1
funcionA puede acceder a: variable2, variable1
Global puede acceder a: variable1
*/

let variable1 = 'Global';

function funcionA() {
	let variable2 = 'En funcionA';

	function funcionB() {
		let variable3 = 'En funcionB';
		console.log(variable3); // "En funcionB"
		console.log(variable2); // "En funcionA"
		console.log(variable1); // "Global"
	}

	funcionB();
}

funcionA();
```

---

## 🌍 Global Scope

Variables declaradas fuera de cualquier función o bloque tienen **scope global**.

### Variables Globales

```javascript
// ═══════════════════════════════════════════════════════════
// Declaración en scope global
// ═══════════════════════════════════════════════════════════

var globalVar = 'Variable global con var';
let globalLet = 'Variable global con let';
const globalConst = 'Constante global';

// Todas son accesibles desde cualquier lugar
function mostrarGlobales() {
	console.log(globalVar);
	console.log(globalLet);
	console.log(globalConst);
}

mostrarGlobales(); // Funciona ✅

// ═══════════════════════════════════════════════════════════
// var crea propiedad en objeto global (window en navegadores)
// ═══════════════════════════════════════════════════════════

var edad = 25;
console.log(window.edad); // 25 (en navegadores)

let nombre = 'Ana';
console.log(window.nombre); // undefined (let no crea propiedad global)
```

### ⚠️ Problemas con Scope Global

```javascript
// PROBLEMA 1: Contaminación del scope global
var contador = 0;
var resultado = 0;
var total = 0;

// Con muchas variables globales, riesgo de sobrescribir valores

// PROBLEMA 2: Variables implícitas (sin declarar)
function calcular() {
	resultado = 10; // ❌ Sin var/let/const, crea variable GLOBAL
}

calcular();
console.log(resultado); // 10 (global accidentalmente)

// PROBLEMA 3: Colisión de nombres
var nombre = 'Biblioteca';

function procesarUsuario() {
	nombre = 'Ana'; // ❌ Sobrescribe variable global
}

procesarUsuario();
console.log(nombre); // "Ana" (modificado accidentalmente)
```

### ✅ Buenas Prácticas para Variables Globales

```javascript
// 1. Minimizar uso de variables globales
// 2. Usar let/const en lugar de var
// 3. Usar IIFE o módulos para encapsular

// Patrón: Usar un objeto namespace
const MiApp = {
	config: {
		nombre: 'Mi Aplicación',
		version: '1.0.0',
	},
	usuarios: [],
	funciones: {
		iniciar: function () {
			console.log('Iniciando...');
		},
	},
};

// Solo una variable global: MiApp
```

---

## 🔧 Function Scope

Variables declaradas con `var` dentro de una función tienen **function scope**.

### Características de Function Scope

```javascript
function ejemploFunctionScope() {
	var mensaje = 'Variable con function scope';

	if (true) {
		var mensajeDentroIf = 'También function scope';
		console.log(mensaje); // ✅ Accesible
	}

	// var NO respeta block scope
	console.log(mensajeDentroIf); // ✅ Accesible (aunque se declaró en if)
}

ejemploFunctionScope();
console.log(mensaje); // ❌ ReferenceError
```

### var vs let/const en Funciones

```javascript
function compararScopes() {
	// ═══════════════════════════════════════════════════════════
	// var: function scope
	// ═══════════════════════════════════════════════════════════
	if (true) {
		var varVariable = 'Soy var';
	}
	console.log(varVariable); // ✅ "Soy var" (accesible fuera del if)

	// ═══════════════════════════════════════════════════════════
	// let/const: block scope
	// ═══════════════════════════════════════════════════════════
	if (true) {
		let letVariable = 'Soy let';
		const constVariable = 'Soy const';
	}
	console.log(letVariable); // ❌ ReferenceError
	console.log(constVariable); // ❌ ReferenceError
}
```

### Problema Clásico con var en Loops

```javascript
// ═══════════════════════════════════════════════════════════
// PROBLEMA con var
// ═══════════════════════════════════════════════════════════
for (var i = 0; i < 3; i++) {
	setTimeout(function () {
		console.log(i); // 3, 3, 3 (todas usan la misma variable i)
	}, 100);
}

console.log(i); // 3 (i es accesible fuera del loop!)

// ═══════════════════════════════════════════════════════════
// SOLUCIÓN con let
// ═══════════════════════════════════════════════════════════
for (let j = 0; j < 3; j++) {
	setTimeout(function () {
		console.log(j); // 0, 1, 2 (cada iteración tiene su propia j)
	}, 100);
}

console.log(j); // ❌ ReferenceError (j no existe fuera del loop)
```

---

## 📦 Block Scope

Variables declaradas con `let` y `const` tienen **block scope** (limitadas al bloque `{}`).

### ¿Qué es un Bloque?

```javascript
// Un bloque es cualquier cosa entre llaves {}

// Bloque if
if (true) {
	let bloqueIf = 'Dentro de if';
}

// Bloque for
for (let i = 0; i < 5; i++) {
	let bloqueFOR = 'Dentro de for';
}

// Bloque while
while (false) {
	let bloqueWhile = 'Dentro de while';
}

// Bloque independiente
{
	let bloqueIndependiente = 'Solo un bloque';
	console.log(bloqueIndependiente); // ✅ Accesible aquí
}
console.log(bloqueIndependiente); // ❌ ReferenceError
```

### Block Scope con let y const

```javascript
function ejemploBlockScope() {
	// ═══════════════════════════════════════════════════════════
	// let y const respetan block scope
	// ═══════════════════════════════════════════════════════════

	let x = 1;
	const y = 2;

	if (true) {
		let x = 10; // Variable DIFERENTE
		const y = 20; // Variable DIFERENTE
		console.log(x, y); // 10, 20
	}

	console.log(x, y); // 1, 2 (las variables originales no cambiaron)

	// ═══════════════════════════════════════════════════════════
	// var NO respeta block scope
	// ═══════════════════════════════════════════════════════════

	var a = 1;

	if (true) {
		var a = 10; // SOBRESCRIBE la variable externa
		console.log(a); // 10
	}

	console.log(a); // 10 (la variable fue sobrescrita)
}
```

### Ejemplo Práctico: Switch con Block Scope

```javascript
let opcion = 2;

switch (opcion) {
	case 1: {
		let mensaje = 'Opción 1';
		console.log(mensaje);
		break;
	}
	case 2: {
		let mensaje = 'Opción 2'; // Variable diferente por el bloque
		console.log(mensaje);
		break;
	}
	default: {
		let mensaje = 'Opción por defecto';
		console.log(mensaje);
	}
}

// Sin bloques, esto daría error de redeclaración:
// case 1:
//     let mensaje = "Opción 1";  // ❌ Error: ya existe
// case 2:
//     let mensaje = "Opción 2";  // ❌ Error: ya existe
```

---

## ⬆️ Hoisting (Elevación)

**Hoisting** es el comportamiento de JavaScript que "mueve" declaraciones al inicio de su scope.

### Hoisting con var

```javascript
// ═══════════════════════════════════════════════════════════
// Código escrito
// ═══════════════════════════════════════════════════════════
console.log(nombre); // undefined (no ReferenceError)
var nombre = 'Ana';
console.log(nombre); // "Ana"

// ═══════════════════════════════════════════════════════════
// Cómo JavaScript lo interpreta (hoisting)
// ═══════════════════════════════════════════════════════════
var nombre; // Declaración se eleva
console.log(nombre); // undefined (declarada pero no inicializada)
nombre = 'Ana'; // Inicialización se queda en su lugar
console.log(nombre); // "Ana"
```

### Hoisting con let y const

```javascript
// ═══════════════════════════════════════════════════════════
// let y const SÍ se elevan, pero están en TDZ
// ═══════════════════════════════════════════════════════════

console.log(edad); // ❌ ReferenceError: Cannot access 'edad' before initialization
let edad = 25;

console.log(ciudad); // ❌ ReferenceError
const ciudad = 'Madrid';

// ═══════════════════════════════════════════════════════════
// Cómo JavaScript lo interpreta
// ═══════════════════════════════════════════════════════════
// --- Inicio de TDZ para edad y ciudad ---
console.log(edad); // Error: estamos en TDZ
let edad = 25; // Fin de TDZ para edad
console.log(edad); // 25
```

### Hoisting de Funciones

```javascript
// ═══════════════════════════════════════════════════════════
// Function Declaration: SE ELEVA COMPLETA
// ═══════════════════════════════════════════════════════════

saludar();  // ✅ "Hola!" (funciona antes de la declaración)

function saludar() {
	console.log("Hola!");
}

// ═══════════════════════════════════════════════════════════
// Function Expression: Solo se eleva la VARIABLE
// ═══════════════════════════════════════════════════════════

despedir();  // ❌ TypeError: despedir is not a function

var despedir = function() {
	console.log("Adiós!");
};

// JavaScript lo interpreta como:
var despedir;         // Se eleva la declaración
despedir();           // undefined() → TypeError
despedir = function() { ... };

// ═══════════════════════════════════════════════════════════
// Arrow Function: Igual que function expression
// ═══════════════════════════════════════════════════════════

multiplicar(2, 3);  // ❌ ReferenceError (let no permite acceso antes)

let multiplicar = (a, b) => a * b;
```

### Comparación de Hoisting

```javascript
// ═══════════════════════════════════════════════════════════
// var - Se eleva e inicializa como undefined
// ═══════════════════════════════════════════════════════════
console.log(a); // undefined
var a = 10;

// ═══════════════════════════════════════════════════════════
// let - Se eleva pero NO se inicializa (TDZ)
// ═══════════════════════════════════════════════════════════
console.log(b); // ❌ ReferenceError
let b = 20;

// ═══════════════════════════════════════════════════════════
// const - Se eleva pero NO se inicializa (TDZ)
// ═══════════════════════════════════════════════════════════
console.log(c); // ❌ ReferenceError
const c = 30;

// ═══════════════════════════════════════════════════════════
// function declaration - Se eleva COMPLETA
// ═══════════════════════════════════════════════════════════
funcion(); // ✅ Funciona
function funcion() {}

// ═══════════════════════════════════════════════════════════
// function expression - Solo variable se eleva
// ═══════════════════════════════════════════════════════════
expresion(); // ❌ TypeError
var expresion = function () {};
```

---

## ⏰ Temporal Dead Zone (TDZ)

La **Temporal Dead Zone** es el período entre el inicio del scope y la declaración de una variable `let` o `const`.

### ¿Qué es la TDZ?

```javascript
// ═══════════════════════════════════════════════════════════
// Ejemplo de TDZ
// ═══════════════════════════════════════════════════════════

{
	// --- TDZ INICIA para 'nombre' ---

	console.log(nombre); // ❌ ReferenceError: Cannot access before initialization

	// --- TDZ CONTINÚA ---

	let nombre = 'Ana'; // --- TDZ TERMINA ---

	console.log(nombre); // ✅ "Ana"
}
```

### TDZ en Diferentes Contextos

```javascript
// ═══════════════════════════════════════════════════════════
// TDZ en parámetros de función
// ═══════════════════════════════════════════════════════════

function ejemplo(x = y, y = 2) {
	// ❌ ReferenceError
	// x intenta usar y antes de que y sea declarada
}

// CORRECTO:
function ejemploCorregido(y = 2, x = y) {
	// ✅ Funciona
	console.log(x, y); // 2, 2
}

// ═══════════════════════════════════════════════════════════
// TDZ con typeof
// ═══════════════════════════════════════════════════════════

console.log(typeof noDeclarada); // "undefined" (variable no existe)

console.log(typeof edad); // ❌ ReferenceError (está en TDZ)
let edad = 25;

// ═══════════════════════════════════════════════════════════
// TDZ en bloques
// ═══════════════════════════════════════════════════════════

let x = 1;

if (true) {
	console.log(x); // ❌ ReferenceError (x del bloque está en TDZ)
	let x = 2; // Nueva variable x en este bloque
}
```

### ¿Por qué existe la TDZ?

```javascript
// RAZÓN 1: Detectar errores temprano
// Sin TDZ (como var):
console.log(edad); // undefined (confuso, parece que existe)
var edad = 25;

// Con TDZ (let/const):
console.log(edad); // ❌ ReferenceError (error claro)
let edad = 25;

// RAZÓN 2: Evitar uso de const antes de asignación
const PI = 3.14;
// Si no hubiera TDZ, podrías acceder a PI antes de que tenga su valor constante

// RAZÓN 3: Consistencia
class MiClase {} // Las clases también tienen TDZ
```

---

## 🔒 Strict Mode (Modo Estricto)

**Strict mode** es una forma de ejecutar JavaScript con reglas más estrictas, eliminando errores silenciosos.

### Activar Strict Mode

```javascript
// ═══════════════════════════════════════════════════════════
// Modo estricto GLOBAL (al inicio del archivo)
// ═══════════════════════════════════════════════════════════
'use strict';

nombre = 'Ana'; // ❌ ReferenceError (variable no declarada)

// ═══════════════════════════════════════════════════════════
// Modo estricto LOCAL (dentro de una función)
// ═══════════════════════════════════════════════════════════
function modoEstricto() {
	'use strict';
	edad = 25; // ❌ ReferenceError
}

function modoNormal() {
	ciudad = 'Madrid'; // ✅ Crea variable global (no recomendado)
}
```

### Cambios en Strict Mode

```javascript
'use strict';

// ═══════════════════════════════════════════════════════════
// 1. Variables deben ser declaradas
// ═══════════════════════════════════════════════════════════
x = 10; // ❌ ReferenceError

// ═══════════════════════════════════════════════════════════
// 2. No se puede borrar variables
// ═══════════════════════════════════════════════════════════
let y = 20;
delete y; // ❌ SyntaxError

// ═══════════════════════════════════════════════════════════
// 3. No duplicar parámetros
// ═══════════════════════════════════════════════════════════
function suma(a, a, b) {
	// ❌ SyntaxError
	return a + b;
}

// ═══════════════════════════════════════════════════════════
// 4. No usar nombres reservados para futuro
// ═══════════════════════════════════════════════════════════
let implements = 10; // ❌ SyntaxError
let interface = 20; // ❌ SyntaxError
let private = 30; // ❌ SyntaxError

// ═══════════════════════════════════════════════════════════
// 5. No escribir en propiedades read-only
// ═══════════════════════════════════════════════════════════
let obj = {};
Object.defineProperty(obj, 'x', { value: 10, writable: false });
obj.x = 20; // ❌ TypeError (en modo normal es silencioso)

// ═══════════════════════════════════════════════════════════
// 6. this es undefined en funciones (no global object)
// ═══════════════════════════════════════════════════════════
function mostrarThis() {
	console.log(this);
}

mostrarThis(); // undefined (en strict mode)
// window/global (en modo normal)

// ═══════════════════════════════════════════════════════════
// 7. No octal literals
// ═══════════════════════════════════════════════════════════
let octal = 0123; // ❌ SyntaxError (en strict mode)
// 83 en decimal (en modo normal)
```

### Beneficios de Strict Mode

```javascript
'use strict';

// ✅ BENEFICIO 1: Detecta variables no declaradas
function calcular() {
	resultado = 100; // ❌ Error inmediato
	// Sin strict mode: crea variable global silenciosamente
}

// ✅ BENEFICIO 2: Evita asignaciones accidentales
function modificar() {
	NaN = 10; // ❌ TypeError
	undefined = 20; // ❌ TypeError
	Infinity = 30; // ❌ TypeError
	// Sin strict mode: estas asignaciones son silenciosas
}

// ✅ BENEFICIO 3: Mejor rendimiento
// El motor JavaScript puede optimizar mejor el código en strict mode

// ✅ BENEFICIO 4: Preparación para futuras versiones de JavaScript
// Strict mode reserva palabras que serán keywords en el futuro
```

---

## 🎯 Execution Context (Contexto de Ejecución)

El **execution context** es el entorno donde se ejecuta el código JavaScript.

### Tipos de Execution Context

```javascript
// ═══════════════════════════════════════════════════════════
// 1. Global Execution Context
// ═══════════════════════════════════════════════════════════
// Se crea al cargar el script
// Solo hay UNO por programa

let globalVar = 'Estoy en global execution context';

// ═══════════════════════════════════════════════════════════
// 2. Function Execution Context
// ═══════════════════════════════════════════════════════════
// Se crea cada vez que se LLAMA una función

function miFuncion() {
	// Nuevo function execution context
	let localVar = 'Estoy en function execution context';
}

miFuncion(); // Crea un execution context
miFuncion(); // Crea OTRO execution context (diferente)

// ═══════════════════════════════════════════════════════════
// 3. Eval Execution Context (❌ NO USAR)
// ═══════════════════════════════════════════════════════════
eval('let x = 10'); // Crea su propio execution context
```

### Fases del Execution Context

```javascript
/*
EJECUCIÓN EN 2 FASES:

1. CREATION PHASE (Fase de Creación):
   - Se crea el scope
   - Se crea el scope chain
   - Se determina this
   - Se hace hoisting (variables y funciones)

2. EXECUTION PHASE (Fase de Ejecución):
   - Se asignan valores a variables
   - Se ejecuta el código línea por línea
*/

// ═══════════════════════════════════════════════════════════
// Ejemplo de las 2 fases
// ═══════════════════════════════════════════════════════════

function ejemplo() {
	console.log(a); // undefined (CREATION: var se eleva)
	var a = 10;
	console.log(a); // 10 (EXECUTION: valor asignado)
}

ejemplo();

/*
CREATION PHASE de ejemplo():
- a se declara como undefined (hoisting)
- función se prepara para ejecutar

EXECUTION PHASE de ejemplo():
- Línea 1: console.log(a) → imprime undefined
- Línea 2: a = 10 → se asigna el valor
- Línea 3: console.log(a) → imprime 10
*/
```

### Call Stack (Pila de Llamadas)

```javascript
/*
JavaScript usa una PILA (stack) para gestionar execution contexts

LIFO: Last In, First Out
*/

function tercera() {
	console.log('3. Ejecutando tercera');
}

function segunda() {
	console.log('2. Ejecutando segunda');
	tercera();
	console.log('4. Volviendo a segunda');
}

function primera() {
	console.log('1. Ejecutando primera');
	segunda();
	console.log('5. Volviendo a primera');
}

primera();

/*
CALL STACK VISUAL:

Paso 1:              Paso 2:              Paso 3:              Paso 4:
┌─────────────┐      ┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│             │      │  segunda()  │      │  tercera()  │      │  segunda()  │
│  primera()  │      │  primera()  │      │  segunda()  │      │  primera()  │
│   global    │      │   global    │      │  primera()  │      │   global    │
└─────────────┘      └─────────────┘      │   global    │      └─────────────┘
                                          └─────────────┘

Paso 5:              Paso 6:
┌─────────────┐      ┌─────────────┐
│  primera()  │      │             │
│   global    │      │   global    │
└─────────────┘      └─────────────┘
*/
```

---

## 📋 Mejores Prácticas

### ✅ DO (Hacer)

```javascript
'use strict'; // 1. Usar strict mode siempre

// 2. Usar let y const en lugar de var
let edad = 25;
const PI = 3.14;

// 3. Declarar variables al inicio del scope
function ejemplo() {
	let a = 1;
	let b = 2;
	// ... resto del código
}

// 4. Evitar variables globales
const MiApp = {
	config: {},
	datos: {},
};

// 5. Declarar funciones antes de usarlas (aunque funcione por hoisting)
function saludar() {}
saludar();

// 6. Usar block scope para limitar alcance
{
	let temporal = 'Solo aquí';
	// usar temporal
}
// temporal no existe fuera
```

### ❌ DON'T (No Hacer)

```javascript
// 1. No usar variables sin declarar
function malo() {
	resultado = 100; // ❌ Variable global accidental
}

// 2. No usar var (usar let/const)
var x = 10; // ❌ Preferir let

// 3. No depender de hoisting
saludar(); // ❌ Confuso
function saludar() {}

// 4. No crear muchas variables globales
var a = 1,
	b = 2,
	c = 3,
	d = 4; // ❌ Contamina global

// 5. No redeclarar variables con var
var nombre = 'Ana';
var nombre = 'Carlos'; // ❌ Confuso (let/const no permite esto)
```

---

## 🎓 Resumen

### Conceptos Clave

1. **Lexical Scope**: El alcance se determina por la ubicación en el código
2. **Scope Chain**: Búsqueda de variables desde local hacia global
3. **Global Scope**: Variables accesibles en todo el programa
4. **Function Scope**: Variables accesibles solo en la función (var)
5. **Block Scope**: Variables accesibles solo en el bloque {} (let/const)
6. **Hoisting**: Elevación de declaraciones al inicio del scope
7. **TDZ**: Período donde let/const no son accesibles
8. **Strict Mode**: Modo con reglas más estrictas
9. **Execution Context**: Entorno de ejecución del código

### Diferencias Principales

| Característica  | var                | let          | const        |
| --------------- | ------------------ | ------------ | ------------ |
| Scope           | Function           | Block        | Block        |
| Hoisting        | Sí (con undefined) | Sí (con TDZ) | Sí (con TDZ) |
| Redeclaración   | Permitida          | No permitida | No permitida |
| Reasignación    | Permitida          | Permitida    | No permitida |
| TDZ             | No                 | Sí           | Sí           |
| Global property | Sí                 | No           | No           |

### Reglas de Oro

1. ✅ **Siempre usa strict mode**
2. ✅ **Prefiere const > let > (nunca var)**
3. ✅ **Minimiza variables globales**
4. ✅ **Declara variables al inicio del scope**
5. ✅ **Usa block scope para limitar alcance**

---

## 🔗 Recursos Adicionales

- [MDN - Scope](https://developer.mozilla.org/es/docs/Glossary/Scope)
- [MDN - Hoisting](https://developer.mozilla.org/es/docs/Glossary/Hoisting)
- [MDN - Strict mode](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Strict_mode)
- [MDN - Execution context](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/this)

---

**¡Dominar scope y execution context es fundamental para entender JavaScript profundamente!** 🚀
