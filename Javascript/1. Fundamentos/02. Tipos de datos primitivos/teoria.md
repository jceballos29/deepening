# 📦 Tipos de Datos Primitivos en JavaScript

## 🎯 Introducción

Los tipos de datos primitivos son los bloques de construcción más básicos en JavaScript. Son valores inmutables que se almacenan directamente en la memoria. JavaScript tiene 7 tipos de datos primitivos fundamentales que todo desarrollador debe dominar.

---

## 📚 Los 7 Tipos Primitivos

### 1. Number (Números) 🔢

Representa tanto números enteros como decimales. JavaScript usa el estándar IEEE 754 de punto flotante de 64 bits.

**Características:**

- Un solo tipo para enteros y decimales
- Rango: ±(2^-1074 a 2^1024)
- Incluye valores especiales: `Infinity`, `-Infinity`, `NaN`

```javascript
// Números enteros
const edad = 25;
const stock = 100;
const temperatura = -15;

console.log(edad); // 25
console.log(typeof edad); // "number"

// Números decimales (flotantes)
const precio = 99.99;
const porcentaje = 0.21;
const pi = 3.14159;

console.log(precio); // 99.99
console.log(typeof precio); // "number"

// Notación científica
const poblacionMundial = 7.9e9; // 7.9 mil millones
const tamañoAtomo = 1e-10; // 0.0000000001

console.log(poblacionMundial); // 7900000000
console.log(tamañoAtomo); // 1e-10
```

**Valores especiales de Number:**

```javascript
// Infinity - Resultado de dividir por cero o número muy grande
const infinito = 1 / 0;
const numeroGrande = 1e308 * 2;

console.log(infinito); // Infinity
console.log(numeroGrande); // Infinity
console.log(typeof infinito); // "number"

// -Infinity - Infinito negativo
const negInfinito = -1 / 0;
console.log(negInfinito); // -Infinity

// NaN (Not a Number) - Operación aritmética inválida
const resultado1 = 'texto' / 2;
const resultado2 = Math.sqrt(-1);
const resultado3 = 0 / 0;

console.log(resultado1); // NaN
console.log(resultado2); // NaN
console.log(resultado3); // NaN
console.log(typeof resultado1); // "number" (¡Curioso!)

// Verificar NaN
console.log(isNaN(resultado1)); // true
console.log(Number.isNaN(resultado1)); // true (más confiable)
```

**Caso de uso real: Sistema de precios**

```javascript
// E-commerce: Cálculo de precios
const precioBase = 149.99;
const descuento = 0.15; // 15%
const iva = 0.21; // 21%
const cantidadStock = 45;

const precioConDescuento = precioBase * (1 - descuento);
const precioFinal = precioConDescuento * (1 + iva);
const valorInventario = precioBase * cantidadStock;

console.log(`Precio base: $${precioBase}`);
console.log(
	`Precio con descuento: $${precioConDescuento.toFixed(2)}`,
);
console.log(`Precio final (con IVA): $${precioFinal.toFixed(2)}`);
console.log(
	`Valor total del inventario: $${valorInventario.toFixed(2)}`,
);
```

**Límites y precisión:**

```javascript
// Número más grande seguro
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(Number.MIN_SAFE_INTEGER); // -9007199254740991

// Problema de precisión con decimales
const suma = 0.1 + 0.2;
console.log(suma); // 0.30000000000000004 (¡no 0.3!)
console.log(suma === 0.3); // false

// Solución: redondear
console.log(suma.toFixed(2)); // "0.30"
console.log(Math.round(suma * 100) / 100); // 0.3
```

---

### 2. String (Cadenas de texto) 📝

Representa secuencias de caracteres (texto). Son inmutables.

**Características:**

- Se pueden crear con comillas simples, dobles o backticks
- Son inmutables (no se pueden modificar, solo crear nuevas)
- Cada carácter usa codificación UTF-16

```javascript
// Diferentes formas de declarar strings
const nombre = 'Juan'; // Comillas simples
const apellido = 'Pérez'; // Comillas dobles
const saludo = `Hola Mundo`; // Template literals (backticks)

console.log(nombre); // Juan
console.log(typeof nombre); // "string"

// Los tres métodos son válidos, pero template literals son más poderosos
const empresa = "Tech'Store"; // Comillas simples dentro de dobles
const mensaje = 'Él dijo "Hola"'; // Comillas dobles dentro de simples
```

