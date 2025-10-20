# 🔧 Funciones Básicas en JavaScript

## 🎯 Introducción

Las funciones son bloques de código reutilizables que realizan una tarea específica. Son fundamentales para crear código organizado, mantenible y eficiente.

---

## 📚 Declaración de Funciones

### 1. Function Declaration (Declaración de Función) 📋

La forma clásica de declarar funciones.

```javascript
// Sintaxis
function nombreFuncion(parametros) {
	// Código a ejecutar
	return valor; // Opcional
}

// Ejemplo básico
function saludar() {
	console.log('¡Hola!');
}

saludar(); // Llamada a la función
```

**Caso de uso real:**

```javascript
function calcularIVA(precio) {
	const iva = precio * 0.21;
	return iva;
}

const precioProducto = 100;
const ivaCalculado = calcularIVA(precioProducto);
console.log(`IVA: $${ivaCalculado}`); // IVA: $21
```

---

### 2. Function Expression (Expresión de Función) 📝

Asignar una función a una variable.

```javascript
// Sintaxis
const nombreFuncion = function (parametros) {
	// Código
	return valor;
};

// Ejemplo
const sumar = function (a, b) {
	return a + b;
};

console.log(sumar(5, 3)); // 8
```

**Diferencia con Function Declaration:**

```javascript
// Function Declaration: Hoisting ✅
saludar1(); // Funciona
function saludar1() {
	console.log('Hola');
}

// Function Expression: NO hoisting ❌
// saludar2(); // Error: Cannot access before initialization
const saludar2 = function () {
	console.log('Hola');
};
saludar2(); // Ahora sí funciona
```

---

### 3. Arrow Functions (Funciones Flecha) ➡️

Sintaxis moderna y concisa (ES6+).

```javascript
// Sintaxis
const nombreFuncion = (parametros) => {
	// Código
	return valor;
};

// Sintaxis corta (return implícito)
const sumar = (a, b) => a + b;

// Un solo parámetro (paréntesis opcionales)
const doble = (x) => x * 2;

// Sin parámetros
const saludar = () => console.log('Hola');
```

**Ejemplos:**

```javascript
// Función tradicional
const calcularArea = function (base, altura) {
	return base * altura;
};

// Arrow function
const calcularAreaFlecha = (base, altura) => base * altura;

console.log(calcularArea(5, 3)); // 15
console.log(calcularAreaFlecha(5, 3)); // 15
```

---

## 🎯 Parámetros y Argumentos

### Parámetros Simples

```javascript
function presentar(nombre, edad) {
	console.log(`Me llamo ${nombre} y tengo ${edad} años`);
}

presentar('Ana', 25);
// Output: Me llamo Ana y tengo 25 años
```

### Parámetros por Defecto

```javascript
function saludar(nombre = 'Invitado') {
	console.log(`Hola, ${nombre}!`);
}

saludar('Carlos'); // Hola, Carlos!
saludar(); // Hola, Invitado!
```

**Caso de uso real:**

```javascript
function calcularDescuento(precio, descuento = 0) {
	return precio * (1 - descuento);
}

console.log(calcularDescuento(100, 0.15)); // 85
console.log(calcularDescuento(100)); // 100 (sin descuento)
```

### Múltiples Parámetros

```javascript
function calcularTotal(precio, cantidad, iva = 0.21, descuento = 0) {
	const subtotal = precio * cantidad;
	const conDescuento = subtotal * (1 - descuento);
	const total = conDescuento * (1 + iva);
	return total;
}

const total = calcularTotal(50, 3, 0.21, 0.1);
console.log(`Total: $${total.toFixed(2)}`); // Total: $163.35
```

---

## 🔙 Return Statement

### Return con Valor

```javascript
function multiplicar(a, b) {
	return a * b;
}

const resultado = multiplicar(4, 5);
console.log(resultado); // 20
```

### Return Múltiples Valores (con Objeto)

```javascript
function analizarNumero(num) {
	return {
		numero: num,
		esPar: num % 2 === 0,
		esPositivo: num > 0,
		cuadrado: num ** 2,
	};
}

const analisis = analizarNumero(5);
console.log(analisis);
// { numero: 5, esPar: false, esPositivo: true, cuadrado: 25 }
```

### Return Temprano

```javascript
function validarEdad(edad) {
	if (edad < 0) {
		return 'Edad inválida';
	}

	if (edad < 18) {
		return 'Menor de edad';
	}

	return 'Mayor de edad';
}

console.log(validarEdad(15)); // Menor de edad
console.log(validarEdad(-5)); // Edad inválida
console.log(validarEdad(25)); // Mayor de edad
```

