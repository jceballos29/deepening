# 🏗️ Built-in Objects en JavaScript

## 🎯 Introducción

JavaScript proporciona objetos **built-in** (incorporados) que ofrecen funcionalidades fundamentales para trabajar con diferentes tipos de datos. Estos objetos incluyen métodos y propiedades útiles que facilitan el desarrollo.

En este tema aprenderemos:

- **String**: Manipulación de texto
- **Number**: Operaciones numéricas
- **Math**: Funciones matemáticas
- **Date**: Trabajo con fechas y tiempo
- **JSON**: Serialización y deserialización de datos

---

## 📝 String Object

El objeto String proporciona métodos para trabajar con cadenas de texto.

### Propiedades Básicas

```javascript
let texto = 'JavaScript';

// length - longitud de la cadena
console.log(texto.length); // 10

// Acceso a caracteres
console.log(texto[0]); // "J" (primer carácter)
console.log(texto[9]); // "t" (último carácter)
```

### Métodos de Búsqueda

```javascript
let frase = 'JavaScript es un lenguaje de programación JavaScript';

// ═══════════════════════════════════════════════════════════
// 1. indexOf() - Busca la primera aparición
// ═══════════════════════════════════════════════════════════
console.log(frase.indexOf('JavaScript')); // 0 (posición inicial)
console.log(frase.indexOf('es')); // 11
console.log(frase.indexOf('Python')); // -1 (no encontrado)
console.log(frase.indexOf('JavaScript', 1)); // 45 (búsqueda desde posición 1)

// ═══════════════════════════════════════════════════════════
// 2. lastIndexOf() - Busca la última aparición
// ═══════════════════════════════════════════════════════════
console.log(frase.lastIndexOf('JavaScript')); // 45 (última posición)
console.log(frase.lastIndexOf('de')); // 28

// ═══════════════════════════════════════════════════════════
// 3. includes() - Verifica si contiene un substring
// ═══════════════════════════════════════════════════════════
console.log(frase.includes('JavaScript')); // true
console.log(frase.includes('Python')); // false
console.log(frase.includes('java')); // false (case-sensitive)

// ═══════════════════════════════════════════════════════════
// 4. startsWith() - Verifica si comienza con
// ═══════════════════════════════════════════════════════════
console.log(frase.startsWith('JavaScript')); // true
console.log(frase.startsWith('java')); // false

// ═══════════════════════════════════════════════════════════
// 5. endsWith() - Verifica si termina con
// ═══════════════════════════════════════════════════════════
console.log(frase.endsWith('JavaScript')); // true
console.log(frase.endsWith('programación')); // false

// ═══════════════════════════════════════════════════════════
// 6. search() - Busca con expresión regular
// ═══════════════════════════════════════════════════════════
console.log(frase.search('JavaScript')); // 0
console.log(frase.search(/javascript/i)); // 0 (case-insensitive)
```

### Métodos de Extracción

```javascript
let texto = 'JavaScript es increíble';

// ═══════════════════════════════════════════════════════════
// 1. substring() - Extrae entre dos índices
// ═══════════════════════════════════════════════════════════
console.log(texto.substring(0, 10)); // "JavaScript" (desde 0 hasta 10, no incluye 10)
console.log(texto.substring(11)); // "es increíble" (desde 11 hasta el final)
console.log(texto.substring(11, 13)); // "es"

// ═══════════════════════════════════════════════════════════
// 2. slice() - Similar a substring pero acepta índices negativos
// ═══════════════════════════════════════════════════════════
console.log(texto.slice(0, 10)); // "JavaScript"
console.log(texto.slice(-9)); // "increíble" (últimos 9 caracteres)
console.log(texto.slice(-9, -1)); // "increíbl" (desde -9 hasta -1)

// ═══════════════════════════════════════════════════════════
// 3. substr() - Extrae desde índice con longitud (DEPRECATED)
// ═══════════════════════════════════════════════════════════
console.log(texto.substr(0, 10)); // "JavaScript"
console.log(texto.substr(11, 2)); // "es"

// ⚠️ RECOMENDACIÓN: Usa slice() en lugar de substr()

// ═══════════════════════════════════════════════════════════
// 4. charAt() - Obtiene carácter en posición
// ═══════════════════════════════════════════════════════════
console.log(texto.charAt(0)); // "J"
console.log(texto.charAt(11)); // "e"
console.log(texto.charAt(100)); // "" (vacío si está fuera de rango)

// ═══════════════════════════════════════════════════════════
// 5. charCodeAt() - Obtiene código Unicode del carácter
// ═══════════════════════════════════════════════════════════
console.log(texto.charCodeAt(0)); // 74 (código Unicode de 'J')
console.log(texto.charCodeAt(11)); // 101 (código de 'e')
```

