# 🔄 Type System y Conversiones en JavaScript

## 🎯 Introducción

JavaScript es un lenguaje **dinámicamente tipado** y **débilmente tipado**, lo que significa que las variables no tienen un tipo fijo y JavaScript puede convertir automáticamente entre tipos. Entender el sistema de tipos y las conversiones es fundamental para evitar bugs difíciles de detectar.

---

## 📚 Conceptos Fundamentales

### 1. ¿Qué es el Type System?

El sistema de tipos de JavaScript determina:

- Qué tipo de dato tiene una variable
- Cómo se comportan las operaciones entre diferentes tipos
- Cuándo y cómo se convierten los tipos automáticamente

```javascript
// JavaScript es dinámicamente tipado
let dato = 42; // dato es Number
dato = 'Hola'; // Ahora dato es String (válido en JS)
dato = true; // Ahora dato es Boolean (válido en JS)

// En lenguajes estáticamente tipados (como Java, C#) esto daría error
```

---

## 🔍 typeof Operator

El operador `typeof` retorna una cadena que indica el tipo de un valor.

### Sintaxis y Uso

```javascript
typeof valor;
typeof valor; // También válido, pero los paréntesis no son necesarios
```

### Tipos que Retorna typeof

```javascript
// Tipos primitivos
console.log(typeof 'Hola'); // "string"
console.log(typeof 42); // "number"
console.log(typeof 3.14); // "number"
console.log(typeof true); // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof Symbol('id')); // "symbol"
console.log(typeof 9007199254740991n); // "bigint"

// Tipos de referencia
console.log(typeof {}); // "object"
console.log(typeof []); // "object" (⚠️ arrays son objects)
console.log(typeof null); // "object" (⚠️ BUG histórico de JS)
console.log(typeof function () {}); // "function"
```

### ⚠️ Casos Especiales y Trampas

```javascript
// TRAMPA 1: null es tipo "object" (bug histórico)
console.log(typeof null); // "object" (incorrecto, debería ser "null")

// Verificación correcta de null
let valor = null;
console.log(valor === null); // true (forma correcta)

// TRAMPA 2: Arrays son tipo "object"
console.log(typeof [1, 2, 3]); // "object"

// Verificación correcta de arrays
console.log(Array.isArray([1, 2, 3])); // true

// TRAMPA 3: NaN es tipo "number"
console.log(typeof NaN); // "number" (técnicamente correcto pero confuso)
console.log(isNaN(NaN)); // true
```

### Ejemplo Práctico: Validación de Tipos

```javascript
// Sistema de validación de entrada de usuario
function validarEntrada(valor) {
	let tipo = typeof valor;

	if (tipo === 'string') {
		return `Texto ingresado: "${valor}" (${valor.length} caracteres)`;
	} else if (tipo === 'number') {
		return `Número ingresado: ${valor}`;
	} else if (tipo === 'boolean') {
		return `Booleano ingresado: ${valor}`;
	} else if (tipo === 'undefined') {
		return '⚠️ No se ingresó ningún valor';
	} else if (valor === null) {
		return '⚠️ Valor nulo ingresado';
	} else {
		return `Tipo no soportado: ${tipo}`;
	}
}

console.log(validarEntrada('Juan')); // Texto ingresado: "Juan" (4 caracteres)
console.log(validarEntrada(25)); // Número ingresado: 25
console.log(validarEntrada(true)); // Booleano ingresado: true
console.log(validarEntrada(undefined)); // ⚠️ No se ingresó ningún valor
console.log(validarEntrada(null)); // ⚠️ Valor nulo ingresado
```

---

## 🔄 Type Coercion (Conversión de Tipos)

La **coerción de tipos** es la conversión automática o explícita de valores de un tipo a otro.

### Tipos de Coerción

1. **Implicit Coercion** (Implícita/Automática) - JavaScript convierte automáticamente
2. **Explicit Coercion** (Explícita/Manual) - El programador convierte intencionalmente

