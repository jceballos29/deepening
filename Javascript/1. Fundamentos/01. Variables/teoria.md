# 📌 Variables en JavaScript

## 🎯 Introducción

Las variables son contenedores que almacenan datos en la memoria. En JavaScript, existen tres formas de declarar variables: `var`, `let` y `const`. Cada una tiene características específicas que las hacen apropiadas para diferentes situaciones.

---

## 📚 Conceptos Fundamentales

### 1. ¿Qué es una Variable?

Una variable es un espacio en memoria identificado por un nombre, donde podemos almacenar y recuperar información durante la ejecución de un programa.

```javascript
// Declaración y asignación
let nombreUsuario = 'Juan';
let edad = 25;
let precioProducto = 99.99;
```

### 2. Declaración vs Inicialización

```javascript
// Declaración: reservamos el espacio en memoria
let nombre;

// Inicialización: asignamos un valor
nombre = 'María';

// Declaración e inicialización simultánea
let apellido = 'García';
```

---

## 🔑 var, let y const

### 1. var (Forma antigua - NO RECOMENDADA)

`var` fue la única forma de declarar variables hasta ES6 (2015). Tiene problemas de scope y hoisting que pueden causar bugs difíciles de detectar.

**Características de var:**

- ✅ Se puede redeclarar
- ✅ Se puede reasignar
- ⚠️ Function scope (no block scope)
- ⚠️ Hoisting (se eleva al inicio del contexto)

```javascript
// Ejemplo práctico: Sistema de inventario (MAL USO)
var cantidadProductos = 100;
console.log(cantidadProductos); // 100

// Problema 1: Redeclaración accidental
var cantidadProductos = 200; // ¡No da error!
console.log(cantidadProductos); // 200 - Se sobrescribió sin querer

// Problema 2: No respeta el scope de bloque
if (true) {
	var descuento = 15;
}
console.log(descuento); // 15 - ¡Accesible fuera del bloque!

// Problema 3: Hoisting confuso
console.log(precio); // undefined (no error)
var precio = 50;
```

### 2. let (Recomendado para variables que cambian)

`let` es la forma moderna de declarar variables que necesitan cambiar su valor.

**Características de let:**

- ❌ NO se puede redeclarar en el mismo scope
- ✅ Se puede reasignar
- ✅ Block scope
- ✅ Temporal Dead Zone (no hoisting problemático)

```javascript
// Ejemplo práctico: Carrito de compras
let totalCarrito = 0;
let cantidadItems = 0;

// Agregar producto
cantidadItems = 1;
totalCarrito = 29.99;
console.log(`Items: ${cantidadItems}, Total: $${totalCarrito}`);

// Agregar otro producto
cantidadItems = 2;
totalCarrito = 59.98;
console.log(`Items: ${cantidadItems}, Total: $${totalCarrito}`);

// Block scope en acción
if (totalCarrito > 50) {
	let descuento = 10;
	totalCarrito -= descuento;
	console.log(`Descuento aplicado: $${descuento}`);
}
// console.log(descuento); // Error: descuento is not defined

// No se puede redeclarar
// let totalCarrito = 100; // Error: Identifier 'totalCarrito' has already been declared
```

**Caso de uso real: Contadores en loops**

```javascript
// Sistema de procesamiento de pedidos
let pedidosPendientes = [
	'PED001',
	'PED002',
	'PED003',
	'PED004',
	'PED005',
];

for (let i = 0; i < pedidosPendientes.length; i++) {
	let pedidoActual = pedidosPendientes[i];
	console.log(`Procesando pedido: ${pedidoActual}`);
	// i y pedidoActual solo existen dentro del loop
}

// console.log(i); // Error: i is not defined
// console.log(pedidoActual); // Error: pedidoActual is not defined
```

### 3. const (Recomendado para valores constantes)

`const` se usa para declarar variables cuyo valor no debe cambiar. Es inmutable a nivel de referencia.

**Características de const:**

- ❌ NO se puede redeclarar
- ❌ NO se puede reasignar
- ✅ Block scope
- ⚠️ Debe inicializarse al declararse
- ⚠️ Para objetos/arrays, el contenido SÍ puede modificarse