### Sin Return (undefined)

```javascript
function imprimirMensaje(texto) {
	console.log(texto);
	// No hay return
}

const resultado = imprimirMensaje('Hola');
console.log(resultado); // undefined
```

---

## 🎨 Scope de Funciones

### Variables Locales

```javascript
function calcular() {
	const resultado = 10 + 5; // Local
	console.log(resultado); // 15
}

calcular();
// console.log(resultado); // Error: resultado is not defined
```

### Variables Globales

```javascript
const PI = 3.14159; // Global

function calcularAreaCirculo(radio) {
	return PI * radio ** 2; // Accede a variable global
}

console.log(calcularAreaCirculo(5)); // 78.53975
```

### Parámetros vs Variables Externas

```javascript
let nombre = 'Global';

function saludar(nombre) {
	// Parámetro sombrea variable global
	console.log(`Hola, ${nombre}`);
}

saludar('Local'); // Hola, Local
console.log(nombre); // Global (no cambia)
```

---

## 🎯 Casos de Uso Reales

### 1. Validación de Datos

```javascript
function validarEmail(email) {
	if (!email) {
		return false;
	}

	if (!email.includes('@')) {
		return false;
	}

	if (!email.includes('.')) {
		return false;
	}

	return true;
}

console.log(validarEmail('usuario@email.com')); // true
console.log(validarEmail('usuario@email')); // false
console.log(validarEmail('usuarioemail.com')); // false
```

### 2. Cálculos Financieros

```javascript
function calcularCuotaPrestamo(monto, tasaAnual, meses) {
	const tasaMensual = tasaAnual / 12 / 100;
	const cuota =
		(monto * (tasaMensual * Math.pow(1 + tasaMensual, meses))) /
		(Math.pow(1 + tasaMensual, meses) - 1);
	return cuota;
}

const prestamo = 10000;
const tasa = 12; // 12% anual
const plazo = 24; // 24 meses

const cuotaMensual = calcularCuotaPrestamo(prestamo, tasa, plazo);
console.log(`Cuota mensual: $${cuotaMensual.toFixed(2)}`);
```

### 3. Formateo de Datos

