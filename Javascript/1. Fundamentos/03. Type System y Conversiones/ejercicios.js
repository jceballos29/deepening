// ══════════════════════════════════════════════════════════════════════════════
// 🔄 EJERCICIOS: TYPE SYSTEM Y CONVERSIONES EN JAVASCRIPT
// ══════════════════════════════════════════════════════════════════════════════

/*
📋 INSTRUCCIONES:
- Completa cada ejercicio siguiendo las indicaciones
- Usa console.log() para verificar tus resultados
- Los ejercicios están ordenados de básico a avanzado
- Practica conversiones explícitas y comparaciones estrictas
*/

console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('🔄 EJERCICIOS: TYPE SYSTEM Y CONVERSIONES');
console.log(
	'═══════════════════════════════════════════════════════════\n',
);

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL BÁSICO - typeof y Tipos Primitivos
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 1: Identificar Tipos
// Crea una función que reciba un valor y retorne su tipo usando typeof
console.log('--- EJERCICIO 1: Identificar Tipos ---');

function identificarTipo(valor) {
	// Tu código aquí
}

// Prueba tu función
console.log(identificarTipo(42)); // Debe mostrar: "number"
console.log(identificarTipo('Hola')); // Debe mostrar: "string"
console.log(identificarTipo(true)); // Debe mostrar: "boolean"
console.log(identificarTipo(undefined)); // Debe mostrar: "undefined"
console.log('\n');

// EJERCICIO 2: Verificador de String
// Crea una función que verifique si un valor es de tipo string
console.log('--- EJERCICIO 2: Verificador de String ---');

function esString(valor) {
	// Tu código aquí
}

// Prueba tu función
console.log(esString('JavaScript')); // true
console.log(esString(123)); // false
console.log(esString(true)); // false
console.log('\n');

// EJERCICIO 3: Verificador de Number
// Crea una función que verifique si un valor es de tipo number Y no es NaN
console.log('--- EJERCICIO 3: Verificador de Number ---');

function esNumeroValido(valor) {
	// Tu código aquí
	// Pista: debes verificar typeof y usar isNaN()
}

// Prueba tu función
console.log(esNumeroValido(42)); // true
console.log(esNumeroValido('42')); // false
console.log(esNumeroValido(NaN)); // false
console.log('\n');

// EJERCICIO 4: Detector de Null
// Crea una función que detecte correctamente si un valor es null
// (Recuerda: typeof null retorna "object")
console.log('--- EJERCICIO 4: Detector de Null ---');

function esNull(valor) {
	// Tu código aquí
}

// Prueba tu función
console.log(esNull(null)); // true
console.log(esNull(undefined)); // false
console.log(esNull(0)); // false
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL BÁSICO-INTERMEDIO - Conversiones Explícitas
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 5: Convertir a String
// Crea una función que convierta cualquier valor a string usando String()
console.log('--- EJERCICIO 5: Convertir a String ---');

function convertirAString(valor) {
	// Tu código aquí
}

// Prueba tu función
console.log(convertirAString(123)); // "123"
console.log(convertirAString(true)); // "true"
console.log(convertirAString(null)); // "null"
console.log('\n');

// EJERCICIO 6: Convertir a Number
// Crea una función que convierta un string a number usando Number()
console.log('--- EJERCICIO 6: Convertir a Number ---');

function convertirANumber(str) {
	// Tu código aquí
}

// Prueba tu función
console.log(convertirANumber('456')); // 456
console.log(convertirANumber('3.14')); // 3.14
console.log(convertirANumber('abc')); // NaN
console.log('\n');

// EJERCICIO 7: Convertir a Boolean
// Crea una función que convierta un valor a boolean usando Boolean()
console.log('--- EJERCICIO 7: Convertir a Boolean ---');

function convertirABoolean(valor) {
	// Tu código aquí
}

// Prueba tu función
console.log(convertirABoolean(1)); // true
console.log(convertirABoolean(0)); // false
console.log(convertirABoolean('Hola')); // true
console.log(convertirABoolean('')); // false
console.log('\n');

