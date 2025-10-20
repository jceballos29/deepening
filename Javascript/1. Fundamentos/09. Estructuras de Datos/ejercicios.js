// ══════════════════════════════════════════════════════════════════════════════
// 📚 EJERCICIOS: ESTRUCTURAS DE DATOS EN JAVASCRIPT
// ══════════════════════════════════════════════════════════════════════════════

/*
📋 INSTRUCCIONES:
- Completa cada ejercicio siguiendo las indicaciones
- Usa console.log() para verificar tus resultados
- Los ejercicios están ordenados de básico a avanzado
- Practica Arrays, Objects, Map, Set y Destructuring
*/

console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('📚 EJERCICIOS: ESTRUCTURAS DE DATOS');
console.log(
	'═══════════════════════════════════════════════════════════\n',
);

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL BÁSICO - Arrays y Métodos Básicos
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 1: Manipulación Básica de Arrays
// Crea un array de frutas y practica agregar/eliminar elementos
console.log('--- EJERCICIO 1: Manipulación Básica ---');

let frutas = ['manzana', 'banana', 'naranja'];

// Tu código aquí:
// 1. Agrega 'pera' al final
// 2. Agrega 'uva' al inicio
// 3. Elimina el último elemento
// 4. Elimina el primer elemento
// 5. Imprime el array final

console.log(frutas);
console.log('\n');

// EJERCICIO 2: Acceso y Búsqueda
// Trabaja con índices y búsqueda de elementos
console.log('--- EJERCICIO 2: Acceso y Búsqueda ---');

let numeros = [10, 20, 30, 40, 50, 60, 70];

// Tu código aquí:
// 1. Obtén el primer elemento
// 2. Obtén el último elemento
// 3. Obtén el elemento en la posición 3
// 4. Encuentra el índice del número 40
// 5. Verifica si el array incluye el número 100

console.log('\n');

// EJERCICIO 3: Métodos slice y splice
// Practica extraer y modificar porciones de arrays
console.log('--- EJERCICIO 3: slice y splice ---');

let letras = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];

// Tu código aquí:
// 1. Usa slice para obtener ['c', 'd', 'e']
// 2. Usa splice para eliminar 'c' y 'd' del array original
// 3. Usa splice para insertar 'x' y 'y' en la posición 2
// 4. Imprime el array modificado

console.log('\n');

// EJERCICIO 4: Concatenar y Unir Arrays
// Combina arrays de diferentes formas
console.log('--- EJERCICIO 4: Concatenar y Unir ---');

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [7, 8, 9];

// Tu código aquí:
// 1. Usa concat para combinar arr1, arr2 y arr3
// 2. Usa spread operator para hacer lo mismo
// 3. Convierte el array resultante a string con join usando '-'

console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL BÁSICO-INTERMEDIO - Iteración y Transformación
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 5: forEach - Iterar sobre Arrays
// Usa forEach para procesar cada elemento
console.log('--- EJERCICIO 5: forEach ---');

let precios = [10.5, 20.99, 5.25, 15.0, 8.75];

// Tu código aquí:
// 1. Usa forEach para imprimir cada precio con formato: "$10.50"
// 2. Usa forEach para sumar todos los precios

console.log('\n');

// EJERCICIO 6: map - Transformar Arrays
// Transforma arrays creando nuevos arrays
console.log('--- EJERCICIO 6: map ---');

let temperaturas = [0, 10, 20, 30, 40];

// Tu código aquí:
// 1. Convierte de Celsius a Fahrenheit: (C * 9/5) + 32
// 2. Duplica cada temperatura
// 3. Crea un array de objetos: {celsius: X, fahrenheit: Y}

console.log('\n');

// EJERCICIO 7: filter - Filtrar Arrays
// Filtra elementos según condiciones
console.log('--- EJERCICIO 7: filter ---');

let edades = [12, 18, 25, 30, 15, 40, 17, 22];

// Tu código aquí:
// 1. Filtra solo los mayores de edad (>= 18)
// 2. Filtra solo los menores de edad (< 18)
// 3. Filtra edades entre 18 y 30 (inclusivo)

console.log('\n');

// EJERCICIO 8: find y findIndex
// Busca elementos específicos
console.log('--- EJERCICIO 8: find y findIndex ---');

let productos = [
	{ id: 1, nombre: 'Laptop', precio: 999 },
	{ id: 2, nombre: 'Mouse', precio: 25 },
	{ id: 3, nombre: 'Teclado', precio: 75 },
	{ id: 4, nombre: 'Monitor', precio: 300 },
];

// Tu código aquí:
// 1. Encuentra el producto con id 3
// 2. Encuentra el primer producto con precio mayor a 100
// 3. Encuentra el índice del producto 'Mouse'

console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO - Métodos Avanzados de Arrays
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 9: reduce - Reducir a un Valor
// Usa reduce para diferentes operaciones
console.log('--- EJERCICIO 9: reduce ---');