### Métodos de Transformación

```javascript
let texto = '  JavaScript es Genial  ';

// ═══════════════════════════════════════════════════════════
// 1. toLowerCase() - Convertir a minúsculas
// ═══════════════════════════════════════════════════════════
console.log(texto.toLowerCase()); // "  javascript es genial  "

// ═══════════════════════════════════════════════════════════
// 2. toUpperCase() - Convertir a mayúsculas
// ═══════════════════════════════════════════════════════════
console.log(texto.toUpperCase()); // "  JAVASCRIPT ES GENIAL  "

// ═══════════════════════════════════════════════════════════
// 3. trim() - Elimina espacios al inicio y final
// ═══════════════════════════════════════════════════════════
console.log(texto.trim()); // "JavaScript es Genial"

// ═══════════════════════════════════════════════════════════
// 4. trimStart() / trimLeft() - Elimina espacios al inicio
// ═══════════════════════════════════════════════════════════
console.log(texto.trimStart()); // "JavaScript es Genial  "

// ═══════════════════════════════════════════════════════════
// 5. trimEnd() / trimRight() - Elimina espacios al final
// ═══════════════════════════════════════════════════════════
console.log(texto.trimEnd()); // "  JavaScript es Genial"

// ═══════════════════════════════════════════════════════════
// 6. replace() - Reemplaza primera ocurrencia
// ═══════════════════════════════════════════════════════════
let frase = 'Me gusta Python y Python es genial';
console.log(frase.replace('Python', 'JavaScript'));
// "Me gusta JavaScript y Python es genial" (solo primera)

// ═══════════════════════════════════════════════════════════
// 7. replaceAll() - Reemplaza todas las ocurrencias
// ═══════════════════════════════════════════════════════════
console.log(frase.replaceAll('Python', 'JavaScript'));
// "Me gusta JavaScript y JavaScript es genial"

// ═══════════════════════════════════════════════════════════
// 8. padStart() - Rellena al inicio hasta longitud
// ═══════════════════════════════════════════════════════════
let numero = '5';
console.log(numero.padStart(3, '0')); // "005"
console.log(numero.padStart(5, '*')); // "****5"

// ═══════════════════════════════════════════════════════════
// 9. padEnd() - Rellena al final hasta longitud
// ═══════════════════════════════════════════════════════════
console.log(numero.padEnd(3, '0')); // "500"
console.log(numero.padEnd(5, '*')); // "5****"

// ═══════════════════════════════════════════════════════════
// 10. repeat() - Repite la cadena N veces
// ═══════════════════════════════════════════════════════════
console.log('Ha'.repeat(3)); // "HaHaHa"
console.log('='.repeat(10)); // "=========="
```

### Métodos de División y Unión

```javascript
// ═══════════════════════════════════════════════════════════
// 1. split() - Divide string en array
// ═══════════════════════════════════════════════════════════
let csv = 'Juan,García,30,España';
console.log(csv.split(',')); // ["Juan", "García", "30", "España"]

let frase = 'Hola mundo desde JavaScript';
console.log(frase.split(' ')); // ["Hola", "mundo", "desde", "JavaScript"]
console.log(frase.split('')); // ["H", "o", "l", "a", " ", "m", ...]

// Limitar número de elementos
console.log(frase.split(' ', 2)); // ["Hola", "mundo"]

// ═══════════════════════════════════════════════════════════
// 2. concat() - Concatena strings
// ═══════════════════════════════════════════════════════════
let saludo = 'Hola';
console.log(saludo.concat(' ', 'mundo')); // "Hola mundo"
console.log(saludo.concat('!', ' ¿Cómo estás?')); // "Hola! ¿Cómo estás?"

// Alternativa: operador +
console.log(saludo + ' ' + 'mundo'); // "Hola mundo"
```

### Métodos de Comparación

```javascript
// ═══════════════════════════════════════════════════════════
// 1. localeCompare() - Compara strings alfabéticamente
// ═══════════════════════════════════════════════════════════
console.log('a'.localeCompare('b')); // -1 (a viene antes que b)
console.log('b'.localeCompare('a')); // 1 (b viene después de a)
console.log('a'.localeCompare('a')); // 0 (iguales)

// Útil para ordenar
let nombres = ['Carlos', 'Ana', 'Beatriz'];
nombres.sort((a, b) => a.localeCompare(b));
console.log(nombres); // ["Ana", "Beatriz", "Carlos"]
```

### Métodos de Codificación