### 1. Coerción Implícita (Automática)

JavaScript convierte automáticamente tipos cuando es necesario.

```javascript
// ═══════════════════════════════════════════════════════════
// CONVERSIÓN A STRING (cuando se usa +)
// ═══════════════════════════════════════════════════════════

// Number + String = String
console.log(5 + '5'); // "55" (5 se convierte a "5")
console.log(100 + ' dólares'); // "100 dólares"

// Boolean + String = String
console.log(true + ' es verdad'); // "true es verdad"

// ═══════════════════════════════════════════════════════════
// CONVERSIÓN A NUMBER (cuando se usan operadores -, *, /, %)
// ═══════════════════════════════════════════════════════════

// String - Number = Number
console.log('10' - 5); // 5 ("10" se convierte a 10)
console.log('100' / 2); // 50
console.log('20' * 3); // 60
console.log('15' % 4); // 3

// Boolean se convierte a Number (true=1, false=0)
console.log(true + 5); // 6 (true se convierte a 1)
console.log(false + 10); // 10 (false se convierte a 0)
console.log(true * 7); // 7

// ═══════════════════════════════════════════════════════════
// CASOS CONFUSOS Y PELIGROSOS ⚠️
// ═══════════════════════════════════════════════════════════

console.log('5' + 3); // "53" (concatenación)
console.log('5' - 3); // 2 (resta numérica)
console.log('5' * '2'); // 10 (ambos a Number)
console.log('abc' - 5); // NaN (no se puede convertir "abc" a Number)

// Operador + es especial: concatena si hay string, suma si son numbers
console.log(1 + 2 + '3'); // "33" (suma 1+2=3, luego "3"+"3"="33")
console.log('1' + 2 + 3); // "123" (todo se convierte a string)
```

### 2. Coerción Explícita (Manual)

El programador convierte intencionalmente usando funciones.

```javascript
// ═══════════════════════════════════════════════════════════
// CONVERSIÓN A STRING
// ═══════════════════════════════════════════════════════════

// Método 1: String()
let num = 123;
let str1 = String(num);
console.log(str1, typeof str1); // "123" string

// Método 2: .toString()
let str2 = num.toString();
console.log(str2, typeof str2); // "123" string

// Método 3: Concatenación con string vacío
let str3 = num + '';
console.log(str3, typeof str3); // "123" string

// ═══════════════════════════════════════════════════════════
// CONVERSIÓN A NUMBER
// ═══════════════════════════════════════════════════════════

// Método 1: Number()
let texto = '456';
let num1 = Number(texto);
console.log(num1, typeof num1); // 456 number

// Método 2: parseInt() - convierte a entero
let num2 = parseInt('789.99');
console.log(num2, typeof num2); // 789 number (sin decimales)

// Método 3: parseFloat() - convierte a decimal
let num3 = parseFloat('789.99');
console.log(num3, typeof num3); // 789.99 number (con decimales)

// Método 4: Operador unario +
let num4 = +'123';
console.log(num4, typeof num4); // 123 number

// ═══════════════════════════════════════════════════════════
// CONVERSIÓN A BOOLEAN
// ═══════════════════════════════════════════════════════════

// Método 1: Boolean()
let bool1 = Boolean(1);
console.log(bool1, typeof bool1); // true boolean

// Método 2: Doble negación !!
let bool2 = !!'texto';
console.log(bool2, typeof bool2); // true boolean

let bool3 = !!0;
console.log(bool3, typeof bool3); // false boolean
```

---

## ⚖️ Truthy y Falsy Values

En JavaScript, cada valor tiene un equivalente booleano inherente.

### Valores Falsy (Se convierten a false)

Solo hay **8 valores falsy** en JavaScript:

```javascript
// Lista completa de valores falsy
Boolean(false); // false
Boolean(0); // false
Boolean(-0); // false
Boolean(0n); // false (BigInt cero)
Boolean(''); // false (string vacío)
Boolean(null); // false
Boolean(undefined); // false
Boolean(NaN); // false

console.log(Boolean(false)); // false
console.log(Boolean(0)); // false
console.log(Boolean('')); // false
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false
```