**Template Literals (Plantillas de texto):**

```javascript
// Interpolación de variables
const nombreProducto = 'Laptop';
const precioProducto = 899.99;

// Forma antigua (concatenación)
const mensaje1 =
	'El producto ' + nombreProducto + ' cuesta $' + precioProducto;

// Forma moderna (template literals)
const mensaje2 = `El producto ${nombreProducto} cuesta $${precioProducto}`;

console.log(mensaje2); // "El producto Laptop cuesta $899.99"

// Expresiones dentro de template literals
const cantidad = 3;
const total = `Total: $${precioProducto * cantidad}`;
console.log(total); // "Total: $2699.97"

// Multilínea
const factura = `
╔═══════════════════════════════╗
║         FACTURA               ║
╠═══════════════════════════════╣
║ Producto: ${nombreProducto.padEnd(20)}║
║ Precio:   $${precioProducto.toFixed(2).padStart(18)}║
║ Cantidad: ${cantidad.toString().padStart(18)}║
║ Total:    $${(precioProducto * cantidad).toFixed(2).padStart(18)}║
╚═══════════════════════════════╝
`;

console.log(factura);
```

**Caracteres especiales (escape):**

```javascript
// Salto de línea
const multilinea = 'Primera línea\nSegunda línea\nTercera línea';
console.log(multilinea);

// Tabulación
const tabla = 'Nombre\tEdad\tCiudad\nJuan\t25\tMadrid';
console.log(tabla);

// Barra invertida
const ruta = 'C:\\Users\\Documents\\archivo.txt';
console.log(ruta); // C:\Users\Documents\archivo.txt

// Comillas dentro de strings
const cita = 'Él dijo: "La programación es arte"';
console.log(cita); // Él dijo: "La programación es arte"
```

**Propiedades y métodos básicos:**

```javascript
const texto = 'JavaScript';

// Longitud
console.log(texto.length); // 10

// Acceder a caracteres
console.log(texto[0]); // "J"
console.log(texto[4]); // "S"
console.log(texto.charAt(0)); // "J"

// Inmutabilidad
texto[0] = 'X'; // ¡No funciona!
console.log(texto); // Sigue siendo "JavaScript"
```

**Caso de uso real: Validación de email**

```javascript
// Sistema de registro de usuarios
const emailUsuario = 'usuario@ejemplo.com';
const nombreUsuario = '   Juan Pérez   ';

// Limpiar espacios
const nombreLimpio = nombreUsuario.trim();
console.log(`Nombre: "${nombreLimpio}"`); // "Juan Pérez"

// Validar longitud
const longitudMinima = 3;
const longitudMaxima = 50;

if (
	nombreLimpio.length >= longitudMinima &&
	nombreLimpio.length <= longitudMaxima
) {
	console.log('✅ Nombre válido');
} else {
	console.log('❌ Nombre inválido');
}

// Validar formato de email (básico)
const tieneArroba = emailUsuario.includes('@');
const tienePunto = emailUsuario.includes('.');

if (tieneArroba && tienePunto) {
	console.log(`✅ Email válido: ${emailUsuario}`);
} else {
	console.log('❌ Email inválido');
}
```

---

### 3. Boolean (Booleano) ✅❌

Representa un valor lógico: `true` (verdadero) o `false` (falso).

**Características:**

- Solo dos valores posibles: `true` o `false`
- Fundamentales para control de flujo
- Resultado de comparaciones y operaciones lógicas

```javascript
// Valores booleanos directos
const esActivo = true;
const tieneDescuento = false;
const esClienteVIP = true;

console.log(esActivo); // true
console.log(typeof esActivo); // "boolean"

// Resultado de comparaciones
const edad = 18;
const esMayorDeEdad = edad >= 18;
console.log(esMayorDeEdad); // true

const precio1 = 100;
const precio2 = 150;
const esMasCaro = precio1 > precio2;
console.log(esMasCaro); // false
```

**Valores truthy y falsy:**

En JavaScript, algunos valores se consideran "falsy" (equivalen a false) y otros "truthy" (equivalen a true).

