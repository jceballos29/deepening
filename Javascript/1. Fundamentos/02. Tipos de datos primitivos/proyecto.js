// ========================================
// PROYECTO: SISTEMA DE VALIDACIÓN Y PROCESAMIENTO DE DATOS DE FORMULARIO
// ========================================
// Objetivo: Crear un sistema robusto que procese y valide datos de entrada
// de un formulario de registro, manejando diferentes tipos de datos.
//
// CONTEXTO:
// Estás construyendo el backend de validación para un formulario de registro
// de una plataforma de cursos online. Debes procesar y validar todos los datos
// que envía el usuario, manejando conversiones de tipos y casos especiales.

console.log(
	'╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║     SISTEMA DE VALIDACIÓN DE FORMULARIOS            ║',
);
console.log(
	'║         Plataforma de Cursos Online                  ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝\n',
);

// ==========================================
// PARTE 1: DATOS CRUDOS DEL FORMULARIO
// ==========================================
/*
Los formularios HTML envían todos los datos como strings.
Simula los datos que llegarían del formulario:

- nombreCompleto: "  Juan Pérez  " (con espacios al inicio y final)
- email: "juan.perez@email.com"
- edad: "28" (string)
- telefono: "+34-612-345-678"
- aceptaTerminos: "on" (checkbox marcado)
- suscripcionNewsletter: "" (checkbox no marcado)
- pais: "España"
- codigoPostal: "28001"
- precio Curso: "99.99" (string)
- descuento: "15" (porcentaje como string)
*/

console.log('═══ 1. DATOS CRUDOS DEL FORMULARIO ═══');

// Tu código aquí - Declara todas las variables con los valores indicados

// Imprime los datos crudos
console.log('Datos recibidos del formulario:');
// Tu código aquí

// ==========================================
// PARTE 2: LIMPIEZA Y NORMALIZACIÓN DE STRINGS
// ==========================================
/*
Procesa los strings para eliminar espacios innecesarios y normalizar:
- nombreCompleto: elimina espacios al inicio y final con trim()
- email: convierte a minúsculas y elimina espacios
- telefono: elimina guiones y espacios, deja solo números y el +
- pais: elimina espacios y capitaliza correctamente

Guarda los resultados en nuevas variables con el sufijo "Limpio"
*/

console.log('\n═══ 2. LIMPIEZA Y NORMALIZACIÓN ═══');

// Tu código aquí - Limpia y normaliza los strings

// Imprime los datos limpios
// Tu código aquí

// ==========================================
// PARTE 3: CONVERSIÓN DE TIPOS
// ==========================================
/*
Convierte los strings a sus tipos apropiados:
- edad: de string a number
- precioCurso: de string a number
- descuento: de string a number
- aceptaTerminos: de string a boolean (cualquier valor no vacío es true)
- suscripcionNewsletter: de string a boolean (string vacío es false)
- codigoPostal: mantener como string (los códigos postales pueden tener ceros iniciales)

Importante: Valida que las conversiones sean exitosas (que no resulten en NaN)
*/

console.log('\n═══ 3. CONVERSIÓN DE TIPOS ═══');

// Tu código aquí - Realiza las conversiones

// Imprime los valores convertidos y sus tipos
console.log('Datos convertidos:');
// Tu código aquí

// ==========================================
// PARTE 4: VALIDACIONES
// ==========================================
/*
Implementa validaciones para cada campo:

1. Nombre:
   - No debe estar vacío después de limpiar
   - Debe tener al menos 3 caracteres
   - No debe tener números

2. Email:
   - Debe contener un @
   - Debe contener un punto después del @
   - Debe tener al menos 5 caracteres

3. Edad:
   - Debe ser un número válido (no NaN)
   - Debe estar entre 18 y 100

4. Teléfono:
   - Debe tener al menos 9 dígitos

5. Precio del curso:
   - Debe ser un número válido
   - Debe ser mayor que 0

6. Descuento:
   - Debe ser un número válido
   - Debe estar entre 0 y 100

7. Términos:
   - Debe ser true (obligatorio)

Para cada validación, crea una variable booleana (ej: nombreValido)
y un mensaje de error si no es válido (ej: errorNombre)
*/

