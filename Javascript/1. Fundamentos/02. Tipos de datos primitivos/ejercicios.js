// ========================================
// EJERCICIOS DE TIPOS DE DATOS PRIMITIVOS
// ========================================
// Completa cada ejercicio siguiendo las instrucciones
// Trabaja con: Number, String, Boolean, Undefined, Null, Symbol, BigInt

console.log('=== EJERCICIOS DE TIPOS DE DATOS PRIMITIVOS ===\n');

// ==========================================
// EJERCICIOS NIVEL BÁSICO (1-8)
// ==========================================

/* 
EJERCICIO 1: Identificación de tipos
Declara una variable de cada tipo primitivo y usa typeof para verificar su tipo.
Imprime cada variable y su tipo.
*/

// Tu código aquí

/* 
EJERCICIO 2: Operaciones con Number
Declara dos números decimales: precio1 = 45.99 y precio2 = 78.50
Calcula e imprime:
- La suma
- La resta
- El promedio
- El total con IVA del 21%
*/

// Tu código aquí

/* 
EJERCICIO 3: Interpolación de strings
Crea variables para: nombre, edad, profesión
Usa template literals para crear un mensaje de presentación bien formateado.
Ejemplo: "Hola, me llamo Juan, tengo 25 años y soy desarrollador"
*/

// Tu código aquí

/* 
EJERCICIO 4: Valores especiales de Number
Experimenta con:
- Infinity (divide 1 entre 0)
- -Infinity (divide -1 entre 0)
- NaN (divide "texto" entre 2)
Imprime cada resultado y verifica con isNaN()
*/

// Tu código aquí

/* 
EJERCICIO 5: Operaciones con strings
Declara tu nombre completo en una variable.
Usa propiedades/métodos para obtener:
- La longitud
- El primer carácter
- El último carácter
- Todo en mayúsculas
*/

// Tu código aquí

/* 
EJERCICIO 6: Booleanos y comparaciones
Declara dos variables: edad1 = 20 y edad2 = 18
Crea variables booleanas que guarden el resultado de:
- edad1 es mayor que edad2
- edad1 es igual a edad2
- edad1 es menor o igual que edad2
Imprime cada resultado.
*/

// Tu código aquí

/* 
EJERCICIO 7: Undefined vs Null
Declara dos variables:
- Una sin inicializar (será undefined)
- Otra con valor null
Imprime ambas y sus tipos.
Compara con == y ===, explica la diferencia.
*/

// Tu código aquí

/* 
EJERCICIO 8: Concatenación vs suma
Experimenta con:
- "10" + "20" (concatenación)
- 10 + 20 (suma)
- "10" + 20 (mixto)
- "10" - 5 (resta con string)
Imprime cada resultado y explica qué sucede.
*/

// Tu código aquí

// ==========================================
// EJERCICIOS NIVEL INTERMEDIO (9-15)
// ==========================================

/* 
EJERCICIO 9: Conversión explícita a Number
Tienes estos strings: "100", "45.75", "abc", "123abc"
Conviértelos a número usando Number() y parseInt()
Verifica cuáles producen NaN.
*/

// Tu código aquí

/* 
EJERCICIO 10: Conversión a String
Tienes estos valores: 42, true, null, undefined
Conviértelos a string usando String() y toString() (cuando sea posible)
Imprime los resultados.
*/

// Tu código aquí

/* 
EJERCICIO 11: Valores truthy y falsy
Crea un array con valores: 0, "", "0", false, null, undefined, NaN, 1, "texto"
Usa Boolean() para convertir cada uno e imprime si es truthy o falsy.
*/

// Tu código aquí

/* 
EJERCICIO 12: Precisión de decimales
Calcula 0.1 + 0.2 y guárdalo en una variable.
Imprime el resultado (verás un problema de precisión).
Resuélvelo usando toFixed() y Math.round().
*/

// Tu código aquí

/* 
EJERCICIO 13: Template literals multilínea
Crea una variable con una factura usando template literals.
Debe incluir:
- Encabezado
- Varios ítems con precios
- Total
Usa saltos de línea y formato adecuado.
*/

// Tu código aquí

/* 
EJERCICIO 14: Caracteres especiales
Crea strings que incluyan:
- Saltos de línea (\n)
- Tabulaciones (\t)
- Comillas dentro del string
- Una ruta de archivo con barras invertidas
Imprime cada uno.
*/

// Tu código aquí

/* 
EJERCICIO 15: Validación de tipos
Crea una función que reciba un parámetro y devuelva un mensaje indicando:
- Si es un número válido (no NaN)
- Si es un string no vacío
- Si es un boolean
- Si es null
- Si es undefined
Pruébala con diferentes valores.
*/

// Tu código aquí

// ==========================================
// EJERCICIOS NIVEL AVANZADO (16-20)
// ==========================================

/* 
EJERCICIO 16: Sistema de validación de edad
Crea una función que reciba una edad (puede ser string o número).
Debe:
- Convertirla a número
- Validar que sea un número válido
- Verificar que esté entre 0 y 120
- Retornar un objeto con: { valido: boolean, mensaje: string, edad: number }
Pruébala con: "25", 150, "abc", -5, 30
*/

// Tu código aquí

/* 
EJERCICIO 17: Calculadora de propinas con validación
Crea una función que calcule propinas.
Recibe: monto (puede ser string o número) y porcentaje (número).
Debe:
- Validar que monto se pueda convertir a número
- Validar que porcentaje sea un número entre 0 y 100
- Calcular y retornar: { valido: boolean, propina: number, total: number }
*/

// Tu código aquí

/* 
EJERCICIO 18: Formateador de moneda
Crea una función que reciba un número y lo formatee como moneda.
Debe:
- Redondear a 2 decimales
- Agregar símbolo de dólar
- Separar miles con comas
Ejemplo: 1234.567 → "$1,234.57"
*/

// Tu código aquí

/* 
EJERCICIO 19: Comparador de tipos
Crea una función que reciba dos valores y retorne:
- Si son del mismo tipo
- Si son iguales con ==
- Si son iguales con ===
- Una explicación de la diferencia
Pruébala con: (5, "5"), (null, undefined), (0, false)
*/

// Tu código aquí

/* 
EJERCICIO 20: Sistema de puntos con BigInt
Imagina un juego con puntos muy grandes.
Crea variables BigInt para:
- Puntos del jugador 1: 9007199254740991n + 1000n
- Puntos del jugador 2: 9007199254740991n + 2000n
Calcula:
- La diferencia de puntos
- El total combinado
- Quién tiene más puntos
Nota: No puedes usar Number para estos valores sin perder precisión.
*/

// Tu código aquí

// ==========================================
// ¡EJERCICIOS COMPLETADOS!
// ==========================================
console.log('\n=== FIN DE LOS EJERCICIOS ===');
console.log(
	'Has practicado con todos los tipos de datos primitivos de JavaScript.',
);