```javascript
// Valores FALSY (se evalúan como false):
console.log(Boolean(false)); // false
console.log(Boolean(0)); // false
console.log(Boolean(-0)); // false
console.log(Boolean('')); // false (string vacío)
console.log(Boolean(null)); // false
console.log(Boolean(undefined)); // false
console.log(Boolean(NaN)); // false

// Todos los demás valores son TRUTHY:
console.log(Boolean(true)); // true
console.log(Boolean(1)); // true
console.log(Boolean(-1)); // true
console.log(Boolean('texto')); // true
console.log(Boolean('0')); // true (¡string "0" es truthy!)
console.log(Boolean([])); // true (array vacío)
console.log(Boolean({})); // true (objeto vacío)
```

**Caso de uso real: Sistema de autenticación**

```javascript
// Sistema de login
const nombreUsuario = 'admin';
const contraseña = 'pass123';
const recordarSesion = true;

// Validación de credenciales
const usuarioCorrecto = nombreUsuario === 'admin';
const contraseñaCorrecta = contraseña === 'pass123';
const loginExitoso = usuarioCorrecto && contraseñaCorrecta;

if (loginExitoso) {
	console.log('✅ Login exitoso');

	if (recordarSesion) {
		console.log('🔒 Sesión guardada');
	} else {
		console.log('⏱️ Sesión temporal');
	}
} else {
	console.log('❌ Credenciales incorrectas');
}

// Control de acceso
const esAdmin = true;
const tieneSuscripcion = true;
const suscripcionActiva = true;

const puedeAccederContenido =
	esAdmin || (tieneSuscripcion && suscripcionActiva);
console.log(
	`Acceso: ${puedeAccederContenido ? '✅ Permitido' : '❌ Denegado'}`,
);
```

---

### 4. Undefined 🤷

Representa la ausencia de valor. Se asigna automáticamente a variables declaradas pero no inicializadas.

**Características:**

- Valor por defecto de variables no inicializadas
- Tipo y valor al mismo tiempo
- Diferente de `null` (null es asignado intencionalmente)

```javascript
// Variable declarada pero no inicializada
let nombre;
console.log(nombre); // undefined
console.log(typeof nombre); // "undefined"

// Función sin return explícito
function saludar() {
	console.log('Hola');
	// No hay return
}

const resultado = saludar(); // Imprime "Hola"
console.log(resultado); // undefined

// Propiedad inexistente de un objeto
const usuario = {
	nombre: 'Ana',
	edad: 30,
};

console.log(usuario.nombre); // "Ana"
console.log(usuario.telefono); // undefined (no existe)
```

**Caso de uso real: Valores opcionales**

```javascript
// Configuración de usuario con valores opcionales
let nombreUsuario;
let emailUsuario;
let telefonoUsuario;

// Simular carga de datos (solo algunos campos disponibles)
nombreUsuario = 'Carlos';
emailUsuario = 'carlos@email.com';
// telefono no se inicializa

console.log('=== Perfil de Usuario ===');
console.log(`Nombre: ${nombreUsuario}`);
console.log(`Email: ${emailUsuario}`);

// Verificar si el teléfono existe antes de usar
if (telefonoUsuario !== undefined) {
	console.log(`Teléfono: ${telefonoUsuario}`);
} else {
	console.log('Teléfono: No proporcionado');
}

// Usar valores por defecto
const telefonoMostrar =
	telefonoUsuario !== undefined ? telefonoUsuario : 'No disponible';
console.log(`Contacto: ${telefonoMostrar}`);
```

---

### 5. Null ⭕

Representa la ausencia intencional de valor. Es un valor asignado explícitamente.

**Características:**

- Debe asignarse explícitamente
- Representa "sin valor" o "vacío" intencionalmente
- Diferente de `undefined` (undefined es automático)

```javascript
// Null asignado explícitamente
let usuarioActual = null; // No hay usuario logueado
console.log(usuarioActual); // null
console.log(typeof usuarioActual); // "object" (¡bug histórico de JavaScript!)

// Diferencia entre null y undefined
let valorIndefinido; // undefined (no inicializado)
let valorNulo = null; // null (explícitamente vacío)

console.log(valorIndefinido); // undefined
console.log(valorNulo); // null
```

**Caso de uso real: Estado de sesión**