### Valores Truthy (Se convierten a true)

**TODO lo demás** es truthy:

```javascript
// Números diferentes de 0
console.log(Boolean(1)); // true
console.log(Boolean(-1)); // true
console.log(Boolean(3.14)); // true
console.log(Boolean(Infinity)); // true

// Strings no vacíos
console.log(Boolean('Hola')); // true
console.log(Boolean('0')); // true ⚠️ string "0" es truthy!
console.log(Boolean('false')); // true ⚠️ string "false" es truthy!
console.log(Boolean(' ')); // true (espacio en blanco)

// Objetos y arrays (aunque estén vacíos)
console.log(Boolean({})); // true ⚠️ objeto vacío es truthy!
console.log(Boolean([])); // true ⚠️ array vacío es truthy!
console.log(Boolean(function () {})); // true

// Otros valores especiales
console.log(Boolean(new Date())); // true
console.log(Boolean(Symbol())); // true
```

### ⚠️ Casos Confusos Importantes

```javascript
// CONFUSO 1: String "0" es truthy, pero Number 0 es falsy
console.log(Boolean('0')); // true (string)
console.log(Boolean(0)); // false (number)

// CONFUSO 2: String "false" es truthy
console.log(Boolean('false')); // true (es un string no vacío)

// CONFUSO 3: Array vacío es truthy, pero en comparación se convierte a 0
console.log(Boolean([])); // true
console.log([] == false); // true ⚠️ conversión compleja
console.log(!![]); // true

// CONFUSO 4: Objeto vacío siempre es truthy
console.log(Boolean({})); // true
console.log({} == false); // false
```

### Uso Práctico: Validaciones

```javascript
// Verificar si un valor existe y es válido
function validarDato(dato) {
	if (dato) {
		return `✅ Dato válido: ${dato}`;
	} else {
		return '❌ Dato inválido o vacío';
	}
}

console.log(validarDato('Juan')); // ✅ Dato válido: Juan
console.log(validarDato(100)); // ✅ Dato válido: 100
console.log(validarDato('')); // ❌ Dato inválido o vacío
console.log(validarDato(0)); // ❌ Dato inválido o vacío
console.log(validarDato(null)); // ❌ Dato inválido o vacío
console.log(validarDato(undefined)); // ❌ Dato inválido o vacío

// Cuidado con validar 0 como dato válido
function validarNumero(num) {
	// INCORRECTO: 0 es falsy pero puede ser un valor válido
	if (num) {
		return `Número válido: ${num}`;
	}

	// CORRECTO: Verificar explícitamente
	if (num !== null && num !== undefined && !isNaN(num)) {
		return `Número válido: ${num}`;
	}
	return 'Número inválido';
}

console.log(validarNumero(0)); // Número válido: 0 ✅
console.log(validarNumero(null)); // Número inválido
```

---

## 🔢 parseInt y parseFloat

Funciones especializadas para convertir strings a números.

### parseInt() - Convertir a Entero

```javascript
// Sintaxis: parseInt(string, radix)
// radix = base numérica (2, 8, 10, 16, etc.)

// Conversión básica
console.log(parseInt('123')); // 123
console.log(parseInt('123.99')); // 123 (elimina decimales)
console.log(parseInt('   456  ')); // 456 (ignora espacios)

// Con diferentes bases (radix)
console.log(parseInt('1010', 2)); // 10 (binario a decimal)
console.log(parseInt('FF', 16)); // 255 (hexadecimal a decimal)
console.log(parseInt('77', 8)); // 63 (octal a decimal)

// Detiene conversión en caracteres no numéricos
console.log(parseInt('123abc')); // 123 (para en 'a')
console.log(parseInt('12.34.56')); // 12 (para en segundo '.')

// Casos especiales
console.log(parseInt('abc123')); // NaN (empieza con letra)
console.log(parseInt('')); // NaN (string vacío)
console.log(parseInt('  ')); // NaN (solo espacios)
```