```javascript
function formatearMoneda(cantidad) {
	return `$${cantidad
		.toFixed(2)
		.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

console.log(formatearMoneda(1234567.89)); // $1,234,567.89
console.log(formatearMoneda(99.5)); // $99.50
```

### 4. Procesamiento de Strings

```javascript
function capitalizar(texto) {
	return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}

function nombreCompleto(nombre, apellido) {
	return `${capitalizar(nombre)} ${capitalizar(apellido)}`;
}

console.log(nombreCompleto('juan', 'PÉREZ')); // Juan Pérez
```

### 5. Sistema de Descuentos

```javascript
function calcularPrecioFinal(precio, esVIP, cantidad) {
	let descuento = 0;

	// Descuento por cantidad
	if (cantidad >= 10) {
		descuento = 0.2;
	} else if (cantidad >= 5) {
		descuento = 0.1;
	}

	// Descuento adicional VIP
	if (esVIP) {
		descuento += 0.05;
	}

	const precioConDescuento = precio * (1 - descuento);
	return precioConDescuento * cantidad;
}

console.log(calcularPrecioFinal(100, true, 7)); // $665 (10% + 5% VIP)
console.log(calcularPrecioFinal(100, false, 12)); // $960 (20%)
```

---

## 🔄 Funciones que Llaman a Otras Funciones

```javascript
function calcularIVA(precio) {
	return precio * 0.21;
}

function calcularTotal(precio, cantidad) {
	const subtotal = precio * cantidad;
	const iva = calcularIVA(subtotal);
	return subtotal + iva;
}

console.log(calcularTotal(100, 3)); // 363 (300 + 63 de IVA)
```

**Ejemplo complejo:**

```javascript
function validarUsuario(username) {
	return username.length >= 3;
}

function validarPassword(password) {
	return password.length >= 8;
}

function validarEmail(email) {
	return email.includes('@') && email.includes('.');
}

function registrarUsuario(username, password, email) {
	if (!validarUsuario(username)) {
		return 'Usuario inválido (mínimo 3 caracteres)';
	}

	if (!validarPassword(password)) {
		return 'Contraseña inválida (mínimo 8 caracteres)';
	}

	if (!validarEmail(email)) {
		return 'Email inválido';
	}

	return '✅ Usuario registrado exitosamente';
}

console.log(registrarUsuario('Ana', 'secreto123', 'ana@email.com'));
// ✅ Usuario registrado exitosamente
```

---

## 💡 Buenas Prácticas

### 1. Nombres Descriptivos

```javascript
// ❌ MAL
function calc(a, b) {
	return a * b * 1.21;
}

// ✅ BIEN
function calcularPrecioConIVA(precio, cantidad) {
	const subtotal = precio * cantidad;
	const IVA = 0.21;
	return subtotal * (1 + IVA);
}
```

### 2. Una Función, Una Responsabilidad

```javascript
// ❌ MAL - Hace demasiadas cosas
function procesarCompra(precio, cantidad, usuario) {
	const total = precio * cantidad;
	const descuento = usuario.esVIP ? 0.1 : 0;
	const conDescuento = total * (1 - descuento);
	console.log(`Total: ${conDescuento}`);
	// Actualizar base de datos...
	// Enviar email...
	// Generar factura...
}

// ✅ BIEN - Funciones separadas
function calcularTotal(precio, cantidad) {
	return precio * cantidad;
}

function aplicarDescuento(total, esVIP) {
	const descuento = esVIP ? 0.1 : 0;
	return total * (1 - descuento);
}

function mostrarTotal(total) {
	console.log(`Total: ${total}`);
}
```

### 3. Evita Efectos Secundarios

```javascript
// ❌ MAL - Modifica variable externa
let total = 0;
function sumar(valor) {
	total += valor; // Efecto secundario
}

// ✅ BIEN - Función pura
function sumar(a, b) {
	return a + b; // No modifica nada externo
}
```

### 4. Usa Parámetros por Defecto

```javascript
// ❌ MAL
function saludar(nombre) {
	if (!nombre) {
		nombre = 'Invitado';
	}
	console.log(`Hola, ${nombre}`);
}

// ✅ BIEN
function saludar(nombre = 'Invitado') {
	console.log(`Hola, ${nombre}`);
}
```

### 5. Return Temprano

```javascript
// ❌ MAL - Anidación profunda
function procesarPedido(pedido) {
	if (pedido) {
		if (pedido.items.length > 0) {
			if (pedido.total > 0) {
				return 'Pedido procesado';
			}
		}
	}
	return 'Pedido inválido';
}

// ✅ BIEN - Returns tempranos
function procesarPedido(pedido) {
	if (!pedido) return 'Pedido inválido';
	if (pedido.items.length === 0) return 'Pedido inválido';
	if (pedido.total <= 0) return 'Pedido inválido';

	return 'Pedido procesado';
}
```

---

## 📊 Tabla Comparativa

| Tipo                 | Sintaxis                       | Hoisting | Uso recomendado             |
| -------------------- | ------------------------------ | -------- | --------------------------- |
| Function Declaration | `function nombre() {}`         | Sí       | Funciones principales       |
| Function Expression  | `const nombre = function() {}` | No       | Asignación condicional      |
| Arrow Function       | `const nombre = () => {}`      | No       | Callbacks, funciones cortas |

---

## 🎯 Patrones Comunes

### 1. Calculadora

```javascript
function calculadora(num1, num2, operacion) {
	if (operacion === 'suma') {
		return num1 + num2;
	} else if (operacion === 'resta') {
		return num1 - num2;
	} else if (operacion === 'multiplicacion') {
		return num1 * num2;
	} else if (operacion === 'division') {
		return num2 !== 0 ? num1 / num2 : 'Error: División por cero';
	} else {
		return 'Operación no válida';
	}
}

console.log(calculadora(10, 5, 'suma')); // 15
console.log(calculadora(10, 5, 'division')); // 2
```

### 2. Conversor de Unidades

```javascript
function celsiusAFahrenheit(celsius) {
	return (celsius * 9) / 5 + 32;
}

function fahrenheitACelsius(fahrenheit) {
	return ((fahrenheit - 32) * 5) / 9;
}

console.log(celsiusAFahrenheit(25)); // 77
console.log(fahrenheitACelsius(77)); // 25
```

### 3. Generador de Saludos

```javascript
function generarSaludo(nombre, hora) {
	let saludo;

	if (hora < 12) {
		saludo = 'Buenos días';
	} else if (hora < 20) {
		saludo = 'Buenas tardes';
	} else {
		saludo = 'Buenas noches';
	}

	return `${saludo}, ${nombre}!`;
}

console.log(generarSaludo('Ana', 10)); // Buenos días, Ana!
console.log(generarSaludo('Juan', 15)); // Buenas tardes, Juan!
```

---

## 📚 CONTENIDO AVANZADO

---

## 10. Closures (Clausuras) 🔒

### ¿Qué es un Closure?

Un **closure** es una función que tiene acceso a variables de su scope externo, incluso después de que la función externa haya terminado de ejecutarse.

```javascript
function crearContador() {
	let cuenta = 0; // Variable privada

	return function () {
		cuenta++;
		return cuenta;
	};
}

const contador = crearContador();
console.log(contador()); // 1
console.log(contador()); // 2
console.log(contador()); // 3

// cuenta NO es accesible desde fuera
console.log(cuenta); // ReferenceError
```

### Uso Práctico: Datos Privados

```javascript
function crearCuenta(saldoInicial) {
	let saldo = saldoInicial; // Variable privada

	return {
		depositar: function (cantidad) {
			saldo += cantidad;
			return saldo;
		},
		retirar: function (cantidad) {
			if (cantidad <= saldo) {
				saldo -= cantidad;
				return saldo;
			}
			return 'Fondos insuficientes';
		},
		verSaldo: function () {
			return saldo;
		},
	};
}

const miCuenta = crearCuenta(1000);
console.log(miCuenta.depositar(500)); // 1500
console.log(miCuenta.retirar(200)); // 1300
console.log(miCuenta.verSaldo()); // 1300

// saldo NO es accesible directamente
console.log(miCuenta.saldo); // undefined
```

### Factory Functions con Closures

```javascript
function crearUsuario(nombre, rol) {
	// Variables privadas
	let loginCount = 0;
	let lastLogin = null;

	// Métodos públicos
	return {
		getNombre: () => nombre,
		getRol: () => rol,
		login: function () {
			loginCount++;
			lastLogin = new Date();
			console.log(`${nombre} ha iniciado sesión`);
		},
		getEstadisticas: function () {
			return {
				nombre,
				rol,
				iniciosSesion: loginCount,
				ultimoLogin: lastLogin,
			};
		},
	};
}

const usuario = crearUsuario('Ana', 'admin');
usuario.login();
usuario.login();
console.log(usuario.getEstadisticas());
// { nombre: 'Ana', rol: 'admin', iniciosSesion: 2, ultimoLogin: [Date] }
```

### Closure en Loops (Problema Clásico)

```javascript
// ❌ PROBLEMA: Todos imprimen 3
for (var i = 0; i < 3; i++) {
	setTimeout(function () {
		console.log(i);
	}, 100);
}
// Imprime: 3, 3, 3

// ✅ SOLUCIÓN 1: Usar let (block scope)
for (let i = 0; i < 3; i++) {
	setTimeout(function () {
		console.log(i);
	}, 100);
}
// Imprime: 0, 1, 2

// ✅ SOLUCIÓN 2: Closure con IIFE
for (var i = 0; i < 3; i++) {
	(function (num) {
		setTimeout(function () {
			console.log(num);
		}, 100);
	})(i);
}
// Imprime: 0, 1, 2
```

---

## 11. IIFE (Immediately Invoked Function Expression) 🚀

### ¿Qué es una IIFE?

Una función que se ejecuta **inmediatamente** después de ser definida.

```javascript
// Sintaxis básica
(function () {
	console.log('¡Ejecutada inmediatamente!');
})();

// Con parámetros
(function (nombre) {
	console.log(`Hola, ${nombre}!`);
})('Ana');

// Arrow function IIFE
(() => {
	console.log('IIFE con arrow function');
})();
```

### Uso: Scope Privado

```javascript
// Sin IIFE: Variables globales (malo)
var contador = 0;
contador++; // Cualquiera puede modificarlo

// Con IIFE: Variables privadas (bueno)
const contadorSeguro = (function () {
	let cuenta = 0; // Variable privada

	return {
		incrementar: function () {
			cuenta++;
			return cuenta;
		},
		decrementar: function () {
			cuenta--;
			return cuenta;
		},
		obtener: function () {
			return cuenta;
		},
	};
})();

console.log(contadorSeguro.incrementar()); // 1
console.log(contadorSeguro.incrementar()); // 2
console.log(contadorSeguro.obtener()); // 2
// console.log(cuenta); // ReferenceError
```

### Módulo Pattern

```javascript
const MiModulo = (function () {
	// Variables privadas
	const API_KEY = 'secret123';
	let configuracion = {
		debug: false,
		timeout: 5000,
	};

	// Funciones privadas
	function log(mensaje) {
		if (configuracion.debug) {
			console.log(`[LOG]: ${mensaje}`);
		}
	}

	// API pública
	return {
		inicializar: function (config) {
			configuracion = { ...configuracion, ...config };
			log('Módulo inicializado');
		},

		obtenerDatos: function () {
			log('Obteniendo datos...');
			// Usa API_KEY internamente
			return { data: 'datos', key: API_KEY };
		},

		getConfig: function () {
			return { ...configuracion }; // Copia, no original
		},
	};
})();

MiModulo.inicializar({ debug: true });
console.log(MiModulo.obtenerDatos());
// console.log(API_KEY); // ReferenceError (privado)
```

---

## 12. Callbacks 📞

### ¿Qué es un Callback?

Una función que se pasa como argumento a otra función y se ejecuta después de que algo suceda.

```javascript
// Callback simple
function procesarUsuario(nombre, callback) {
	console.log(`Procesando usuario: ${nombre}`);
	callback(nombre);
}

procesarUsuario('Ana', function (nombre) {
	console.log(`Usuario ${nombre} procesado`);
});

// Con arrow function
procesarUsuario('Carlos', (nombre) => {
	console.log(`¡Bienvenido ${nombre}!`);
});
```

### Callbacks Asíncronos

```javascript
// Simulación de operación asíncrona
function cargarDatos(callback) {
	console.log('Cargando datos...');

	setTimeout(function () {
		const datos = { nombre: 'Ana', edad: 25 };
		callback(datos);
	}, 2000);
}

cargarDatos(function (datos) {
	console.log('Datos cargados:', datos);
});
```

### Manejo de Errores con Callbacks

```javascript
function dividir(a, b, callback) {
	if (b === 0) {
		callback(new Error('División por cero'), null);
	} else {
		callback(null, a / b);
	}
}

dividir(10, 2, function (error, resultado) {
	if (error) {
		console.error('Error:', error.message);
	} else {
		console.log('Resultado:', resultado); // 5
	}
});

dividir(10, 0, function (error, resultado) {
	if (error) {
		console.error('Error:', error.message); // División por cero
	} else {
		console.log('Resultado:', resultado);
	}
});
```

### Callback Hell (Problema)

```javascript
// ❌ MALO: Callback hell (pirámide del doom)
obtenerUsuario(1, function (usuario) {
	obtenerPosts(usuario.id, function (posts) {
		obtenerComentarios(posts[0].id, function (comentarios) {
			obtenerAutor(comentarios[0].autorId, function (autor) {
				console.log(autor);
			});
		});
	});
});

// ✅ MEJOR: Usar Promises o async/await (temas avanzados)
```

---

## 13. Higher-Order Functions (Funciones de Orden Superior) 🎓

### ¿Qué son?

Funciones que:

1. Reciben otras funciones como parámetros, O
2. Retornan funciones

```javascript
// 1. Función que recibe otra función
function aplicarOperacion(a, b, operacion) {
	return operacion(a, b);
}

const suma = (x, y) => x + y;
const multiplicacion = (x, y) => x * y;

console.log(aplicarOperacion(5, 3, suma)); // 8
console.log(aplicarOperacion(5, 3, multiplicacion)); // 15

// 2. Función que retorna otra función
function crearMultiplicador(factor) {
	return function (numero) {
		return numero * factor;
	};
}

const duplicar = crearMultiplicador(2);
const triplicar = crearMultiplicador(3);

console.log(duplicar(5)); // 10
console.log(triplicar(5)); // 15
```

### Ejemplos Prácticos

#### Validador de Datos

```javascript
function crearValidador(tipo) {
	return function (valor) {
		switch (tipo) {
			case 'email':
				return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor);
			case 'telefono':
				return /^\d{9}$/.test(valor);
			case 'edad':
				return valor >= 18 && valor <= 100;
			default:
				return false;
		}
	};
}