```javascript
// Sistema de gestión de sesión de usuario
let usuarioLogueado = null; // No hay usuario al inicio

// Usuario hace login
function iniciarSesion(nombreUsuario) {
	usuarioLogueado = nombreUsuario;
	console.log(`✅ Sesión iniciada para: ${usuarioLogueado}`);
}

// Usuario hace logout
function cerrarSesion() {
	console.log(`👋 Cerrando sesión de: ${usuarioLogueado}`);
	usuarioLogueado = null; // Limpiamos explícitamente
}

// Verificar si hay sesión activa
function verificarSesion() {
	if (usuarioLogueado === null) {
		console.log('❌ No hay usuario logueado');
		return false;
	} else {
		console.log(`✅ Usuario activo: ${usuarioLogueado}`);
		return true;
	}
}

// Flujo de la aplicación
verificarSesion(); // No hay usuario logueado
iniciarSesion('María'); // Sesión iniciada para: María
verificarSesion(); // Usuario activo: María
cerrarSesion(); // Cerrando sesión de: María
verificarSesion(); // No hay usuario logueado
```

**Null vs Undefined:**

```javascript
// Comparación
console.log(null == undefined); // true (igualdad flexible)
console.log(null === undefined); // false (igualdad estricta)

// Undefined: JavaScript lo asigna automáticamente
let variableAutomatica;
console.log(variableAutomatica); // undefined

// Null: el desarrollador lo asigna intencionalmente
let variableIntencional = null;
console.log(variableIntencional); // null

// Caso práctico: búsqueda de producto
function buscarProducto(id) {
	const productos = {
		101: { nombre: 'Laptop', precio: 999 },
		102: { nombre: 'Mouse', precio: 29 },
	};

	// Si no existe, retornamos null (intencionalmente vacío)
	return productos[id] || null;
}

const productoEncontrado = buscarProducto(101);
console.log(productoEncontrado); // { nombre: "Laptop", precio: 999 }

const productoNoEncontrado = buscarProducto(999);
console.log(productoNoEncontrado); // null
```

---

### 6. Symbol (Símbolo) 🔑

Representa un valor único e inmutable. Usado principalmente para crear identificadores únicos.

**Características:**

- Cada Symbol es único, incluso con la misma descripción
- No se puede convertir automáticamente a string
- Útil para propiedades privadas de objetos

```javascript
// Crear symbols
const id1 = Symbol();
const id2 = Symbol();

console.log(id1); // Symbol()
console.log(typeof id1); // "symbol"
console.log(id1 === id2); // false (¡cada Symbol es único!)

// Symbols con descripción
const idUsuario = Symbol('userId');
const idSesion = Symbol('sessionId');

console.log(idUsuario); // Symbol(userId)
console.log(idSesion); // Symbol(sessionId)

// Incluso con la misma descripción, son diferentes
const sym1 = Symbol('id');
const sym2 = Symbol('id');
console.log(sym1 === sym2); // false
```

**Caso de uso real: Propiedades únicas en objetos**

```javascript
// Sistema de metadata en objetos
const ID_INTERNO = Symbol('internalId');
const FECHA_CREACION = Symbol('createdAt');

const producto = {
	nombre: 'Laptop',
	precio: 999,
	[ID_INTERNO]: 'PROD-12345', // Propiedad con Symbol
	[FECHA_CREACION]: '2025-10-19', // Propiedad con Symbol
};

console.log(producto.nombre); // "Laptop"
console.log(producto[ID_INTERNO]); // "PROD-12345"
console.log(producto[FECHA_CREACION]); // "2025-10-19"

// Las propiedades Symbol no aparecen en iteraciones normales
console.log(Object.keys(producto)); // ["nombre", "precio"]
console.log(Object.getOwnPropertySymbols(producto)); // [Symbol(internalId), Symbol(createdAt)]
```

---

### 7. BigInt (Enteros grandes) 🔢

Representa números enteros de precisión arbitraria, más allá del límite de Number.

**Características:**

- Puede representar enteros de cualquier tamaño
- Se crea añadiendo 'n' al final del número o usando BigInt()
- No se puede mezclar directamente con Number en operaciones

```javascript
// Crear BigInt
const numeroGrande1 = 9007199254740991n; // Con 'n' al final
const numeroGrande2 = BigInt('9007199254740991');

console.log(numeroGrande1); // 9007199254740991n
console.log(typeof numeroGrande1); // "bigint"

// Operaciones con BigInt
const bigNum1 = 100n;
const bigNum2 = 50n;

console.log(bigNum1 + bigNum2); // 150n
console.log(bigNum1 * bigNum2); // 5000n
console.log(bigNum1 - bigNum2); // 50n
console.log(bigNum1 / bigNum2); // 2n (división entera)

// NO se puede mezclar con Number
const num = 10;
const big = 20n;
// console.log(num + big); // Error: Cannot mix BigInt and other types
```