### parseFloat() - Convertir a Decimal

```javascript
// Conversión con decimales
console.log(parseFloat('123.456')); // 123.456
console.log(parseFloat('123.99.88')); // 123.99 (para en segundo '.')
console.log(parseFloat('   789.12  ')); // 789.12

// Comparación parseInt vs parseFloat
let valor = '123.456';
console.log(parseInt(valor)); // 123
console.log(parseFloat(valor)); // 123.456

// Casos especiales
console.log(parseFloat('3.14abc')); // 3.14 (para en 'a')
console.log(parseFloat('abc3.14')); // NaN (empieza con letra)
console.log(parseFloat('')); // NaN
```

### ⚠️ Diferencias con Number()

```javascript
// Number() es más estricto
console.log(Number('123')); // 123
console.log(Number('123abc')); // NaN ⚠️ falla con caracteres extras

// parseInt() es más permisivo
console.log(parseInt('123')); // 123
console.log(parseInt('123abc')); // 123 ✅ ignora caracteres extras

// parseFloat() similar a parseInt()
console.log(parseFloat('123.45abc')); // 123.45

// IMPORTANTE: Siempre especifica la base en parseInt()
console.log(parseInt('08')); // 8 (OK en modo moderno)
console.log(parseInt('08', 10)); // 8 (explícito, mejor práctica)
```

### Ejemplo Práctico: Procesar Input de Usuario

```javascript
// Convertir entrada de formulario a números
function procesarPrecio(inputPrecio) {
	// Input puede venir con espacios, símbolos, etc.
	let precio = parseFloat(inputPrecio);

	if (isNaN(precio)) {
		return {
			valido: false,
			mensaje: '❌ Precio inválido',
		};
	}

	// Redondear a 2 decimales
	precio = Math.round(precio * 100) / 100;

	return {
		valido: true,
		precio: precio,
		mensaje: `✅ Precio procesado: $${precio.toFixed(2)}`,
	};
}

console.log(procesarPrecio('$123.45')); // ❌ Precio inválido (empieza con $)
console.log(procesarPrecio('123.45')); // ✅ Precio procesado: $123.45
console.log(procesarPrecio('123.456')); // ✅ Precio procesado: $123.46
console.log(procesarPrecio('  99.99  ')); // ✅ Precio procesado: $99.99
```

---

## ⚖️ Comparación: Estricta (===) vs Débil (==)

JavaScript tiene dos formas de comparar valores.

### Comparación Débil (==) - Con Coerción

Permite conversión de tipos antes de comparar.

```javascript
// == convierte tipos antes de comparar
console.log(5 == '5'); // true ⚠️ (convierte "5" a 5)
console.log(0 == false); // true ⚠️ (false se convierte a 0)
console.log(1 == true); // true ⚠️ (true se convierte a 1)
console.log(null == undefined); // true ⚠️ (caso especial)
console.log('' == 0); // true ⚠️ ("" se convierte a 0)
console.log(' ' == 0); // true ⚠️ (espacio se convierte a 0)

// Comparaciones confusas
console.log([] == false); // true ⚠️
console.log('0' == false); // true ⚠️
console.log('' == false); // true ⚠️
```

### Comparación Estricta (===) - Sin Coerción

NO permite conversión de tipos. Compara tipo Y valor.

```javascript
// === NO convierte tipos
console.log(5 === '5'); // false ✅ (diferentes tipos)
console.log(0 === false); // false ✅ (number vs boolean)
console.log(1 === true); // false ✅ (number vs boolean)
console.log(null === undefined); // false ✅ (diferentes tipos)
console.log('' === 0); // false ✅ (string vs number)

// Comparaciones correctas
console.log(5 === 5); // true
console.log('5' === '5'); // true
console.log(true === true); // true
```

