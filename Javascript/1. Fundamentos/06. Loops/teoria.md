# 🔄 Loops (Bucles) en JavaScript

## 🎯 Introducción

Los loops (bucles) permiten ejecutar un bloque de código múltiples veces. Son fundamentales para procesar colecciones de datos, automatizar tareas repetitivas y crear algoritmos eficientes.

---

## 📚 Tipos de Loops

### 1. for (Para) 🔢

El loop más usado. Ideal cuando sabes cuántas veces quieres iterar.

```javascript
// Sintaxis
for (inicialización; condición; incremento) {
	// Código a ejecutar en cada iteración
}

// Ejemplo básico
for (let i = 0; i < 5; i++) {
	console.log(`Iteración ${i}`);
}
// Output: Iteración 0, 1, 2, 3, 4
```

**Componentes del for:**

1. **Inicialización**: Se ejecuta una vez al inicio (`let i = 0`)
2. **Condición**: Se evalúa antes de cada iteración (`i < 5`)
3. **Incremento**: Se ejecuta después de cada iteración (`i++`)

**Caso de uso real: Procesar productos**

```javascript
const productos = ['Laptop', 'Mouse', 'Teclado', 'Monitor', 'Webcam'];

console.log('=== INVENTARIO ===');
for (let i = 0; i < productos.length; i++) {
	console.log(`${i + 1}. ${productos[i]}`);
}
```

**For descendente**

```javascript
// Cuenta regresiva
for (let i = 10; i >= 0; i--) {
	console.log(i);
}
console.log('¡Despegue! 🚀');
```

**Incrementos personalizados**

```javascript
// De 2 en 2
for (let i = 0; i <= 20; i += 2) {
	console.log(i); // 0, 2, 4, 6, 8...
}

// De 5 en 5
for (let i = 0; i <= 100; i += 5) {
	console.log(i); // 0, 5, 10, 15...
}
```

---

### 2. while (Mientras) ⏳

Ejecuta mientras la condición sea verdadera. Ideal cuando no sabes cuántas iteraciones necesitas.

```javascript
// Sintaxis
while (condición) {
	// Código a ejecutar
	// No olvides modificar la condición para evitar loop infinito
}

// Ejemplo
let contador = 0;
while (contador < 5) {
	console.log(`Contador: ${contador}`);
	contador++;
}
```

**Caso de uso real: Procesar hasta condición**

```javascript
let saldo = 1000;
let retiro = 100;
let intentos = 0;

while (saldo >= retiro && intentos < 5) {
	saldo -= retiro;
	intentos++;
	console.log(
		`Retiro ${intentos}: $${retiro}. Saldo restante: $${saldo}`,
	);
}

if (saldo < retiro) {
	console.log('Saldo insuficiente');
}
```

**⚠️ Cuidado con loops infinitos**

```javascript
// ❌ Loop infinito - nunca termina
/*
let x = 0;
while (x < 10) {
    console.log(x);
    // Olvidamos incrementar x!
}
*/

// ✅ Loop correcto
let x = 0;
while (x < 10) {
	console.log(x);
	x++; // No olvidar incrementar
}
```

---

### 3. do...while (Hacer...mientras) 🔁

Similar a while, pero ejecuta el código AL MENOS UNA VEZ antes de verificar la condición.

```javascript
// Sintaxis
do {
	// Código a ejecutar
} while (condición);

// Ejemplo
let numero = 0;
do {
	console.log(`Número: ${numero}`);
	numero++;
} while (numero < 5);
```

**Diferencia con while**

```javascript
// while: puede no ejecutarse nunca
let i = 10;
while (i < 5) {
	console.log('No se ejecuta'); // Nunca se imprime
}

// do...while: se ejecuta al menos una vez
let j = 10;
do {
	console.log('Se ejecuta una vez'); // Sí se imprime
} while (j < 5);
```

**Caso de uso real: Menú interactivo**

```javascript
let opcion;
do {
	console.log('\n=== MENÚ ===');
	console.log('1. Ver perfil');
	console.log('2. Configuración');
	console.log('3. Salir');

	opcion = 2; // Simulamos entrada del usuario

	if (opcion === 1) {
		console.log('Mostrando perfil...');
	} else if (opcion === 2) {
		console.log('Abriendo configuración...');
	}

	opcion = 3; // Para salir del loop
} while (opcion !== 3);

console.log('¡Hasta pronto!');
```