const validarEmail = crearValidador('email');
const validarTelefono = crearValidador('telefono');
const validarEdad = crearValidador('edad');

console.log(validarEmail('ana@email.com')); // true
console.log(validarTelefono('123456789')); // true
console.log(validarEdad(25)); // true
```

#### Decorador de Funciones

```javascript
function medirTiempo(fn) {
	return function (...args) {
		const inicio = performance.now();
		const resultado = fn(...args);
		const fin = performance.now();

		console.log(
			`Tiempo de ejecución: ${(fin - inicio).toFixed(2)}ms`,
		);
		return resultado;
	};
}

function calcularFactorial(n) {
	if (n <= 1) return 1;
	return n * calcularFactorial(n - 1);
}

const factorialConTiempo = medirTiempo(calcularFactorial);
console.log(factorialConTiempo(10)); // Muestra tiempo y resultado
```

### Métodos de Array (Higher-Order Functions)

```javascript
// map, filter, reduce son higher-order functions
const numeros = [1, 2, 3, 4, 5];

// map recibe una función
const duplicados = numeros.map((n) => n * 2);

// filter recibe una función
const pares = numeros.filter((n) => n % 2 === 0);

// reduce recibe una función
const suma = numeros.reduce((acc, n) => acc + n, 0);

console.log(duplicados); // [2, 4, 6, 8, 10]
console.log(pares); // [2, 4]
console.log(suma); // 15
```

---

## 14. call(), apply() y bind() 📞

### call() - Llamar función con contexto específico

```javascript
const persona = {
	nombre: 'Ana',
	saludar: function () {
		console.log(`Hola, soy ${this.nombre}`);
	},
};

