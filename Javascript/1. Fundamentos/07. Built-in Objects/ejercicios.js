// ══════════════════════════════════════════════════════════════════════════════
// 🏗️ EJERCICIOS: BUILT-IN OBJECTS EN JAVASCRIPT
// ══════════════════════════════════════════════════════════════════════════════

/*
📋 INSTRUCCIONES:
- Completa cada ejercicio siguiendo las indicaciones
- Usa console.log() para verificar tus resultados
- Los ejercicios están ordenados de básico a avanzado
- Practica con String, Number, Math, Date y JSON
*/

console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('🏗️ EJERCICIOS: BUILT-IN OBJECTS');
console.log(
	'═══════════════════════════════════════════════════════════\n',
);

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL BÁSICO - String Methods
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 1: Normalizar Nombre
// Crea una función que normalice un nombre: primera letra mayúscula, resto minúsculas
console.log('--- EJERCICIO 1: Normalizar Nombre ---');

function normalizarNombre(nombre) {
	// Tu código aquí
	// Pistas: usa toLowerCase(), charAt(), slice(), toUpperCase()
}

// Prueba tu función
console.log(normalizarNombre('JUAN')); // "Juan"
console.log(normalizarNombre('maría')); // "María"
console.log(normalizarNombre('PeDrO')); // "Pedro"
console.log('\n');

// EJERCICIO 2: Contar Vocales
// Crea una función que cuente cuántas vocales tiene un texto
console.log('--- EJERCICIO 2: Contar Vocales ---');

function contarVocales(texto) {
	// Tu código aquí
	// Pistas: convierte a minúsculas, recorre cada carácter, usa includes()
}

// Prueba tu función
console.log(contarVocales('Hola Mundo')); // 4
console.log(contarVocales('JavaScript')); // 3
console.log(contarVocales('aeiou')); // 5
console.log('\n');

// EJERCICIO 3: Invertir Texto
// Crea una función que invierta un texto
console.log('--- EJERCICIO 3: Invertir Texto ---');

function invertirTexto(texto) {
	// Tu código aquí
	// Pistas: split(""), reverse(), join("")
}

// Prueba tu función
console.log(invertirTexto('Hola')); // "aloH"
console.log(invertirTexto('JavaScript')); // "tpircSavaJ"
console.log('\n');

// EJERCICIO 4: Verificar Palíndromo
// Crea una función que verifique si una palabra es palíndromo (se lee igual al revés)
console.log('--- EJERCICIO 4: Verificar Palíndromo ---');

function esPalindromo(palabra) {
	// Tu código aquí
	// Pistas: normaliza a minúsculas, compara con versión invertida
}

// Prueba tu función
console.log(esPalindromo('radar')); // true
console.log(esPalindromo('oso')); // true
console.log(esPalindromo('hola')); // false
console.log('\n');

// EJERCICIO 5: Extraer Iniciales
// Crea una función que extraiga las iniciales de un nombre completo
console.log('--- EJERCICIO 5: Extraer Iniciales ---');

function extraerIniciales(nombreCompleto) {
	// Tu código aquí
	// Pistas: split(" "), charAt(0), toUpperCase(), join("")
}

// Prueba tu función
console.log(extraerIniciales('Juan Pérez')); // "JP"
console.log(extraerIniciales('Ana María García')); // "AMG"
console.log(extraerIniciales('Carlos')); // "C"
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL BÁSICO-INTERMEDIO - String y Number
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 6: Formatear Precio
// Crea una función que formatee un número como precio con 2 decimales
console.log('--- EJERCICIO 6: Formatear Precio ---');

function formatearPrecio(numero) {
	// Tu código aquí
	// Retorna string en formato: "$XX.XX"
	// Pistas: toFixed(2)
}

// Prueba tu función
console.log(formatearPrecio(123.456)); // "$123.46"
console.log(formatearPrecio(99.9)); // "$99.90"
console.log(formatearPrecio(1000)); // "$1000.00"
console.log('\n');

// EJERCICIO 7: Contar Palabras
// Crea una función que cuente cuántas palabras tiene un texto
console.log('--- EJERCICIO 7: Contar Palabras ---');

function contarPalabras(texto) {
	// Tu código aquí
	// Pistas: trim(), split(" "), filter() para eliminar espacios vacíos
}

// Prueba tu función
console.log(contarPalabras('Hola mundo')); // 2
console.log(contarPalabras('JavaScript es genial')); // 3
console.log(contarPalabras('  Texto   con espacios  ')); // 3
console.log('\n');