**Caso de uso real: Criptografía e identificadores grandes**

```javascript
// Sistema de IDs únicos de base de datos
const idUsuario1 = 9007199254740992n; // Mayor que Number.MAX_SAFE_INTEGER
const idUsuario2 = 9007199254740993n;

console.log(`ID Usuario 1: ${idUsuario1}`);
console.log(`ID Usuario 2: ${idUsuario2}`);

// Cálculos con números muy grandes (finanzas)
const deudaNacional = 28000000000000n; // 28 trillones
const poblacion = 330000000n; // 330 millones

const deudaPerCapita = deudaNacional / poblacion;
console.log(`Deuda per cápita: $${deudaPerCapita}`); // $84848n
```

---

## 🔄 Conversión entre Tipos (Type Coercion)

JavaScript puede convertir automáticamente (coerción implícita) o manualmente (coerción explícita) entre tipos.

### Conversión a String

```javascript
// Explícita
const numero = 42;
const str1 = String(numero);
const str2 = numero.toString();

console.log(str1); // "42"
console.log(typeof str1); // "string"

// Implícita (concatenación con string)
const resultado = 'El número es: ' + 42;
console.log(resultado); // "El número es: 42"

// Template literals
const edad = 25;
const mensaje = `Tengo ${edad} años`;
console.log(mensaje); // "Tengo 25 años"
```

### Conversión a Number

```javascript
// Explícita
const str = '123';
const num1 = Number(str);
const num2 = parseInt(str);
const num3 = parseFloat('123.45');

console.log(num1); // 123
console.log(num2); // 123
console.log(num3); // 123.45

// Implícita (operaciones aritméticas)
const resultado1 = '10' * 2; // 20 (string a number)
const resultado2 = '10' - 5; // 5
const resultado3 = +'42'; // 42 (operador unario +)

console.log(resultado1); // 20
console.log(typeof resultado1); // "number"

// Cuidado con el operador +
const suma = '10' + 5; // "105" (concatenación, no suma)
console.log(suma); // "105"
```

### Conversión a Boolean

```javascript
// Explícita
const bool1 = Boolean(1);
const bool2 = Boolean(0);
const bool3 = Boolean('texto');
const bool4 = Boolean('');

console.log(bool1); // true
console.log(bool2); // false
console.log(bool3); // true
console.log(bool4); // false

// Implícita (en condicionales)
const usuario = 'Juan';

if (usuario) {
	console.log('Usuario existe'); // Se ejecuta (string no vacío es truthy)
}

// Doble negación para convertir a boolean
const esValido = !!'texto';
console.log(esValido); // true
```

**Caso de uso real: Validación de formularios**

```javascript
// Sistema de validación
const nombreInput = '   '; // String con espacios
const edadInput = '25'; // String numérico
const aceptaTerminos = 'on'; // Checkbox

// Validar nombre (convertir a boolean después de limpiar)
const nombreLimpio = nombreInput.trim();
const tieneNombre = Boolean(nombreLimpio);

if (tieneNombre) {
	console.log('✅ Nombre válido');
} else {
	console.log('❌ Nombre requerido');
}

// Convertir edad a número
const edad = Number(edadInput);

if (Number.isNaN(edad)) {
	console.log('❌ Edad inválida');
} else if (edad >= 18) {
	console.log('✅ Mayor de edad');
} else {
	console.log('❌ Menor de edad');
}

// Convertir checkbox a boolean
const terminosAceptados = Boolean(aceptaTerminos);
console.log(
	`Términos: ${
		terminosAceptados ? '✅ Aceptados' : '❌ No aceptados'
	}`,
);
```

---

## 🔍 Verificación de Tipos

### Operador typeof

```javascript
// Tipos primitivos
console.log(typeof 42); // "number"
console.log(typeof 'texto'); // "string"
console.log(typeof true); // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null); // "object" (¡BUG histórico!)
console.log(typeof Symbol()); // "symbol"
console.log(typeof 123n); // "bigint"

// Para verificar null correctamente
const valor = null;
if (valor === null) {
	console.log('El valor es null');
}

// O combinado
if (typeof valor === 'object' && valor === null) {
	console.log('El valor es null');
}
```

**Caso de uso real: Validación de datos de API**