```javascript
// Ejemplo práctico: Configuración de aplicación
const IVA = 0.21;
const NOMBRE_EMPRESA = 'TechStore';
const MAX_INTENTOS_LOGIN = 3;
const URL_API = 'https://api.miempresa.com';

// Cálculo con constantes
const precioBase = 100;
const precioConIva = precioBase * (1 + IVA);
console.log(`Precio final: $${precioConIva}`); // $121

// NO se puede reasignar
// IVA = 0.19; // Error: Assignment to constant variable

// NO se puede declarar sin inicializar
// const DESCUENTO; // Error: Missing initializer in const declaration
```

**⚠️ IMPORTANTE: const con Objetos y Arrays**

```javascript
// La referencia es constante, pero el contenido puede cambiar
const usuario = {
	nombre: 'Ana',
	edad: 28,
	email: 'ana@email.com',
};

// ✅ PERMITIDO: Modificar propiedades
usuario.edad = 29;
usuario.telefono = '123456789';
console.log(usuario); // { nombre: 'Ana', edad: 29, email: 'ana@email.com', telefono: '123456789' }

// ❌ NO PERMITIDO: Reasignar el objeto completo
// usuario = { nombre: "Pedro" }; // Error!

// Lo mismo aplica para arrays
const carritos = [];

// ✅ PERMITIDO: Modificar el contenido
carritos.push({ producto: 'Laptop', precio: 999 });
carritos.push({ producto: 'Mouse', precio: 29 });
console.log(carritos); // [{ producto: 'Laptop', precio: 999 }, { producto: 'Mouse', precio: 29 }]

// ❌ NO PERMITIDO: Reasignar el array
// carritos = []; // Error!
```

---

## 🎓 Reglas de Nomenclatura

### 1. Reglas Obligatorias (Sintaxis)

```javascript
// ✅ CORRECTO
let nombre;
let _precio;
let $total;
let usuario1;
let precioProducto;

// ❌ INCORRECTO
// let 1usuario;        // No puede comenzar con número
// let precio-total;    // No puede tener guiones
// let nombre usuario;  // No puede tener espacios
// let class;           // No puede ser palabra reservada
```

### 2. Convenciones y Buenas Prácticas

**camelCase (recomendado para variables y funciones)**

```javascript
// Ejemplo práctico: Sistema de usuarios
let nombreCompleto = 'Juan Pérez';
let edadUsuario = 30;
let correoElectronico = 'juan@email.com';
let fechaNacimiento = '1994-05-15';
let estaActivo = true;
```

**SCREAMING_SNAKE_CASE (para constantes globales)**

```javascript
// Ejemplo práctico: Configuración de aplicación
const API_BASE_URL = 'https://api.miapp.com';
const MAX_FILE_SIZE = 5242880; // 5MB en bytes
const TIMEOUT_SECONDS = 30;
const DEFAULT_LANGUAGE = 'es';
const ERROR_MESSAGES = {
	NOT_FOUND: 'Recurso no encontrado',
	UNAUTHORIZED: 'No autorizado',
};
```

**PascalCase (para clases y constructores)**

```javascript
class UsuarioRegistrado {
	constructor(nombre, email) {
		this.nombre = nombre;
		this.email = email;
	}
}

const nuevoUsuario = new UsuarioRegistrado(
	'María',
	'maria@email.com',
);
```

### 3. Nombres Descriptivos

```javascript
// ❌ MAL - Nombres poco descriptivos
let x = 100;
let y = 0.21;
let z = x * (1 + y);

// ✅ BIEN - Nombres descriptivos
let precioProducto = 100;
let tasaImpuesto = 0.21;
let precioTotal = precioProducto * (1 + tasaImpuesto);

// Ejemplo práctico: Sistema de reservas de hotel
let numeroHabitacion = 205;
let precioPorNoche = 150;
let cantidadNoches = 3;
let descuentoClienteVIP = 0.15;

let subtotal = precioPorNoche * cantidadNoches;
let montoDescuento = subtotal * descuentoClienteVIP;
let totalAPagar = subtotal - montoDescuento;

console.log(`Habitación: ${numeroHabitacion}`);
console.log(`Subtotal: $${subtotal}`);
console.log(`Descuento VIP: $${montoDescuento}`);
console.log(`Total a pagar: $${totalAPagar}`);
```

---

## 🔄 Scope (Ámbito)

El scope determina dónde una variable es accesible en el código.

### 1. Global Scope

