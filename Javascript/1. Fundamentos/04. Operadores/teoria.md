# ⚙️ Operadores en JavaScript

## 🎯 Introducción

Los operadores son símbolos especiales que realizan operaciones sobre valores (operandos). JavaScript tiene varios tipos de operadores que permiten realizar cálculos matemáticos, comparaciones lógicas, asignaciones y más.

---

## 📚 Tipos de Operadores

### 1. Operadores Aritméticos ➕➖✖️➗

Realizan operaciones matemáticas básicas.

| Operador | Nombre         | Ejemplo  | Resultado |
| -------- | -------------- | -------- | --------- |
| `+`      | Suma           | `5 + 3`  | `8`       |
| `-`      | Resta          | `5 - 3`  | `2`       |
| `*`      | Multiplicación | `5 * 3`  | `15`      |
| `/`      | División       | `6 / 3`  | `2`       |
| `%`      | Módulo (resto) | `7 % 3`  | `1`       |
| `**`     | Exponenciación | `2 ** 3` | `8`       |

```javascript
// Operaciones básicas
const suma = 10 + 5; // 15
const resta = 10 - 5; // 5
const multiplicacion = 10 * 5; // 50
const division = 10 / 5; // 2

console.log(`Suma: ${suma}`);
console.log(`Resta: ${resta}`);
console.log(`Multiplicación: ${multiplicacion}`);
console.log(`División: ${division}`);

// Módulo (resto de la división)
const resto1 = 10 % 3; // 1 (10 ÷ 3 = 3 con resto 1)
const resto2 = 15 % 4; // 3 (15 ÷ 4 = 3 con resto 3)
const resto3 = 8 % 2; // 0 (par, sin resto)

// Exponenciación
const cuadrado = 5 ** 2; // 25 (5 al cuadrado)
const cubo = 2 ** 3; // 8 (2 al cubo)
```

**Caso de uso real: Calculadora de compras**

```javascript
// E-commerce: Cálculo de totales
const precioCamiseta = 29.99;
const cantidadCamisetas = 3;
const precioZapatos = 89.99;
const cantidadZapatos = 1;
const descuentoPorcentaje = 15;

// Subtotales
const subtotalCamisetas = precioCamiseta * cantidadCamisetas;
const subtotalZapatos = precioZapatos * cantidadZapatos;
const subtotal = subtotalCamisetas + subtotalZapatos;

// Descuento
const descuento = subtotal * (descuentoPorcentaje / 100);
const totalConDescuento = subtotal - descuento;

// IVA
const iva = totalConDescuento * 0.21;
const totalFinal = totalConDescuento + iva;

console.log(`Subtotal: $${subtotal.toFixed(2)}`);
console.log(
	`Descuento (${descuentoPorcentaje}%): -$${descuento.toFixed(2)}`,
);
console.log(
	`Subtotal con descuento: $${totalConDescuento.toFixed(2)}`,
);
console.log(`IVA (21%): $${iva.toFixed(2)}`);
console.log(`TOTAL: $${totalFinal.toFixed(2)}`);
```

**Uso práctico del módulo**

```javascript
// Verificar si un número es par o impar
const numero = 7;
if (numero % 2 === 0) {
	console.log(`${numero} es par`);
} else {
	console.log(`${numero} es impar`);
}

// Distribuir items en páginas
const totalProductos = 47;
const productosPorPagina = 10;
const paginasCompletas = Math.floor(
	totalProductos / productosPorPagina,
);
const productosEnUltimaPagina = totalProductos % productosPorPagina;

console.log(`Páginas completas: ${paginasCompletas}`);
console.log(`Productos en última página: ${productosEnUltimaPagina}`);
```

---

### 2. Operadores de Asignación 📝

Asignan valores a las variables.

| Operador | Ejemplo   | Equivalente a |
| -------- | --------- | ------------- |
| `=`      | `x = 5`   | `x = 5`       |
| `+=`     | `x += 5`  | `x = x + 5`   |
| `-=`     | `x -= 5`  | `x = x - 5`   |
| `*=`     | `x *= 5`  | `x = x * 5`   |
| `/=`     | `x /= 5`  | `x = x / 5`   |
| `%=`     | `x %= 5`  | `x = x % 5`   |
| `**=`    | `x **= 2` | `x = x ** 2`  |