### ⚠️ Casos Problemáticos con ==

```javascript
// PROBLEMA 1: Comparaciones inesperadas
console.log(0 == ''); // true ⚠️
console.log(0 == '0'); // true ⚠️
console.log('' == '0'); // false ⚠️ (!)

// PROBLEMA 2: Arrays y objetos
console.log([] == []); // false (diferentes referencias)
console.log({} == {}); // false (diferentes referencias)
console.log([] == false); // true ⚠️ (conversión compleja)

// PROBLEMA 3: null y undefined
console.log(null == undefined); // true con ==
console.log(null === undefined); // false con ===

// PROBLEMA 4: NaN
console.log(NaN == NaN); // false ⚠️
console.log(NaN === NaN); // false ⚠️
console.log(isNaN(NaN)); // true (forma correcta)
```

### 📋 Regla de Oro: SIEMPRE usa ===

```javascript
// ❌ MAL: Usar ==
if (edad == '18') {
	// Acepta "18" y 18
	console.log('Mayor de edad');
}

// ✅ BIEN: Usar ===
if (edad === 18) {
	// Solo acepta 18 (number)
	console.log('Mayor de edad');
}

// Si necesitas convertir, hazlo explícitamente
let edadInput = '18';
if (Number(edadInput) === 18) {
	// Conversión explícita
	console.log('Mayor de edad');
}
```

### Tabla Comparativa

| Operador | Nombre               | Convierte Tipos | Recomendación   |
| -------- | -------------------- | --------------- | --------------- |
| `==`     | Igualdad débil       | ✅ Sí           | ❌ Evitar       |
| `!=`     | Desigualdad débil    | ✅ Sí           | ❌ Evitar       |
| `===`    | Igualdad estricta    | ❌ No           | ✅ Usar siempre |
| `!==`    | Desigualdad estricta | ❌ No           | ✅ Usar siempre |

---

## 🎯 Casos de Uso Reales

### Caso 1: Validación de Formulario

```javascript
function validarFormulario(nombre, edad, email) {
	// Verificar que los campos no estén vacíos (truthy/falsy)
	if (!nombre || !edad || !email) {
		return {
			valido: false,
			errores: ['Todos los campos son obligatorios'],
		};
	}

	// Convertir edad explícitamente
	let edadNum = Number(edad);

	// Validar tipo de edad
	if (typeof edadNum !== 'number' || isNaN(edadNum)) {
		return {
			valido: false,
			errores: ['Edad debe ser un número'],
		};
	}

	// Comparación estricta
	if (edadNum < 18) {
		return {
			valido: false,
			errores: ['Debe ser mayor de 18 años'],
		};
	}

	return {
		valido: true,
		datos: {
			nombre: String(nombre),
			edad: edadNum,
			email: String(email),
		},
	};
}

console.log(validarFormulario('Juan', '25', 'juan@email.com'));
// { valido: true, datos: { nombre: 'Juan', edad: 25, email: 'juan@email.com' } }

console.log(validarFormulario('', '25', 'juan@email.com'));
// { valido: false, errores: [ 'Todos los campos son obligatorios' ] }

console.log(validarFormulario('Juan', 'abc', 'juan@email.com'));
// { valido: false, errores: [ 'Edad debe ser un número' ] }
```

### Caso 2: Procesamiento de Datos de API

```javascript
function procesarRespuestaAPI(data) {
	// Verificar que data existe
	if (!data || typeof data !== 'object') {
		return { error: 'Datos inválidos' };
	}

	// Convertir y validar precio
	let precio = parseFloat(data.precio);
	if (isNaN(precio)) {
		precio = 0;
	}

	// Convertir stock a número
	let stock = parseInt(data.stock, 10);
	if (isNaN(stock)) {
		stock = 0;
	}

	// Verificar disponibilidad (truthy/falsy)
	let disponible = Boolean(data.disponible);

	return {
		nombre: String(data.nombre || 'Sin nombre'),
		precio: precio,
		stock: stock,
		disponible: disponible && stock > 0,
	};
}

let respuestaAPI = {
	nombre: 'Laptop',
	precio: '999.99',
	stock: '15',
	disponible: 'true',
};

console.log(procesarRespuestaAPI(respuestaAPI));
// { nombre: 'Laptop', precio: 999.99, stock: 15, disponible: true }
```