persona.saludar(); // Hola, soy Ana

const otraPersona = { nombre: 'Carlos' };

// Usar función de persona con contexto de otraPersona
persona.saludar.call(otraPersona); // Hola, soy Carlos
```

### call() con Argumentos

```javascript
function presentar(edad, ciudad) {
	console.log(
		`Soy ${this.nombre}, tengo ${edad} años y vivo en ${ciudad}`,
	);
}

const usuario = { nombre: 'Ana' };

presentar.call(usuario, 25, 'Madrid');
// Soy Ana, tengo 25 años y vivo en Madrid
```

### apply() - Similar a call() pero con Array

```javascript
function presentar(edad, ciudad) {
	console.log(
		`Soy ${this.nombre}, tengo ${edad} años y vivo en ${ciudad}`,
	);
}

const usuario = { nombre: 'Carlos' };

// Argumentos como array
presentar.apply(usuario, [30, 'Barcelona']);
// Soy Carlos, tengo 30 años y vivo en Barcelona
```

### Uso Práctico: Math.max con apply

```javascript
const numeros = [5, 10, 3, 8, 15, 1];

// Math.max no acepta arrays directamente
// console.log(Math.max(numeros)); // NaN

// Solución 1: apply
console.log(Math.max.apply(null, numeros)); // 15

