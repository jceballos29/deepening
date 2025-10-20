// ========================================
// PROYECTO: SISTEMA DE RESERVAS DE HOTEL
// ========================================
// Objetivo: Crear un sistema de reservas que use condicionales
// para determinar disponibilidad, precios, descuentos y validaciones.

console.log(
	'╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║        SISTEMA DE RESERVAS - HOTEL PARADISE          ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝\n',
);

// ==========================================
// PARTE 1: DATOS DE LA RESERVA
// ==========================================
/*
Define los datos de la reserva:
- nombreCliente: "Carlos Mendoza"
- tipoHabitacion: "suite" (opciones: "individual", "doble", "suite", "presidencial")
- numeroNoches: 4
- temporadaAlta: true
- esFinDeSemana: false
- numeroAdultos: 2
- numeroNiños: 1
- incluyeDesayuno: true
- incluyeSpa: true
- esClienteFrecuente: true
- tieneCupon: true
- codigoCupon: "VERANO25"
*/

console.log('═══ 1. DATOS DE LA RESERVA ═══');

// Tu código aquí

// ==========================================
// PARTE 2: VALIDACIÓN DE DISPONIBILIDAD
// ==========================================
/*
Valida la disponibilidad según:
1. Número de noches: entre 1 y 30
2. Número de huéspedes: máximo 4 por habitación
3. Tipo de habitación válido
4. Temporada alta: solo suite y presidencial disponibles

Usa if para cada validación y muestra mensajes apropiados.
Si alguna validación falla, marca reservaValida = false
*/

console.log('\n═══ 2. VALIDACIÓN DE DISPONIBILIDAD ═══');

// Tu código aquí

// ==========================================
// PARTE 3: CÁLCULO DE PRECIO BASE
// ==========================================
/*
Calcula el precio base por noche según tipo de habitación:
- individual: $80
- doble: $120
- suite: $200
- presidencial: $350

Usa switch para asignar el precio base.
*/

console.log('\n═══ 3. PRECIO BASE ═══');

// Tu código aquí

// ==========================================
// PARTE 4: AJUSTES POR TEMPORADA Y FIN DE SEMANA
// ==========================================
/*
Aplica recargos:
- Temporada alta: +30% al precio
- Fin de semana: +20% adicional al precio

Usa if para aplicar cada recargo.
Calcula el precio por noche ajustado.
*/

console.log('\n═══ 4. AJUSTES DE TEMPORADA ===');

// Tu código aquí

// ==========================================
// PARTE 5: CÁLCULO DE HUÉSPEDES ADICIONALES
// ==========================================
/*
Capacidad base por tipo de habitación:
- individual: 1 adulto
- doble: 2 adultos
- suite: 2 adultos + 2 niños
- presidencial: 4 adultos + 2 niños

Cargo por huésped adicional:
- Adulto adicional: $25 por noche
- Niño adicional: $15 por noche

Usa if...else if para calcular cargos adicionales.
*/

console.log('\n═══ 5. HUÉSPEDES ADICIONALES ===');

// Tu código aquí

// ==========================================
// PARTE 6: SERVICIOS ADICIONALES
// ==========================================
/*
Calcula costo de servicios:
- Desayuno: $15 por persona por día
- Spa: $50 por persona (cargo único)

Usa if para añadir cada servicio.
*/

console.log('\n═══ 6. SERVICIOS ADICIONALES ===');

// Tu código aquí

// ==========================================
// PARTE 7: DESCUENTOS
// ==========================================
/*
Aplica descuentos según:
1. Cliente frecuente: 10% de descuento
2. Estadía larga (>= 7 noches): 15% adicional
3. Cupón válido:
   - "VERANO25": 25% (solo temporada alta)
   - "INVIERNO20": 20% (solo temporada baja)
   - "PRIMERA": 30% (solo si NO es cliente frecuente)

Los descuentos se aplican al subtotal (habitación + servicios).
Usa if...else if para validar cupones.
*/

console.log('\n═══ 7. APLICACIÓN DE DESCUENTOS ===');

// Tu código aquí

// ==========================================
// PARTE 8: CÁLCULO FINAL Y RESUMEN
// ==========================================
/*
Calcula:
- Subtotal (antes de descuentos)
- Total de descuentos
- Impuestos (10% del subtotal con descuento)
- Total final

Muestra un resumen detallado.
*/

console.log('\n═══ 8. CÁLCULO FINAL ===');

// Tu código aquí

// ==========================================
// PARTE 9: POLÍTICA DE CANCELACIÓN
// ==========================================
/*
Determina la política de cancelación según:
- Presidencial: No reembolsable
- Suite en temporada alta: 50% de penalización
- Otras habitaciones con >7 días anticipación: 100% reembolso
- Menos de 7 días: 50% reembolso
- Menos de 3 días: No reembolsable

Usa if...else if para determinar la política.
*/

console.log('\n═══ 9. POLÍTICA DE CANCELACIÓN ===');

// Tu código aquí

// ==========================================
// PARTE 10: GENERACIÓN DE CONFIRMACIÓN
// ==========================================
/*
Si la reserva es válida, genera un ticket de confirmación con:
- Número de confirmación (usa Date.now())
- Todos los detalles de la reserva
- Breakdown de costos
- Política de cancelación
- Instrucciones de check-in

Usa template literals para formato profesional.
*/

console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║           CONFIRMACIÓN DE RESERVA                    ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

// Tu código aquí

console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║     ¡Gracias por elegir Hotel Paradise!             ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

/*
DESAFÍOS ADICIONALES:
1. Implementa un sistema de puntos por estadía
2. Añade validación de fechas (check-in/check-out)
3. Sistema de upgrades automáticos para clientes frecuentes
4. Cálculo de ocupación y sugerencias de habitaciones alternativas
5. Sistema de alertas para fechas especiales
*/