// EJERCICIO 8: Censurar Palabras
// Crea una función que censure palabras prohibidas reemplazándolas con asteriscos
console.log('--- EJERCICIO 8: Censurar Palabras ---');

function censurarPalabra(texto, palabraProhibida) {
	// Tu código aquí
	// Pistas: replaceAll(), repeat()
	// Reemplaza la palabra con asteriscos de la misma longitud
}

// Prueba tu función
console.log(censurarPalabra('Hola tonto', 'tonto')); // "Hola *****"
console.log(censurarPalabra('Esto es malo malo', 'malo')); // "Esto es **** ****"
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO - Math
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 9: Redondear Inteligente
// Crea una función que redondee un número según una estrategia
console.log('--- EJERCICIO 9: Redondear Inteligente ---');

function redondear(numero, estrategia) {
	// Tu código aquí
	// estrategia puede ser: "arriba", "abajo", "cercano"
	// Usa Math.ceil(), Math.floor(), Math.round()
}

// Prueba tu función
console.log(redondear(4.3, 'arriba')); // 5
console.log(redondear(4.7, 'abajo')); // 4
console.log(redondear(4.5, 'cercano')); // 5
console.log('\n');

// EJERCICIO 10: Generar Número Aleatorio en Rango
// Crea una función que genere un número entero aleatorio entre min y max (inclusivo)
console.log(
	'--- EJERCICIO 10: Generar Número Aleatorio en Rango ---',
);

function numeroAleatorio(min, max) {
	// Tu código aquí
	// Pistas: Math.random(), Math.floor()
}

// Prueba tu función (los resultados variarán)
console.log(numeroAleatorio(1, 10)); // Entre 1 y 10
console.log(numeroAleatorio(50, 100)); // Entre 50 y 100
console.log(numeroAleatorio(1, 6)); // Entre 1 y 6 (como un dado)
console.log('\n');

// EJERCICIO 11: Calcular Área de Círculo
// Crea una función que calcule el área de un círculo dado su radio
console.log('--- EJERCICIO 11: Calcular Área de Círculo ---');

function areaCirculo(radio) {
	// Tu código aquí
	// Fórmula: π * r²
	// Pistas: Math.PI, Math.pow() o **
	// Redondea a 2 decimales
}

// Prueba tu función
console.log(areaCirculo(5)); // 78.54
console.log(areaCirculo(10)); // 314.16
console.log(areaCirculo(3)); // 28.27
console.log('\n');

// EJERCICIO 12: Calcular Distancia entre Puntos
// Crea una función que calcule la distancia entre dos puntos (x1,y1) y (x2,y2)
console.log('--- EJERCICIO 12: Calcular Distancia entre Puntos ---');

function distancia(x1, y1, x2, y2) {
	// Tu código aquí
	// Fórmula: √((x2-x1)² + (y2-y1)²)
	// Pistas: Math.pow(), Math.sqrt()
	// Redondea a 2 decimales
}

// Prueba tu función
console.log(distancia(0, 0, 3, 4)); // 5.00
console.log(distancia(1, 1, 4, 5)); // 5.00
console.log(distancia(0, 0, 1, 1)); // 1.41
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO - Date
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 13: Calcular Edad
// Crea una función que calcule la edad de una persona dada su fecha de nacimiento
console.log('--- EJERCICIO 13: Calcular Edad ---');

function calcularEdad(fechaNacimiento) {
	// Tu código aquí
	// fechaNacimiento es un objeto Date
	// Pistas: new Date(), getFullYear(), getMonth(), getDate()
}

// Prueba tu función
let fecha1 = new Date(2000, 0, 1); // 1 de enero de 2000
console.log(calcularEdad(fecha1)); // Depende de la fecha actual

let fecha2 = new Date(1990, 5, 15); // 15 de junio de 1990
console.log(calcularEdad(fecha2));
console.log('\n');

// EJERCICIO 14: Formatear Fecha en Español
// Crea una función que formatee una fecha en formato: "DD de MMMM de YYYY"
console.log('--- EJERCICIO 14: Formatear Fecha en Español ---');

function formatearFechaEspanol(fecha) {
	// Tu código aquí
	// Ejemplo: "19 de octubre de 2025"
	// Pistas: getDate(), getMonth() (usar array de meses), getFullYear()
}

// Prueba tu función
let fechaEjemplo = new Date(2025, 9, 19); // 19 de octubre de 2025
console.log(formatearFechaEspanol(fechaEjemplo)); // "19 de octubre de 2025"
console.log('\n');