---

### 4. for...of (Para cada...de) 🎯

Itera sobre elementos de un array u objeto iterable. Sintaxis más limpia y moderna.

```javascript
// Sintaxis
for (const elemento of array) {
	// Código a ejecutar con cada elemento
}

// Ejemplo
const frutas = ['Manzana', 'Banana', 'Naranja', 'Uva'];

for (const fruta of frutas) {
	console.log(`Me gusta: ${fruta}`);
}
```

**Caso de uso real: Procesar órdenes**

```javascript
const ordenes = [
	{ id: 1, producto: 'Laptop', precio: 999 },
	{ id: 2, producto: 'Mouse', precio: 29 },
	{ id: 3, producto: 'Teclado', precio: 79 },
];

let totalVentas = 0;

for (const orden of ordenes) {
	console.log(
		`Orden #${orden.id}: ${orden.producto} - $${orden.precio}`,
	);
	totalVentas += orden.precio;
}

console.log(`\nTotal de ventas: $${totalVentas}`);
```

---

### 5. for...in (Para cada...en) 🔑

Itera sobre las propiedades (keys) de un objeto.

```javascript
// Sintaxis
for (const key in objeto) {
	// Código a ejecutar con cada propiedad
}

// Ejemplo
const usuario = {
	nombre: 'Ana',
	edad: 28,
	email: 'ana@email.com',
	ciudad: 'Madrid',
};

for (const propiedad in usuario) {
	console.log(`${propiedad}: ${usuario[propiedad]}`);
}
```

**⚠️ for...of vs for...in**

```javascript
const numeros = [10, 20, 30];

// for...of: itera sobre VALORES
for (const num of numeros) {
	console.log(num); // 10, 20, 30
}

// for...in: itera sobre ÍNDICES
for (const index in numeros) {
	console.log(index); // "0", "1", "2" (strings!)
}
```

---

## 🎯 break y continue

### break - Detiene el loop completamente

```javascript
// Buscar un producto
const productos = ['Laptop', 'Mouse', 'Teclado', 'Monitor'];
const buscar = 'Teclado';

for (let i = 0; i < productos.length; i++) {
	if (productos[i] === buscar) {
		console.log(`✅ ${buscar} encontrado en posición ${i}`);
		break; // Detiene el loop
	}
}
```

### continue - Salta a la siguiente iteración

```javascript
// Procesar solo números pares
for (let i = 1; i <= 10; i++) {
	if (i % 2 !== 0) {
		continue; // Salta los impares
	}
	console.log(`Número par: ${i}`);
}
// Output: 2, 4, 6, 8, 10
```

**Caso de uso real: Validación de datos**

```javascript
const usuarios = [
	{ nombre: 'Ana', edad: 25, activo: true },
	{ nombre: 'Juan', edad: 17, activo: true },
	{ nombre: 'María', edad: 30, activo: false },
	{ nombre: 'Pedro', edad: 22, activo: true },
];

console.log('Usuarios aprobados:');
for (const usuario of usuarios) {
	// Saltar menores de edad
	if (usuario.edad < 18) {
		console.log(`❌ ${usuario.nombre}: Menor de edad`);
		continue;
	}

	// Saltar inactivos
	if (!usuario.activo) {
		console.log(`❌ ${usuario.nombre}: Cuenta inactiva`);
		continue;
	}

	console.log(`✅ ${usuario.nombre}: Aprobado`);
}
```

---

## 🔄 Loops Anidados

Un loop dentro de otro loop.

```javascript
// Ejemplo: Tabla de multiplicar
for (let i = 1; i <= 3; i++) {
	console.log(`\nTabla del ${i}:`);
	for (let j = 1; j <= 5; j++) {
		console.log(`${i} × ${j} = ${i * j}`);
	}
}
```

**Caso de uso real: Matriz de asientos**

```javascript
const filas = 3;
const columnas = 4;

