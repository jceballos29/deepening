// ========================================
// PROYECTO: SISTEMA BANCARIO CON ERROR HANDLING
// ========================================
// Objetivo: Crear un sistema bancario robusto que maneje todos los errores
// posibles usando las técnicas de error handling de JavaScript.

console.log(
	'╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║      SISTEMA BANCARIO - BANCO SEGURO                ║',
);
console.log(
	'║            SecureBank v1.0                           ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝\n',
);

// ==========================================
// PARTE 1: ERRORES PERSONALIZADOS
// ==========================================
/*
Crea las siguientes clases de error personalizadas:

1. SaldoInsuficienteError
   - Propiedades: saldoActual, montoRequerido
   - Mensaje: "Saldo insuficiente. Tienes $X pero necesitas $Y"

2. CuentaBloqueadaError
   - Propiedades: numeroCuenta, razon
   - Mensaje: "Cuenta bloqueada: [razon]"

3. TransaccionInvalidaError
   - Propiedades: tipo, monto
   - Mensaje: "Transacción inválida: [tipo] de $[monto]"

4. LimiteExcedidoError
   - Propiedades: limite, montoIntentado
   - Mensaje: "Límite excedido. Límite: $X, Intentado: $Y"

5. AutenticacionFallidaError
   - Propiedades: intentos, maximoIntentos
   - Mensaje: "Autenticación fallida. Intento X de Y"

Todas deben extender Error y tener:
- name apropiado
- timestamp
- método getDetails() que retorne objeto con toda la información
*/

console.log('═══ 1. ERRORES PERSONALIZADOS ===\n');

// TODO: Implementa las clases de error aquí

class SaldoInsuficienteError extends Error {
	// TODO: Implementa constructor y getDetails()
}

class CuentaBloqueadaError extends Error {
	// TODO: Implementa constructor y getDetails()
}

class TransaccionInvalidaError extends Error {
	// TODO: Implementa constructor y getDetails()
}

class LimiteExcedidoError extends Error {
	// TODO: Implementa constructor y getDetails()
}

class AutenticacionFallidaError extends Error {
	// TODO: Implementa constructor y getDetails()
}

// Pista 1: super(mensaje) llama al constructor de Error
// Pista 2: this.name = 'NombreDelError'
// Pista 3: this.timestamp = new Date()

// ==========================================
// PARTE 2: CLASE LOGGER DE ERRORES
// ==========================================
/*
Crea clase ErrorLogger (singleton) con:

Métodos públicos:
- log(error, contexto) - Registra un error con contexto adicional
- getAll() - Retorna todos los errores
- getByType(tipo) - Filtra errores por tipo
- clearOlderThan(dias) - Limpia errores más antiguos que X días
- generateReport() - Genera reporte con estadísticas:
  * Total de errores
  * Errores por tipo
  * Error más común
  * Hora pico de errores
  * Errores de últimas 24 horas

Datos privados (closure):
- Array de logs con estructura:
  {
    error: Error,
    timestamp: Date,
    tipo: string,
    contexto: object,
    id: number (autoincremental)
  }
*/

console.log('\n═══ 2. ERROR LOGGER ===\n');

// TODO: Implementa ErrorLogger usando patrón singleton

const ErrorLogger = (function () {
	// Variables privadas
	let logs = [];
	let contadorId = 1;

	return {
		log: function (error, contexto = {}) {
			// TODO: Registrar error con toda la información
		},

		getAll: function () {
			// TODO: Retornar copia de todos los logs
		},

		getByType: function (tipo) {
			// TODO: Filtrar por tipo de error
		},

		clearOlderThan: function (dias) {
			// TODO: Eliminar logs antiguos
		},

		generateReport: function () {
			// TODO: Generar reporte estadístico
		},
	};
})();

// Pista 1: Usa IIFE para crear singleton
// Pista 2: error.name da el tipo de error
// Pista 3: Usa .filter() para filtrar por fecha

// ==========================================
// PARTE 3: VALIDADORES
// ==========================================
/*
Crea funciones validadoras que lancen errores apropiados:

1. validarMonto(monto)
   - Debe ser número
   - Debe ser positivo
   - Debe tener máximo 2 decimales
   - Lance TypeError o RangeError según corresponda

2. validarNumeroCuenta(numero)
   - Debe ser string de exactamente 10 dígitos
   - Lance TypeError o Error según corresponda

3. validarPIN(pin)
   - Debe ser string de 4 dígitos
   - Lance error apropiado

4. validarTransferencia(origen, destino, monto)
   - Cuentas deben ser diferentes
   - Monto debe ser válido
   - Lance TransaccionInvalidaError si falla
*/