```javascript
// Variables globales - accesibles en todo el código
const NOMBRE_APP = 'MiTienda';
let usuarioActivo = null;
let carritoGlobal = [];

function iniciarSesion(usuario) {
	usuarioActivo = usuario;
	console.log(`Bienvenido a ${NOMBRE_APP}, ${usuarioActivo}`);
}

function agregarAlCarrito(producto) {
	carritoGlobal.push(producto);
	console.log(`${producto} agregado al carrito`);
}

iniciarSesion('Carlos');
agregarAlCarrito('Laptop');
console.log(carritoGlobal); // ['Laptop']
```

### 2. Function Scope

```javascript
function procesarPago(monto) {
	// Variables con function scope
	let comision = 0.03;
	let montoComision = monto * comision;
	let montoTotal = monto + montoComision;

	console.log(`Monto: $${monto}`);
	console.log(`Comisión: $${montoComision}`);
	console.log(`Total: $${montoTotal}`);

	return montoTotal;
}

procesarPago(100);
// console.log(comision); // Error: comision is not defined
```

### 3. Block Scope

```javascript
// Ejemplo práctico: Sistema de autenticación
let intentosLogin = 0;
const MAX_INTENTOS = 3;

function intentarLogin(password) {
	intentosLogin++;

	if (password === 'secreto123') {
		let mensajeExito = '¡Login exitoso!';
		const tokenSesion = 'abc123xyz789';
		console.log(mensajeExito);
		console.log(`Token: ${tokenSesion}`);
		return true;
	} else {
		let mensajeError = `Password incorrecto. Intento ${intentosLogin} de ${MAX_INTENTOS}`;
		console.log(mensajeError);

		if (intentosLogin >= MAX_INTENTOS) {
			let mensajeBloqueo =
				'Cuenta bloqueada por múltiples intentos fallidos';
			console.log(mensajeBloqueo);
		}
		// mensajeBloqueo no es accesible aquí

		return false;
	}
	// mensajeExito y tokenSesion no son accesibles aquí
	// mensajeError no es accesible aquí
}

intentarLogin('wrong');
intentarLogin('wrong');
intentarLogin('wrong');
```

---

## 💡 Buenas Prácticas

### 1. Preferir const por defecto

```javascript
// ✅ BIEN - Usar const cuando el valor no cambie
const IVA_RATE = 0.21;
const EMPRESA = 'TechCorp';
const configuracion = {
	tema: 'oscuro',
	idioma: 'es',
};

// ✅ BIEN - Usar let solo cuando necesites reasignar
let contador = 0;
let estadoProceso = 'iniciando';

for (let i = 0; i < 5; i++) {
	contador += i;
}
```

### 2. Declarar variables al inicio del scope

```javascript
// ✅ BIEN
function calcularDescuento(precioOriginal, porcentajeDescuento) {
	const DESCUENTO_MINIMO = 5;
	const DESCUENTO_MAXIMO = 50;
	let descuentoAplicable;
	let precioFinal;

	if (porcentajeDescuento < DESCUENTO_MINIMO) {
		descuentoAplicable = DESCUENTO_MINIMO;
	} else if (porcentajeDescuento > DESCUENTO_MAXIMO) {
		descuentoAplicable = DESCUENTO_MAXIMO;
	} else {
		descuentoAplicable = porcentajeDescuento;
	}

	precioFinal = precioOriginal * (1 - descuentoAplicable / 100);
	return precioFinal;
}
```

### 3. Evitar variables globales innecesarias

```javascript
// ❌ MAL - Contaminar el scope global
let temp1, temp2, temp3;
let resultado;

function calcular() {
	temp1 = 10;
	temp2 = 20;
	resultado = temp1 + temp2;
}

// ✅ BIEN - Encapsular en funciones
function calcular() {
	const valor1 = 10;
	const valor2 = 20;
	const resultado = valor1 + valor2;
	return resultado;
}
```

### 4. Usar nombres significativos

```javascript
// ❌ MAL
let d = 7;
let p = 150;
let t = d * p;

// ✅ BIEN
const diasReservados = 7;
const precioPorDia = 150;
const totalReserva = diasReservados * precioPorDia;
```

---

## 🚀 Casos de Uso Reales

### Caso 1: Sistema de Carrito de Compras