```javascript
// Asignación simple
let saldo = 1000;

// Asignación con operación
saldo += 500; // saldo = saldo + 500 → 1500
saldo -= 200; // saldo = saldo - 200 → 1300
saldo *= 1.05; // saldo = saldo * 1.05 → 1365 (aumenta 5%)
saldo /= 2; // saldo = saldo / 2 → 682.5

console.log(`Saldo final: $${saldo}`);
```

**Caso de uso real: Sistema de puntos**

```javascript
// Gestión de puntos de fidelidad
let puntosCliente = 100;

// Compra 1: gana 50 puntos
puntosCliente += 50;
console.log(`Puntos después de compra 1: ${puntosCliente}`);

// Compra 2: gana 30 puntos
puntosCliente += 30;
console.log(`Puntos después de compra 2: ${puntosCliente}`);

// Canje: gasta 40 puntos
puntosCliente -= 40;
console.log(`Puntos después de canje: ${puntosCliente}`);

// Bonus por cumpleaños: multiplica por 1.2
puntosCliente *= 1.2;
console.log(`Puntos con bonus cumpleaños: ${puntosCliente}`);
```

---

### 3. Operadores de Comparación ⚖️

Comparan dos valores y retornan un booleano (`true` o `false`).

| Operador | Nombre                        | Ejemplo     | Resultado |
| -------- | ----------------------------- | ----------- | --------- |
| `==`     | Igual (valor)                 | `5 == "5"`  | `true`    |
| `===`    | Igual estricto (valor y tipo) | `5 === "5"` | `false`   |
| `!=`     | Diferente (valor)             | `5 != "5"`  | `false`   |
| `!==`    | Diferente estricto            | `5 !== "5"` | `true`    |
| `>`      | Mayor que                     | `5 > 3`     | `true`    |
| `<`      | Menor que                     | `5 < 3`     | `false`   |
| `>=`     | Mayor o igual                 | `5 >= 5`    | `true`    |
| `<=`     | Menor o igual                 | `5 <= 3`    | `false`   |

```javascript
// Igualdad flexible (==) vs estricta (===)
console.log(5 == '5'); // true (convierte tipos)
console.log(5 === '5'); // false (diferentes tipos)
console.log(null == undefined); // true
console.log(null === undefined); // false

// Comparaciones numéricas
const edad = 25;
console.log(edad > 18); // true
console.log(edad < 18); // false
console.log(edad >= 25); // true
console.log(edad <= 20); // false

// Diferencia
console.log(5 != '5'); // false
console.log(5 !== '5'); // true
```

**⚠️ Siempre usa === y !== (comparación estricta)**

```javascript
// ❌ MAL - Puede causar bugs
if (cantidad == '0') {
	console.log('Sin stock');
}

// ✅ BIEN - Compara tipo y valor
if (cantidad === 0) {
	console.log('Sin stock');
}
```

**Caso de uso real: Control de acceso**

```javascript
// Sistema de autenticación
const edadUsuario = 22;
const tieneSuscripcion = true;
const suscripcionActiva = true;
const esAdmin = false;

// Validaciones
const esMayorDeEdad = edadUsuario >= 18;
const puedeAcceder =
	esMayorDeEdad && tieneSuscripcion && suscripcionActiva;
const tieneAccesoCompleto = esAdmin || puedeAcceder;

console.log(`Mayor de edad: ${esMayorDeEdad}`);
console.log(`Puede acceder: ${puedeAcceder}`);
console.log(`Acceso completo: ${tieneAccesoCompleto}`);

// Sistema de descuentos por edad
if (edadUsuario < 18) {
	console.log('Descuento junior: 20%');
} else if (edadUsuario >= 65) {
	console.log('Descuento senior: 15%');
} else {
	console.log('Precio regular');
}
```

---

### 4. Operadores Lógicos 🔀

Combinan expresiones booleanas.

| Operador | Nombre   | Descripción                    |
| -------- | -------- | ------------------------------ |
| `&&`     | AND (Y)  | `true` si AMBOS son true       |
| `\|\|`   | OR (O)   | `true` si AL MENOS UNO es true |
| `!`      | NOT (NO) | Invierte el valor booleano     |

```javascript
// AND (&&) - Ambos deben ser verdaderos
console.log(true && true); // true
console.log(true && false); // false
console.log(false && false); // false

// OR (||) - Al menos uno debe ser verdadero
console.log(true || true); // true
console.log(true || false); // true
console.log(false || false); // false

// NOT (!) - Invierte el valor
console.log(!true); // false
console.log(!false); // true
console.log(!!true); // true (doble negación)
```

**Caso de uso real: Validación de formularios**

