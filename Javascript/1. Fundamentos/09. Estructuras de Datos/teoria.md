# 📚 Estructuras de Datos en JavaScript

## 📋 Contenido

1. [Arrays](#1-arrays)
2. [Métodos de Arrays](#2-métodos-de-arrays)
3. [Objects (Objetos)](#3-objects-objetos)
4. [Map](#4-map)
5. [Set](#5-set)
6. [WeakMap y WeakSet](#6-weakmap-y-weakset)
7. [Destructuring](#7-destructuring)
8. [Spread y Rest Operators](#8-spread-y-rest-operators)
9. [Mejores Prácticas](#9-mejores-prácticas)

---

## 1. Arrays

### ¿Qué es un Array?

Un **array** es una estructura de datos que almacena una colección ordenada de elementos. En JavaScript, los arrays son **dinámicos** (pueden crecer o reducirse) y pueden contener valores de **diferentes tipos**.

### Creación de Arrays

```javascript
// Literal de array (más común)
let frutas = ['manzana', 'banana', 'naranja'];

// Constructor Array
let numeros = new Array(1, 2, 3, 4, 5);

// Array vacío
let vacio = [];

// Array con longitud específica (slots vacíos)
let espacios = new Array(5); // [empty × 5]

// Arrays multidimensionales
let matriz = [
	[1, 2, 3],
	[4, 5, 6],
	[7, 8, 9],
];

// Arrays mixtos (diferentes tipos)
let mixto = [1, 'texto', true, null, { nombre: 'Ana' }, [1, 2]];
```

### Acceso a Elementos

```javascript
let colores = ['rojo', 'verde', 'azul'];

// Acceso por índice (comienza en 0)
console.log(colores[0]); // 'rojo'
console.log(colores[1]); // 'verde'
console.log(colores[2]); // 'azul'

// Último elemento
console.log(colores[colores.length - 1]); // 'azul'

// Acceso a índice que no existe
console.log(colores[10]); // undefined

// Matrices (arrays bidimensionales)
let matriz = [
	[1, 2],
	[3, 4],
	[5, 6],
];
console.log(matriz[0][1]); // 2
console.log(matriz[2][0]); // 5
```

### Propiedades Básicas

```javascript
let numeros = [10, 20, 30, 40, 50];

// Longitud del array
console.log(numeros.length); // 5

// Modificar longitud (trunca o extiende)
numeros.length = 3;
console.log(numeros); // [10, 20, 30]

numeros.length = 5;
console.log(numeros); // [10, 20, 30, empty × 2]

// Verificar si es un array
console.log(Array.isArray(numeros)); // true
console.log(Array.isArray('texto')); // false
```

---

## 2. Métodos de Arrays

### Métodos de Modificación (Mutan el array original)

#### `push()` - Agregar al final

```javascript
let frutas = ['manzana', 'banana'];
frutas.push('naranja');
console.log(frutas); // ['manzana', 'banana', 'naranja']

// Agregar múltiples elementos
frutas.push('pera', 'uva');
console.log(frutas); // ['manzana', 'banana', 'naranja', 'pera', 'uva']

// Retorna la nueva longitud
let longitud = frutas.push('kiwi');
console.log(longitud); // 6
```

#### `pop()` - Eliminar del final

```javascript
let frutas = ['manzana', 'banana', 'naranja'];
let ultimo = frutas.pop();
console.log(ultimo); // 'naranja'
console.log(frutas); // ['manzana', 'banana']
```

#### `unshift()` - Agregar al inicio

```javascript
let frutas = ['banana', 'naranja'];
frutas.unshift('manzana');
console.log(frutas); // ['manzana', 'banana', 'naranja']

// Agregar múltiples
frutas.unshift('pera', 'uva');
console.log(frutas); // ['pera', 'uva', 'manzana', 'banana', 'naranja']
```

#### `shift()` - Eliminar del inicio

```javascript
let frutas = ['manzana', 'banana', 'naranja'];
let primero = frutas.shift();
console.log(primero); // 'manzana'
console.log(frutas); // ['banana', 'naranja']
```

#### `splice()` - Agregar/Eliminar/Reemplazar

```javascript
let numeros = [1, 2, 3, 4, 5];

// Eliminar elementos
// splice(inicio, cantidadAEliminar)
numeros.splice(2, 1); // Elimina 1 elemento desde índice 2
console.log(numeros); // [1, 2, 4, 5]

// Agregar elementos
// splice(inicio, 0, elementos...)
numeros.splice(2, 0, 10, 20); // Inserta 10 y 20 en índice 2
console.log(numeros); // [1, 2, 10, 20, 4, 5]

// Reemplazar elementos
numeros.splice(1, 2, 100, 200); // Reemplaza 2 elementos desde índice 1
console.log(numeros); // [1, 100, 200, 20, 4, 5]

// Retorna elementos eliminados
let eliminados = numeros.splice(0, 2);
console.log(eliminados); // [1, 100]
```

#### `reverse()` - Invertir orden

```javascript
let numeros = [1, 2, 3, 4, 5];
numeros.reverse();
console.log(numeros); // [5, 4, 3, 2, 1]
```

#### `sort()` - Ordenar elementos

```javascript
// Orden alfabético por defecto
let frutas = ['banana', 'manzana', 'naranja', 'pera'];
frutas.sort();
console.log(frutas); // ['banana', 'manzana', 'naranja', 'pera']

// CUIDADO: Ordena como strings
let numeros = [10, 5, 40, 25, 1000, 1];
numeros.sort();
console.log(numeros); // [1, 10, 1000, 25, 40, 5] ⚠️ Orden incorrecto

// Ordenar números correctamente
numeros.sort((a, b) => a - b); // Ascendente
console.log(numeros); // [1, 5, 10, 25, 40, 1000]

numeros.sort((a, b) => b - a); // Descendente
console.log(numeros); // [1000, 40, 25, 10, 5, 1]

// Ordenar objetos
let personas = [
	{ nombre: 'Ana', edad: 25 },
	{ nombre: 'Carlos', edad: 30 },
	{ nombre: 'Beatriz', edad: 20 },
];

personas.sort((a, b) => a.edad - b.edad); // Por edad
console.log(personas);
// [{ nombre: 'Beatriz', edad: 20 }, { nombre: 'Ana', edad: 25 }, ...]
```

#### `fill()` - Llenar con valor

```javascript
let numeros = [1, 2, 3, 4, 5];
numeros.fill(0);
console.log(numeros); // [0, 0, 0, 0, 0]

// Con inicio y fin
numeros.fill(9, 1, 4); // fill(valor, inicio, fin)
console.log(numeros); // [0, 9, 9, 9, 0]
```

### Métodos de Acceso (No mutan el array)

#### `slice()` - Extraer porción

```javascript
let frutas = ['manzana', 'banana', 'naranja', 'pera', 'uva'];

// slice(inicio, fin) - fin NO incluido
let algunas = frutas.slice(1, 3);
console.log(algunas); // ['banana', 'naranja']

// Desde un índice hasta el final
let ultimas = frutas.slice(2);
console.log(ultimas); // ['naranja', 'pera', 'uva']

// Índices negativos (desde el final)
let ultimasDos = frutas.slice(-2);
console.log(ultimasDos); // ['pera', 'uva']

// Array original NO cambia
console.log(frutas); // ['manzana', 'banana', 'naranja', 'pera', 'uva']
```

#### `concat()` - Concatenar arrays

```javascript
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [7, 8];

let combinado = arr1.concat(arr2, arr3);
console.log(combinado); // [1, 2, 3, 4, 5, 6, 7, 8]

// También acepta valores individuales
let resultado = arr1.concat(10, arr2, 20);
console.log(resultado); // [1, 2, 3, 10, 4, 5, 6, 20]
```

#### `join()` - Unir en string

```javascript
let palabras = ['Hola', 'mundo', 'JavaScript'];

// join(separador)
let frase = palabras.join(' ');
console.log(frase); // 'Hola mundo JavaScript'

let csv = palabras.join(',');
console.log(csv); // 'Hola,mundo,JavaScript'

// Sin separador
let junto = palabras.join('');
console.log(junto); // 'HolamundoJavaScript'
```

#### `indexOf()` - Buscar índice

```javascript
let numeros = [10, 20, 30, 20, 40];

// indexOf(elemento)
console.log(numeros.indexOf(20)); // 1 (primera ocurrencia)
console.log(numeros.indexOf(50)); // -1 (no encontrado)

// indexOf(elemento, desdeIndice)
console.log(numeros.indexOf(20, 2)); // 3 (busca desde índice 2)
```

#### `lastIndexOf()` - Buscar desde el final

```javascript
let numeros = [10, 20, 30, 20, 40];
console.log(numeros.lastIndexOf(20)); // 3 (última ocurrencia)
```

#### `includes()` - Verificar existencia

```javascript
let frutas = ['manzana', 'banana', 'naranja'];

console.log(frutas.includes('banana')); // true
console.log(frutas.includes('pera')); // false

// Case-sensitive
console.log(frutas.includes('Banana')); // false
```

### Métodos de Iteración

#### `forEach()` - Iterar sobre elementos

```javascript
let numeros = [1, 2, 3, 4, 5];

// forEach(callback)
numeros.forEach(function (numero) {
	console.log(numero * 2);
});
// 2, 4, 6, 8, 10

// Con índice y array
numeros.forEach((numero, indice, array) => {
	console.log(`${indice}: ${numero} de ${array.length}`);
});
// 0: 1 de 5
// 1: 2 de 5
// ...
```

#### `map()` - Transformar elementos

```javascript
let numeros = [1, 2, 3, 4, 5];

// Retorna NUEVO array
let duplicados = numeros.map((n) => n * 2);
console.log(duplicados); // [2, 4, 6, 8, 10]

// Transformar objetos
let personas = [
	{ nombre: 'Ana', edad: 25 },
	{ nombre: 'Carlos', edad: 30 },
];

let nombres = personas.map((p) => p.nombre);
console.log(nombres); // ['Ana', 'Carlos']

let mayores = personas.map((p) => ({
	...p,
	edad: p.edad + 1,
}));
console.log(mayores);
// [{ nombre: 'Ana', edad: 26 }, { nombre: 'Carlos', edad: 31 }]
```

#### `filter()` - Filtrar elementos

```javascript
let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Retorna NUEVO array con elementos que cumplen condición
let pares = numeros.filter((n) => n % 2 === 0);
console.log(pares); // [2, 4, 6, 8, 10]

let mayoresA5 = numeros.filter((n) => n > 5);
console.log(mayoresA5); // [6, 7, 8, 9, 10]

// Filtrar objetos
let personas = [
	{ nombre: 'Ana', edad: 25 },
	{ nombre: 'Carlos', edad: 30 },
	{ nombre: 'Beatriz', edad: 20 },
];

let adultos = personas.filter((p) => p.edad >= 25);
console.log(adultos);
// [{ nombre: 'Ana', edad: 25 }, { nombre: 'Carlos', edad: 30 }]
```

#### `find()` - Encontrar primer elemento

```javascript
let numeros = [5, 12, 8, 130, 44];

// Retorna el PRIMER elemento que cumple la condición
let encontrado = numeros.find((n) => n > 10);
console.log(encontrado); // 12

// Si no encuentra, retorna undefined
let noEncontrado = numeros.find((n) => n > 200);
console.log(noEncontrado); // undefined

// Buscar en objetos
let usuarios = [
	{ id: 1, nombre: 'Ana' },
	{ id: 2, nombre: 'Carlos' },
	{ id: 3, nombre: 'Beatriz' },
];

let usuario = usuarios.find((u) => u.id === 2);
console.log(usuario); // { id: 2, nombre: 'Carlos' }
```

#### `findIndex()` - Encontrar índice

```javascript
let numeros = [5, 12, 8, 130, 44];

let indice = numeros.findIndex((n) => n > 10);
console.log(indice); // 1

// Si no encuentra, retorna -1
let noEncontrado = numeros.findIndex((n) => n > 200);
console.log(noEncontrado); // -1
```

#### `some()` - Verificar si ALGUNO cumple

```javascript
let numeros = [1, 2, 3, 4, 5];

// ¿Hay algún par?
console.log(numeros.some((n) => n % 2 === 0)); // true

// ¿Hay algún número mayor a 10?
console.log(numeros.some((n) => n > 10)); // false

// Con objetos
let personas = [
	{ nombre: 'Ana', edad: 25 },
	{ nombre: 'Carlos', edad: 17 },
];

console.log(personas.some((p) => p.edad < 18)); // true (hay menores)
```

#### `every()` - Verificar si TODOS cumplen

```javascript
let numeros = [2, 4, 6, 8, 10];

// ¿Todos son pares?
console.log(numeros.every((n) => n % 2 === 0)); // true

// ¿Todos son mayores a 5?
console.log(numeros.every((n) => n > 5)); // false

let edades = [18, 21, 25, 30];
console.log(edades.every((e) => e >= 18)); // true (todos son adultos)
```

#### `reduce()` - Reducir a un valor

```javascript
let numeros = [1, 2, 3, 4, 5];

// reduce(callback, valorInicial)
// callback(acumulador, valorActual, indice, array)

// Sumar todos los números
let suma = numeros.reduce((acc, num) => acc + num, 0);
console.log(suma); // 15

// Sin valor inicial (usa primer elemento)
let suma2 = numeros.reduce((acc, num) => acc + num);
console.log(suma2); // 15

// Multiplicar todos
let producto = numeros.reduce((acc, num) => acc * num, 1);
console.log(producto); // 120

// Encontrar el máximo
let max = numeros.reduce((max, num) => (num > max ? num : max));
console.log(max); // 5

// Contar ocurrencias
let frutas = [
	'manzana',
	'banana',
	'manzana',
	'naranja',
	'banana',
	'manzana',
];
let conteo = frutas.reduce((acc, fruta) => {
	acc[fruta] = (acc[fruta] || 0) + 1;
	return acc;
}, {});
console.log(conteo);
// { manzana: 3, banana: 2, naranja: 1 }

// Aplanar array
let anidado = [
	[1, 2],
	[3, 4],
	[5, 6],
];
let plano = anidado.reduce((acc, arr) => acc.concat(arr), []);
console.log(plano); // [1, 2, 3, 4, 5, 6]
```

#### `reduceRight()` - Reduce de derecha a izquierda

```javascript
let letras = ['a', 'b', 'c', 'd'];

let resultado = letras.reduceRight((acc, letra) => acc + letra);
console.log(resultado); // 'dcba'
```

### Métodos Modernos (ES6+)

#### `flat()` - Aplanar arrays anidados

```javascript
let anidado = [1, [2, 3], [4, [5, 6]]];

// Aplanar un nivel
console.log(anidado.flat()); // [1, 2, 3, 4, [5, 6]]

// Aplanar múltiples niveles
console.log(anidado.flat(2)); // [1, 2, 3, 4, 5, 6]

// Aplanar completamente
console.log(anidado.flat(Infinity)); // [1, 2, 3, 4, 5, 6]
```

#### `flatMap()` - Map + Flat

```javascript
let frases = ['Hola mundo', 'JavaScript es genial'];

// Dividir en palabras y aplanar
let palabras = frases.flatMap((frase) => frase.split(' '));
console.log(palabras);
// ['Hola', 'mundo', 'JavaScript', 'es', 'genial']

// Equivalente a:
let palabras2 = frases.map((frase) => frase.split(' ')).flat();
```

#### `from()` - Crear array desde iterable

```javascript
// Desde string
let letras = Array.from('Hola');
console.log(letras); // ['H', 'o', 'l', 'a']

// Desde Set
let set = new Set([1, 2, 3]);
let arr = Array.from(set);
console.log(arr); // [1, 2, 3]

// Con función de mapeo
let numeros = Array.from([1, 2, 3], (x) => x * 2);
console.log(numeros); // [2, 4, 6]

// Generar secuencia
let secuencia = Array.from({ length: 5 }, (_, i) => i + 1);
console.log(secuencia); // [1, 2, 3, 4, 5]
```

#### `of()` - Crear array con argumentos

```javascript
// Diferencia con constructor
let arr1 = new Array(3); // [empty × 3] (3 slots vacíos)
let arr2 = Array.of(3); // [3]

let arr3 = Array.of(1, 2, 3, 4, 5);
console.log(arr3); // [1, 2, 3, 4, 5]
```

---

## 3. Objects (Objetos)

### Creación de Objetos

```javascript
// Literal de objeto (más común)
let persona = {
	nombre: 'Ana',
	edad: 25,
	ciudad: 'Madrid',
};

// Constructor Object
let obj = new Object();
obj.nombre = 'Carlos';

// Object.create()
let proto = { tipo: 'Persona' };
let objeto = Object.create(proto);
objeto.nombre = 'Beatriz';
```

### Acceso a Propiedades

```javascript
let persona = {
	nombre: 'Ana',
	edad: 25,
	'primer apellido': 'García', // Clave con espacios
};

// Notación de punto
console.log(persona.nombre); // 'Ana'

// Notación de corchetes
console.log(persona['edad']); // 25
console.log(persona['primer apellido']); // 'García'

// Variable como clave
let propiedad = 'nombre';
console.log(persona[propiedad]); // 'Ana'
```

### Métodos de Object

#### `Object.keys()` - Obtener claves

```javascript
let persona = {
	nombre: 'Ana',
	edad: 25,
	ciudad: 'Madrid',
};

let claves = Object.keys(persona);
console.log(claves); // ['nombre', 'edad', 'ciudad']
```

#### `Object.values()` - Obtener valores

```javascript
let valores = Object.values(persona);
console.log(valores); // ['Ana', 25, 'Madrid']
```

#### `Object.entries()` - Obtener pares clave-valor

```javascript
let entradas = Object.entries(persona);
console.log(entradas);
// [['nombre', 'Ana'], ['edad', 25], ['ciudad', 'Madrid']]

// Iterar sobre entradas
for (let [clave, valor] of entradas) {
	console.log(`${clave}: ${valor}`);
}
```

#### `Object.assign()` - Copiar/Fusionar objetos

```javascript
let obj1 = { a: 1, b: 2 };
let obj2 = { b: 3, c: 4 };

// Fusionar en nuevo objeto
let fusionado = Object.assign({}, obj1, obj2);
console.log(fusionado); // { a: 1, b: 3, c: 4 }

// obj2 sobrescribe b de obj1
console.log(obj1); // { a: 1, b: 2 } (original no cambia)
```

#### `Object.freeze()` - Congelar objeto

```javascript
let obj = { nombre: 'Ana', edad: 25 };
Object.freeze(obj);

obj.edad = 30; // No tiene efecto
obj.ciudad = 'Madrid'; // No se agrega
delete obj.nombre; // No se elimina

console.log(obj); // { nombre: 'Ana', edad: 25 }
```

#### `Object.seal()` - Sellar objeto

```javascript
let obj = { nombre: 'Ana', edad: 25 };
Object.seal(obj);

obj.edad = 30; // ✅ Se puede modificar
obj.ciudad = 'Madrid'; // ❌ No se puede agregar
delete obj.nombre; // ❌ No se puede eliminar

console.log(obj); // { nombre: 'Ana', edad: 30 }
```

#### `Object.hasOwnProperty()` - Verificar propiedad

```javascript
let persona = { nombre: 'Ana', edad: 25 };

console.log(persona.hasOwnProperty('nombre')); // true
console.log(persona.hasOwnProperty('ciudad')); // false
```

---

## 4. Map

**Map** es una estructura de datos que almacena pares **clave-valor**. A diferencia de los objetos, las claves pueden ser de **cualquier tipo** (no solo strings).

### Creación de Map

```javascript
// Map vacío
let mapa = new Map();

// Map con valores iniciales
let mapa2 = new Map([
	['nombre', 'Ana'],
	['edad', 25],
	['activo', true],
]);
```

### Métodos de Map

```javascript
let usuarios = new Map();

// set(clave, valor) - Agregar/Actualizar
usuarios.set('user1', { nombre: 'Ana', edad: 25 });
usuarios.set('user2', { nombre: 'Carlos', edad: 30 });
usuarios.set(1, 'Valor con clave numérica');
usuarios.set(true, 'Valor con clave booleana');

// get(clave) - Obtener valor
console.log(usuarios.get('user1')); // { nombre: 'Ana', edad: 25 }

// has(clave) - Verificar existencia
console.log(usuarios.has('user1')); // true
console.log(usuarios.has('user3')); // false

// delete(clave) - Eliminar
usuarios.delete('user2');
console.log(usuarios.has('user2')); // false

// size - Tamaño
console.log(usuarios.size); // 3

// clear() - Limpiar todo
usuarios.clear();
console.log(usuarios.size); // 0
```

### Iteración sobre Map

```javascript
let mapa = new Map([
	['nombre', 'Ana'],
	['edad', 25],
	['ciudad', 'Madrid'],
]);

// keys() - Iterar sobre claves
for (let clave of mapa.keys()) {
	console.log(clave);
}
// nombre, edad, ciudad

// values() - Iterar sobre valores
for (let valor of mapa.values()) {
	console.log(valor);
}
// Ana, 25, Madrid

// entries() - Iterar sobre pares [clave, valor]
for (let [clave, valor] of mapa.entries()) {
	console.log(`${clave}: ${valor}`);
}
// nombre: Ana
// edad: 25
// ciudad: Madrid

// forEach()
mapa.forEach((valor, clave) => {
	console.log(`${clave} = ${valor}`);
});
```

### Map vs Object

```javascript
// Claves de cualquier tipo en Map
let mapa = new Map();
let objClave = { id: 1 };
mapa.set(objClave, 'Valor');
console.log(mapa.get(objClave)); // 'Valor'

// Object solo acepta strings/symbols como claves
let objeto = {};
objeto[objClave] = 'Valor';
console.log(objeto); // { '[object Object]': 'Valor' } ⚠️

// Orden de iteración garantizado en Map
let mapa2 = new Map();
mapa2.set('z', 1);
mapa2.set('a', 2);
mapa2.set('m', 3);
console.log([...mapa2.keys()]); // ['z', 'a', 'm'] (orden de inserción)

// Tamaño directo en Map
console.log(mapa2.size); // 3

// En Object hay que contar
let obj = { a: 1, b: 2, c: 3 };
console.log(Object.keys(obj).length); // 3
```

---

## 5. Set

**Set** es una colección de valores **únicos** (sin duplicados). Los valores pueden ser de cualquier tipo.

### Creación de Set

```javascript
// Set vacío
let conjunto = new Set();

// Set con valores iniciales
let numeros = new Set([1, 2, 3, 4, 5]);

// Elimina automáticamente duplicados
let conDuplicados = new Set([1, 2, 2, 3, 3, 3, 4]);
console.log(conDuplicados); // Set(4) { 1, 2, 3, 4 }
```

### Métodos de Set

```javascript
let conjunto = new Set();

// add(valor) - Agregar valor
conjunto.add(1);
conjunto.add(2);
conjunto.add(3);
conjunto.add(2); // No se agrega (duplicado)
console.log(conjunto); // Set(3) { 1, 2, 3 }

// has(valor) - Verificar existencia
console.log(conjunto.has(2)); // true
console.log(conjunto.has(5)); // false

// delete(valor) - Eliminar
conjunto.delete(2);
console.log(conjunto.has(2)); // false

// size - Tamaño
console.log(conjunto.size); // 2

// clear() - Limpiar todo
conjunto.clear();
console.log(conjunto.size); // 0
```

### Iteración sobre Set

```javascript
let frutas = new Set(['manzana', 'banana', 'naranja']);

// for...of
for (let fruta of frutas) {
	console.log(fruta);
}
// manzana, banana, naranja

// forEach
frutas.forEach((fruta) => {
	console.log(fruta);
});

// Convertir a array
let array = [...frutas];
console.log(array); // ['manzana', 'banana', 'naranja']
```

### Casos de Uso de Set

```javascript
// Eliminar duplicados de array
let numeros = [1, 2, 2, 3, 3, 3, 4, 5, 5];
let unicos = [...new Set(numeros)];
console.log(unicos); // [1, 2, 3, 4, 5]

// Unión de conjuntos
let a = new Set([1, 2, 3]);
let b = new Set([3, 4, 5]);
let union = new Set([...a, ...b]);
console.log(union); // Set(5) { 1, 2, 3, 4, 5 }

// Intersección
let interseccion = new Set([...a].filter((x) => b.has(x)));
console.log(interseccion); // Set(1) { 3 }

// Diferencia
let diferencia = new Set([...a].filter((x) => !b.has(x)));
console.log(diferencia); // Set(2) { 1, 2 }
```

---

## 6. WeakMap y WeakSet

### WeakMap

`WeakMap` es similar a `Map`, pero:

- Solo acepta **objetos** como claves
- Las referencias son **débiles** (permiten garbage collection)
- **No es iterable**

```javascript
let weakMap = new WeakMap();

let obj1 = { id: 1 };
let obj2 = { id: 2 };

weakMap.set(obj1, 'Valor 1');
weakMap.set(obj2, 'Valor 2');

console.log(weakMap.get(obj1)); // 'Valor 1'
console.log(weakMap.has(obj2)); // true

// Cuando obj1 se elimina, la entrada en WeakMap también se elimina automáticamente
obj1 = null; // Ahora puede ser recolectado por garbage collector
```

### WeakSet

`WeakSet` es similar a `Set`, pero:

- Solo acepta **objetos**
- Referencias **débiles**
- **No es iterable**

```javascript
let weakSet = new WeakSet();

let obj1 = { nombre: 'Ana' };
let obj2 = { nombre: 'Carlos' };

weakSet.add(obj1);
weakSet.add(obj2);

console.log(weakSet.has(obj1)); // true

obj1 = null; // Puede ser recolectado
```

---

## 7. Destructuring

**Destructuring** permite extraer valores de arrays u objetos y asignarlos a variables de forma concisa.

### Destructuring de Arrays

```javascript
// Básico
let numeros = [1, 2, 3, 4, 5];
let [primero, segundo, tercero] = numeros;
console.log(primero); // 1
console.log(segundo); // 2
console.log(tercero); // 3

// Saltar elementos
let [a, , c] = numeros;
console.log(a); // 1
console.log(c); // 3

// Rest operator
let [x, y, ...resto] = numeros;
console.log(x); // 1
console.log(y); // 2
console.log(resto); // [3, 4, 5]

// Valores por defecto
let [p = 10, q = 20] = [1];
console.log(p); // 1
console.log(q); // 20 (valor por defecto)

// Intercambiar variables
let a = 1,
	b = 2;
[a, b] = [b, a];
console.log(a); // 2
console.log(b); // 1
```

### Destructuring de Objetos

```javascript
// Básico
let persona = {
	nombre: 'Ana',
	edad: 25,
	ciudad: 'Madrid',
};

let { nombre, edad, ciudad } = persona;
console.log(nombre); // 'Ana'
console.log(edad); // 25

// Renombrar variables
let { nombre: nombreCompleto, edad: años } = persona;
console.log(nombreCompleto); // 'Ana'
console.log(años); // 25

// Valores por defecto
let { nombre, pais = 'España' } = persona;
console.log(pais); // 'España' (no existía en persona)

// Rest operator
let { nombre, ...resto } = persona;
console.log(nombre); // 'Ana'
console.log(resto); // { edad: 25, ciudad: 'Madrid' }

// Destructuring anidado
let usuario = {
	id: 1,
	datos: {
		nombre: 'Ana',
		email: 'ana@email.com',
	},
};

let {
	datos: { nombre, email },
} = usuario;
console.log(nombre); // 'Ana'
console.log(email); // 'ana@email.com'
```

### Destructuring en Parámetros de Funciones

```javascript
// Array
function sumar([a, b]) {
	return a + b;
}
console.log(sumar([5, 3])); // 8

// Objeto
function mostrarPersona({ nombre, edad }) {
	console.log(`${nombre} tiene ${edad} años`);
}
mostrarPersona({ nombre: 'Ana', edad: 25 }); // 'Ana tiene 25 años'

// Con valores por defecto
function configurar({ color = 'azul', tamaño = 'mediano' } = {}) {
	console.log(color, tamaño);
}
configurar({ color: 'rojo' }); // 'rojo mediano'
configurar({}); // 'azul mediano'
```

---

## 8. Spread y Rest Operators

### Spread Operator (`...`)

Expande un iterable en elementos individuales.

#### Con Arrays

```javascript
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

// Concatenar
let combinado = [...arr1, ...arr2];
console.log(combinado); // [1, 2, 3, 4, 5, 6]

// Copiar array
let copia = [...arr1];
console.log(copia); // [1, 2, 3]

// Agregar elementos
let nuevo = [0, ...arr1, 4];
console.log(nuevo); // [0, 1, 2, 3, 4]

// Pasar como argumentos
function sumar(a, b, c) {
	return a + b + c;
}
let numeros = [1, 2, 3];
console.log(sumar(...numeros)); // 6

// Encontrar máximo/mínimo
let valores = [5, 10, 3, 8, 1];
console.log(Math.max(...valores)); // 10
console.log(Math.min(...valores)); // 1
```

#### Con Objetos

```javascript
let obj1 = { a: 1, b: 2 };
let obj2 = { c: 3, d: 4 };

// Fusionar objetos
let combinado = { ...obj1, ...obj2 };
console.log(combinado); // { a: 1, b: 2, c: 3, d: 4 }

// Copiar objeto
let copia = { ...obj1 };
console.log(copia); // { a: 1, b: 2 }

// Sobrescribir propiedades
let obj3 = { a: 1, b: 2 };
let actualizado = { ...obj3, b: 10, c: 3 };
console.log(actualizado); // { a: 1, b: 10, c: 3 }

// Agregar propiedades
let persona = { nombre: 'Ana' };
let personaCompleta = { ...persona, edad: 25, ciudad: 'Madrid' };
console.log(personaCompleta);
// { nombre: 'Ana', edad: 25, ciudad: 'Madrid' }
```

### Rest Operator (`...`)

Reúne múltiples elementos en un array.

```javascript
// En parámetros de función
function sumar(...numeros) {
	return numeros.reduce((sum, n) => sum + n, 0);
}
console.log(sumar(1, 2, 3)); // 6
console.log(sumar(1, 2, 3, 4, 5)); // 15

// Combinar con parámetros normales
function mostrar(primero, ...resto) {
	console.log('Primero:', primero);
	console.log('Resto:', resto);
}
mostrar(1, 2, 3, 4, 5);
// Primero: 1
// Resto: [2, 3, 4, 5]

// En destructuring
let [a, b, ...resto] = [1, 2, 3, 4, 5];
console.log(a); // 1
console.log(b); // 2
console.log(resto); // [3, 4, 5]

let { nombre, ...otrosDatos } = {
	nombre: 'Ana',
	edad: 25,
	ciudad: 'Madrid',
};
console.log(nombre); // 'Ana'
console.log(otrosDatos); // { edad: 25, ciudad: 'Madrid' }
```

---

## 9. Mejores Prácticas

### Arrays

```javascript
// ✅ BUENO: Usar métodos inmutables
let numeros = [1, 2, 3];
let duplicados = numeros.map((n) => n * 2); // No modifica original

// ❌ MALO: Mutar array original innecesariamente
numeros.forEach((n, i) => (numeros[i] = n * 2)); // Modifica original

// ✅ BUENO: Usar filter en vez de modificar
let pares = numeros.filter((n) => n % 2 === 0);

// ❌ MALO: Modificar mientras iteras
for (let i = 0; i < numeros.length; i++) {
	if (numeros[i] % 2 !== 0) {
		numeros.splice(i, 1); // ⚠️ Peligroso
	}
}

// ✅ BUENO: Verificar si es array
if (Array.isArray(dato)) {
	// ...
}

// ❌ MALO: Asumir que es array
if (dato.length) {
	// ⚠️ Strings también tienen .length
	// ...
}
```

### Objects

```javascript
// ✅ BUENO: Usar const para objetos
const persona = { nombre: 'Ana' };
persona.edad = 25; // OK, solo la referencia es const

// ✅ BUENO: Spread para copiar/fusionar
const copia = { ...original };
const fusionado = { ...obj1, ...obj2 };

// ❌ MALO: Asignación directa (copia referencia)
const copia = original; // ⚠️ No es copia, es la misma referencia

// ✅ BUENO: Usar optional chaining
const ciudad = persona?.direccion?.ciudad;

// ❌ MALO: Verificaciones anidadas
const ciudad =
	persona && persona.direccion && persona.direccion.ciudad;
```

### Map vs Object

```javascript
// ✅ USAR MAP cuando:
// - Necesitas claves que no sean strings
// - Necesitas iterar frecuentemente
// - Necesitas conocer el tamaño fácilmente
// - Las claves son dinámicas

// ✅ USAR OBJECT cuando:
// - Necesitas JSON.stringify/parse
// - Trabajas con datos con estructura fija
// - Necesitas acceso con notación de punto
```

### Set

```javascript
// ✅ BUENO: Usar Set para valores únicos
let unicos = new Set([1, 2, 2, 3, 3]);
console.log([...unicos]); // [1, 2, 3]

// ✅ BUENO: Verificar existencia (más rápido que array)
let conjunto = new Set([1, 2, 3, 4, 5]);
console.log(conjunto.has(3)); // O(1) - muy rápido

let array = [1, 2, 3, 4, 5];
console.log(array.includes(3)); // O(n) - más lento
```

---

## 📚 Resumen

### Arrays

- **Colección ordenada** de elementos
- **30+ métodos** para manipular, buscar, filtrar, transformar
- **Inmutables**: `map`, `filter`, `slice`, `concat`
- **Mutables**: `push`, `pop`, `shift`, `unshift`, `splice`, `sort`

### Objects

- **Pares clave-valor** (claves = strings/symbols)
- Métodos: `keys()`, `values()`, `entries()`, `assign()`
- Modificadores: `freeze()`, `seal()`

### Map

- **Pares clave-valor** (claves = cualquier tipo)
- Orden de inserción garantizado
- Métodos: `set()`, `get()`, `has()`, `delete()`, `clear()`

### Set

- **Colección de valores únicos**
- Métodos: `add()`, `has()`, `delete()`, `clear()`
- Útil para eliminar duplicados

### Destructuring

- Extraer valores de arrays/objetos
- Sintaxis concisa y legible

### Spread/Rest

- **Spread**: Expandir iterables
- **Rest**: Agrupar elementos

---

## 🎯 Siguientes Pasos

1. Practica cada método de array con ejemplos reales
2. Compara Map vs Object en diferentes escenarios
3. Usa Set para operaciones de conjuntos
4. Domina destructuring para código más limpio
5. Combina todas las estructuras en proyectos completos
