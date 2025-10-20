// ========================================
// PROYECTO: CALCULADORA DE PRÉSTAMOS BANCARIOS
// ========================================
// Objetivo: Crear un sistema completo de cálculo de préstamos que use
// todos los tipos de operadores para determinar elegibilidad, tasas,
// cuotas mensuales y costos totales.

console.log(
	'╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║        SISTEMA DE CÁLCULO DE PRÉSTAMOS              ║',
);
console.log(
	'║              BancoTech - 2025                        ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝\n',
);

// ==========================================
// PARTE 1: DATOS DEL SOLICITANTE
// ==========================================
/*
Define los datos del solicitante del préstamo:
- nombreCompleto: "María García"
- edad: 32
- ingresoMensual: 3500
- tieneTrabajoFijo: true
- añosEnEmpleo: 4
- tieneDeudasActuales: true
- montoDeudasActuales: 800
- scoreCrediticio: 720 (rango: 300-850)
- esPrimerPrestamo: false
*/

console.log('═══ 1. DATOS DEL SOLICITANTE ═══');

// Tu código aquí - Define todos los datos del solicitante

// Imprime un resumen del solicitante
// Tu código aquí

// ==========================================
// PARTE 2: PARÁMETROS DEL PRÉSTAMO SOLICITADO
// ==========================================
/*
Define los parámetros del préstamo que solicita:
- montoPrestamo: 25000
- plazoPrestamo: 36 (meses)
- tipoPrestamo: "personal" (opciones: "personal", "hipotecario", "automotriz")
*/

console.log('\n═══ 2. PARÁMETROS DEL PRÉSTAMO ═══');

// Tu código aquí - Define los parámetros del préstamo

// Imprime los detalles del préstamo solicitado
// Tu código aquí

// ==========================================
// PARTE 3: VERIFICACIÓN DE ELEGIBILIDAD
// ==========================================
/*
Verifica si el solicitante es elegible usando operadores lógicos:

Requisitos obligatorios (todos deben cumplirse):
1. Edad entre 18 y 70 años
2. Ingreso mensual >= 1000
3. Score crediticio >= 600
4. Si tiene trabajo fijo: años en empleo >= 1

Calcula y verifica cada requisito individualmente,
luego combina con operadores lógicos.
*/

console.log('\n═══ 3. VERIFICACIÓN DE ELEGIBILIDAD ═══');

// Tu código aquí - Verifica cada requisito

// Determina si es elegible (todos los requisitos deben cumplirse)
// Tu código aquí

// Imprime el resultado de elegibilidad
// Tu código aquí

// ==========================================
// PARTE 4: CÁLCULO DE TASA DE INTERÉS
// ==========================================
/*
Si es elegible, calcula la tasa de interés anual basada en:

Tasa base según tipo de préstamo:
- Personal: 12%
- Automotriz: 8%
- Hipotecario: 6%

Ajustes a la tasa (suma o resta):
- Score >= 750: -1.5%
- Score 700-749: -0.5%
- Score 650-699: +0.5%
- Score 600-649: +1.5%

- Años en empleo >= 5: -0.5%
- Es primer préstamo: -0.25%
- Tiene deudas actuales: +1%

Usa operadores ternarios y aritméticos para calcular.
*/

console.log('\n═══ 4. CÁLCULO DE TASA DE INTERÉS ═══');

// Tu código aquí - Calcula la tasa de interés

// Imprime la tasa calculada y los ajustes aplicados
// Tu código aquí

// ==========================================
// PARTE 5: CÁLCULO DE CAPACIDAD DE PAGO
// ==========================================
/*
Calcula la capacidad de pago del solicitante:

1. Gastos obligatorios estimados: 40% del ingreso
2. Deudas actuales (si las tiene)
3. Ingreso disponible = ingreso - gastos - deudas
4. Capacidad de pago mensual = 35% del ingreso disponible
5. Máximo préstamo recomendado basado en capacidad

Usa operadores aritméticos y de asignación.
*/

console.log('\n═══ 5. CAPACIDAD DE PAGO ═══');

// Tu código aquí - Calcula la capacidad de pago

// Imprime el análisis de capacidad
// Tu código aquí

// ==========================================
// PARTE 6: CÁLCULO DE CUOTA MENSUAL
// ==========================================
/*
Calcula la cuota mensual del préstamo usando la fórmula:

Cuota = P * (r * (1+r)^n) / ((1+r)^n - 1)

Donde:
- P = Monto del préstamo
- r = Tasa de interés mensual (tasa anual / 12 / 100)
- n = Número de meses (plazo)

Usa operadores aritméticos y potencia (**).
*/