```javascript
// ═══════════════════════════════════════════════════════════
// 1. String.fromCharCode() - Crea string desde códigos Unicode
// ═══════════════════════════════════════════════════════════
console.log(String.fromCharCode(72, 111, 108, 97)); // "Hola"
console.log(String.fromCharCode(65, 66, 67)); // "ABC"

// ═══════════════════════════════════════════════════════════
// 2. charCodeAt() - Obtiene código Unicode
// ═══════════════════════════════════════════════════════════
console.log('A'.charCodeAt(0)); // 65
console.log('Z'.charCodeAt(0)); // 90
```

### Template Literals (ES6+)

```javascript
// ═══════════════════════════════════════════════════════════
// Template literals con backticks (`)
// ═══════════════════════════════════════════════════════════
let nombre = 'Ana';
let edad = 25;

// Interpolación de variables
let mensaje = `Hola, me llamo ${nombre} y tengo ${edad} años`;
console.log(mensaje); // "Hola, me llamo Ana y tengo 25 años"

// Multi-línea
let poema = `
  Roses are red,
  Violets are blue,
  JavaScript is awesome,
  And so are you!
`;
console.log(poema);

// Expresiones dentro
let precio = 100;
let impuesto = 0.21;
console.log(`Total: $${precio + precio * impuesto}`); // "Total: $121"
```

### 📋 Resumen de Métodos String

| Método                  | Descripción             | Ejemplo                              |
| ----------------------- | ----------------------- | ------------------------------------ |
| `length`                | Longitud de la cadena   | `"Hola".length` → 4                  |
| `charAt(i)`             | Carácter en posición i  | `"Hola".charAt(0)` → "H"             |
| `indexOf(str)`          | Primera posición de str | `"Hola".indexOf("o")` → 1            |
| `lastIndexOf(str)`      | Última posición de str  | `"Hola mundo".lastIndexOf("o")` → 9  |
| `includes(str)`         | Contiene str            | `"Hola".includes("ol")` → true       |
| `startsWith(str)`       | Comienza con str        | `"Hola".startsWith("Ho")` → true     |
| `endsWith(str)`         | Termina con str         | `"Hola".endsWith("la")` → true       |
| `slice(start, end)`     | Extrae substring        | `"Hola".slice(1, 3)` → "ol"          |
| `substring(start, end)` | Extrae substring        | `"Hola".substring(1, 3)` → "ol"      |
| `toLowerCase()`         | A minúsculas            | `"HOLA".toLowerCase()` → "hola"      |
| `toUpperCase()`         | A mayúsculas            | `"hola".toUpperCase()` → "HOLA"      |
| `trim()`                | Elimina espacios        | `" hola ".trim()` → "hola"           |
| `replace(a, b)`         | Reemplaza primera       | `"aa".replace("a", "b")` → "ba"      |
| `replaceAll(a, b)`      | Reemplaza todas         | `"aa".replaceAll("a", "b")` → "bb"   |
| `split(sep)`            | Divide en array         | `"a,b,c".split(",")` → ["a","b","c"] |
| `concat(str)`           | Concatena strings       | `"Ho".concat("la")` → "Hola"         |
| `repeat(n)`             | Repite n veces          | `"Ha".repeat(3)` → "HaHaHa"          |
| `padStart(len, str)`    | Rellena al inicio       | `"5".padStart(3, "0")` → "005"       |
| `padEnd(len, str)`      | Rellena al final        | `"5".padEnd(3, "0")` → "500"         |

---

## 🔢 Number Object

El objeto Number proporciona propiedades y métodos para trabajar con números.

### Propiedades de Number

```javascript
// ═══════════════════════════════════════════════════════════
// Propiedades estáticas importantes
// ═══════════════════════════════════════════════════════════
console.log(Number.MAX_VALUE); // 1.7976931348623157e+308 (máximo)
console.log(Number.MIN_VALUE); // 5e-324 (mínimo positivo)
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(Number.MIN_SAFE_INTEGER); // -9007199254740991
console.log(Number.POSITIVE_INFINITY); // Infinity
console.log(Number.NEGATIVE_INFINITY); // -Infinity
console.log(Number.NaN); // NaN
console.log(Number.EPSILON); // 2.220446049250313e-16
```

### Métodos de Number

```javascript
let numero = 123.456;

// ═══════════════════════════════════════════════════════════
// 1. toFixed() - Redondea a N decimales (retorna string)
// ═══════════════════════════════════════════════════════════
console.log(numero.toFixed(0)); // "123"
console.log(numero.toFixed(1)); // "123.5"
console.log(numero.toFixed(2)); // "123.46"
console.log(numero.toFixed(5)); // "123.45600"