```javascript
// Registro de usuario
const nombreCompleto = 'Juan Pérez';
const email = 'juan@email.com';
const edad = 25;
const aceptaTerminos = true;

// Validaciones individuales
const tieneNombre = nombreCompleto.length > 0;
const tieneEmail = email.includes('@');
const esMayorDeEdad = edad >= 18;

// Combinación de validaciones
const formularioValido =
	tieneNombre && tieneEmail && esMayorDeEdad && aceptaTerminos;

if (formularioValido) {
	console.log('✅ Registro exitoso');
} else {
	console.log('❌ Por favor completa todos los campos correctamente');
}

// Acceso premium: Admin O (VIP Y Suscripción activa)
const esAdmin = false;
const esVIP = true;
const suscripcionActiva = true;

const tieneAccesoPremium = esAdmin || (esVIP && suscripcionActiva);
console.log(`Acceso premium: ${tieneAccesoPremium}`);
```

**Short-circuit evaluation**

```javascript
// && detiene si encuentra false
const resultado1 = false && console.log('No se ejecuta'); // false

// || detiene si encuentra true
const resultado2 = true || console.log('No se ejecuta'); // true

// Uso práctico: valores por defecto
const nombreUsuario = null;
const nombreMostrar = nombreUsuario || 'Invitado';
console.log(nombreMostrar); // "Invitado"

// Verificación de existencia antes de usar
const usuario = { nombre: 'Ana' };
const edad = usuario && usuario.edad; // undefined (usuario existe pero edad no)
```

---

### 5. Operadores de Incremento/Decremento ➕1️⃣

Aumentan o disminuyen un valor en 1.

| Operador | Nombre     | Descripción |
| -------- | ---------- | ----------- |
| `++`     | Incremento | Suma 1      |
| `--`     | Decremento | Resta 1     |

```javascript
// Post-incremento (usa el valor, luego incrementa)
let x = 5;
console.log(x++); // Imprime 5
console.log(x); // Ahora es 6

// Pre-incremento (incrementa primero, luego usa el valor)
let y = 5;
console.log(++y); // Imprime 6
console.log(y); // Es 6

// Post-decremento
let z = 10;
console.log(z--); // Imprime 10
console.log(z); // Ahora es 9

// Pre-decremento
let w = 10;
console.log(--w); // Imprime 9
console.log(w); // Es 9
```

**Caso de uso real: Contadores**

```javascript
// Sistema de likes en redes sociales
let likes = 100;

// Usuario da like
likes++;
console.log(`Likes: ${likes}`); // 101

// Usuario quita like
likes--;
console.log(`Likes: ${likes}`); // 100

// Contador de intentos de login
let intentosRestantes = 3;
console.log(`Intentos restantes: ${intentosRestantes--}`); // 3
console.log(`Intentos restantes: ${intentosRestantes}`); // 2
```

---

### 6. Operador Ternario (Condicional) ❓

Sintaxis compacta para if-else simple.

**Sintaxis:** `condicion ? valorSiTrue : valorSiFalse`

```javascript
// Forma tradicional con if-else
let edad = 20;
let mensaje;
if (edad >= 18) {
	mensaje = 'Mayor de edad';
} else {
	mensaje = 'Menor de edad';
}

// Forma compacta con operador ternario
let mensajeTernario = edad >= 18 ? 'Mayor de edad' : 'Menor de edad';
console.log(mensajeTernario); // "Mayor de edad"
```

**Casos de uso reales**

```javascript
// Mostrar precio con descuento
const precio = 100;
const esClienteVIP = true;
const precioFinal = esClienteVIP ? precio * 0.8 : precio;
console.log(`Precio: $${precioFinal}`); // $80

// Determinar costo de envío
const totalCompra = 45;
const costoEnvio = totalCompra >= 50 ? 0 : 5.99;
console.log(`Envío: $${costoEnvio}`); // $5.99

// Mensaje de stock
const stock = 0;
const estadoStock = stock > 0 ? `${stock} disponibles` : 'Sin stock';
console.log(estadoStock); // "Sin stock"

// Ternarios anidados (usar con moderación)
const puntos = 250;
const nivel =
	puntos < 100 ? 'Bronce' : puntos < 500 ? 'Plata' : 'Oro';
console.log(`Nivel: ${nivel}`); // "Plata"
```

---

### 7. Operador de Tipo (typeof)

Ya visto en tipos de datos, verifica el tipo de un valor.