console.log('\n═══ 3. VALIDADORES ===\n');

// TODO: Implementa funciones validadoras

function validarMonto(monto) {
	// TODO: Validar monto
	// Pista: typeof, > 0, verificar decimales con %
}

function validarNumeroCuenta(numero) {
	// TODO: Validar formato de cuenta
	// Pista: typeof, .length, /^\d{10}$/.test()
}

function validarPIN(pin) {
	// TODO: Validar PIN
}

function validarTransferencia(origen, destino, monto) {
	// TODO: Validar toda la transferencia
}

// ==========================================
// PARTE 4: CLASE CUENTA BANCARIA
// ==========================================
/*
Crea clase CuentaBancaria con datos privados (closure):

Variables privadas:
- saldo (number)
- titular (string)
- numeroCuenta (string)
- pin (string)
- bloqueada (boolean)
- limiteRetiroDiario (number)
- retirosHoy (number)
- intentosFallidos (number)
- transacciones (array)

Métodos públicos:
1. depositar(monto)
   - Valida monto
   - Valida cuenta no bloqueada
   - Añade al saldo
   - Registra transacción
   - Retorna nuevo saldo
   - Maneja todos los errores posibles

2. retirar(monto, pin)
   - Valida PIN (lanza AutenticacionFallidaError si falla)
   - Valida cuenta no bloqueada
   - Valida saldo suficiente (lanza SaldoInsuficienteError)
   - Valida límite diario (lanza LimiteExcedidoError)
   - Procesa retiro
   - Registra transacción
   - Retorna nuevo saldo

3. transferir(cuentaDestino, monto, pin)
   - Similar a retirar
   - Valida cuenta destino
   - Procesa transferencia
   - Registra en ambas cuentas

4. consultarSaldo(pin)
   - Valida PIN
   - Retorna saldo

5. obtenerHistorial()
   - Retorna copia de transacciones

6. bloquearCuenta(razon)
   - Bloquea la cuenta
   - Registra razón

7. desbloquearCuenta(pinMaestro)
   - Valida PIN maestro
   - Desbloquea cuenta

Todas las operaciones deben:
- Registrar errores en ErrorLogger
- Lanzar errores apropiados
- Usar try-catch internamente donde sea necesario
*/

console.log('\n═══ 4. CUENTA BANCARIA ===\n');

// TODO: Implementa CuentaBancaria como factory function

function crearCuentaBancaria(
	titular,
	numeroCuenta,
	pin,
	saldoInicial = 0,
) {
	// Variables privadas
	let saldo = saldoInicial;
	let bloqueada = false;
	let limiteRetiroDiario = 1000;
	let retirosHoy = 0;
	let intentosFallidos = 0;
	const MAXIMO_INTENTOS = 3;
	let transacciones = [];

	// Funciones privadas
	function validarPINInterno(pinIngresado) {
		// TODO: Validar PIN
		// Si falla 3 veces, bloquear cuenta
	}

	function registrarTransaccion(tipo, monto, descripcion) {
		// TODO: Agregar transacción al historial
	}

	function validarNoBloqueada() {
		// TODO: Lanzar CuentaBloqueadaError si está bloqueada
	}

	function resetearContadorDiario() {
		// TODO: Resetear retirosHoy si es nuevo día
	}

	// Métodos públicos
	return {
		depositar: function (monto) {
			// TODO: Implementar depósito con manejo de errores
			try {
				validarNoBloqueada();
				validarMonto(monto);

				saldo += monto;
				registrarTransaccion(
					'deposito',
					monto,
					'Depósito en efectivo',
				);

				return { exito: true, nuevoSaldo: saldo };
			} catch (error) {
				ErrorLogger.log(error, {
					operacion: 'depositar',
					cuenta: numeroCuenta,
					monto,
				});
				throw error; // Re-lanzar para que el caller lo maneje
			}
		},

		retirar: function (monto, pinIngresado) {
			// TODO: Implementar retiro con todas las validaciones
		},

		transferir: function (cuentaDestino, monto, pinIngresado) {
			// TODO: Implementar transferencia
		},

		consultarSaldo: function (pinIngresado) {
			// TODO: Implementar consulta de saldo
		},

		obtenerHistorial: function () {
			// TODO: Retornar copia de transacciones
		},

		bloquearCuenta: function (razon) {
			// TODO: Bloquear cuenta
		},

		desbloquearCuenta: function (pinMaestro) {
			// TODO: Desbloquear (pin maestro: "0000")
		},

		obtenerInformacion: function () {
			// TODO: Retornar info (sin datos sensibles)
			return {
				titular,
				numeroCuenta,
				bloqueada,
				cantidadTransacciones: transacciones.length,
			};
		},
	};
}