// ═══════════════════════════════════════════════════════════
// 2. toPrecision() - Formatea a N dígitos significativos
// ═══════════════════════════════════════════════════════════
console.log(numero.toPrecision(2)); // "1.2e+2"
console.log(numero.toPrecision(4)); // "123.5"
console.log(numero.toPrecision(6)); // "123.456"

// ═══════════════════════════════════════════════════════════
// 3. toExponential() - Notación científica
// ═══════════════════════════════════════════════════════════
console.log(numero.toExponential()); // "1.23456e+2"
console.log(numero.toExponential(2)); // "1.23e+2"

// ═══════════════════════════════════════════════════════════
// 4. toString() - Convierte a string (con base opcional)
// ═══════════════════════════════════════════════════════════
console.log(numero.toString()); // "123.456"
console.log((255).toString(16)); // "ff" (hexadecimal)
console.log((10).toString(2)); // "1010" (binario)

// ═══════════════════════════════════════════════════════════
// 5. valueOf() - Retorna valor primitivo
// ═══════════════════════════════════════════════════════════
let numObj = new Number(42);
console.log(numObj.valueOf()); // 42
```

### Métodos Estáticos de Number

```javascript
// ═══════════════════════════════════════════════════════════
// 1. Number.isNaN() - Verifica si es NaN (mejor que isNaN())
// ═══════════════════════════════════════════════════════════
console.log(Number.isNaN(NaN)); // true
console.log(Number.isNaN(123)); // false
console.log(Number.isNaN('123')); // false (NO convierte)

// Comparación con isNaN() global
console.log(isNaN('Hola')); // true (convierte a NaN)
console.log(Number.isNaN('Hola')); // false (NO convierte)

// ═══════════════════════════════════════════════════════════
// 2. Number.isFinite() - Verifica si es finito
// ═══════════════════════════════════════════════════════════
console.log(Number.isFinite(123)); // true
console.log(Number.isFinite(Infinity)); // false
console.log(Number.isFinite('123')); // false (NO convierte)

// ═══════════════════════════════════════════════════════════
// 3. Number.isInteger() - Verifica si es entero
// ═══════════════════════════════════════════════════════════
console.log(Number.isInteger(123)); // true
console.log(Number.isInteger(123.0)); // true
console.log(Number.isInteger(123.5)); // false

// ═══════════════════════════════════════════════════════════
// 4. Number.isSafeInteger() - Verifica si está en rango seguro
// ═══════════════════════════════════════════════════════════
console.log(Number.isSafeInteger(9007199254740991)); // true
console.log(Number.isSafeInteger(9007199254740992)); // false

// ═══════════════════════════════════════════════════════════
// 5. Number.parseFloat() - Convierte a decimal
// ═══════════════════════════════════════════════════════════
console.log(Number.parseFloat('123.45')); // 123.45
console.log(Number.parseFloat('123.45abc')); // 123.45

// ═══════════════════════════════════════════════════════════
// 6. Number.parseInt() - Convierte a entero
// ═══════════════════════════════════════════════════════════
console.log(Number.parseInt('123', 10)); // 123
console.log(Number.parseInt('FF', 16)); // 255
```

---

## 📐 Math Object

Math es un objeto estático con propiedades y métodos para operaciones matemáticas.

### Propiedades de Math

```javascript
console.log(Math.PI); // 3.141592653589793
console.log(Math.E); // 2.718281828459045 (número de Euler)
console.log(Math.LN2); // 0.6931471805599453 (logaritmo natural de 2)
console.log(Math.LN10); // 2.302585092994046
console.log(Math.LOG2E); // 1.4426950408889634
console.log(Math.LOG10E); // 0.4342944819032518
console.log(Math.SQRT1_2); // 0.7071067811865476 (√½)
console.log(Math.SQRT2); // 1.4142135623730951 (√2)
```

### Métodos de Redondeo

```javascript
let num = 4.7;

// ═══════════════════════════════════════════════════════════
// 1. Math.round() - Redondea al entero más cercano
// ═══════════════════════════════════════════════════════════
console.log(Math.round(4.3)); // 4
console.log(Math.round(4.5)); // 5
console.log(Math.round(4.7)); // 5
console.log(Math.round(-4.5)); // -4

// ═══════════════════════════════════════════════════════════
// 2. Math.ceil() - Redondea hacia arriba
// ═══════════════════════════════════════════════════════════
console.log(Math.ceil(4.1)); // 5
console.log(Math.ceil(4.9)); // 5
console.log(Math.ceil(-4.9)); // -4