// Solución 2: spread operator (moderna)
console.log(Math.max(...numeros)); // 15
```

### bind() - Crear nueva función con contexto fijo

```javascript
const persona = {
	nombre: 'Ana',
	saludar: function () {
		console.log(`Hola, soy ${this.nombre}`);
	},
};

const otraPersona = { nombre: 'Carlos' };

// bind crea NUEVA función con this fijo
const saludarCarlos = persona.saludar.bind(otraPersona);
saludarCarlos(); // Hola, soy Carlos

// Útil para event listeners
const boton = {
	texto: 'Clic aquí',
	click: function () {
		console.log(`Botón: ${this.texto}`);
	},
};

// ❌ Problema: pierde contexto
// setTimeout(boton.click, 1000); // undefined

// ✅ Solución: bind
setTimeout(boton.click.bind(boton), 1000); // Botón: Clic aquí
```

### bind() con Argumentos Parciales (Partial Application)

```javascript
function multiplicar(a, b) {
	return a * b;
}

// Crear función que siempre multiplica por 2
const duplicar = multiplicar.bind(null, 2);
console.log(duplicar(5)); // 10
console.log(duplicar(8)); // 16

// Crear función que siempre multiplica por 3
const triplicar = multiplicar.bind(null, 3);
console.log(triplicar(5)); // 15
```

---

## 15. Recursión 🔄

### ¿Qué es la Recursión?

Una función que se llama a sí misma.

```javascript
// Factorial: n! = n × (n-1) × (n-2) × ... × 1
function factorial(n) {
	// Caso base: detiene la recursión
	if (n <= 1) {
		return 1;
	}

	// Caso recursivo
	return n * factorial(n - 1);
}

console.log(factorial(5)); // 120
// 5 * factorial(4)
// 5 * 4 * factorial(3)
// 5 * 4 * 3 * factorial(2)
// 5 * 4 * 3 * 2 * factorial(1)
// 5 * 4 * 3 * 2 * 1 = 120
```

### Fibonacci

```javascript
function fibonacci(n) {
	if (n <= 1) {
		return n;
	}
	return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(6)); // 8