```javascript
// Validar respuesta de API
function procesarRespuesta(datos) {
	// Validar que datos sea un objeto y no null
	if (typeof datos !== 'object' || datos === null) {
		console.log('❌ Error: Datos inválidos');
		return;
	}

	// Validar que tenga las propiedades requeridas
	if (typeof datos.nombre !== 'string') {
		console.log('❌ Error: Nombre debe ser string');
		return;
	}

	if (typeof datos.edad !== 'number') {
		console.log('❌ Error: Edad debe ser number');
		return;
	}

	if (typeof datos.activo !== 'boolean') {
		console.log('❌ Error: Activo debe ser boolean');
		return;
	}

	console.log('✅ Datos válidos');
	console.log(`Nombre: ${datos.nombre}`);
	console.log(`Edad: ${datos.edad}`);
	console.log(`Activo: ${datos.activo}`);
}

// Pruebas
procesarRespuesta({ nombre: 'Ana', edad: 28, activo: true }); // ✅
procesarRespuesta({ nombre: 'Juan', edad: '30', activo: true }); // ❌
procesarRespuesta(null); // ❌
```

---

## 💡 Buenas Prácticas

### 1. Usa el tipo correcto para cada situación

```javascript
// ✅ BIEN
const precio = 99.99; // Number para cálculos
const nombre = 'Juan'; // String para texto
const esActivo = true; // Boolean para estados
const usuarioActual = null; // Null para "sin valor intencional"

// ❌ MAL
const precio = '99.99'; // String cuando debería ser number
const esActivo = 'true'; // String cuando debería ser boolean
```

### 2. Usa conversiones explícitas

```javascript
// ✅ BIEN - Conversión explícita
const edadString = '25';
const edad = Number(edadString);

if (edad >= 18) {
	console.log('Mayor de edad');
}

// ❌ MAL - Confiar en coerción implícita
if (edadString >= 18) {
	// Comparación string con number
	console.log('Mayor de edad');
}
```

### 3. Valida tipos antes de usar

```javascript
// ✅ BIEN
function calcularDescuento(precio, descuento) {
	if (typeof precio !== 'number' || typeof descuento !== 'number') {
		console.log('Error: Se esperan números');
		return null;
	}

	return precio * (1 - descuento);
}

console.log(calcularDescuento(100, 0.15)); // 85
console.log(calcularDescuento('100', 0.15)); // Error
```

### 4. Usa template literals para strings complejos

```javascript
// ❌ MAL - Concatenación difícil de leer
const mensaje =
	'El producto ' +
	nombre +
	' cuesta $' +
	precio +
	' y tiene ' +
	stock +
	' unidades';

// ✅ BIEN - Template literals legibles
const mensaje = `El producto ${nombre} cuesta $${precio} y tiene ${stock} unidades`;
```

---

## 📊 Tabla Resumen

| Tipo      | Ejemplo         | typeof      | Descripción                   |
| --------- | --------------- | ----------- | ----------------------------- |
| Number    | `42`, `3.14`    | "number"    | Números enteros y decimales   |
| String    | `"texto"`       | "string"    | Cadenas de texto              |
| Boolean   | `true`, `false` | "boolean"   | Verdadero o falso             |
| Undefined | `undefined`     | "undefined" | Variable sin valor            |
| Null      | `null`          | "object"\*  | Ausencia intencional de valor |
| Symbol    | `Symbol()`      | "symbol"    | Identificador único           |
| BigInt    | `123n`          | "bigint"    | Enteros grandes               |

\*Nota: `typeof null` retorna "object" por un bug histórico de JavaScript

---

## ✅ Resumen

1. **Number** - Para todos los números (enteros y decimales)
2. **String** - Para texto, usa template literals para interpolación
3. **Boolean** - Para valores verdadero/falso, entiende truthy/falsy
4. **Undefined** - Ausencia de valor (automático)
5. **Null** - Ausencia de valor (intencional)
6. **Symbol** - Identificadores únicos
7. **BigInt** - Números enteros muy grandes
8. **Conversiones** - Prefiere explícitas sobre implícitas
9. **Validación** - Siempre valida tipos en funciones críticas
10. **typeof** - Usa para verificar tipos (excepto null)

---

## 🎯 Siguiente Paso

Practica estos conceptos con los ejercicios en `ejercicios.js` y aplica todo lo aprendido en el proyecto de `proyecto.js`.