// EJERCICIO 15: Días hasta Navidad
// Crea una función que calcule cuántos días faltan hasta Navidad
console.log('--- EJERCICIO 15: Días hasta Navidad ---');

function diasHastaNavidad() {
	// Tu código aquí
	// Navidad: 25 de diciembre del año actual o siguiente
	// Pistas: new Date(), getTime(), calcular diferencia en días
}

// Prueba tu función
console.log(`Faltan ${diasHastaNavidad()} días hasta Navidad`);
console.log('\n');

// EJERCICIO 16: Verificar si es Fin de Semana
// Crea una función que verifique si una fecha cae en fin de semana
console.log('--- EJERCICIO 16: Verificar si es Fin de Semana ---');

function esFinDeSemana(fecha) {
	// Tu código aquí
	// Pistas: getDay() (0=domingo, 6=sábado)
}

// Prueba tu función
let sabado = new Date(2025, 9, 18); // Sábado
let domingo = new Date(2025, 9, 19); // Domingo
let lunes = new Date(2025, 9, 20); // Lunes

console.log(esFinDeSemana(sabado)); // true
console.log(esFinDeSemana(domingo)); // true
console.log(esFinDeSemana(lunes)); // false
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO-AVANZADO - JSON
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 17: Clonar Objeto
// Crea una función que clone un objeto profundamente usando JSON
console.log('--- EJERCICIO 17: Clonar Objeto ---');

function clonarObjeto(objeto) {
	// Tu código aquí
	// Pistas: JSON.stringify(), JSON.parse()
}

// Prueba tu función
let original = {
	nombre: 'Ana',
	edad: 25,
	hobbies: ['leer', 'viajar'],
};
let copia = clonarObjeto(original);
copia.nombre = 'Carlos';
copia.hobbies.push('programar');

console.log(original.nombre); // "Ana" (no debe cambiar)
console.log(original.hobbies.length); // 2 (no debe cambiar)
console.log(copia.nombre); // "Carlos"
console.log(copia.hobbies.length); // 3
console.log('\n');

// EJERCICIO 18: Guardar y Recuperar de LocalStorage
// Crea funciones para guardar y recuperar objetos del localStorage
console.log(
	'--- EJERCICIO 18: Guardar y Recuperar de LocalStorage ---',
);

function guardarEnStorage(clave, objeto) {
	// Tu código aquí
	// Pistas: localStorage.setItem(), JSON.stringify()
}

function recuperarDeStorage(clave) {
	// Tu código aquí
	// Pistas: localStorage.getItem(), JSON.parse()
	// Retorna null si no existe
}

// Prueba tus funciones
let usuario = { nombre: 'Ana', edad: 25 };
guardarEnStorage('usuario', usuario);

let usuarioRecuperado = recuperarDeStorage('usuario');
console.log(usuarioRecuperado); // { nombre: "Ana", edad: 25 }

let noExiste = recuperarDeStorage('noExiste');
console.log(noExiste); // null
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL AVANZADO - Combinación de Built-in Objects
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 19: Validador de Email
// Crea una función que valide si un email tiene formato correcto
console.log('--- EJERCICIO 19: Validador de Email ---');

function validarEmail(email) {
	// Tu código aquí
	// Debe contener:
	// - Al menos un carácter antes del @
	// - Símbolo @
	// - Al menos un carácter después del @
	// - Un punto (.)
	// - Al menos 2 caracteres después del punto
	// Pistas: includes(), indexOf(), split(), trim(), toLowerCase()
}

// Prueba tu función
console.log(validarEmail('ana@mail.com')); // true
console.log(validarEmail('correo@dominio.es')); // true
console.log(validarEmail('invalido')); // false
console.log(validarEmail('@mail.com')); // false
console.log(validarEmail('ana@')); // false
console.log('\n');

// EJERCICIO 20: Sistema de Estadísticas de Texto
// Crea una función que analice un texto y retorne estadísticas completas
console.log('--- EJERCICIO 20: Sistema de Estadísticas de Texto ---');

function analizarTexto(texto) {
	// Tu código aquí
	// Retorna un objeto con:
	// - caracteres: número total de caracteres
	// - caracteressinEspacios: caracteres sin contar espacios
	// - palabras: número de palabras
	// - lineas: número de líneas (separadas por \n)
	// - oraciones: número de oraciones (terminan en . ! ?)
	// - palabraMasLarga: la palabra más larga
	// - palabraMasCorta: la palabra más corta
	// - palabrasDuplicadas: array de palabras que aparecen más de una vez
}

