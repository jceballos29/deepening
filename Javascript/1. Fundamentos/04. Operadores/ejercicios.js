// ========================================
// EJERCICIOS DE OPERADORES EN JAVASCRIPT
// ========================================
// Completa cada ejercicio aplicando los operadores correspondientes

console.log('=== EJERCICIOS DE OPERADORES ===\n');

// ==========================================
// EJERCICIOS NIVEL BÁSICO (1-8)
// ==========================================

/* 
EJERCICIO 1: Operaciones aritméticas básicas
Declara dos números: a = 15 y b = 4
Calcula e imprime:
- Suma
- Resta
- Multiplicación
- División
- Módulo (resto)
- Potencia (a elevado a b)
*/

// Tu código aquí

/* 
EJERCICIO 2: Operadores de asignación
Declara una variable saldo = 1000
Realiza las siguientes operaciones usando operadores de asignación:
- Suma 250
- Resta 100
- Multiplica por 1.05 (añadir 5% de interés)
- Divide entre 2
Imprime el saldo después de cada operación.
*/

// Tu código aquí

/* 
EJERCICIO 3: Comparaciones básicas
Declara: edad1 = 25, edad2 = 30
Compara usando todos los operadores de comparación:
==, ===, !=, !==, >, <, >=, <=
Imprime cada resultado con un mensaje descriptivo.
*/

// Tu código aquí

/* 
EJERCICIO 4: Comparación estricta vs flexible
Compara los siguientes pares con == y ===:
- 5 y "5"
- 0 y false
- null y undefined
- "" y 0
Imprime los resultados y explica las diferencias.
*/

// Tu código aquí

/* 
EJERCICIO 5: Operadores lógicos AND
Declara: tieneLicencia = true, esMayorDeEdad = true, tieneExperiencia = false
Evalúa:
- tieneLicencia && esMayorDeEdad
- tieneLicencia && esMayorDeEdad && tieneExperiencia
- esMayorDeEdad && !tieneExperiencia
Imprime cada resultado.
*/

// Tu código aquí

/* 
EJERCICIO 6: Operadores lógicos OR
Declara: esAdmin = false, esModerador = false, esUsuario = true
Evalúa:
- esAdmin || esModerador
- esAdmin || esModerador || esUsuario
- esAdmin || !esUsuario
Imprime cada resultado.
*/

// Tu código aquí

/* 
EJERCICIO 7: Incremento y decremento
Declara: contador = 10
Muestra el valor de:
- contador++ (post-incremento)
- ++contador (pre-incremento)
- contador-- (post-decremento)
- --contador (pre-decremento)
Imprime el valor antes y después de cada operación.
*/

// Tu código aquí

/* 
EJERCICIO 8: Operador ternario básico
Declara: temperatura = 25
Usa el operador ternario para asignar a una variable el mensaje:
- "Hace calor" si temperatura > 30
- "Temperatura agradable" en caso contrario
Imprime el resultado.
*/

// Tu código aquí

// ==========================================
// EJERCICIOS NIVEL INTERMEDIO (9-15)
// ==========================================

/* 
EJERCICIO 9: Calculadora de IMC
Declara: peso = 70 (kg), altura = 1.75 (m)
Calcula el IMC usando: peso / (altura ** 2)
Usa el operador ternario para determinar la categoría:
- "Bajo peso" si IMC < 18.5
- "Normal" si IMC < 25
- "Sobrepeso" en caso contrario
*/

// Tu código aquí

/* 
EJERCICIO 10: Validación de contraseña
Declara: password = "abc123", longitudMinima = 8
Verifica que:
- La longitud sea >= longitudMinima
- Contenga al menos un número (usa includes)
Usa operadores lógicos para determinar si es válida.
*/

// Tu código aquí

/* 
EJERCICIO 11: Sistema de descuentos
Declara: precioOriginal = 150, cantidadComprada = 5
Calcula el descuento:
- 10% si cantidad >= 3
- 15% si cantidad >= 5
- 20% si cantidad >= 10
Usa operadores ternarios anidados o if-else.
*/