// Pista 1: Usa closure para mantener datos privados
// Pista 2: Incrementa intentosFallidos en validarPINInterno
// Pista 3: Usa try-catch en cada método público
// Pista 4: Siempre loguea errores con ErrorLogger

// ==========================================
// PARTE 5: CLASE BANCO
// ==========================================
/*
Crea clase Banco que gestione múltiples cuentas:

Variables privadas:
- cuentas (Map con numeroCuenta -> CuentaBancaria)
- nombre del banco
- transaccionesDia (array)

Métodos:
1. crearCuenta(titular, pinInicial)
   - Genera número de cuenta único
   - Crea nueva CuentaBancaria
   - Retorna número de cuenta
   - Maneja errores (cuenta duplicada, etc.)

2. obtenerCuenta(numeroCuenta)
   - Busca y retorna cuenta
   - Lanza error si no existe

3. procesarDeposito(numeroCuenta, monto)
   - Obtiene cuenta
   - Procesa depósito
   - Registra en transacciones del día
   - Maneja todos los errores

4. procesarRetiro(numeroCuenta, monto, pin)
   - Similar a depósito
   - Incluye validación de PIN

5. procesarTransferencia(origen, destino, monto, pin)
   - Valida ambas cuentas existen
   - Procesa transferencia
   - Maneja errores (si falla debe hacer rollback)

6. generarReporteDiario()
   - Total depositado
   - Total retirado
   - Total transferido
   - Número de transacciones
   - Errores ocurridos (del ErrorLogger)

7. procesarLoteTransacciones(transacciones)
   - Recibe array de transacciones
   - Procesa cada una
   - Continúa aunque algunas fallen
   - Retorna { exitosas: [], fallidas: [] }
*/

console.log('\n═══ 5. CLASE BANCO ===\n');

// TODO: Implementa Banco

const Banco = (function () {
	// Variables privadas
	const cuentas = new Map();
	const nombreBanco = 'SecureBank';
	let transaccionesDia = [];
	let contadorCuentas = 1000000000; // Para generar números de cuenta

	return {
		crearCuenta: function (titular, pinInicial) {
			// TODO: Crear cuenta con número único
		},

		obtenerCuenta: function (numeroCuenta) {
			// TODO: Buscar cuenta, lanzar error si no existe
		},

		procesarDeposito: function (numeroCuenta, monto) {
			// TODO: Procesar depósito con manejo de errores
		},

		procesarRetiro: function (numeroCuenta, monto, pin) {
			// TODO: Procesar retiro
		},

		procesarTransferencia: function (origen, destino, monto, pin) {
			// TODO: Procesar transferencia con rollback si falla
			// IMPORTANTE: Si falla después de debitar origen,
			// debe revertir el cambio
		},

		generarReporteDiario: function () {
			// TODO: Generar reporte completo
		},

		procesarLoteTransacciones: function (transacciones) {
			// TODO: Procesar múltiples transacciones
			// Estructura de transacción:
			// { tipo: 'deposito'|'retiro'|'transferencia', ... }
		},

		obtenerEstadisticas: function () {
			// TODO: Estadísticas generales
			return {
				totalCuentas: cuentas.size,
				totalTransaccionesDia: transaccionesDia.length,
			};
		},
	};
})();

// Pista 1: Usa Map para almacenar cuentas (mejor que objeto)
// Pista 2: String(contadorCuentas++) para número de cuenta
// Pista 3: En transferencia, guarda cambios antes de aplicarlos
// Pista 4: Usa try-catch para cada transacción en el lote

// ==========================================
// PARTE 6: RETRY AUTOMÁTICO
// ==========================================
/*
Crea función intentarConReintentos que:
- Reciba: función, número de intentos, delay entre intentos
- Intente ejecutar la función
- Si falla, espere delay y reintente
- Si agota intentos, lance el último error
- Loguee cada intento
- Retorne el resultado exitoso

Úsala para operaciones que pueden fallar temporalmente
(ej: conexión a API, verificación de saldo externo)
*/

console.log('\n═══ 6. RETRY AUTOMÁTICO ===\n');

// TODO: Implementa función de retry

async function intentarConReintentos(
	fn,
	intentos = 3,
	delayMs = 1000,
) {
	// TODO: Implementar lógica de reintentos
	// Pista: Usa loop y try-catch
	// Pista: await new Promise(resolve => setTimeout(resolve, delayMs))
}

