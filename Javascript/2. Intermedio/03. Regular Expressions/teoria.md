# 🔍 Regular Expressions en JavaScript

## 📑 Índice

1. [Introducción a RegExp](#1-introducción-a-regexp)
2. [Sintaxis y Creación](#2-sintaxis-y-creación)
3. [Metacaracteres Básicos](#3-metacaracteres-básicos)
4. [Clases de Caracteres](#4-clases-de-caracteres)
5. [Cuantificadores](#5-cuantificadores)
6. [Anclas y Límites](#6-anclas-y-límites)
7. [Grupos y Capturas](#7-grupos-y-capturas)
8. [Lookahead y Lookbehind](#8-lookahead-y-lookbehind)
9. [Flags (Modificadores)](#9-flags-modificadores)
10. [Métodos de String con RegExp](#10-métodos-de-string-con-regexp)
11. [Métodos de RegExp](#11-métodos-de-regexp)
12. [Casos de Uso Reales](#12-casos-de-uso-reales)
13. [Mejores Prácticas](#13-mejores-prácticas)

---

## 1. Introducción a RegExp

Las **Regular Expressions** (expresiones regulares o regex) son patrones utilizados para buscar, extraer y manipular texto.

### ¿Para qué sirven?

- ✅ Validar formatos (email, teléfono, URL, etc.)
- ✅ Buscar patrones en texto
- ✅ Extraer información específica
- ✅ Reemplazar texto con patrones complejos
- ✅ Dividir strings por patrones

### Ejemplo simple

```javascript
// Buscar si un texto contiene números
const texto = 'Tengo 25 años';
const tieneNumeros = /\d/.test(texto);
console.log(tieneNumeros); // true

// Validar email simple
const email = 'usuario@example.com';
const esEmailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
console.log(esEmailValido); // true
```

---

## 2. Sintaxis y Creación

### 2.1 Literal de RegExp

```javascript
// Sintaxis: /patron/flags
const regex1 = /hello/;
const regex2 = /\d+/g;
const regex3 = /[a-z]/i;

// Buscar en string
console.log(regex1.test('hello world')); // true
console.log(regex1.test('Hello world')); // false (case-sensitive)
```

### 2.2 Constructor RegExp

```javascript
// Sintaxis: new RegExp(patron, flags)
const patron = 'hello';
const regex = new RegExp(patron, 'i'); // i = case-insensitive

console.log(regex.test('Hello World')); // true

// Útil para patrones dinámicos
const palabra = 'JavaScript';
const regexDinamico = new RegExp(`\\b${palabra}\\b`, 'gi');
console.log(regexDinamico.test('I love JavaScript!')); // true

// ⚠️ IMPORTANTE: Escapar backslashes en constructor
const literal = /\d+/;
const constructor = new RegExp('\\d+'); // Doble backslash
```

### 2.3 Escapar Caracteres Especiales

Caracteres que necesitan escape: `. * + ? ^ $ { } ( ) | [ ] \ /`

```javascript
// Buscar un punto literal
const conPunto = /\./; // Escape del punto
console.log(conPunto.test('archivo.txt')); // true

// Buscar paréntesis literales
const conParentesis = /\(nombre\)/;
console.log(conParentesis.test('(nombre)')); // true

// Función helper para escapar
function escaparRegex(string) {
	return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const textoUsuario = '¿Cuánto es 2+2?';
const escaped = escaparRegex(textoUsuario);
const regex = new RegExp(escaped);
console.log(regex.test('¿Cuánto es 2+2?')); // true
```

---

## 3. Metacaracteres Básicos

### 3.1 Punto (.)

Coincide con **cualquier carácter** excepto salto de línea.

```javascript
const regex = /c.t/;

console.log(regex.test('cat')); // true
console.log(regex.test('cot')); // true
console.log(regex.test('c9t')); // true
console.log(regex.test('ct')); // false (falta un carácter)

// Con flag 's' (dotAll), el punto incluye saltos de línea
const regexDotAll = /a.b/s;
console.log(regexDotAll.test('a\nb')); // true
```

### 3.2 Asterisco (\*)

Coincide con **0 o más** repeticiones del elemento anterior.

```javascript
const regex = /go*gle/;

console.log(regex.test('ggle')); // true (0 'o')
console.log(regex.test('gogle')); // true (1 'o')
console.log(regex.test('google')); // true (2 'o')
console.log(regex.test('gooogle')); // true (3 'o')
```

### 3.3 Más (+)

Coincide con **1 o más** repeticiones del elemento anterior.

```javascript
const regex = /go+gle/;

console.log(regex.test('ggle')); // false (0 'o')
console.log(regex.test('gogle')); // true (1 'o')
console.log(regex.test('google')); // true (2 'o')
console.log(regex.test('gooogle')); // true (3 'o')
```

### 3.4 Interrogación (?)

Coincide con **0 o 1** repetición del elemento anterior (opcional).

```javascript
const regex = /colou?r/;

console.log(regex.test('color')); // true (0 'u')
console.log(regex.test('colour')); // true (1 'u')
console.log(regex.test('colouur')); // false (2 'u')

// Hacer opcional una palabra completa
const regex2 = /https?:\/\//;
console.log(regex2.test('http://')); // true
console.log(regex2.test('https://')); // true
```

### 3.5 Barra vertical (|)

Operador OR (alternancia).

```javascript
const regex = /cat|dog/;

console.log(regex.test('I have a cat')); // true
console.log(regex.test('I have a dog')); // true
console.log(regex.test('I have a bird')); // false

// Múltiples opciones
const extension = /\.(jpg|png|gif|svg)$/;
console.log(extension.test('imagen.png')); // true
console.log(extension.test('imagen.pdf')); // false
```

---

## 4. Clases de Caracteres

### 4.1 Clases Personalizadas [ ]

```javascript
// Cualquier vocal
const vocales = /[aeiou]/;
console.log(vocales.test('hello')); // true
console.log(vocales.test('xyz')); // false

// Rangos
const letra = /[a-z]/; // Minúsculas
const mayuscula = /[A-Z]/; // Mayúsculas
const digito = /[0-9]/; // Dígitos
const alfanumerico = /[a-zA-Z0-9]/; // Letras y números

// Múltiples rangos
const hexadecimal = /[0-9a-fA-F]/;
console.log(hexadecimal.test('F')); // true
console.log(hexadecimal.test('G')); // false
```

### 4.2 Negación [^]

```javascript
// Todo excepto vocales
const noVocales = /[^aeiou]/;
console.log(noVocales.test('a')); // false
console.log(noVocales.test('b')); // true

// Todo excepto dígitos
const noDigitos = /[^0-9]/;
console.log(noDigitos.test('5')); // false
console.log(noDigitos.test('a')); // true
```

### 4.3 Clases Predefinidas

| Clase | Equivalente      | Descripción               |
| ----- | ---------------- | ------------------------- |
| `\d`  | `[0-9]`          | Dígito                    |
| `\D`  | `[^0-9]`         | No dígito                 |
| `\w`  | `[a-zA-Z0-9_]`   | Alfanumérico + guión bajo |
| `\W`  | `[^a-zA-Z0-9_]`  | No alfanumérico           |
| `\s`  | `[ \t\n\r\f\v]`  | Espacio en blanco         |
| `\S`  | `[^ \t\n\r\f\v]` | No espacio en blanco      |

```javascript
// \d - Dígitos
const telefono = /\d{3}-\d{3}-\d{4}/;
console.log(telefono.test('555-123-4567')); // true

// \w - Alfanuméricos
const usuario = /^\w+$/;
console.log(usuario.test('user_123')); // true
console.log(usuario.test('user@123')); // false (@ no es \w)

// \s - Espacios
const palabras = /\w+\s+\w+/;
console.log(palabras.test('hello world')); // true

// Combinaciones
const codigo = /\d{2}-\w{3}/;
console.log(codigo.test('42-ABC')); // true
```

### 4.4 Unicode y Propiedades

```javascript
// Coincidir con emoji
const emoji = /\p{Emoji}/u;
console.log(emoji.test('Hello 😊')); // true

// Coincidir con letras de cualquier idioma
const letra = /\p{Letter}/u;
console.log(letra.test('α')); // true (griego)
console.log(letra.test('文')); // true (chino)

// Categorías Unicode
const puntuacion = /\p{Punctuation}/u;
console.log(puntuacion.test('!')); // true

// Script específico
const cirilico = /\p{Script=Cyrillic}/u;
console.log(cirilico.test('Привет')); // true
```

---

## 5. Cuantificadores

### 5.1 Cuantificadores Básicos

```javascript
// {n} - Exactamente n veces
const exacto = /\d{3}/;
console.log(exacto.test('12')); // false
console.log(exacto.test('123')); // true
console.log(exacto.test('1234')); // true (contiene 3 dígitos)

// {n,} - n o más veces
const minimo = /\d{3,}/;
console.log(minimo.test('12')); // false
console.log(minimo.test('123')); // true
console.log(minimo.test('12345')); // true

// {n,m} - Entre n y m veces
const rango = /\d{3,5}/;
console.log(rango.test('12')); // false
console.log(rango.test('123')); // true
console.log(rango.test('1234')); // true
console.log(rango.test('12345')); // true
console.log(rango.test('123456')); // true (contiene 3-5 dígitos)
```

### 5.2 Cuantificadores Comunes

| Símbolo | Equivalente | Significado      |
| ------- | ----------- | ---------------- |
| `*`     | `{0,}`      | 0 o más          |
| `+`     | `{1,}`      | 1 o más          |
| `?`     | `{0,1}`     | 0 o 1 (opcional) |

```javascript
// Validar número decimal opcional
const numero = /\d+\.?\d*/;
console.log(numero.test('42')); // true
console.log(numero.test('42.5')); // true
console.log(numero.test('42.')); // true
console.log(numero.test('.5')); // false (falta dígito inicial)
```

### 5.3 Greedy vs Lazy

Por defecto, los cuantificadores son **greedy** (codiciosos): coinciden con el máximo posible.

```javascript
// Greedy (por defecto)
const texto = '<div>Hello</div><div>World</div>';
const greedy = /<div>.*<\/div>/;
const match = texto.match(greedy);
console.log(match[0]);
// "<div>Hello</div><div>World</div>" (toma TODO)

// Lazy (no codicioso): agregar ? después del cuantificador
const lazy = /<div>.*?<\/div>/;
const match2 = texto.match(lazy);
console.log(match2[0]);
// "<div>Hello</div>" (toma el mínimo)

// Ejemplos de lazy
const textoHTML = 'A <b>bold</b> and <i>italic</i> text';
console.log(textoHTML.match(/<.*>/g)); // ["<b>bold</b> and <i>italic</i>"]
console.log(textoHTML.match(/<.*?>/g)); // ["<b>", "</b>", "<i>", "</i>"]
```

---

## 6. Anclas y Límites

### 6.1 Inicio y Fin de String

```javascript
// ^ - Inicio de string
const empiezaCon = /^Hello/;
console.log(empiezaCon.test('Hello World')); // true
console.log(empiezaCon.test('Say Hello')); // false

// $ - Fin de string
const terminaCon = /World$/;
console.log(terminaCon.test('Hello World')); // true
console.log(terminaCon.test('World is big')); // false

// Ambos (string exacto)
const exacto = /^Hello$/;
console.log(exacto.test('Hello')); // true
console.log(exacto.test('Hello World')); // false

// Validar email (simplificado)
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
console.log(email.test('user@example.com')); // true
console.log(email.test('not an email')); // false
```

### 6.2 Límite de Palabra (\b)

```javascript
// \b - Límite de palabra
const palabra = /\bcat\b/;
console.log(palabra.test('cat')); // true
console.log(palabra.test('the cat')); // true
console.log(palabra.test('category')); // false (cat no es palabra completa)
console.log(palabra.test('tomcat')); // false

// Buscar palabra completa
function buscarPalabra(palabra, texto) {
	const regex = new RegExp(`\\b${palabra}\\b`, 'gi');
	return regex.test(texto);
}

console.log(buscarPalabra('is', 'This is a test')); // true
console.log(buscarPalabra('is', 'This island')); // false

// \B - No límite de palabra
const noLimite = /\Bcat\B/;
console.log(noLimite.test('cat')); // false
console.log(noLimite.test('category')); // true ('cat' está en medio)
```

### 6.3 Anclas Multiline

Con el flag `m`, `^` y `$` funcionan en cada línea.

```javascript
const texto = `Primera línea
Segunda línea
Tercera línea`;

// Sin flag m
const sinM = /^Segunda/;
console.log(sinM.test(texto)); // false

// Con flag m
const conM = /^Segunda/m;
console.log(conM.test(texto)); // true

// Buscar todas las líneas que empiezan con letra mayúscula
const lineas = texto.match(/^[A-Z].*/gm);
console.log(lineas);
// ["Primera línea", "Segunda línea", "Tercera línea"]
```

---

## 7. Grupos y Capturas

### 7.1 Grupos de Captura ( )

```javascript
// Capturar partes del match
const fecha = /(\d{2})-(\d{2})-(\d{4})/;
const match = '25-12-2023'.match(fecha);

console.log(match[0]); // "25-12-2023" (match completo)
console.log(match[1]); // "25" (primer grupo)
console.log(match[2]); // "12" (segundo grupo)
console.log(match[3]); // "2023" (tercer grupo)

// Desestructurar
const [, dia, mes, año] = '25-12-2023'.match(fecha);
console.log(`Día: ${dia}, Mes: ${mes}, Año: ${año}`);

// Usar en reemplazo
const texto = 'John Doe';
const nuevoTexto = texto.replace(/(\w+) (\w+)/, '$2, $1');
console.log(nuevoTexto); // "Doe, John"
```

### 7.2 Grupos Nombrados (?<name>)

```javascript
// Sintaxis: (?<nombre>patron)
const fecha = /(?<dia>\d{2})-(?<mes>\d{2})-(?<año>\d{4})/;
const match = '25-12-2023'.match(fecha);

console.log(match.groups.dia); // "25"
console.log(match.groups.mes); // "12"
console.log(match.groups.año); // "2023"

// Desestructurar grupos nombrados
const {
	groups: { dia, mes, año },
} = '25-12-2023'.match(fecha);
console.log(`${dia}/${mes}/${año}`); // "25/12/2023"

// Usar en reemplazo
const nombre = 'John Doe';
const invertido = nombre.replace(
	/(?<nombre>\w+) (?<apellido>\w+)/,
	'$<apellido>, $<nombre>',
);
console.log(invertido); // "Doe, John"
```

### 7.3 Grupos No Capturadores (?:)

No crean una referencia numerada (más eficientes).

```javascript
// Grupo capturador (crea $1)
const conCaptura = /(http|https):\/\/(\w+)/;
const match1 = 'https://google'.match(conCaptura);
console.log(match1[1]); // "https"
console.log(match1[2]); // "google"

// Grupo no capturador (NO crea referencia)
const sinCaptura = /(?:http|https):\/\/(\w+)/;
const match2 = 'https://google'.match(sinCaptura);
console.log(match2[1]); // "google" (solo hay un grupo capturador)

// Útil cuando solo necesitas agrupar
const url = /(?:http|https):\/\/[\w.]+/;
console.log(url.test('https://example.com')); // true
```

### 7.4 Backreferences

Referenciar un grupo previamente capturado.

```javascript
// Buscar palabra duplicada
const duplicada = /\b(\w+)\s+\1\b/;
console.log(duplicada.test('hello hello')); // true
console.log(duplicada.test('hello world')); // false

// Buscar tags HTML coincidentes
const htmlTag = /<(\w+)>.*?<\/\1>/;
console.log(htmlTag.test('<div>content</div>')); // true
console.log(htmlTag.test('<div>content</span>')); // false

// Buscar comillas coincidentes
const comillas = /(['"]).*?\1/;
console.log(comillas.test("'hello'")); // true
console.log(comillas.test('"hello"')); // true
console.log(comillas.test('\'hello"')); // false
```

---

## 8. Lookahead y Lookbehind

### 8.1 Positive Lookahead (?=)

Verifica que algo le siga, pero no lo captura.

```javascript
// Buscar números seguidos de "px"
const numero = /\d+(?=px)/;
console.log('width: 100px'.match(numero)); // ["100"]
console.log('height: 50'.match(numero)); // null

// Password con requisitos
// Al menos 8 caracteres, 1 mayúscula, 1 minúscula, 1 número
const password = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
console.log(password.test('Password1')); // true
console.log(password.test('password')); // false (falta mayúscula)
console.log(password.test('PASSWORD1')); // false (falta minúscula)

// Extraer precio sin símbolo
const precio = /\d+(?=\$)/;
console.log('Price: 100$'.match(precio)); // ["100"]
```

### 8.2 Negative Lookahead (?!)

Verifica que algo NO le siga.

```javascript
// Números que NO están seguidos de "px"
const numero = /\d+(?!px)/;
console.log('100px'.match(numero)); // null
console.log('100em'.match(numero)); // ["100"]

// Palabras que no terminan en "ing"
const palabra = /\b\w+\b(?!ing)/;
console.log('running'.match(palabra)); // null
console.log('run'.match(palabra)); // ["run"]
```

### 8.3 Positive Lookbehind (?<=)

Verifica que algo le preceda.

```javascript
// Números precedidos por "$"
const numero = /(?<=\$)\d+/;
console.log('Price: $100'.match(numero)); // ["100"]
console.log('Price: 100'.match(numero)); // null

// Extraer valor después de clave
const valor = /(?<=name=)\w+/;
console.log('name=John&age=30'.match(valor)); // ["John"]
```

### 8.4 Negative Lookbehind (?<!)

Verifica que algo NO le preceda.

```javascript
// Números NO precedidos por "$"
const numero = /(?<!\$)\d+/;
console.log('Price: $100'.match(numero)); // ["00"] (los últimos dos)
console.log('Price: 100'.match(numero)); // ["100"]

// Palabras que no empiezan con mayúscula
const palabra = /(?<![A-Z])\b\w+/;
```

### 8.5 Ejemplo Complejo: Validación de Password

```javascript
// Password debe tener:
// - Al menos 8 caracteres
// - Al menos 1 mayúscula
// - Al menos 1 minúscula
// - Al menos 1 dígito
// - Al menos 1 carácter especial
const passwordSeguro =
	/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

console.log(passwordSeguro.test('Pass123!')); // true
console.log(passwordSeguro.test('password')); // false (falta mayúscula, dígito, especial)
console.log(passwordSeguro.test('PASS123!')); // false (falta minúscula)
console.log(passwordSeguro.test('Pass!')); // false (muy corto)
```

---

## 9. Flags (Modificadores)

### 9.1 Lista de Flags

| Flag | Nombre     | Descripción                    |
| ---- | ---------- | ------------------------------ |
| `g`  | global     | Buscar todas las coincidencias |
| `i`  | ignoreCase | Ignorar mayúsculas/minúsculas  |
| `m`  | multiline  | ^ y $ trabajan en cada línea   |
| `s`  | dotAll     | . incluye saltos de línea      |
| `u`  | unicode    | Soporte completo Unicode       |
| `y`  | sticky     | Buscar desde lastIndex exacto  |
| `d`  | indices    | Incluir índices de grupos      |

### 9.2 Flag 'g' (Global)

```javascript
// Sin flag g - solo primera coincidencia
const texto = 'cat dog cat bird';
const sinG = /cat/;
console.log(texto.match(sinG)); // ["cat"] (solo primera)

// Con flag g - todas las coincidencias
const conG = /cat/g;
console.log(texto.match(conG)); // ["cat", "cat"]

// En replace
console.log(texto.replace(/cat/, 'CAT')); // "CAT dog cat bird"
console.log(texto.replace(/cat/g, 'CAT')); // "CAT dog CAT bird"
```

### 9.3 Flag 'i' (Ignore Case)

```javascript
const regex = /hello/i;
console.log(regex.test('Hello')); // true
console.log(regex.test('HELLO')); // true
console.log(regex.test('hello')); // true

// En búsqueda
const texto = 'JavaScript is AWESOME';
console.log(texto.match(/javascript/i)); // ["JavaScript"]
```

### 9.4 Flag 'm' (Multiline)

```javascript
const texto = `Primera línea
Segunda línea
Tercera línea`;

// Sin m - solo inicio del string completo
console.log(texto.match(/^Segunda/)); // null

// Con m - inicio de cada línea
console.log(texto.match(/^Segunda/m)); // ["Segunda"]

// Obtener todas las líneas
const lineas = texto.match(/^.+$/gm);
console.log(lineas); // ["Primera línea", "Segunda línea", "Tercera línea"]
```

### 9.5 Flag 's' (dotAll)

```javascript
// Sin s - . no incluye \n
const texto = 'Hello\nWorld';
console.log(texto.match(/Hello.World/)); // null

// Con s - . incluye todo
console.log(texto.match(/Hello.World/s)); // ["Hello\nWorld"]
```

### 9.6 Flag 'u' (Unicode)

```javascript
// Soporte completo Unicode
const emoji = /\p{Emoji}/u;
console.log(emoji.test('😊')); // true

// Sin u, algunos caracteres no funcionan bien
const texto = '𝐇𝐞𝐥𝐥𝐨'; // Unicode math bold
console.log(texto.length); // 10 (sin u, cuenta mal)
console.log([...texto].length); // 5 (correcto)

const regex = /./u;
console.log(texto.match(regex)); // Funciona correctamente con u
```

### 9.7 Flag 'y' (Sticky)

Busca desde lastIndex, sin avanzar automáticamente.

```javascript
const texto = 'cat dog cat bird';
const regex = /cat/y;

// Primera búsqueda (desde índice 0)
console.log(regex.exec(texto)); // ["cat"]
console.log(regex.lastIndex); // 3

// Segunda búsqueda (desde índice 3)
console.log(regex.exec(texto)); // null (no hay "cat" en índice 3)
console.log(regex.lastIndex); // 0 (se resetea)

// Buscar secuencia específica
const secuencia = /\d+/y;
const numeros = '123 456 789';
secuencia.lastIndex = 0;
console.log(secuencia.exec(numeros)); // ["123"]
secuencia.lastIndex = 4;
console.log(secuencia.exec(numeros)); // ["456"]
```

### 9.8 Flag 'd' (indices)

Incluye índices de inicio y fin de grupos.

```javascript
const regex = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/d;
const match = '2023-12-25'.match(regex);

console.log(match.indices);
// [[0, 10], [0, 4], [5, 7], [8, 10]]

console.log(match.indices.groups);
// { year: [0, 4], month: [5, 7], day: [8, 10] }
```

---

## 10. Métodos de String con RegExp

### 10.1 String.prototype.match()

```javascript
// Sin flag g - retorna match completo + grupos
const texto = 'My phone: 555-123-4567';
const regex = /(\d{3})-(\d{3})-(\d{4})/;
const match = texto.match(regex);

console.log(match[0]); // "555-123-4567" (match completo)
console.log(match[1]); // "555" (grupo 1)
console.log(match[2]); // "123" (grupo 2)
console.log(match[3]); // "4567" (grupo 3)
console.log(match.index); // 10 (índice donde empieza)
console.log(match.input); // texto completo

// Con flag g - retorna array de todos los matches
const texto2 = 'cat dog cat bird cat';
const matches = texto2.match(/cat/g);
console.log(matches); // ["cat", "cat", "cat"]
```

### 10.2 String.prototype.matchAll()

Retorna un iterador con todos los matches y sus grupos.

```javascript
const texto = '2023-12-25 and 2024-01-15';
const regex = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/g;

// Forma 1: for...of
for (const match of texto.matchAll(regex)) {
	console.log(`Fecha: ${match[0]}`);
	console.log(`Año: ${match.groups.year}`);
	console.log(`Mes: ${match.groups.month}`);
	console.log(`Día: ${match.groups.day}`);
}

// Forma 2: Array.from
const matches = Array.from(texto.matchAll(regex));
console.log(matches.length); // 2

// Forma 3: spread
const [...allMatches] = texto.matchAll(regex);
```

### 10.3 String.prototype.replace()

```javascript
// Reemplazo simple
const texto = 'Hello World';
console.log(texto.replace('World', 'JavaScript')); // "Hello JavaScript"

// Con regex y flag g
const texto2 = 'cat dog cat bird';
console.log(texto2.replace(/cat/g, 'CAT')); // "CAT dog CAT bird"

// Con función de reemplazo
const texto3 = 'I have 2 apples and 5 oranges';
const conDoble = texto3.replace(/\d+/g, (match) => match * 2);
console.log(conDoble); // "I have 4 apples and 10 oranges"

// Usando grupos
const nombre = 'John Doe';
const invertido = nombre.replace(/(\w+) (\w+)/, '$2, $1');
console.log(invertido); // "Doe, John"

// Función con todos los argumentos
const resultado = 'abc123def456'.replace(
	/(\w+)(\d+)/g,
	(match, p1, p2, offset, string) => {
		console.log(`Match: ${match}, Letras: ${p1}, Números: ${p2}`);
		return `${p1.toUpperCase()}-${p2}`;
	},
);
console.log(resultado); // "ABC-123DEF-456"
```

### 10.4 String.prototype.replaceAll()

```javascript
// replace() sin flag g - solo primera
const texto = 'cat dog cat bird';
console.log(texto.replace('cat', 'CAT')); // "CAT dog cat bird"

// replaceAll() - todas sin necesidad de flag g
console.log(texto.replaceAll('cat', 'CAT')); // "CAT dog CAT bird"

// Con regex (requiere flag g)
console.log(texto.replaceAll(/cat/g, 'CAT')); // "CAT dog CAT bird"

// ⚠️ Sin flag g lanza error
// texto.replaceAll(/cat/, "CAT"); // TypeError
```

### 10.5 String.prototype.search()

Retorna el índice de la primera coincidencia.

```javascript
const texto = 'The cat is on the mat';

console.log(texto.search(/cat/)); // 4
console.log(texto.search(/dog/)); // -1 (no encontrado)

// Ignora flag g
console.log(texto.search(/the/gi)); // 0 (primera coincidencia)

// Útil para verificar existencia
if (texto.search(/cat/) !== -1) {
	console.log("Contiene 'cat'");
}
```

### 10.6 String.prototype.split()

```javascript
// Split simple
const texto = 'apple,banana,orange';
console.log(texto.split(',')); // ["apple", "banana", "orange"]

// Split con regex
const texto2 = 'apple, banana,  orange';
console.log(texto2.split(/,\s*/)); // ["apple", "banana", "orange"]

// Split por múltiples delimitadores
const texto3 = 'one,two;three:four';
console.log(texto3.split(/[,;:]/)); // ["one", "two", "three", "four"]

// Límite de splits
console.log(texto.split(',', 2)); // ["apple", "banana"]

// Capturar delimitadores
const texto4 = 'Hello World! How are you?';
console.log(texto4.split(/(\s+)/));
// ["Hello", " ", "World!", " ", "How", " ", "are", " ", "you?"]
```

---

## 11. Métodos de RegExp

### 11.1 RegExp.prototype.test()

Retorna boolean (true si hay coincidencia).

```javascript
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

console.log(email.test('user@example.com')); // true
console.log(email.test('not-an-email')); // false

// Uso común en validaciones
function validarEmail(email) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Con flag g, test() avanza lastIndex
const regex = /cat/g;
const texto = 'cat dog cat';
console.log(regex.test(texto)); // true (lastIndex = 3)
console.log(regex.test(texto)); // true (lastIndex = 11)
console.log(regex.test(texto)); // false (lastIndex = 0)
```

### 11.2 RegExp.prototype.exec()

Retorna array con detalles del match (como match() sin flag g).

```javascript
const regex = /(\d{2})-(\d{2})-(\d{4})/;
const texto = 'Date: 25-12-2023';
const match = regex.exec(texto);

console.log(match[0]); // "25-12-2023"
console.log(match[1]); // "25"
console.log(match[2]); // "12"
console.log(match[3]); // "2023"
console.log(match.index); // 6
console.log(match.input); // "Date: 25-12-2023"

// Con flag g, exec() itera sobre coincidencias
const texto2 = 'cat dog cat bird';
const regex2 = /cat/g;

let resultado;
while ((resultado = regex2.exec(texto2)) !== null) {
	console.log(
		`Encontrado '${resultado[0]}' en índice ${resultado.index}`,
	);
}
// Encontrado 'cat' en índice 0
// Encontrado 'cat' en índice 8
```

### 11.3 Propiedades de RegExp

```javascript
const regex = /hello/gi;

console.log(regex.source); // "hello"
console.log(regex.flags); // "gi"
console.log(regex.global); // true
console.log(regex.ignoreCase); // true
console.log(regex.multiline); // false
console.log(regex.sticky); // false
console.log(regex.unicode); // false
console.log(regex.dotAll); // false

// lastIndex (solo relevante con flag g)
const regex2 = /cat/g;
const texto = 'cat dog cat';
console.log(regex2.lastIndex); // 0
regex2.exec(texto);
console.log(regex2.lastIndex); // 3
regex2.exec(texto);
console.log(regex2.lastIndex); // 11
```

---

## 12. Casos de Uso Reales

### 12.1 Validación de Email

```javascript
// Básica
const emailBasico = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Más estricta (RFC 5322 simplificada)
const emailEstricto =
	/^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

function validarEmail(email) {
	return emailEstricto.test(email);
}

console.log(validarEmail('user@example.com')); // true
console.log(validarEmail('user.name+tag@example.co.uk')); // true
console.log(validarEmail('invalid@')); // false
```

### 12.2 Validación de Teléfono

```javascript
// Formato: (555) 123-4567 o 555-123-4567
const telefono = /^\(?(\d{3})\)?[-.\s]?(\d{3})[-.\s]?(\d{4})$/;

function validarTelefono(tel) {
	return telefono.test(tel);
}

console.log(validarTelefono('(555) 123-4567')); // true
console.log(validarTelefono('555-123-4567')); // true
console.log(validarTelefono('555.123.4567')); // true
console.log(validarTelefono('5551234567')); // true
console.log(validarTelefono('123-45-67')); // false
```

### 12.3 Validación de URL

```javascript
const url =
	/^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;

function validarURL(url) {
	return url.test(url);
}

console.log(validarURL('https://www.example.com')); // true
console.log(validarURL('http://example.com/path?query=value')); // true
console.log(validarURL('not-a-url')); // false
```

### 12.4 Validación de Tarjeta de Crédito

```javascript
// Formatos comunes: 1234-5678-9012-3456 o 1234567890123456
const tarjeta = /^(\d{4}[-\s]?){3}\d{4}$/;

function validarTarjeta(numero) {
	// Remover espacios y guiones
	const limpio = numero.replace(/[-\s]/g, '');

	// Validar formato
	if (!/^\d{16}$/.test(limpio)) return false;

	// Algoritmo de Luhn (validación de checksum)
	let suma = 0;
	let doble = false;

	for (let i = limpio.length - 1; i >= 0; i--) {
		let digito = parseInt(limpio[i]);

		if (doble) {
			digito *= 2;
			if (digito > 9) digito -= 9;
		}

		suma += digito;
		doble = !doble;
	}

	return suma % 10 === 0;
}

console.log(validarTarjeta('4532-1488-0343-6467')); // true (Visa válida)
console.log(validarTarjeta('1234-5678-9012-3456')); // false (checksum inválido)
```

### 12.5 Extracción de Hashtags

```javascript
const texto = 'I love #JavaScript and #WebDev! #coding is fun #JS';
const hashtags = texto.match(/#\w+/g);

console.log(hashtags);
// ["#JavaScript", "#WebDev", "#coding", "#JS"]

// Más robusto (solo letras/números, no símbolos)
const hashtagsLimpios = texto.match(/#[a-zA-Z0-9]+/g);
```

### 12.6 Extracción de Menciones (@)

```javascript
const tweet = 'Hey @john_doe and @jane_smith, check this out! @admin';
const menciones = tweet.match(/@\w+/g);

console.log(menciones);
// ["@john_doe", "@jane_smith", "@admin"]
```

### 12.7 Sanitización de HTML

```javascript
function stripHTML(html) {
	return html.replace(/<[^>]*>/g, '');
}

const texto = '<p>Hello <b>World</b>!</p>';
console.log(stripHTML(texto)); // "Hello World!"

// Más robusto (maneja HTML mal formado)
function limpiarHTML(html) {
	return html
		.replace(
			/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
			'',
		)
		.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
		.replace(/<[^>]+>/g, '');
}
```

### 12.8 Formateo de Números

```javascript
// Agregar separadores de miles
function formatearNumero(num) {
	return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

console.log(formatearNumero(1234567)); // "1,234,567"
console.log(formatearNumero(1234)); // "1,234"

// Con decimales
function formatearConDecimales(num) {
	const [entero, decimal] = num.toString().split('.');
	const enteroFormateado = entero.replace(
		/\B(?=(\d{3})+(?!\d))/g,
		',',
	);
	return decimal
		? `${enteroFormateado}.${decimal}`
		: enteroFormateado;
}

console.log(formatearConDecimales(1234567.89)); // "1,234,567.89"
```

### 12.9 Validación de Fecha

```javascript
// Formato: DD/MM/YYYY o DD-MM-YYYY
const fecha =
	/^(0[1-9]|[12][0-9]|3[01])[/-](0[1-9]|1[0-2])[/-]\d{4}$/;

function validarFecha(fecha) {
	if (!fecha.test(fecha)) return false;

	const [, dia, mes, año] = fecha.match(
		/^(\d{2})[/-](\d{2})[/-](\d{4})$/,
	);
	const date = new Date(año, mes - 1, dia);

	return (
		date.getDate() == dia &&
		date.getMonth() == mes - 1 &&
		date.getFullYear() == año
	);
}

console.log(validarFecha('25/12/2023')); // true
console.log(validarFecha('31/02/2023')); // false (febrero no tiene 31 días)
```

### 12.10 Parseo de Markdown

```javascript
function parsearMarkdown(texto) {
	return (
		texto
			// Headers
			.replace(/^### (.+)$/gm, '<h3>$1</h3>')
			.replace(/^## (.+)$/gm, '<h2>$1</h2>')
			.replace(/^# (.+)$/gm, '<h1>$1</h1>')
			// Bold
			.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
			// Italic
			.replace(/\*(.+?)\*/g, '<em>$1</em>')
			// Links
			.replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
			// Code inline
			.replace(/`(.+?)`/g, '<code>$1</code>')
	);
}

const markdown = `
# Título
## Subtítulo
Esto es **negrita** y esto *cursiva*.
[Link](https://example.com)
\`código\`
`;

console.log(parsearMarkdown(markdown));
```

---

## 13. Mejores Prácticas

### ✅ DO - Buenas Prácticas

#### 1. Usa Literales para Patrones Estáticos

```javascript
// ✅ BIEN - Literal (más eficiente)
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ❌ MAL - Constructor innecesario
const email = new RegExp('^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$');
```

#### 2. Compila Regex Fuera de Loops

```javascript
// ❌ MAL - Regex se compila en cada iteración
const items = ['test1', 'test2', 'test3'];
for (const item of items) {
	if (/^test/.test(item)) {
		// Se crea en cada loop
		console.log(item);
	}
}

// ✅ BIEN - Regex se compila una vez
const regex = /^test/;
for (const item of items) {
	if (regex.test(item)) {
		console.log(item);
	}
}
```

#### 3. Usa Grupos No Capturadores Cuando No Necesites Capturar

```javascript
// ❌ MAL - Grupos capturadores innecesarios
const url = /(http|https):\/\//;

// ✅ BIEN - Grupo no capturador (más eficiente)
const url = /(?:http|https):\/\//;
```

#### 4. Usa Lazy Quantifiers Cuando Sea Apropiado

```javascript
// ❌ MAL - Greedy (puede capturar demasiado)
const html = /<div>.*<\/div>/;
const texto = '<div>First</div><div>Second</div>';
console.log(texto.match(html)[0]); // Captura TODO

// ✅ BIEN - Lazy (captura mínimo necesario)
const html = /<div>.*?<\/div>/;
console.log(texto.match(html)[0]); // "<div>First</div>"
```

#### 5. Escapa Input del Usuario

```javascript
// ✅ BIEN - Escapar input del usuario
function buscarTexto(textoBusqueda, contenido) {
	const escaped = textoBusqueda.replace(
		/[.*+?^${}()|[\]\\]/g,
		'\\$&',
	);
	const regex = new RegExp(escaped, 'gi');
	return regex.test(contenido);
}
```

#### 6. Usa Nombres Descriptivos para Grupos

```javascript
// ❌ MAL - Grupos numerados difíciles de entender
const fecha = /(\d{2})-(\d{2})-(\d{4})/;
const [, dia, mes, año] = texto.match(fecha);

// ✅ BIEN - Grupos nombrados más claros
const fecha = /(?<dia>\d{2})-(?<mes>\d{2})-(?<año>\d{4})/;
const {
	groups: { dia, mes, año },
} = texto.match(fecha);
```

### ❌ DON'T - Anti-patrones

#### 1. No Uses Regex para Parsear HTML/XML Complejo

```javascript
// ❌ MAL - HTML es demasiado complejo para regex
const html = /<div class=".*?">(.*?)<\/div>/;

// ✅ BIEN - Usa DOMParser
const parser = new DOMParser();
const doc = parser.parseFromString(htmlString, 'text/html');
```

#### 2. No Olvides Escapar en Constructor

```javascript
// ❌ MAL - Backslash no escapado
const regex = new RegExp('d+'); // Interpreta \d literalmente

// ✅ BIEN - Doble backslash
const regex = new RegExp('\\d+');
```

#### 3. No Uses Regex Cuando Métodos Simples Funcionen

```javascript
// ❌ MAL - Regex innecesario
const empieza = /^Hello/.test(texto);

// ✅ BIEN - Método nativo más claro y rápido
const empieza = texto.startsWith('Hello');

// ❌ MAL
const contiene = /world/.test(texto);

// ✅ BIEN
const contiene = texto.includes('world');
```

#### 4. No Ignores Performance en Regex Complejos

```javascript
// ❌ MAL - Catastrophic backtracking
const malo = /^(a+)+$/;
// malo.test("aaaaaaaaaaaaaaaaaaaaaaaaaaaa!"); // Puede colgar

// ✅ BIEN - Evita backtracking excesivo
const bueno = /^a+$/;
```

#### 5. No Uses test() con Flag 'g' Sin Reset

```javascript
// ❌ MAL - lastIndex se mantiene entre llamadas
const regex = /cat/g;
console.log(regex.test('cat')); // true
console.log(regex.test('cat')); // false (lastIndex != 0)

// ✅ BIEN - Resetear o crear nueva instancia
regex.lastIndex = 0;
console.log(regex.test('cat')); // true
```

### 📊 Tabla de Referencia Rápida

| Necesidad          | Pattern                                   | Ejemplo              |
| ------------------ | ----------------------------------------- | -------------------- | ----- |
| Email              | `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`            | user@example.com     |
| Teléfono (US)      | `/^\d{3}-\d{3}-\d{4}$/`                   | 555-123-4567         |
| URL                | `/^https?:\/\/.+/`                        | https://example.com  |
| Código postal (US) | `/^\d{5}(-\d{4})?$/`                      | 12345 o 12345-6789   |
| Fecha DD/MM/YYYY   | `/^\d{2}\/\d{2}\/\d{4}$/`                 | 25/12/2023           |
| Hora 24h           | `/^([01]\d                                | 2[0-3]):([0-5]\d)$/` | 14:30 |
| Hexadecimal        | `/^#?[0-9a-fA-F]{6}$/`                    | #FF5733              |
| IPv4               | `/^(\d{1,3}\.){3}\d{1,3}$/`               | 192.168.1.1          |
| Username           | `/^[a-zA-Z0-9_]{3,16}$/`                  | user_123             |
| Password fuerte    | `/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/` | Pass123!             |

---

## 🎯 Resumen

Has aprendido:

- ✅ **Sintaxis básica**: Literales, constructor, escapado
- ✅ **Metacaracteres**: ., \*, +, ?, |
- ✅ **Clases**: [abc], [^abc], \d, \w, \s
- ✅ **Cuantificadores**: {n}, {n,}, {n,m}, greedy vs lazy
- ✅ **Anclas**: ^, $, \b, \B
- ✅ **Grupos**: Captura, nombrados, no capturadores, backreferences
- ✅ **Lookaround**: Lookahead, lookbehind (positivo y negativo)
- ✅ **Flags**: g, i, m, s, u, y, d
- ✅ **Métodos**: test, exec, match, matchAll, replace, search, split
- ✅ **Casos de uso**: Validaciones, extracción, formateo, parseo

### Próximos pasos:

- Practica con los ejercicios
- Implementa el proyecto de validación
- Usa [regex101.com](https://regex101.com) para probar patrones
- Avanza al siguiente tema: Asincronía