console.log('=== MAPA DE ASIENTOS ===');
for (let fila = 1; fila <= filas; fila++) {
	let lineaAsientos = `Fila ${fila}: `;
	for (let col = 1; col <= columnas; col++) {
		lineaAsientos += `[${fila}${col}] `;
	}
	console.log(lineaAsientos);
}
```

**⚠️ Cuidado con el rendimiento**

```javascript
// ❌ MAL - Complejidad O(n²)
// Evita loops anidados innecesarios
for (let i = 0; i < 1000; i++) {
	for (let j = 0; j < 1000; j++) {
		// 1,000,000 iteraciones!
	}
}
```

---

## 📊 Comparación de Loops

| Loop         | Cuándo usarlo                  | Ejemplo de uso                |
| ------------ | ------------------------------ | ----------------------------- |
| `for`        | Número conocido de iteraciones | Procesar array por índice     |
| `while`      | Condición desconocida          | Esperar respuesta del usuario |
| `do...while` | Al menos una ejecución         | Menús interactivos            |
| `for...of`   | Iterar valores de array        | Procesar lista de productos   |
| `for...in`   | Iterar propiedades de objeto   | Mostrar datos de usuario      |

---

## 💡 Buenas Prácticas

### 1. Usa for...of para arrays (más limpio)

```javascript
const precios = [10, 20, 30];

// ❌ Menos limpio
for (let i = 0; i < precios.length; i++) {
	console.log(precios[i]);
}

// ✅ Más limpio
for (const precio of precios) {
	console.log(precio);
}
```

### 2. Evita modificar el array durante la iteración

```javascript
const numeros = [1, 2, 3, 4, 5];

// ❌ MAL
for (let i = 0; i < numeros.length; i++) {
	numeros.push(i); // ¡Loop infinito!
}

// ✅ BIEN - Crea nuevo array
const nuevos = [];
for (const num of numeros) {
	nuevos.push(num * 2);
}
```

### 3. Usa nombres de variable descriptivos

```javascript
// ❌ MAL
for (let i = 0; i < a.length; i++) {
	console.log(a[i]);
}

// ✅ BIEN
for (let indice = 0; indice < productos.length; indice++) {
	console.log(productos[indice]);
}

// ✅ MEJOR
for (const producto of productos) {
	console.log(producto);
}
```

### 4. Ten cuidado con loops infinitos

```javascript
// ✅ BIEN - Incluye condición de salida
let intentos = 0;
const MAX_INTENTOS = 100;

while (condicion && intentos < MAX_INTENTOS) {
	// código
	intentos++;
}
```

---

## 🎯 Patrones Comunes

### 1. Sumar elementos

```javascript
const precios = [10, 20, 30, 40];
let total = 0;

for (const precio of precios) {
	total += precio;
}
console.log(`Total: $${total}`); // $100
```

### 2. Encontrar elemento

```javascript
const usuarios = ['Ana', 'Juan', 'María'];
const buscar = 'Juan';
let encontrado = false;

for (const usuario of usuarios) {
	if (usuario === buscar) {
		encontrado = true;
		break;
	}
}
console.log(encontrado ? 'Encontrado' : 'No encontrado');
```

### 3. Filtrar elementos

```javascript
const edades = [15, 22, 17, 30, 16, 25];
const mayores = [];

for (const edad of edades) {
	if (edad >= 18) {
		mayores.push(edad);
	}
}
console.log(mayores); // [22, 30, 25]
```

### 4. Transformar elementos

```javascript
const precios = [10, 20, 30];
const preciosConIVA = [];

for (const precio of precios) {
	preciosConIVA.push(precio * 1.21);
}
console.log(preciosConIVA); // [12.1, 24.2, 36.3]
```

---

## ✅ Resumen

1. **for** - Cuando sabes el número de iteraciones
2. **while** - Cuando la condición es desconocida
3. **do...while** - Para ejecutar al menos una vez
4. **for...of** - Para iterar valores de arrays
5. **for...in** - Para iterar propiedades de objetos
6. **break** - Salir del loop
7. **continue** - Saltar a siguiente iteración
8. **Evita loops infinitos** - Siempre ten condición de salida
9. **Preferir for...of** - Más legible para arrays
10. **Cuidado con loops anidados** - Impacto en rendimiento

---

## 🎯 Siguiente Paso

Practica con los ejercicios en `ejercicios.js` y desarrolla el proyecto en `proyecto.js` para dominar los loops.
