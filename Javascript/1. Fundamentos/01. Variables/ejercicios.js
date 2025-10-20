// ========================================
// EJERCICIOS DE VARIABLES EN JAVASCRIPT
// ========================================
// Completa cada ejercicio siguiendo las instrucciones
// Usa const, let según corresponda (evita var)

console.log('=== EJERCICIOS DE VARIABLES ===\n');

// ==========================================
// EJERCICIOS NIVEL BÁSICO (1-8)
// ==========================================

/* 
EJERCICIO 1: Declaración básica
Declara tres variables: nombre (tu nombre), edad (tu edad), y ciudad (tu ciudad).
Imprime un mensaje que diga: "Me llamo [nombre], tengo [edad] años y vivo en [ciudad]"
*/

// Tu código aquí

/* 
EJERCICIO 2: Constantes de configuración
Crea constantes para:
- IVA (21%)
- Nombre de la empresa ("TechStore")
- Año de fundación (2020)
Intenta reasignar una de las constantes y observa qué sucede (comenta la línea después)
*/

// Tu código aquí

/* 
EJERCICIO 3: Operaciones con let
Declara una variable 'saldo' con valor inicial 1000.
Simula 3 transacciones: suma 500, resta 200, suma 300.
Imprime el saldo después de cada transacción.
*/

// Tu código aquí

/* 
EJERCICIO 4: Alcance de bloque (block scope)
Crea una variable 'mensaje' con el valor "Global".
Dentro de un bloque if (true), declara otra variable 'mensaje' con valor "Local".
Imprime ambos mensajes (dentro y fuera del bloque) y explica el resultado.
*/

// Tu código aquí

/* 
EJERCICIO 5: Nomenclatura
Crea variables con nombres descriptivos para un sistema de biblioteca:
- Título del libro
- Autor
- Año de publicación
- Disponible (booleano)
- Número de páginas
Imprime toda la información del libro.
*/

// Tu código aquí

/* 
EJERCICIO 6: Múltiples declaraciones
Declara 3 productos con sus precios en una sola línea usando comas.
Luego calcula e imprime el precio total de los 3 productos.
*/

// Tu código aquí

/* 
EJERCICIO 7: Reasignación
Crea una variable 'estadoPedido' con valor "pendiente".
Simula el proceso de un pedido cambiando el estado a:
- "procesando"
- "enviado"
- "entregado"
Imprime el estado después de cada cambio.
*/

// Tu código aquí

/* 
EJERCICIO 8: Constantes con objetos
Crea una constante 'usuario' con propiedades: nombre, email, edad.
Modifica la edad del usuario (debe funcionar).
Intenta reasignar todo el objeto usuario (debe dar error - comenta la línea).
*/

// Tu código aquí

// ==========================================
// EJERCICIOS NIVEL INTERMEDIO (9-15)
// ==========================================

/* 
EJERCICIO 9: Calculadora de descuentos
Declara constantes para:
- Precio original: 150
- Porcentaje de descuento: 20
Calcula y muestra:
- Monto del descuento
- Precio final
*/

// Tu código aquí

/* 
EJERCICIO 10: Sistema de puntos
Un cliente comienza con 0 puntos.
Por cada compra gana puntos:
- Compra 1: 50 puntos
- Compra 2: 30 puntos
- Compra 3: 70 puntos
- Canjea 40 puntos
Muestra los puntos después de cada operación y el total final.
*/

// Tu código aquí

/* 
EJERCICIO 11: Conversor de temperatura
Crea una variable con una temperatura en Celsius (25).
Calcula y muestra su equivalente en:
- Fahrenheit: (C × 9/5) + 32
- Kelvin: C + 273.15
*/

// Tu código aquí

/* 
EJERCICIO 12: Cálculo de propina
Declara variables para:
- Monto de la cuenta: 85
- Porcentaje de propina: 15%
Calcula y muestra:
- Monto de la propina
- Total a pagar
Si el total es mayor a 100, aplica un descuento adicional de 5.
*/

// Tu código aquí

/* 
EJERCICIO 13: Gestión de inventario
Declara variables para un producto:
- Stock inicial: 100
- Ventas del día: 15
- Devoluciones: 3
- Nueva llegada: 50
Calcula el stock final después de todas las operaciones.
*/

// Tu código aquí

/* 
EJERCICIO 14: Cálculo de edad
Declara constantes:
- Año actual: 2025
- Año de nacimiento: 1995
Calcula la edad y muestra un mensaje personalizado según la edad:
- Menor de 18: "Eres menor de edad"
- Entre 18 y 65: "Eres adulto"
- Mayor de 65: "Eres adulto mayor"
*/

// Tu código aquí

/* 
EJERCICIO 15: Calculadora de IMC
Declara variables para:
- Peso en kg: 70
- Altura en metros: 1.75
Calcula el IMC (peso / altura²) y muestra:
- El valor del IMC
- Clasificación:
  * Bajo peso: < 18.5
  * Normal: 18.5 - 24.9
  * Sobrepeso: 25 - 29.9
  * Obesidad: >= 30
*/

// Tu código aquí

// ==========================================
// EJERCICIOS NIVEL AVANZADO (16-20)
// ==========================================

/* 
EJERCICIO 16: Sistema de descuentos por cantidad
Precio unitario: 10
Reglas de descuento:
- 1-10 unidades: sin descuento
- 11-50 unidades: 10% descuento
- 51+ unidades: 20% descuento

Calcula el total para pedidos de: 5, 25 y 60 unidades
*/

// Tu código aquí

/* 
EJERCICIO 17: Calculadora de salario neto
Declara:
- Salario bruto: 3000
- Deducciones:
  * Seguro social: 7%
  * Impuesto sobre renta: 15%
  * Otros: 50 (valor fijo)
Calcula y muestra:
- Total de deducciones
- Salario neto
*/

// Tu código aquí

/* 
EJERCICIO 18: Sistema de envío
Precio del producto: 80
Reglas de envío:
- Compras < 50: envío 10
- Compras 50-100: envío 5
- Compras > 100: envío gratis

Además, si es cliente premium (true), el envío es gratis siempre.
Calcula el costo total incluyendo envío.
*/

// Tu código aquí

/* 
EJERCICIO 19: Conversión de monedas
Tienes las siguientes cantidades:
- Dólares: 100
- Euros: 50
- Libras: 30

Tasas de cambio a tu moneda local:
- 1 USD = 20
- 1 EUR = 22
- 1 GBP = 25

Calcula el total en tu moneda local.
*/

// Tu código aquí

/* 
EJERCICIO 20: Sistema de reservas de hotel
Datos de la reserva:
- Precio por noche: 120
- Número de noches: 4
- Número de huéspedes: 2
- Temporada alta (boolean): true

Reglas:
- Huésped adicional (más de 1): +20 por noche
- Temporada alta: +30% al total
- Si la estadía es mayor a 3 noches: -10% descuento (aplicar antes del cargo de temporada)
- IVA: 21% (aplicar al final)

Calcula y muestra:
- Subtotal
- Descuento por estadía larga (si aplica)
- Cargo por temporada (si aplica)
- IVA
- Total final
*/

// Tu código aquí

// ==========================================
// ¡EJERCICIOS COMPLETADOS!
// ==========================================
console.log('\n=== FIN DE LOS EJERCICIOS ===');
console.log('Revisa tus respuestas y compáralas con las soluciones.');