// Tu código aquí

/* 
EJERCICIO 12: Cálculo de propina inteligente
Declara: montoCuenta = 85, calidadServicio = "excelente"
Calcula la propina:
- 20% si servicio es "excelente"
- 15% si servicio es "bueno"
- 10% en otros casos
Calcula el total a pagar.
*/

// Tu código aquí

/* 
EJERCICIO 13: Verificar número par o impar
Declara varios números: 7, 14, 23, 50
Para cada uno, usa el operador módulo para determinar si es par o impar.
Imprime el resultado de cada número.
*/

// Tu código aquí

/* 
EJERCICIO 14: Precedencia de operadores
Calcula el resultado de estas expresiones:
- 10 + 5 * 2
- (10 + 5) * 2
- 10 + 5 * 2 ** 2
- (10 + 5) * 2 ** 2
Imprime y explica el orden de evaluación.
*/

// Tu código aquí

/* 
EJERCICIO 15: Short-circuit con &&
Declara: usuario = null
Intenta acceder a usuario.nombre usando short-circuit:
const nombre = usuario && usuario.nombre;
Prueba con usuario = { nombre: "Ana" } y usuario = null
Explica qué sucede en cada caso.
*/

// Tu código aquí

// ==========================================
// EJERCICIOS NIVEL AVANZADO (16-20)
// ==========================================

/* 
EJERCICIO 16: Sistema de permisos complejo
Declara:
- esAdmin = false
- esPropietario = true  
- tienePermisoEscritura = true
- recursoPublico = false

Un usuario puede editar si:
- Es admin, O
- Es propietario Y tiene permiso de escritura, O
- El recurso es público Y tiene permiso de escritura

Evalúa si puede editar usando operadores lógicos.
*/

// Tu código aquí

/* 
EJERCICIO 17: Calculadora de precio final completa
Declara:
- precioBase = 100
- esBlackFriday = true (50% descuento)
- esClienteVIP = true (5% adicional)
- cantidadProductos = 3
- envioGratis si total > 150

Calcula:
1. Subtotal (precio * cantidad)
2. Descuento Black Friday (si aplica)
3. Descuento VIP sobre el precio con descuento (si aplica)
4. Costo de envío (10 o 0)
5. Total final

Usa operadores de asignación y ternarios.
*/

// Tu código aquí

/* 
EJERCICIO 18: Validación de rango de edad
Declara: edad = 45
Determina la categoría usando operadores lógicos:
- "Niño" si 0-12
- "Adolescente" si 13-17
- "Adulto joven" si 18-35
- "Adulto" si 36-60
- "Adulto mayor" si > 60

Usa comparaciones y operadores lógicos combinados.
*/

// Tu código aquí

/* 
EJERCICIO 19: Sistema de puntos de fidelidad
Un cliente tiene: compras = 1250, añosCliente = 3
Calcula puntos:
- Base: 1 punto por cada $10 de compra
- Bonus: +50% si es cliente por más de 2 años
- Bonus: +25% adicional si compras > 1000
- Bonus: +10% adicional si compras > 2000

Calcula los puntos totales usando operadores aritméticos y lógicos.
*/

// Tu código aquí

/* 
EJERCICIO 20: Conversión de calificaciones
Declara: puntuacion = 87
Convierte a letra usando operadores:
- "A" si >= 90
- "B" si >= 80
- "C" si >= 70
- "D" si >= 60
- "F" si < 60

Además, añade + o - según:
- + si el residuo (puntuacion % 10) >= 7 y no es A
- - si el residuo <= 3 y no es F

Ejemplo: 87 = "B+", 83 = "B", 80 = "B-"
*/

// Tu código aquí

// ==========================================
// ¡EJERCICIOS COMPLETADOS!
// ==========================================
console.log('\n=== FIN DE LOS EJERCICIOS ===');
console.log('¡Has practicado todos los operadores de JavaScript!');