// 0, 1, 1, 2, 3, 5, 8
```

### Suma de Array Recursiva

```javascript
function sumarArray(arr) {
	// Caso base: array vacío
	if (arr.length === 0) {
		return 0;
	}

	// Caso recursivo
	return arr[0] + sumarArray(arr.slice(1));
}

console.log(sumarArray([1, 2, 3, 4, 5])); // 15
```

### Recorrer Objeto Anidado

```javascript
function contarPropiedades(obj) {
	let cuenta = 0;

	for (let clave in obj) {
		cuenta++;

		// Si el valor es objeto, recursión
		if (typeof obj[clave] === 'object' && obj[clave] !== null) {
			cuenta += contarPropiedades(obj[clave]);
		}
	}

	return cuenta;
}

const datos = {
	nombre: 'Ana',
	edad: 25,
	direccion: {
		calle: 'Principal',
		numero: 123,
		ciudad: {
			nombre: 'Madrid',
			pais: 'España',
		},
	},
};

console.log(contarPropiedades(datos)); // 8
```

### Recursión con Tail Call Optimization

```javascript
// ❌ No optimizada (crea stack frames)
function factorialNoOptimizado(n) {
	if (n <= 1) return 1;
	return n * factorialNoOptimizado(n - 1);
}

// ✅ Optimizada (tail recursion)
function factorialOptimizado(n, acumulador = 1) {
	if (n <= 1) return acumulador;
	return factorialOptimizado(n - 1, n * acumulador);
}

console.log(factorialOptimizado(5)); // 120
// No acumula stack frames innecesarios
```

---

## 16. Currying 🍛

### ¿Qué es Currying?

Transformar una función con múltiples argumentos en una secuencia de funciones con un solo argumento.

```javascript
// Función normal
function sumar(a, b, c) {
	return a + b + c;
}
console.log(sumar(1, 2, 3)); // 6

// Función currificada
function sumarCurry(a) {
	return function (b) {
		return function (c) {
			return a + b + c;
		};
	};
}

console.log(sumarCurry(1)(2)(3)); // 6

// Con arrow functions (más conciso)
const sumarCurryArrow = (a) => (b) => (c) => a + b + c;
console.log(sumarCurryArrow(1)(2)(3)); // 6
```

### Uso Práctico

```javascript
// Función curry genérica
function curry(fn) {
	return function currificada(...args) {
		if (args.length >= fn.length) {
			return fn.apply(this, args);
		} else {
			return function (...args2) {
				return currificada.apply(this, args.concat(args2));
			};
		}
	};
}

// Función de ejemplo
function multiplicar(a, b, c) {
	return a * b * c;
}

const multiplicarCurry = curry(multiplicar);

console.log(multiplicarCurry(2)(3)(4)); // 24
console.log(multiplicarCurry(2, 3)(4)); // 24
console.log(multiplicarCurry(2)(3, 4)); // 24
console.log(multiplicarCurry(2, 3, 4)); // 24

// Aplicación parcial
const doble = multiplicarCurry(2);
console.log(doble(3)(4)); // 24
```

### Ejemplo Real: Logger

```javascript
const log = (nivel) => (tipo) => (mensaje) => {
	console.log(`[${nivel}] [${tipo}] ${mensaje}`);
};

// Crear loggers especializados
const infoLog = log('INFO');
const errorLog = log('ERROR');

const infoAPI = infoLog('API');
const infoDB = infoLog('DATABASE');

infoAPI('Usuario autenticado'); // [INFO] [API] Usuario autenticado
infoDB('Conexión establecida'); // [INFO] [DATABASE] Conexión establecida
errorLog('SISTEMA')('Fallo crítico'); // [ERROR] [SISTEMA] Fallo crítico
```

---

## 17. Composición de Funciones 🔗

### ¿Qué es?

Combinar funciones simples para crear funciones más complejas.

```javascript
// Funciones simples
const duplicar = (x) => x * 2;
const incrementar = (x) => x + 1;
const alCuadrado = (x) => x * x;

// Composición manual
const resultado1 = alCuadrado(incrementar(duplicar(3)));
console.log(resultado1); // 49
// 3 -> 6 -> 7 -> 49

// Función compose
const compose =
	(...fns) =>
	(x) =>
		fns.reduceRight((acc, fn) => fn(acc), x);

const procesarNumero = compose(alCuadrado, incrementar, duplicar);
console.log(procesarNumero(3)); // 49