// EJERCICIO 8: parseInt vs parseFloat
// Crea una función que use parseInt y otra que use parseFloat
console.log('--- EJERCICIO 8: parseInt vs parseFloat ---');

function extraerEntero(str) {
	// Tu código aquí - usa parseInt con base 10
}

function extraerDecimal(str) {
	// Tu código aquí - usa parseFloat
}

// Prueba tus funciones
console.log(extraerEntero('123.99')); // 123
console.log(extraerDecimal('123.99')); // 123.99
console.log(extraerEntero('99 botellas')); // 99
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO - Truthy y Falsy
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 9: Verificador de Falsy
// Crea una función que verifique si un valor es falsy
console.log('--- EJERCICIO 9: Verificador de Falsy ---');

function esFalsy(valor) {
	// Tu código aquí
	// Pista: usa !valor o Boolean(valor)
}

// Prueba tu función
console.log(esFalsy(0)); // true
console.log(esFalsy('')); // true
console.log(esFalsy(null)); // true
console.log(esFalsy('Hola')); // false
console.log(esFalsy([])); // false (array vacío es truthy!)
console.log('\n');

// EJERCICIO 10: Verificador de Truthy
// Crea una función que verifique si un valor es truthy
console.log('--- EJERCICIO 10: Verificador de Truthy ---');

function esTruthy(valor) {
	// Tu código aquí
}

// Prueba tu función
console.log(esTruthy(1)); // true
console.log(esTruthy('Hola')); // true
console.log(esTruthy([])); // true
console.log(esTruthy(0)); // false
console.log(esTruthy('')); // false
console.log('\n');

// EJERCICIO 11: Contador de Valores Truthy
// Crea una función que cuente cuántos valores truthy hay en un array
console.log('--- EJERCICIO 11: Contador de Valores Truthy ---');

function contarTruthy(array) {
	// Tu código aquí
	// Pista: recorre el array y cuenta los valores truthy
}

// Prueba tu función
console.log(contarTruthy([1, 0, 'Hola', '', true, false, null, 42])); // 4
console.log(contarTruthy([0, false, null, undefined, ''])); // 0
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO - Comparaciones
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 12: Comparación Estricta
// Crea una función que compare dos valores usando === (estricta)
console.log('--- EJERCICIO 12: Comparación Estricta ---');

function compararEstricto(valor1, valor2) {
	// Tu código aquí
	// Retorna true si son idénticos (mismo tipo y valor)
}

// Prueba tu función
console.log(compararEstricto(5, 5)); // true
console.log(compararEstricto(5, '5')); // false (diferentes tipos)
console.log(compararEstricto(0, false)); // false
console.log('\n');

// EJERCICIO 13: Detector de Igualdad Débil Peligrosa
// Crea una función que detecte cuando == daría true pero === daría false
console.log(
	'--- EJERCICIO 13: Detector de Igualdad Débil Peligrosa ---',
);

function esIgualdadPeligrosa(valor1, valor2) {
	// Tu código aquí
	// Retorna true si == da true pero === da false
}

// Prueba tu función
console.log(esIgualdadPeligrosa(5, '5')); // true (peligrosa)
console.log(esIgualdadPeligrosa(0, false)); // true (peligrosa)
console.log(esIgualdadPeligrosa(5, 5)); // false (no peligrosa)
console.log('\n');

// EJERCICIO 14: Comparador Seguro de Números
// Crea una función que compare dos números de forma segura
// Debe convertir strings a números antes de comparar
console.log('--- EJERCICIO 14: Comparador Seguro de Números ---');

function compararNumerosSeguro(num1, num2) {
	// Tu código aquí
	// 1. Convierte ambos a Number
	// 2. Verifica que ambos sean números válidos (no NaN)
	// 3. Compara con ===
}

// Prueba tu función
console.log(compararNumerosSeguro(5, '5')); // true (convierte y compara)
console.log(compararNumerosSeguro('10', '10')); // true
console.log(compararNumerosSeguro('abc', 5)); // false (abc no es número)
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL INTERMEDIO-AVANZADO - Conversiones Complejas
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 15: Convertidor Universal
// Crea una función que convierta un valor al tipo especificado
console.log('--- EJERCICIO 15: Convertidor Universal ---');