// Prueba tu función
let textoEjemplo = `JavaScript es un lenguaje increíble.
JavaScript permite crear aplicaciones web.
Es muy popular y versátil!`;

let estadisticas = analizarTexto(textoEjemplo);
console.log(estadisticas);
/*
Debe mostrar algo como:
{
  caracteres: 123,
  caracteresSinEspacios: 98,
  palabras: 15,
  lineas: 3,
  oraciones: 3,
  palabraMasLarga: "JavaScript",
  palabraMasCorta: "un",
  palabrasDuplicadas: ["JavaScript", "es"]
}
*/
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// 🎯 DESAFÍO FINAL
// ══════════════════════════════════════════════════════════════════════════════

console.log('=== 🎯 DESAFÍO FINAL ===');
console.log('Crea un Sistema de Gestión de Eventos\n');

/*
DESAFÍO: Sistema de Gestión de Eventos

Crea un objeto EventManager con los siguientes métodos:

1. agregarEvento(nombre, fecha, ubicacion, asistentes)
   - Guarda el evento en localStorage
   - fecha debe ser un objeto Date
   - asistentes es un array de nombres

2. listarEventos()
   - Retorna todos los eventos guardados
   - Ordena por fecha (más próximo primero)

3. obtenerEvento(nombre)
   - Retorna un evento específico por nombre

4. eventosPorMes(mes, año)
   - Retorna eventos de un mes específico
   - mes: 0-11 (enero-diciembre)

5. calcularDiasParaEvento(nombreEvento)
   - Calcula cuántos días faltan para un evento
   - Retorna número positivo si es futuro, negativo si ya pasó

6. formatearEvento(nombreEvento)
   - Retorna string formateado con la información del evento
   - Formato: "NOMBRE - DD/MM/YYYY - UBICACION - X asistentes"

7. estadisticasEventos()
   - Retorna objeto con:
     * totalEventos: número total
     * eventoMasCercano: nombre del evento más próximo
     * totalAsistentes: suma de todos los asistentes
     * promedioAsistentes: promedio de asistentes por evento

Ejemplo de uso:

let manager = new EventManager();

manager.agregarEvento(
	"Conferencia JavaScript",
	new Date(2025, 10, 15),
	"Madrid",
	["Ana", "Carlos", "Luis"]
);

manager.agregarEvento(
	"Taller de React",
	new Date(2025, 9, 25),
	"Barcelona",
	["María", "Pedro"]
);

console.log(manager.listarEventos());
console.log(manager.calcularDiasParaEvento("Taller de React"));
console.log(manager.formatearEvento("Conferencia JavaScript"));
console.log(manager.estadisticasEventos());
*/

class EventManager {
	// Tu código aquí
	// Implementa todos los métodos descritos arriba
}

// Prueba tu sistema
let manager = new EventManager();

manager.agregarEvento(
	'Conferencia JavaScript',
	new Date(2025, 10, 15),
	'Madrid',
	['Ana', 'Carlos', 'Luis', 'María'],
);

manager.agregarEvento(
	'Taller de React',
	new Date(2025, 9, 25),
	'Barcelona',
	['Pedro', 'Juan'],
);

manager.agregarEvento(
	'Meetup Node.js',
	new Date(2025, 11, 1),
	'Valencia',
	['Laura', 'Diego', 'Carmen'],
);

console.log('\n=== LISTA DE EVENTOS ===');
console.log(manager.listarEventos());

console.log('\n=== EVENTO ESPECÍFICO ===');
console.log(manager.obtenerEvento('Taller de React'));

console.log('\n=== EVENTOS DE NOVIEMBRE 2025 ===');
console.log(manager.eventosPorMes(10, 2025)); // Noviembre = 10

console.log('\n=== DÍAS PARA EVENTO ===');
console.log(
	`Días para Taller de React: ${manager.calcularDiasParaEvento(
		'Taller de React',
	)}`,
);

console.log('\n=== EVENTO FORMATEADO ===');
console.log(manager.formatearEvento('Conferencia JavaScript'));

console.log('\n=== ESTADÍSTICAS ===');
console.log(manager.estadisticasEventos());

// ══════════════════════════════════════════════════════════════════════════════
console.log('\n🎉 ¡Ejercicios completados!');
console.log(
	'💡 Recuerda: Los Built-in Objects son herramientas poderosas de JavaScript',
);
// ══════════════════════════════════════════════════════════════════════════════