console.log('\n═══ 4. VALIDACIONES ═══');

// Tu código aquí - Implementa todas las validaciones

// Imprime el resultado de cada validación
console.log('Resultados de validación:');
// Tu código aquí

// ==========================================
// PARTE 5: CÁLCULOS FINANCIEROS
// ==========================================
/*
Si todas las validaciones son correctas, calcula:
- Precio con descuento aplicado
- IVA (21%)
- Precio final (con IVA)
- Ahorro por el descuento

Maneja la precisión decimal correctamente (usa toFixed o redondeo)
*/

console.log('\n═══ 5. CÁLCULOS FINANCIEROS ═══');

// Tu código aquí - Realiza los cálculos si las validaciones pasan

// ==========================================
// PARTE 6: RESUMEN DE VALIDACIÓN
// ==========================================
/*
Crea un resumen completo que indique:
- Si el formulario es válido (todas las validaciones pasaron)
- Lista de errores encontrados
- Número total de errores
*/

console.log('\n═══ 6. RESUMEN DE VALIDACIÓN ═══');

// Tu código aquí - Crea el resumen

// ==========================================
// PARTE 7: GENERACIÓN DE RESPUESTA
// ==========================================
/*
Según el resultado de la validación, genera una respuesta:

Si es VÁLIDO:
- Mensaje de éxito
- Resumen de registro con todos los datos procesados
- Detalles del curso y precio final

Si es INVÁLIDO:
- Mensaje de error
- Lista detallada de todos los problemas encontrados
- Sugerencias para corregir
*/

console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║              RESULTADO DEL PROCESAMIENTO             ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝\n',
);

// Tu código aquí - Genera la respuesta apropiada

// ==========================================
// PARTE 8: FORMATO DE SALIDA PROFESIONAL
// ==========================================
/*
Si el registro es válido, genera un "ticket" de confirmación
bien formateado que incluya:
- Nombre del usuario
- Email de contacto
- Edad
- País
- Detalles del curso (precio original, descuento, precio final)
- Estado de suscripción al newsletter
- Número de confirmación (usa Date.now() convertido a string)

Usa template literals y caracteres especiales para hacerlo visualmente atractivo.
*/

console.log('\n═══ 8. TICKET DE CONFIRMACIÓN ═══');

// Tu código aquí - Genera el ticket si es válido

// ==========================================
// PARTE 9: ESTADÍSTICAS DE TIPOS
// ==========================================
/*
Genera un reporte de tipos de datos utilizados:
- Cuenta cuántas variables son de cada tipo
- Lista las variables por tipo
- Identifica conversiones que se realizaron

Ejemplo de salida:
Numbers: 3 (edad, precioCurso, descuento)
Strings: 5 (nombreLimpio, emailLimpio, etc.)
Booleans: 2 (aceptaTerminos, suscripcionNewsletter)
*/

console.log('\n═══ 9. ESTADÍSTICAS DE TIPOS ═══');

// Tu código aquí - Genera las estadísticas

// ==========================================
// PARTE 10: CASOS ESPECIALES
// ==========================================
/*
Prueba el sistema con casos especiales:
1. ¿Qué pasa si edad es "abc"?
2. ¿Qué pasa si el descuento es "150"?
3. ¿Qué pasa si el email no tiene @?
4. ¿Qué pasa si el nombre está vacío?

Crea una función que pruebe estos casos y muestre los resultados.
*/

console.log('\n═══ 10. PRUEBAS DE CASOS ESPECIALES ═══');

// Tu código aquí - Implementa las pruebas

// ==========================================
// FIN DEL PROYECTO
// ==========================================
console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║        SISTEMA DE VALIDACIÓN COMPLETADO             ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

/*
DESAFÍOS ADICIONALES (Opcional):
1. Implementa validación de formato de email con expresiones regulares
2. Añade soporte para múltiples monedas (EUR, USD, GBP)
3. Implementa un sistema de "score" de fortaleza del registro (0-100)
4. Añade validación de nombres con caracteres especiales (tildes, ñ)
5. Crea un sistema de logs que registre cada paso de la validación
6. Implementa validación de teléfono según el código de país
7. Añade detección automática de país según el código postal
*/