function convertirATipo(valor, tipoDestino) {
	// Tu código aquí
	// tipoDestino puede ser: "string", "number", "boolean"
	// Usa if/else o switch para decidir qué conversión hacer
}

// Prueba tu función
console.log(convertirATipo(123, 'string')); // "123"
console.log(convertirATipo('456', 'number')); // 456
console.log(convertirATipo(0, 'boolean')); // false
console.log(convertirATipo('Hola', 'boolean')); // true
console.log('\n');

// EJERCICIO 16: Procesador de Precio
// Crea una función que procese un precio que puede venir en diferentes formatos
console.log('--- EJERCICIO 16: Procesador de Precio ---');

function procesarPrecio(precio) {
	// Tu código aquí
	// 1. Convierte a número usando parseFloat
	// 2. Si es NaN, retorna 0
	// 3. Redondea a 2 decimales
	// 4. Retorna el número
}

// Prueba tu función
console.log(procesarPrecio('123.456')); // 123.46
console.log(procesarPrecio('99.99')); // 99.99
console.log(procesarPrecio('abc')); // 0
console.log(procesarPrecio('  50.5  ')); // 50.5
console.log('\n');

// EJERCICIO 17: Validador de Edad
// Crea una función que valide que una edad sea un número válido entre 0 y 120
console.log('--- EJERCICIO 17: Validador de Edad ---');

function validarEdad(edad) {
	// Tu código aquí
	// 1. Convierte a número
	// 2. Verifica que no sea NaN
	// 3. Verifica que esté entre 0 y 120
	// Retorna true si es válida, false si no
}

// Prueba tu función
console.log(validarEdad(25)); // true
console.log(validarEdad('30')); // true
console.log(validarEdad(-5)); // false
console.log(validarEdad(150)); // false
console.log(validarEdad('abc')); // false
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// NIVEL AVANZADO - Casos Complejos
// ══════════════════════════════════════════════════════════════════════════════

// EJERCICIO 18: Analizador de Tipo Completo
// Crea una función que analice un valor y retorne información detallada
console.log('--- EJERCICIO 18: Analizador de Tipo Completo ---');

function analizarValor(valor) {
	// Tu código aquí
	// Retorna un objeto con:
	// - tipo: el tipo usando typeof
	// - esNull: boolean indicando si es null
	// - esArray: boolean indicando si es array
	// - esTruthy: boolean indicando si es truthy
	// - valorString: el valor convertido a string
}

// Prueba tu función
console.log(analizarValor(42));
// { tipo: "number", esNull: false, esArray: false, esTruthy: true, valorString: "42" }

console.log(analizarValor(null));
// { tipo: "object", esNull: true, esArray: false, esTruthy: false, valorString: "null" }

console.log(analizarValor([1, 2, 3]));
// { tipo: "object", esNull: false, esArray: true, esTruthy: true, valorString: "1,2,3" }
console.log('\n');

// EJERCICIO 19: Validador de Formulario
// Crea una función que valide un objeto con datos de formulario
console.log('--- EJERCICIO 19: Validador de Formulario ---');

function validarFormulario(datos) {
	// Tu código aquí
	// datos es un objeto con: { nombre, edad, email }
	// Retorna un objeto con:
	// - valido: boolean
	// - errores: array de strings con los errores encontrados
	// Validaciones:
	// 1. nombre debe ser string no vacío
	// 2. edad debe ser número entre 18 y 100
	// 3. email debe ser string no vacío
}

// Prueba tu función
console.log(
	validarFormulario({
		nombre: 'Juan',
		edad: 25,
		email: 'juan@mail.com',
	}),
);
// { valido: true, errores: [] }

console.log(
	validarFormulario({ nombre: '', edad: 15, email: 'juan@mail.com' }),
);
// { valido: false, errores: ["Nombre no puede estar vacío", "Edad debe ser entre 18 y 100"] }

console.log(
	validarFormulario({ nombre: 'Ana', edad: 'abc', email: '' }),
);
// { valido: false, errores: ["Edad debe ser un número válido", "Email no puede estar vacío"] }
console.log('\n');