// Función de ejemplo que falla aleatoriamente
function operacionInestable() {
	// TODO: Simula operación que falla 50% de las veces
}

// ==========================================
// PARTE 7: VALIDADOR DE TRANSACCIONES
// ==========================================
/*
Crea ValidadorTransacciones con métodos:

1. validarHorario(hora)
   - Transacciones solo 8am - 8pm
   - Lanza error fuera de horario

2. validarMontoMaximo(monto, tipo)
   - Depósitos: máximo $10,000
   - Retiros: máximo $5,000
   - Transferencias: máximo $20,000
   - Lanza LimiteExcedidoError

3. validarFrecuencia(numeroCuenta)
   - Máximo 10 transacciones por hora
   - Lanza error si excede

4. validarPatronSospechoso(transacciones)
   - Detecta patrones sospechosos:
     * Múltiples transferencias seguidas al mismo destino
     * Retiros inmediatos después de depósitos
     * Montos redondos y altos consecutivos
   - Retorna { sospechoso: boolean, razones: [] }
*/

console.log('\n═══ 7. VALIDADOR DE TRANSACCIONES ===\n');

// TODO: Implementa ValidadorTransacciones

const ValidadorTransacciones = {
	validarHorario: function (hora = new Date()) {
		// TODO: Validar horario 8-20
	},

	validarMontoMaximo: function (monto, tipo) {
		// TODO: Validar según tipo
	},

	validarFrecuencia: function (numeroCuenta) {
		// TODO: Máximo 10 por hora
		// Pista: Mantener Map con contador por cuenta
	},

	validarPatronSospechoso: function (transacciones) {
		// TODO: Análisis de patrones
	},
};

// ==========================================
// PARTE 8: SISTEMA DE ALERTAS
// ==========================================
/*
Crea SistemaAlertas que:
- Reciba errores críticos
- Categorice por severidad (baja, media, alta, crítica)
- Almacene alertas
- Métodos:
  * registrarAlerta(error, severidad, contexto)
  * obtenerAlertasCriticas()
  * obtenerAlertasPorCuenta(numeroCuenta)
  * limpiarAlertas()
  * generarReporteAlertas()
*/

console.log('\n═══ 8. SISTEMA DE ALERTAS ===\n');

// TODO: Implementa SistemaAlertas

const SistemaAlertas = (function () {
	let alertas = [];

	return {
		registrarAlerta: function (error, severidad, contexto) {
			// TODO: Registrar alerta con timestamp
		},

		obtenerAlertasCriticas: function () {
			// TODO: Filtrar por severidad === 'critica'
		},

		obtenerAlertasPorCuenta: function (numeroCuenta) {
			// TODO: Filtrar por cuenta
		},

		limpiarAlertas: function () {
			// TODO: Vaciar array
		},

		generarReporteAlertas: function () {
			// TODO: Estadísticas de alertas
		},
	};
})();

// ==========================================
// PARTE 9: SIMULACIÓN COMPLETA
// ==========================================
/*
Crea una simulación completa que demuestre:

1. Crear 5 cuentas
2. Realizar depósitos exitosos
3. Intentar retiro sin saldo suficiente (capturar error)
4. Intentar retiro con PIN incorrecto 3 veces (bloquear cuenta)
5. Transferencia exitosa
6. Transferencia que falla (revertir)
7. Procesar lote de transacciones mixtas
8. Operación fuera de horario
9. Operación con patrón sospechoso
10. Generar todos los reportes

Cada operación debe tener output claro mostrando:
- Operación intentada
- Resultado (éxito/fallo)
- Error capturado (si aplica)
- Estado después de la operación
*/

console.log('\n═══ 9. SIMULACIÓN COMPLETA ===\n');