// ═══════════════════════════════════════════════════════════
// 3. Math.floor() - Redondea hacia abajo
// ═══════════════════════════════════════════════════════════
console.log(Math.floor(4.9)); // 4
console.log(Math.floor(4.1)); // 4
console.log(Math.floor(-4.1)); // -5

// ═══════════════════════════════════════════════════════════
// 4. Math.trunc() - Elimina decimales (trunca)
// ═══════════════════════════════════════════════════════════
console.log(Math.trunc(4.9)); // 4
console.log(Math.trunc(-4.9)); // -4
```

### Métodos de Valor Absoluto y Signo

```javascript
// ═══════════════════════════════════════════════════════════
// 1. Math.abs() - Valor absoluto
// ═══════════════════════════════════════════════════════════
console.log(Math.abs(-5)); // 5
console.log(Math.abs(5)); // 5
console.log(Math.abs(-3.14)); // 3.14

// ═══════════════════════════════════════════════════════════
// 2. Math.sign() - Signo del número
// ═══════════════════════════════════════════════════════════
console.log(Math.sign(5)); // 1 (positivo)
console.log(Math.sign(-5)); // -1 (negativo)
console.log(Math.sign(0)); // 0
console.log(Math.sign(-0)); // -0
```

### Métodos de Potencia y Raíz

```javascript
// ═══════════════════════════════════════════════════════════
// 1. Math.pow() - Potencia (base, exponente)
// ═══════════════════════════════════════════════════════════
console.log(Math.pow(2, 3)); // 8 (2³)
console.log(Math.pow(5, 2)); // 25 (5²)
console.log(Math.pow(4, 0.5)); // 2 (√4)

// Alternativa: operador **
console.log(2 ** 3); // 8

// ═══════════════════════════════════════════════════════════
// 2. Math.sqrt() - Raíz cuadrada
// ═══════════════════════════════════════════════════════════
console.log(Math.sqrt(9)); // 3
console.log(Math.sqrt(16)); // 4
console.log(Math.sqrt(2)); // 1.4142135623730951

// ═══════════════════════════════════════════════════════════
// 3. Math.cbrt() - Raíz cúbica
// ═══════════════════════════════════════════════════════════
console.log(Math.cbrt(8)); // 2
console.log(Math.cbrt(27)); // 3
```

### Métodos de Comparación

```javascript
// ═══════════════════════════════════════════════════════════
// 1. Math.min() - Retorna el menor valor
// ═══════════════════════════════════════════════════════════
console.log(Math.min(5, 10, 3, 8)); // 3
console.log(Math.min(-5, 0, 10)); // -5

// Con array (usando spread)
let numeros = [5, 10, 3, 8];
console.log(Math.min(...numeros)); // 3

// ═══════════════════════════════════════════════════════════
// 2. Math.max() - Retorna el mayor valor
// ═══════════════════════════════════════════════════════════
console.log(Math.max(5, 10, 3, 8)); // 10
console.log(Math.max(-5, 0, 10)); // 10
console.log(Math.max(...numeros)); // 10
```

### Métodos Trigonométricos

```javascript
// ═══════════════════════════════════════════════════════════
// Funciones trigonométricas (trabajan con radianes)
// ═══════════════════════════════════════════════════════════
console.log(Math.sin(Math.PI / 2)); // 1 (seno de 90°)
console.log(Math.cos(0)); // 1 (coseno de 0°)
console.log(Math.tan(Math.PI / 4)); // 1 (tangente de 45°)

// Funciones inversas
console.log(Math.asin(1)); // 1.5707... (arcsen)
console.log(Math.acos(1)); // 0 (arccos)
console.log(Math.atan(1)); // 0.7853... (arctan)

// Convertir grados a radianes
function gradosARadianes(grados) {
	return grados * (Math.PI / 180);
}
console.log(Math.sin(gradosARadianes(90))); // 1
```

### Métodos Aleatorios

```javascript
// ═══════════════════════════════════════════════════════════
// Math.random() - Número aleatorio entre 0 y 1 (no incluye 1)
// ═══════════════════════════════════════════════════════════
console.log(Math.random()); // 0.123456789... (ejemplo)

// Número aleatorio entre 0 y 10
console.log(Math.random() * 10); // 0 a 9.999...

// Entero aleatorio entre 0 y 10 (inclusive)
console.log(Math.floor(Math.random() * 11));