```javascript
// Constantes de configuración
const ENVIO_GRATIS_MINIMO = 50;
const COSTO_ENVIO = 5.99;
const IVA = 0.21;

// Variables del carrito
let subtotalCarrito = 0;
let cantidadProductos = 0;

// Productos (en una aplicación real, vendrían de una base de datos)
const producto1 = { nombre: 'Teclado', precio: 45.99 };
const producto2 = { nombre: 'Mouse', precio: 25.99 };

// Agregar productos al carrito
cantidadProductos += 1;
subtotalCarrito += producto1.precio;

cantidadProductos += 1;
subtotalCarrito += producto2.precio;

// Calcular envío
let costoEnvio =
	subtotalCarrito >= ENVIO_GRATIS_MINIMO ? 0 : COSTO_ENVIO;

// Calcular total
let totalSinImpuestos = subtotalCarrito + costoEnvio;
let montoIVA = totalSinImpuestos * IVA;
let totalFinal = totalSinImpuestos + montoIVA;

console.log(`Productos: ${cantidadProductos}`);
console.log(`Subtotal: $${subtotalCarrito.toFixed(2)}`);
console.log(`Envío: $${costoEnvio.toFixed(2)}`);
console.log(`IVA (21%): $${montoIVA.toFixed(2)}`);
console.log(`TOTAL: $${totalFinal.toFixed(2)}`);
```

### Caso 2: Sistema de Gestión de Empleados

```javascript
// Constantes de la empresa
const SALARIO_MINIMO = 1200;
const HORAS_MENSUALES = 160;
const BONUS_ANTIGUEDAD_PORCENTAJE = 0.05;

// Empleado
let nombreEmpleado = 'Laura Martínez';
let horasTrabajadas = 160;
let tarifaPorHora = 15;
let añosAntiguedad = 3;

// Cálculos
let salarioBase = horasTrabajadas * tarifaPorHora;
let bonusAntiguedad =
	salarioBase * BONUS_ANTIGUEDAD_PORCENTAJE * añosAntiguedad;
let salarioTotal = salarioBase + bonusAntiguedad;

console.log(`Empleado: ${nombreEmpleado}`);
console.log(`Salario base: $${salarioBase}`);
console.log(`Bonus por ${añosAntiguedad} años: $${bonusAntiguedad}`);
console.log(`Salario total: $${salarioTotal}`);
```

### Caso 3: Sistema de Control de Stock

```javascript
// Configuración del almacén
const STOCK_MINIMO = 10;
const STOCK_MAXIMO = 100;
const PUNTO_REORDEN = 20;

// Producto en inventario
let codigoProducto = 'PROD-001';
let nombreProducto = 'Laptop HP 15';
let stockActual = 15;
let stockReservado = 3;
let stockDisponible = stockActual - stockReservado;

console.log(`Producto: ${nombreProducto} (${codigoProducto})`);
console.log(`Stock actual: ${stockActual}`);
console.log(`Stock reservado: ${stockReservado}`);
console.log(`Stock disponible: ${stockDisponible}`);

// Verificar estado
if (stockDisponible <= STOCK_MINIMO) {
	let mensajeAlerta = '⚠️ ALERTA: Stock crítico';
	console.log(mensajeAlerta);
} else if (stockDisponible <= PUNTO_REORDEN) {
	let mensajeAdvertencia = '⚠️ Stock bajo - Considerar reorden';
	console.log(mensajeAdvertencia);
} else {
	let mensajeOk = '✅ Stock suficiente';
	console.log(mensajeOk);
}
```

---

## 📊 Comparación: var vs let vs const

| Característica  | var               | let          | const         |
| --------------- | ----------------- | ------------ | ------------- |
| Scope           | Function          | Block        | Block         |
| Redeclaración   | ✅ Sí             | ❌ No        | ❌ No         |
| Reasignación    | ✅ Sí             | ✅ Sí        | ❌ No         |
| Hoisting        | ⚠️ Sí (undefined) | ⚠️ TDZ       | ⚠️ TDZ        |
| Uso recomendado | ❌ Evitar         | ✅ Variables | ✅ Constantes |

---

## ✅ Resumen

1. **Usa `const` por defecto** - Para valores que no cambiarán
2. **Usa `let`** - Solo cuando necesites reasignar el valor
3. **Evita `var`** - Es obsoleto y propenso a errores
4. **Nombres descriptivos** - Código legible es código mantenible
5. **Scope adecuado** - Declara variables en el scope más pequeño posible
6. **Constantes en mayúsculas** - Para valores de configuración global

---

## 🎯 Siguiente Paso

Ahora que dominas las variables, practica con los ejercicios en `ejercicios.js` y completa el proyecto en `proyecto.js` para consolidar estos conceptos en un contexto real.