// EJERCICIO 20: Sistema de Conversión y Comparación
// Crea una función que compare dos valores de forma inteligente
console.log(
	'--- EJERCICIO 20: Sistema de Conversión y Comparación ---',
);

function compararInteligente(valor1, valor2) {
	// Tu código aquí
	// Retorna un objeto con:
	// - igualesEstricto: boolean (===)
	// - igualesDebil: boolean (==)
	// - tipo1: tipo de valor1
	// - tipo2: tipo de valor2
	// - mismoTipo: boolean indicando si tienen el mismo tipo
	// - recomendacion: string con recomendación
	// Si son iguales con == pero diferentes con ===:
	//   recomendacion: "Convertir a mismo tipo antes de comparar"
	// Si son iguales con ===:
	//   recomendacion: "Comparación segura"
	// Si son diferentes:
	//   recomendacion: "Valores diferentes"
}

// Prueba tu función
console.log(compararInteligente(5, 5));
// { igualesEstricto: true, igualesDebil: true, tipo1: "number", tipo2: "number",
//   mismoTipo: true, recomendacion: "Comparación segura" }

console.log(compararInteligente(5, '5'));
// { igualesEstricto: false, igualesDebil: true, tipo1: "number", tipo2: "string",
//   mismoTipo: false, recomendacion: "Convertir a mismo tipo antes de comparar" }

console.log(compararInteligente(5, 10));
// { igualesEstricto: false, igualesDebil: false, tipo1: "number", tipo2: "number",
//   mismoTipo: true, recomendacion: "Valores diferentes" }
console.log('\n');

// ══════════════════════════════════════════════════════════════════════════════
// 🎯 DESAFÍO FINAL
// ══════════════════════════════════════════════════════════════════════════════

console.log('=== 🎯 DESAFÍO FINAL ===');
console.log(
	'Crea un sistema completo de validación y conversión de tipos',
);
console.log(
	'que pueda procesar datos de diferentes fuentes (formularios, APIs, etc.)\n',
);

/*
DESAFÍO: Sistema de Procesamiento de Datos

Crea una función procesarDatos(datos, esquema) que:

1. Reciba un objeto 'datos' con valores de cualquier tipo
2. Reciba un objeto 'esquema' que especifica qué tipo debe tener cada campo
3. Convierta cada campo al tipo especificado en el esquema
4. Valide que la conversión fue exitosa
5. Retorne un objeto con:
   - datosConvertidos: objeto con datos convertidos
   - valido: boolean indicando si todo es válido
   - errores: array de errores encontrados

Ejemplo de esquema:
{
	nombre: "string",
	edad: "number",
	activo: "boolean",
	precio: "number"
}

Ejemplo de uso:
let datos = {
	nombre: "Juan",
	edad: "25",
	activo: "true",
	precio: "99.99"
};

let esquema = {
	nombre: "string",
	edad: "number",
	activo: "boolean",
	precio: "number"
};

let resultado = procesarDatos(datos, esquema);
console.log(resultado);
// {
//   datosConvertidos: { nombre: "Juan", edad: 25, activo: true, precio: 99.99 },
//   valido: true,
//   errores: []
// }
*/

function procesarDatos(datos, esquema) {
	// Tu código aquí
	// Este es el ejercicio más complejo - usa todo lo aprendido!
}

// Prueba tu sistema
let datosFormulario = {
	nombre: 'María García',
	edad: '28',
	activo: 'true',
	precio: '149.99',
	cantidad: '5',
};

let esquemaProducto = {
	nombre: 'string',
	edad: 'number',
	activo: 'boolean',
	precio: 'number',
	cantidad: 'number',
};

console.log(procesarDatos(datosFormulario, esquemaProducto));

// ══════════════════════════════════════════════════════════════════════════════
console.log('\n🎉 ¡Ejercicios completados!');
console.log(
	'💡 Recuerda: Siempre usa === y convierte tipos explícitamente',
);
// ══════════════════════════════════════════════════════════════════════════════