// Función pipe (orden inverso)
const pipe =
	(...fns) =>
	(x) =>
		fns.reduce((acc, fn) => fn(acc), x);

const procesarNumeroPipe = pipe(duplicar, incrementar, alCuadrado);
console.log(procesarNumeroPipe(3)); // 49
```

### Ejemplo Real: Procesamiento de Datos

```javascript
// Funciones de transformación
const filtrarMayores = (edad) => (personas) =>
	personas.filter((p) => p.edad >= edad);

const ordenarPorNombre = (personas) =>
	[...personas].sort((a, b) => a.nombre.localeCompare(b.nombre));

const obtenerNombres = (personas) => personas.map((p) => p.nombre);

// Composición
const pipe =
	(...fns) =>
	(x) =>
		fns.reduce((acc, fn) => fn(acc), x);

const procesarPersonas = pipe(
	filtrarMayores(18),
	ordenarPorNombre,
	obtenerNombres,
);

const personas = [
	{ nombre: 'Carlos', edad: 17 },
	{ nombre: 'Ana', edad: 25 },
	{ nombre: 'Beatriz', edad: 30 },
	{ nombre: 'David', edad: 16 },
];

console.log(procesarPersonas(personas));
// ['Ana', 'Beatriz'] (mayores de 18, ordenados)
```

---

## 18. Memoization (Optimización) 💾

### ¿Qué es?

Cachear resultados de funciones para evitar cálculos repetidos.

```javascript
// Sin memoization (lento)
function fibonacciLento(n) {
	if (n <= 1) return n;
	return fibonacciLento(n - 1) + fibonacciLento(n - 2);
}

// Con memoization (rápido)
function memoize(fn) {
	const cache = {};

	return function (...args) {
		const key = JSON.stringify(args);

		if (cache[key]) {
			console.log('Desde caché:', key);
			return cache[key];
		}

		console.log('Calculando:', key);
		const resultado = fn.apply(this, args);
		cache[key] = resultado;
		return resultado;
	};
}

const fibonacciRapido = memoize(function (n) {
	if (n <= 1) return n;
	return fibonacciRapido(n - 1) + fibonacciRapido(n - 2);
});

console.log(fibonacciRapido(10)); // Muestra qué se calcula y qué viene de caché
```

### Ejemplo Real: API Calls

```javascript
const memoizeFetch = (fn) => {
	const cache = new Map();

	return async function (...args) {
		const key = JSON.stringify(args);

		if (cache.has(key)) {
			console.log('Datos en caché');
			return cache.get(key);
		}

		console.log('Haciendo petición...');
		const resultado = await fn.apply(this, args);
		cache.set(key, resultado);
		return resultado;
	};
};

// Uso con fetch API
const obtenerUsuario = memoizeFetch(async (id) => {
	const respuesta = await fetch(
		`https://api.example.com/users/${id}`,
	);
	return respuesta.json();
});

// Primera llamada: hace petición
// await obtenerUsuario(1);

// Segunda llamada: usa caché
// await obtenerUsuario(1);
```

---

## ✅ Resumen Completo

### Fundamentos

1. **Function Declaration** - Forma clásica, con hoisting
2. **Function Expression** - Asignar función a variable
3. **Arrow Functions** - Sintaxis moderna y concisa
4. **Parámetros** - Valores de entrada de la función
5. **Return** - Devuelve un valor de la función
6. **Scope** - Variables locales vs globales

### Conceptos Avanzados

7. **Closures** - Funciones con acceso a scope externo
8. **IIFE** - Funciones que se ejecutan inmediatamente
9. **Callbacks** - Funciones como argumentos
10. **Higher-Order Functions** - Funciones que reciben/retornan funciones
11. **call/apply/bind** - Control del contexto `this`
12. **Recursión** - Funciones que se llaman a sí mismas
13. **Currying** - Funciones con argumentos parciales
14. **Composición** - Combinar funciones simples
15. **Memoization** - Cachear resultados para optimización

### Mejores Prácticas

- Nombres descriptivos - Código legible
- Una responsabilidad - Funciones enfocadas
- Funciones puras - Sin efectos secundarios
- Reutilización - DRY (Don't Repeat Yourself)
- Arrow functions para callbacks cortos
- Usar const para funciones que no cambian

---

## 🎯 Siguiente Paso

Practica con los ejercicios en `ejercicios.js` y desarrolla el proyecto en `proyecto.js` para dominar las funciones avanzadas de JavaScript.