console.log('\n═══ 6. CÁLCULO DE CUOTA MENSUAL ═══');

// Tu código aquí - Calcula la cuota mensual

// Imprime la cuota mensual
// Tu código aquí

// ==========================================
// PARTE 7: VERIFICACIÓN DE SOSTENIBILIDAD
// ==========================================
/*
Verifica si el préstamo es sostenible:

1. La cuota mensual debe ser <= capacidad de pago mensual
2. Relación cuota/ingreso no debe superar 35%
3. El monto solicitado no debe superar el máximo recomendado

Usa operadores de comparación y lógicos.
*/

console.log('\n═══ 7. VERIFICACIÓN DE SOSTENIBILIDAD ═══');

// Tu código aquí - Verifica sostenibilidad

// Imprime el resultado de sostenibilidad
// Tu código aquí

// ==========================================
// PARTE 8: CÁLCULO DE COSTOS TOTALES
// ==========================================
/*
Calcula los costos completos del préstamo:

1. Total a pagar = cuota mensual * plazo
2. Intereses totales = total a pagar - monto del préstamo
3. Comisión de apertura (si aplica):
   - 2% del monto si monto < 20000
   - 1.5% si monto >= 20000 y < 50000
   - 1% si monto >= 50000
4. Seguro mensual = 0.5% del monto / plazo
5. Seguro total = seguro mensual * plazo
6. Costo total final = total + comisión + seguro

Usa operadores ternarios y aritméticos.
*/

console.log('\n═══ 8. COSTOS TOTALES DEL PRÉSTAMO ═══');

// Tu código aquí - Calcula todos los costos

// Imprime el desglose de costos
// Tu código aquí

// ==========================================
// PARTE 9: DECISIÓN FINAL Y RECOMENDACIONES
// ==========================================
/*
Genera una decisión final basada en:

APROBADO si:
- Es elegible
- El préstamo es sostenible
- Score crediticio >= 650

APROBADO CON CONDICIONES si:
- Es elegible
- El préstamo es sostenible
- Score crediticio entre 600-649

RECHAZADO si no cumple los criterios anteriores

Además, genera recomendaciones:
- Si la cuota es muy alta (>30% del ingreso), sugerir plazo mayor
- Si tiene muchas deudas, sugerir reducir deudas primero
- Si el score es bajo, sugerir mejorar historial crediticio
*/

console.log('\n═══ 9. DECISIÓN FINAL ═══');

// Tu código aquí - Genera la decisión y recomendaciones

// ==========================================
// PARTE 10: TABLA DE AMORTIZACIÓN RESUMIDA
// ==========================================
/*
Genera una vista resumida de la amortización:

Muestra información de:
- Primer pago (mes 1)
- Pago a mitad del préstamo
- Último pago

Para cada uno muestra:
- Número de mes
- Cuota mensual
- Interés del mes
- Capital amortizado
- Balance restante

Usa operadores aritméticos para calcular cada componente.
*/

console.log('\n═══ 10. TABLA DE AMORTIZACIÓN (RESUMIDA) ═══');

// Tu código aquí - Genera la tabla resumida

// ==========================================
// RESUMEN EJECUTIVO
// ==========================================
console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║              RESUMEN EJECUTIVO                       ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

/*
Imprime un resumen completo con formato profesional que incluya:
- Solicitante
- Monto y plazo solicitado
- Tasa de interés aplicada
- Cuota mensual
- Total a pagar
- Intereses totales
- Decisión final
- Recomendaciones principales

Usa template literals y operadores para crear un formato atractivo.
*/

// Tu código aquí - Genera el resumen ejecutivo

// ==========================================
// FIN DEL PROYECTO
// ==========================================
console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║     CÁLCULO DE PRÉSTAMO COMPLETADO                   ║',
);
console.log(
	'║          BancoTech - Sistema v1.0                    ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

/*
DESAFÍOS ADICIONALES (Opcional):
1. Implementa cálculo de ahorro mensual sugerido para mejorar capacidad
2. Añade comparación de diferentes plazos (24, 36, 48, 60 meses)
3. Calcula el score crediticio proyectado después de pagar el préstamo
4. Implementa cálculo de pre-aprobación con monto máximo sugerido
5. Añade análisis de diferentes tipos de préstamo disponibles
6. Calcula el impacto de pagos anticipados en el total de intereses
7. Implementa un sistema de scoring interno del banco
*/