let ventas = [100, 200, 150, 300, 250];

// Tu código aquí:
// 1. Suma todas las ventas
// 2. Encuentra la venta máxima
// 3. Calcula el promedio de ventas
// 4. Cuenta cuántas ventas son mayores a 200

console.log('\n');

// EJERCICIO 10: some y every
// Verifica condiciones en arrays
console.log('--- EJERCICIO 10: some y every ---');

let calificaciones = [85, 90, 78, 92, 88];

// Tu código aquí:
// 1. Verifica si ALGUNA calificación es mayor a 90
// 2. Verifica si TODAS las calificaciones son mayores o iguales a 70
// 3. Verifica si ALGUNA calificación es menor a 60

console.log('\n');

// EJERCICIO 11: sort - Ordenar Arrays
// Ordena arrays de diferentes formas
console.log('--- EJERCICIO 11: sort ---');

let palabras = ['banana', 'manzana', 'pera', 'uva', 'naranja'];
let valores = [100, 25, 80, 10, 50];

// Tu código aquí:
// 1. Ordena palabras alfabéticamente
// 2. Ordena valores de menor a mayor
// 3. Ordena valores de mayor a menor

// CUIDADO: sort modifica el array original
// Crea copias si necesitas preservar el original

console.log('\n');

// EJERCICIO 12: Encadenamiento de Métodos
// Combina múltiples métodos
console.log('--- EJERCICIO 12: Encadenamiento ---');

let numeros2 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Tu código aquí:
// En una sola línea encadenada:
// 1. Filtra solo números pares
// 2. Multiplica cada uno por 3
// 3. Suma todos los resultados

console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO - Objects
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 13: Trabajar con Objects
// Practica métodos de Object
console.log('--- EJERCICIO 13: Objects ---');

let usuario = {
	nombre: 'Ana García',
	edad: 25,
	email: 'ana@email.com',
	activo: true,
	ciudad: 'Madrid',
};

// Tu código aquí:
// 1. Obtén array de todas las claves (Object.keys)
// 2. Obtén array de todos los valores (Object.values)
// 3. Obtén array de pares [clave, valor] (Object.entries)
// 4. Crea un nuevo objeto solo con nombre y email

console.log('\n');

// EJERCICIO 14: Fusionar y Copiar Objects
// Usa Object.assign y spread operator
console.log('--- EJERCICIO 14: Fusionar Objects ---');

let configuracion = {
	tema: 'oscuro',
	idioma: 'es',
};

let nuevaConfig = {
	idioma: 'en',
	notificaciones: true,
};

// Tu código aquí:
// 1. Fusiona ambos objetos con Object.assign
// 2. Fusiona ambos objetos con spread operator
// 3. Nota: nuevaConfig debe sobrescribir idioma

console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO-AVANZADO - Map y Set
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 15: Map - Operaciones Básicas
// Trabaja con Map
console.log('--- EJERCICIO 15: Map ---');

// Tu código aquí:
// 1. Crea un Map vacío llamado 'usuarios'
// 2. Agrega 3 usuarios con estructura: id => {nombre, edad}
// 3. Obtén el usuario con id 2
// 4. Verifica si existe usuario con id 5
// 5. Elimina el usuario con id 1
// 6. Imprime el tamaño del Map

console.log('\n');

// EJERCICIO 16: Map - Iteración
// Itera sobre un Map
console.log('--- EJERCICIO 16: Iterar sobre Map ---');

let inventario = new Map([
	['laptop', 50],
	['mouse', 150],
	['teclado', 80],
	['monitor', 30],
]);

// Tu código aquí:
// 1. Itera e imprime solo las claves
// 2. Itera e imprime solo los valores
// 3. Itera e imprime pares [producto, cantidad]
// 4. Suma todas las cantidades

console.log('\n');

// EJERCICIO 17: Set - Valores Únicos
// Trabaja con Set
console.log('--- EJERCICIO 17: Set ---');

let numerosConDuplicados = [1, 2, 2, 3, 3, 3, 4, 4, 5];

// Tu código aquí:
// 1. Crea un Set con numerosConDuplicados
// 2. Convierte el Set de vuelta a array
// 3. Agrega el número 6 al Set
// 4. Verifica si el Set contiene el 3
// 5. Elimina el número 2 del Set

console.log('\n');

// EJERCICIO 18: Set - Operaciones de Conjuntos
// Implementa operaciones matemáticas de conjuntos
console.log('--- EJERCICIO 18: Operaciones de Conjuntos ---');

let conjuntoA = new Set([1, 2, 3, 4, 5]);
let conjuntoB = new Set([4, 5, 6, 7, 8]);

// Tu código aquí:
// 1. Unión: elementos que están en A o en B
// 2. Intersección: elementos que están en A y en B
// 3. Diferencia: elementos que están en A pero no en B
// 4. Diferencia simétrica: elementos que están en A o B, pero no en ambos