// Función: número aleatorio entre min y max
function numeroAleatorio(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(numeroAleatorio(1, 100)); // Entre 1 y 100
```

### Métodos Logarítmicos y Exponenciales

```javascript
// ═══════════════════════════════════════════════════════════
// Logaritmos
// ═══════════════════════════════════════════════════════════
console.log(Math.log(Math.E)); // 1 (logaritmo natural)
console.log(Math.log10(100)); // 2 (logaritmo base 10)
console.log(Math.log2(8)); // 3 (logaritmo base 2)

// ═══════════════════════════════════════════════════════════
// Exponenciales
// ═══════════════════════════════════════════════════════════
console.log(Math.exp(1)); // 2.718... (e¹)
console.log(Math.exp(2)); // 7.389... (e²)
```

---

## 📅 Date Object

El objeto Date permite trabajar con fechas y horas.

### Crear Fechas

```javascript
// ═══════════════════════════════════════════════════════════
// 1. Fecha actual
// ═══════════════════════════════════════════════════════════
let ahora = new Date();
console.log(ahora); // Fecha y hora actuales

// ═══════════════════════════════════════════════════════════
// 2. Desde string
// ═══════════════════════════════════════════════════════════
let fecha1 = new Date('2025-10-19');
let fecha2 = new Date('October 19, 2025');
let fecha3 = new Date('2025-10-19T10:30:00');
console.log(fecha1, fecha2, fecha3);

// ═══════════════════════════════════════════════════════════
// 3. Desde componentes (año, mes, día, hora, min, seg, ms)
// ═══════════════════════════════════════════════════════════
// IMPORTANTE: Los meses van de 0 (enero) a 11 (diciembre)
let fecha4 = new Date(2025, 9, 19); // 19 de octubre de 2025
let fecha5 = new Date(2025, 9, 19, 14, 30, 0); // 14:30:00
console.log(fecha4, fecha5);

// ═══════════════════════════════════════════════════════════
// 4. Desde timestamp (milisegundos desde 1970-01-01)
// ═══════════════════════════════════════════════════════════
let fecha6 = new Date(1729346400000);
console.log(fecha6);
```

### Obtener Componentes de Fecha

```javascript
let fecha = new Date(2025, 9, 19, 14, 30, 45, 500);

// ═══════════════════════════════════════════════════════════
// Obtener componentes
// ═══════════════════════════════════════════════════════════
console.log(fecha.getFullYear()); // 2025 (año)
console.log(fecha.getMonth()); // 9 (octubre - recordar 0-11)
console.log(fecha.getDate()); // 19 (día del mes)
console.log(fecha.getDay()); // 6 (sábado - 0=domingo, 6=sábado)
console.log(fecha.getHours()); // 14 (hora)
console.log(fecha.getMinutes()); // 30 (minutos)
console.log(fecha.getSeconds()); // 45 (segundos)
console.log(fecha.getMilliseconds()); // 500 (milisegundos)

// ═══════════════════════════════════════════════════════════
// Timestamp
// ═══════════════════════════════════════════════════════════
console.log(fecha.getTime()); // Milisegundos desde 1970-01-01

// Alternativa más corta para ahora
console.log(Date.now()); // Timestamp actual
```

### Establecer Componentes de Fecha

```javascript
let fecha = new Date();

// ═══════════════════════════════════════════════════════════
// Modificar componentes
// ═══════════════════════════════════════════════════════════
fecha.setFullYear(2026);
fecha.setMonth(11); // Diciembre (0-11)
fecha.setDate(25); // Día 25
fecha.setHours(10);
fecha.setMinutes(30);
fecha.setSeconds(0);
fecha.setMilliseconds(0);

console.log(fecha); // 25 de diciembre de 2026, 10:30:00
```

### Formatear Fechas

```javascript
let fecha = new Date(2025, 9, 19, 14, 30);

// ═══════════════════════════════════════════════════════════
// Métodos de conversión a string
// ═══════════════════════════════════════════════════════════
console.log(fecha.toString());
// "Sat Oct 19 2025 14:30:00 GMT+0200 (hora de verano de Europa central)"

console.log(fecha.toDateString());
// "Sat Oct 19 2025"

console.log(fecha.toTimeString());
// "14:30:00 GMT+0200 (hora de verano de Europa central)"

console.log(fecha.toISOString());
// "2025-10-19T12:30:00.000Z" (formato ISO 8601)

console.log(fecha.toLocaleDateString());
// "19/10/2025" (depende del locale)

console.log(fecha.toLocaleTimeString());
// "14:30:00" (depende del locale)

console.log(fecha.toLocaleString());
// "19/10/2025, 14:30:00" (depende del locale)

// ═══════════════════════════════════════════════════════════
// Con opciones de formato
// ═══════════════════════════════════════════════════════════
let opciones = {
	weekday: 'long',
	year: 'numeric',
	month: 'long',
	day: 'numeric',
};
console.log(fecha.toLocaleDateString('es-ES', opciones));
// "sábado, 19 de octubre de 2025"
```

### Operaciones con Fechas

```javascript
// ═══════════════════════════════════════════════════════════
// Diferencia entre fechas
// ═══════════════════════════════════════════════════════════
let fecha1 = new Date(2025, 9, 19);
let fecha2 = new Date(2025, 11, 25);

let diferenciaMilisegundos = fecha2 - fecha1;
let diferenciaDias = diferenciaMilisegundos / (1000 * 60 * 60 * 24);
console.log(`Diferencia: ${diferenciaDias} días`); // 67 días

// ═══════════════════════════════════════════════════════════
// Sumar días a una fecha
// ═══════════════════════════════════════════════════════════
function sumarDias(fecha, dias) {
	let resultado = new Date(fecha);
	resultado.setDate(resultado.getDate() + dias);
	return resultado;
}

let hoy = new Date(2025, 9, 19);
let enUnaSemana = sumarDias(hoy, 7);
console.log(enUnaSemana); // 26 de octubre de 2025

// ═══════════════════════════════════════════════════════════
// Comparar fechas
// ═══════════════════════════════════════════════════════════
let fechaA = new Date(2025, 9, 19);
let fechaB = new Date(2025, 11, 25);

if (fechaA < fechaB) {
	console.log('fechaA es anterior a fechaB');
}

if (fechaA.getTime() === fechaB.getTime()) {
	console.log('Las fechas son iguales');
}
```

---

## 📦 JSON Object

JSON (JavaScript Object Notation) es un formato de intercambio de datos. El objeto JSON tiene dos métodos principales.

### JSON.stringify() - Convertir a JSON

```javascript
// ═══════════════════════════════════════════════════════════
// Convertir objeto a JSON string
// ═══════════════════════════════════════════════════════════
let persona = {
	nombre: 'Ana',
	edad: 25,
	ciudad: 'Madrid',
	activo: true,
};

let json = JSON.stringify(persona);
console.log(json);
// '{"nombre":"Ana","edad":25,"ciudad":"Madrid","activo":true}'

// ═══════════════════════════════════════════════════════════
// Con formateo (indentación)
// ═══════════════════════════════════════════════════════════
let jsonFormatted = JSON.stringify(persona, null, 2);
console.log(jsonFormatted);
/*
{
  "nombre": "Ana",
  "edad": 25,
  "ciudad": "Madrid",
  "activo": true
}
*/

// ═══════════════════════════════════════════════════════════
// Arrays
// ═══════════════════════════════════════════════════════════
let numeros = [1, 2, 3, 4, 5];
console.log(JSON.stringify(numeros)); // "[1,2,3,4,5]"

// ═══════════════════════════════════════════════════════════
// Objetos anidados
// ═══════════════════════════════════════════════════════════
let usuario = {
	nombre: 'Carlos',
	direccion: {
		calle: 'Gran Vía',
		numero: 123,
		ciudad: 'Madrid',
	},
	hobbies: ['programar', 'leer', 'viajar'],
};

console.log(JSON.stringify(usuario, null, 2));
```

### JSON.parse() - Convertir desde JSON

```javascript
// ═══════════════════════════════════════════════════════════
// Convertir JSON string a objeto
// ═══════════════════════════════════════════════════════════
let jsonString = '{"nombre":"Ana","edad":25,"ciudad":"Madrid"}';
let objeto = JSON.parse(jsonString);

console.log(objeto.nombre); // "Ana"
console.log(objeto.edad); // 25
console.log(objeto.ciudad); // "Madrid"

// ═══════════════════════════════════════════════════════════
// Arrays
// ═══════════════════════════════════════════════════════════
let jsonArray = '[1, 2, 3, 4, 5]';
let array = JSON.parse(jsonArray);
console.log(array); // [1, 2, 3, 4, 5]

// ═══════════════════════════════════════════════════════════
// Manejo de errores (JSON inválido)
// ═══════════════════════════════════════════════════════════
try {
	let invalido = JSON.parse('{ nombre: "Ana" }'); // Error: falta comillas
} catch (error) {
	console.log('JSON inválido:', error.message);
}
```

### Limitaciones de JSON

```javascript
// ═══════════════════════════════════════════════════════════
// Valores que NO se pueden serializar correctamente
// ═══════════════════════════════════════════════════════════
let objeto = {
	funcion: function () {
		return 'Hola';
	}, // Se omite
	undefined: undefined, // Se omite
	simbolo: Symbol('id'), // Se omite
	fecha: new Date(), // Se convierte a string
	numero: 123,
	texto: 'Hola',
};

console.log(JSON.stringify(objeto));
// '{"fecha":"2025-10-19T12:30:00.000Z","numero":123,"texto":"Hola"}'
// Nota: función, undefined y símbolo se omiten

// ═══════════════════════════════════════════════════════════
// Valores especiales
// ═══════════════════════════════════════════════════════════
console.log(JSON.stringify(null)); // "null"
console.log(JSON.stringify(true)); // "true"
console.log(JSON.stringify(NaN)); // "null" ⚠️
console.log(JSON.stringify(Infinity)); // "null" ⚠️
```

### Casos de Uso Comunes

```javascript
// ═══════════════════════════════════════════════════════════
// 1. Clonar objetos (deep copy)
// ═══════════════════════════════════════════════════════════
let original = {
	nombre: 'Ana',
	edad: 25,
	hobbies: ['leer', 'viajar'],
};
let copia = JSON.parse(JSON.stringify(original));

copia.nombre = 'Carlos';
copia.hobbies.push('programar');

console.log(original.nombre); // "Ana" (no afectado)
console.log(original.hobbies); // ["leer", "viajar"] (no afectado)

// ═══════════════════════════════════════════════════════════
// 2. Guardar en localStorage
// ═══════════════════════════════════════════════════════════
let usuario = { nombre: 'Ana', edad: 25 };

// Guardar
localStorage.setItem('usuario', JSON.stringify(usuario));

// Recuperar
let usuarioRecuperado = JSON.parse(localStorage.getItem('usuario'));
console.log(usuarioRecuperado.nombre); // "Ana"

// ═══════════════════════════════════════════════════════════
// 3. Enviar datos a una API
// ═══════════════════════════════════════════════════════════
let datos = {
	nombre: 'Ana',
	edad: 25,
	email: 'ana@mail.com',
};

// Simular envío a API
let payload = JSON.stringify(datos);
console.log('Enviando:', payload);
```

---

## 📋 Mejores Prácticas

### ✅ DO (Hacer)

```javascript
// 1. Usar métodos modernos de String
let texto = '  Hola Mundo  ';
console.log(texto.trim().toLowerCase()); // "hola mundo"

// 2. Usar Number.isNaN() en lugar de isNaN()
console.log(Number.isNaN(NaN)); // true (correcto)
console.log(Number.isNaN('Hola')); // false (no convierte)

// 3. Usar Math.random() correctamente para rangos
function aleatorio(min, max) {
	return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 4. Formatear fechas con toLocaleDateString()
let fecha = new Date();
console.log(fecha.toLocaleDateString('es-ES'));

// 5. Validar JSON antes de parsear
try {
	let obj = JSON.parse(jsonString);
} catch (error) {
	console.log('JSON inválido');
}
```

### ❌ DON'T (No Hacer)

```javascript
// 1. No usar substr() (deprecated)
let texto = 'Hola';
console.log(texto.substr(0, 2)); // ❌ Usar slice() en su lugar

// 2. No confiar en toFixed() para cálculos
let num = 1.005;
console.log(num.toFixed(2)); // "1.00" ⚠️ (puede dar resultados inesperados)

// 3. No modificar Date.prototype
Date.prototype.miMetodo = function () {}; // ❌ Evitar

// 4. No asumir que JSON.parse() siempre funciona
let obj = JSON.parse(input); // ❌ Puede lanzar error

// 5. No usar new Number(), new String(), new Boolean()
let num = new Number(5); // ❌ Usar literal: let num = 5;
```

---

## 🎓 Resumen

### Conceptos Clave

1. **String**: 20+ métodos para manipular texto
2. **Number**: Propiedades y métodos para números
3. **Math**: Funciones matemáticas (redondeo, potencia, trigonometría, aleatorio)
4. **Date**: Trabajo con fechas y horas
5. **JSON**: Serialización y deserialización de datos

### Métodos Más Usados

**String**: `slice()`, `toLowerCase()`, `toUpperCase()`, `trim()`, `split()`, `replace()`, `includes()`

**Number**: `toFixed()`, `isNaN()`, `isInteger()`, `parseFloat()`, `parseInt()`

**Math**: `round()`, `floor()`, `ceil()`, `random()`, `min()`, `max()`, `pow()`, `sqrt()`

**Date**: `getFullYear()`, `getMonth()`, `getDate()`, `getTime()`, `toISOString()`, `toLocaleDateString()`

**JSON**: `stringify()`, `parse()`

---

## 🔗 Recursos Adicionales

- [MDN - String](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/String)
- [MDN - Number](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [MDN - Math](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Math)
- [MDN - Date](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Date)
- [MDN - JSON](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/JSON)

---

**¡Dominar los Built-in Objects es esencial para escribir código JavaScript eficiente!** 🚀