function ejecutarSimulacion() {
	console.log('🎬 INICIANDO SIMULACIÓN DEL SISTEMA BANCARIO\n');

	// TODO: Implementa simulación completa

	// Paso 1: Crear cuentas
	console.log('--- Paso 1: Creando cuentas ---');
	// TODO: Crear 5 cuentas

	// Paso 2: Depósitos exitosos
	console.log('\n--- Paso 2: Depósitos exitosos ---');
	// TODO: Hacer depósitos

	// Paso 3: Retiro sin saldo
	console.log('\n--- Paso 3: Retiro sin saldo suficiente ---');
	try {
		// TODO: Intentar retiro grande
	} catch (error) {
		console.log('✓ Error capturado:', error.message);
	}

	// Paso 4: PIN incorrecto (bloqueo)
	console.log('\n--- Paso 4: Intentos de PIN incorrecto ---');
	// TODO: 3 intentos fallidos

	// Paso 5: Transferencia exitosa
	console.log('\n--- Paso 5: Transferencia exitosa ---');
	// TODO: Transferir entre cuentas

	// Paso 6: Transferencia fallida (rollback)
	console.log('\n--- Paso 6: Transferencia con rollback ---');
	// TODO: Simular fallo en medio de transferencia

	// Paso 7: Lote de transacciones
	console.log('\n--- Paso 7: Procesamiento por lotes ---');
	// TODO: Procesar lote

	// Paso 8: Fuera de horario
	console.log('\n--- Paso 8: Validación de horario ---');
	// TODO: Intentar transacción fuera de horario

	// Paso 9: Patrón sospechoso
	console.log('\n--- Paso 9: Detección de patrones sospechosos ---');
	// TODO: Crear patrón sospechoso

	// Paso 10: Reportes
	console.log('\n--- Paso 10: Generación de reportes ---');
	console.log('\n📊 Reporte del día:');
	// TODO: Generar todos los reportes

	console.log('\n📋 Reporte de errores:');
	// TODO: ErrorLogger.generateReport()

	console.log('\n🚨 Alertas críticas:');
	// TODO: SistemaAlertas.obtenerAlertasCriticas()

	console.log('\n✅ SIMULACIÓN COMPLETADA');
}

// Ejecutar simulación
// ejecutarSimulacion();

// ==========================================
// PARTE 10: TESTS UNITARIOS
// ==========================================
/*
Crea suite de tests que valide:

1. Todas las clases de error lanzan correctamente
2. Validadores rechazan datos inválidos
3. CuentaBancaria maneja todos los casos
4. Banco procesa operaciones correctamente
5. Sistema de retry funciona
6. Rollback funciona en transferencias fallidas
7. Logger registra todo
8. Alertas se generan apropiadamente
*/

console.log('\n═══ 10. SUITE DE TESTS ===\n');

function ejecutarTests() {
	console.log('🧪 EJECUTANDO TESTS\n');

	let testsPasados = 0;
	let testsFallados = 0;

	function test(nombre, fn) {
		try {
			fn();
			console.log(`✅ ${nombre}`);
			testsPasados++;
		} catch (error) {
			console.log(`❌ ${nombre}: ${error.message}`);
			testsFallados++;
		}
	}

	// Test 1: Errores personalizados
	test('SaldoInsuficienteError se lanza correctamente', () => {
		// TODO: Verificar que el error se lanza y tiene propiedades correctas
	});

	// Test 2: Validadores
	test('validarMonto rechaza montos negativos', () => {
		// TODO: Verificar que lanza error
	});

	// Test 3: Cuenta bancaria
	test('Depósito incrementa saldo', () => {
		// TODO: Crear cuenta, depositar, verificar saldo
	});

	// Test 4: Retiro con saldo insuficiente
	test('Retiro sin saldo lanza SaldoInsuficienteError', () => {
		// TODO: Intentar retiro grande y capturar error
	});

	// Test 5: Bloqueo por PIN
	test('3 PINs incorrectos bloquean cuenta', () => {
		// TODO: Verificar bloqueo
	});

	// Test 6: Transferencia rollback
	test('Transferencia fallida hace rollback', () => {
		// TODO: Verificar que saldo original se mantiene
	});

	// Más tests...
	// TODO: Agregar más tests

	console.log(
		`\n📊 Resultados: ${testsPasados} pasados, ${testsFallados} fallados`,
	);
}

// Ejecutar tests
// ejecutarTests();

console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║        PROYECTO COMPLETADO                           ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

/*
PISTAS FINALES Y MEJORES PRÁCTICAS:

ERROR HANDLING:
1. Siempre usa try-catch para código que puede fallar
2. Lanza errores específicos (no genéricos)
3. Incluye contexto útil en mensajes de error
4. Loguea todos los errores
5. No silencies errores - manéjalos apropiadamente

VALIDACIONES:
1. Valida temprano (fail fast)
2. Usa tipos de error apropiados
3. Mensajes claros para el usuario
4. Valida en múltiples niveles (cliente, servidor, base de datos)

TRANSACCIONES:
1. Implementa rollback para operaciones multi-paso
2. Usa transacciones atómicas cuando sea posible
3. Registra todo para auditoría
4. Maneja estados intermedios

DEBUGGING:
1. Usa stack traces
2. Loguea suficiente contexto
3. Categoriza errores por severidad
4. Mantén historial de errores

TESTING:
1. Prueba casos exitosos Y fallidos
2. Prueba condiciones extremas
3. Verifica que errores se lanzan correctamente
4. Prueba rollbacks y recuperación
*/