console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL AVANZADO - Destructuring
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 19: Destructuring de Arrays
// Practica destructuring con arrays
console.log('--- EJERCICIO 19: Destructuring de Arrays ---');

let colores = ['rojo', 'verde', 'azul', 'amarillo', 'morado'];

// Tu código aquí:
// 1. Extrae primero, segundo y tercero
// 2. Extrae primero y el resto en un array
// 3. Extrae primero, salta el segundo, y extrae el tercero
// 4. Usa valores por defecto si no existen

console.log('\n');

// EJERCICIO 20: Destructuring de Objects
// Practica destructuring con objetos
console.log('--- EJERCICIO 20: Destructuring de Objects ---');

let persona = {
	nombre: 'Carlos López',
	edad: 30,
	profesion: 'Desarrollador',
	direccion: {
		ciudad: 'Barcelona',
		pais: 'España',
	},
	habilidades: ['JavaScript', 'Python', 'React'],
};

// Tu código aquí:
// 1. Extrae nombre, edad y profesion
// 2. Extrae ciudad de la dirección anidada
// 3. Renombra nombre a nombreCompleto
// 4. Extrae nombre y el resto de propiedades con rest operator
// 5. Usa valores por defecto para propiedades que no existen

console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// 🎯 DESAFÍO FINAL
// ══════════════════════════════════════════════════════════════════════════════

console.log('=== 🎯 DESAFÍO FINAL ===');
console.log('Sistema de Gestión de Estudiantes\n');

/*
DESAFÍO: Gestión de Estudiantes

Tienes un array de estudiantes con la siguiente estructura:
*/

let estudiantes = [
	{
		id: 1,
		nombre: 'Ana García',
		edad: 20,
		calificaciones: [85, 90, 78, 92],
	},
	{
		id: 2,
		nombre: 'Carlos López',
		edad: 22,
		calificaciones: [70, 75, 80, 72],
	},
	{
		id: 3,
		nombre: 'Beatriz Martín',
		edad: 21,
		calificaciones: [95, 88, 91, 94],
	},
	{
		id: 4,
		nombre: 'David Ruiz',
		edad: 23,
		calificaciones: [60, 65, 58, 70],
	},
	{
		id: 5,
		nombre: 'Elena Sánchez',
		edad: 20,
		calificaciones: [88, 85, 90, 87],
	},
];

/*
TAREAS:

1. Calcula el promedio de calificaciones de cada estudiante
   - Agrega propiedad 'promedio' a cada estudiante
   - Usa map y reduce

2. Filtra estudiantes aprobados (promedio >= 70)
   - Crea nuevo array 'aprobados'

3. Ordena estudiantes por promedio (mayor a menor)
   - Crea nuevo array 'ranking'

4. Encuentra al mejor estudiante (mayor promedio)
   - Usa reduce o sort

5. Agrupa estudiantes por rango de edad
   - Crea objeto: { '20': [...], '21': [...], ... }
   - Usa reduce

6. Estadísticas generales:
   - Total de estudiantes
   - Promedio general de todos los estudiantes
   - Calificación más alta de todos
   - Calificación más baja de todos
   - Porcentaje de aprobados

7. Crea un Map de estudiantes por ID
   - Clave: id
   - Valor: objeto estudiante completo

8. Encuentra estudiantes con ALGUNA calificación perfecta (100)
   - Usa some

9. Verifica si TODOS los estudiantes tienen al menos 4 calificaciones
   - Usa every

10. Exporta datos en diferentes formatos:
    - Array de nombres únicamente
    - Array de objetos con solo {nombre, promedio}
    - Set de todas las edades únicas
*/

// Tu implementación del desafío aquí:

console.log('\n--- 1. Calcular promedios ---');
// Tu código

console.log('\n--- 2. Filtrar aprobados ---');
// Tu código

console.log('\n--- 3. Ordenar por promedio ---');
// Tu código

console.log('\n--- 4. Mejor estudiante ---');
// Tu código

console.log('\n--- 5. Agrupar por edad ---');
// Tu código

console.log('\n--- 6. Estadísticas generales ---');
// Tu código

console.log('\n--- 7. Map de estudiantes ---');
// Tu código

console.log('\n--- 8. Calificaciones perfectas ---');
// Tu código

console.log('\n--- 9. Verificar 4 calificaciones ---');
// Tu código

console.log('\n--- 10. Exportar en diferentes formatos ---');
// Tu código

// ══════════════════════════════════════════════════════════════════════════════
console.log('\n🎉 ¡Ejercicios completados!');
console.log(
	'💡 Dominar estructuras de datos es fundamental para JavaScript',
);
console.log('🚀 Practica estos conceptos en proyectos reales');
// ══════════════════════════════════════════════════════════════════════════════