### Caso 3: Comparaciones Seguras

```javascript
function compararValores(valor1, valor2) {
	// Siempre usar ===
	if (valor1 === valor2) {
		return {
			iguales: true,
			tipo: typeof valor1,
			mensaje: `Valores idénticos: ${valor1}`,
		};
	}

	// Verificar si son iguales en valor pero diferente tipo
	if (valor1 == valor2 && typeof valor1 !== typeof valor2) {
		return {
			iguales: false,
			mensaje: `Valores similares pero tipos diferentes: ${typeof valor1} vs ${typeof valor2}`,
			recomendacion: 'Convertir a mismo tipo antes de comparar',
		};
	}

	return {
		iguales: false,
		mensaje: `Valores diferentes: ${valor1} vs ${valor2}`,
	};
}

console.log(compararValores(5, 5));
// { iguales: true, tipo: 'number', mensaje: 'Valores idénticos: 5' }

console.log(compararValores(5, '5'));
// { iguales: false, mensaje: 'Valores similares pero tipos diferentes: number vs string', ... }
```

---

## 📋 Mejores Prácticas

### ✅ DO (Hacer)

```javascript
// 1. Siempre usar === y !==
if (edad === 18) {
}

// 2. Convertir tipos explícitamente
let numero = Number(input);

// 3. Verificar tipos antes de operar
if (typeof valor === 'number') {
	// operar con número
}

// 4. Usar isNaN() para verificar NaN
if (isNaN(valor)) {
	// manejar valor inválido
}

// 5. Verificar null explícitamente
if (valor === null) {
	// manejar null
}

// 6. Especificar base en parseInt
let num = parseInt(str, 10);
```

### ❌ DON'T (No Hacer)

```javascript
// 1. No usar == ni !=
if (edad == '18') {
} // ❌

// 2. No confiar en coerción implícita
let total = '5' + 3; // "53" ❌ confuso

// 3. No asumir que truthy significa true
if (valor) {
} // ❌ si valor puede ser 0 legítimo

// 4. No usar typeof para null
if (typeof valor === 'null') {
} // ❌ nunca funciona

// 5. No comparar NaN con ==
if (valor == NaN) {
} // ❌ siempre false
```

---

## 🎓 Resumen

### Conceptos Clave

1. **typeof**: Operador para verificar tipos (con sus casos especiales)
2. **Type Coercion**: Conversión implícita (automática) o explícita (manual)
3. **Truthy/Falsy**: 8 valores falsy, todo lo demás es truthy
4. **parseInt/parseFloat**: Conversión de strings a números
5. **=== vs ==**: Siempre usa === (estricta)

### Valores Falsy (Memoriza estos 8)

```javascript
false, 0, -0, 0n, '', null, undefined, NaN;
```

### Reglas de Oro

1. ✅ **Siempre usa ===** en lugar de ==
2. ✅ **Convierte tipos explícitamente** (Number(), String(), Boolean())
3. ✅ **Verifica tipos con typeof** antes de operar
4. ✅ **Usa parseInt con base** (parseInt(str, 10))
5. ✅ **No confíes en coerción implícita** para lógica crítica

---

## 🔗 Recursos Adicionales

- [MDN - Type Coercion](https://developer.mozilla.org/es/docs/Glossary/Type_coercion)
- [MDN - typeof operator](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Operators/typeof)
- [MDN - Equality comparisons](https://developer.mozilla.org/es/docs/Web/JavaScript/Equality_comparisons_and_sameness)

---

**¡Dominar el sistema de tipos es fundamental para escribir código JavaScript robusto y sin bugs!** 🚀