```javascript
console.log(typeof 42); // "number"
console.log(typeof 'texto'); // "string"
console.log(typeof true); // "boolean"
console.log(typeof undefined); // "undefined"
console.log(typeof null); // "object" (bug histórico)
console.log(typeof {}); // "object"
console.log(typeof []); // "object"
console.log(typeof function () {}); // "function"
```

---

### 8. Operadores de String

```javascript
// Concatenación con +
const nombre = 'Juan';
const apellido = 'Pérez';
const nombreCompleto = nombre + ' ' + apellido;
console.log(nombreCompleto); // "Juan Pérez"

// Template literals (preferido)
const saludo = `Hola, ${nombre} ${apellido}`;
console.log(saludo); // "Hola, Juan Pérez"

// += para strings
let mensaje = 'Hola';
mensaje += ' Mundo';
console.log(mensaje); // "Hola Mundo"
```

---

## 🎯 Precedencia de Operadores

Los operadores se evalúan en un orden específico:

1. `()` - Paréntesis
2. `**` - Exponenciación
3. `*`, `/`, `%` - Multiplicación, División, Módulo
4. `+`, `-` - Suma, Resta
5. `<`, `<=`, `>`, `>=` - Comparación
6. `==`, `===`, `!=`, `!==` - Igualdad
7. `&&` - AND lógico
8. `||` - OR lógico
9. `=`, `+=`, `-=`, etc. - Asignación

```javascript
// Sin paréntesis
const resultado1 = 10 + 5 * 2;
console.log(resultado1); // 20 (multiplicación primero)

// Con paréntesis
const resultado2 = (10 + 5) * 2;
console.log(resultado2); // 30 (suma primero)

// Ejemplo complejo
const a = 10;
const b = 5;
const c = 2;
const resultado3 = a + b * c ** 2 - 3;
console.log(resultado3); // 10 + 5 * 4 - 3 = 27

// Mejor práctica: usa paréntesis para claridad
const resultado4 = a + b * c ** 2 - 3;
console.log(resultado4); // 27 (más claro)
```

---

## 💡 Buenas Prácticas

### 1. Usa === en lugar de ==

```javascript
// ❌ MAL
if (valor == '0') {
}

// ✅ BIEN
if (valor === '0') {
}
```

### 2. Usa paréntesis para claridad

```javascript
// ❌ Poco claro
const resultado = a + (b * c) / d - e;

// ✅ Claro
const resultado = a + (b * c) / d - e;
```

### 3. Evita operadores de incremento/decremento en expresiones complejas

```javascript
// ❌ Confuso
let x = 5;
console.log(x++ + ++x);

// ✅ Claro
let x = 5;
x = x + 1;
const resultado = x + 1;
```

### 4. Usa el operador ternario solo para casos simples

```javascript
// ✅ BIEN - Simple
const mensaje = esValido ? 'Correcto' : 'Incorrecto';

// ❌ MAL - Demasiado complejo
const mensaje =
	edad < 18
		? genero === 'M'
			? 'Niño'
			: 'Niña'
		: edad < 65
		? genero === 'M'
			? 'Hombre'
			: 'Mujer'
		: genero === 'M'
		? 'Anciano'
		: 'Anciana';
```

---

## 📊 Tabla Resumen de Operadores

| Tipo        | Operadores                              | Ejemplo     |
| ----------- | --------------------------------------- | ----------- |
| Aritméticos | `+` `-` `*` `/` `%` `**`                | `5 + 3`     |
| Asignación  | `=` `+=` `-=` `*=` `/=`                 | `x += 5`    |
| Comparación | `==` `===` `!=` `!==` `>` `<` `>=` `<=` | `a === b`   |
| Lógicos     | `&&` `\|\|` `!`                         | `a && b`    |
| Incremento  | `++` `--`                               | `x++`       |
| Ternario    | `? :`                                   | `a ? b : c` |
| Tipo        | `typeof`                                | `typeof x`  |
| String      | `+` (concatenación)                     | `"a" + "b"` |

---

## ✅ Resumen

1. **Aritméticos** - Para cálculos matemáticos
2. **Asignación** - Para modificar variables eficientemente
3. **Comparación** - Usa siempre `===` y `!==`
4. **Lógicos** - Combina condiciones con `&&` y `||`
5. **Ternario** - Para condicionales simples
6. **Precedencia** - Usa paréntesis para claridad
7. **Buenas prácticas** - Código legible y mantenible

---

## 🎯 Siguiente Paso

Practica con los ejercicios en `ejercicios.js` y desarrolla el proyecto en `proyecto.js` para dominar todos los operadores.
