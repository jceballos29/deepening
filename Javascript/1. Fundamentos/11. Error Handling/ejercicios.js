// ========================================
// EJERCICIOS DE ERROR HANDLING EN JAVASCRIPT
// ========================================

console.log('=== EJERCICIOS DE ERROR HANDLING ===\n');

// ==========================================
// EJERCICIOS NIVEL BÁSICO (1-8)
// ==========================================

/* EJERCICIO 1: try...catch básico
Crea una función parsearNumero(texto) que:
- Intente convertir texto a número con parseInt
- Si el resultado es NaN, lance un error
- Use try-catch para manejar el error
- Retorne el número o null si falla */

// Tu código aquí

// Pista: Usa isNaN() para verificar si es NaN

/* EJERCICIO 2: Parsear JSON seguro
Crea parsearJSONSeguro(textoJSON) que:
- Intente parsear el JSON
- Si falla, retorne null
- Si tiene éxito, retorne el objeto
- Imprima mensaje apropiado en cada caso */

// Tu código aquí

// Pista: JSON.parse() lanza SyntaxError si el JSON es inválido

/* EJERCICIO 3: División segura
Crea dividirSeguro(a, b) que:
- Lance TypeError si a o b no son números
- Lance Error si b es 0
- Retorne el resultado de a / b
- Use try-catch al llamar la función */

// Tu código aquí

// Pista: Usa typeof para validar tipos

/* EJERCICIO 4: Acceso seguro a propiedades
Crea obtenerPropiedad(objeto, propiedad) que:
- Intente acceder a objeto[propiedad]
- Si objeto es null o undefined, maneje el error
- Retorne el valor o undefined si no existe */

// Tu código aquí

// Pista: Verifica si objeto existe antes de acceder

/* EJERCICIO 5: Validar edad
Crea validarEdad(edad) que:
- Lance TypeError si edad no es número
- Lance RangeError si edad < 0 o edad > 150
- Retorne true si la edad es válida
- Prueba con diferentes valores */

// Tu código aquí

// Pista: Usa throw new TypeError() y throw new RangeError()

/* EJERCICIO 6: Array seguro
Crea obtenerElemento(array, indice) que:
- Valide que array es un array (Array.isArray)
- Valide que indice está en rango
- Lance errores apropiados si las validaciones fallan
- Retorne el elemento si todo es válido */

// Tu código aquí

// Pista: Verifica indice >= 0 && indice < array.length

/* EJERCICIO 7: finally básico
Crea una función que:
- Abra una "conexión" (console.log)
- Ejecute una operación que puede fallar
- Cierre la conexión en finally
- Demuestra que finally se ejecuta siempre */

// Tu código aquí

/* EJERCICIO 8: Información del error
Crea una función que capture un error y muestre:
- error.name
- error.message
- error.stack (primeras 3 líneas) */

// Tu código aquí

// ==========================================
// EJERCICIOS NIVEL INTERMEDIO (9-16)
// ==========================================

/* EJERCICIO 9: Validador de email
Crea validarEmail(email) que:
- Lance Error si email no es string
- Lance Error si email no contiene @
- Lance Error si email no contiene punto después de @
- Retorne true si pasa todas las validaciones
- Use try-catch para probar varios casos */

// Tu código aquí

// Pista: Usa indexOf() para buscar @ y .

/* EJERCICIO 10: Calculadora con errores
Crea calculadora(operacion, a, b) que:
- operacion: 'suma', 'resta', 'multiplicacion', 'division'
- Valide que a y b son números
- Valide que operacion es válida
- Para división, valide que b !== 0
- Lance errores específicos para cada caso
- Retorne el resultado */

// Tu código aquí

// Pista: Usa switch para las operaciones

/* EJERCICIO 11: Array de errores
Crea procesarArray(numeros) que:
- Reciba array de números
- Intente calcular raíz cuadrada de cada uno
- Si encuentra número negativo, guarde el error
- Continue procesando los demás
- Retorne { resultados: [], errores: [] } */

// Tu código aquí

// Pista: Usa Math.sqrt() y un loop con try-catch dentro

/* EJERCICIO 12: Re-lanzar errores
Crea tres funciones que se llamen en cadena:
- nivel1() - lanza Error
- nivel2() - captura, loguea y re-lanza
- nivel3() - captura y maneja finalmente
Demuestra cómo se propaga el error */

// Tu código aquí

/* EJERCICIO 13: Validación de objeto
Crea validarUsuario(usuario) que valide:
- usuario.nombre existe y es string de min 3 caracteres
- usuario.email es válido
- usuario.edad es número entre 18-100
Lance errores descriptivos para cada falla */

// Tu código aquí

/* EJERCICIO 14: Timeout simulado
Crea una función que:
- Simule operación con setTimeout
- Lance error si tarda más de 2 segundos
- Use Promise para manejar asincronía
- Maneje el error con .catch() */

// Tu código aquí

// Pista: Usa Promise.race() con timeout

/* EJERCICIO 15: Múltiples validaciones
Crea validarFormulario(datos) que:
- Valide múltiples campos (nombre, email, edad, telefono)
- Acumule TODOS los errores (no pare en el primero)
- Retorne { valido: boolean, errores: [] }
- No use throw, guarde errores en array */

// Tu código aquí

/* EJERCICIO 16: Retry automático
Crea funcionConReintentos(fn, intentos) que:
- Ejecute la función fn
- Si falla, reintente hasta N intentos
- Si agota intentos, lance el último error
- Loguea cada intento */

// Tu código aquí

// Pista: Usa loop con try-catch

// ==========================================
// EJERCICIOS NIVEL AVANZADO (17-25)
// ==========================================

/* EJERCICIO 17: Error personalizado - ValidationError
Crea clase ValidationError que:
- Extienda Error
- Tenga propiedad campo (qué campo falló)
- Tenga propiedad valor (valor que falló)
- Sobrescriba método toString()
Úsala en una función de validación */

// Tu código aquí

// Pista: class ValidationError extends Error { ... }

/* EJERCICIO 18: Error personalizado - APIError
Crea clase APIError con:
- statusCode (404, 500, etc.)
- endpoint (URL que falló)
- timestamp
- método getDetails() que retorne objeto con toda la info
Simula llamada API que falla */

// Tu código aquí

/* EJERCICIO 19: Error personalizado - DatabaseError
Crea clase DatabaseError con:
- query (consulta SQL que falló)
- errorOriginal (error subyacente)
- severity ('low', 'medium', 'high')
- método shouldRetry() basado en severity
Simula operación de BD que falla */

// Tu código aquí

/* EJERCICIO 20: Manejo selectivo de errores
Crea función que lance diferentes tipos de errores:
- ValidationError
- AuthenticationError
- PermissionError
- DatabaseError
Captura y maneja cada tipo de forma diferente con instanceof */

// Tu código aquí

/* EJERCICIO 21: Promise con error handling
Crea obtenerDatosAPI(url) que retorne Promise:
- Simula delay con setTimeout
- 50% probabilidad de éxito
- Si falla, reject con APIError
- Maneja con .then().catch().finally() */

// Tu código aquí

/* EJERCICIO 22: async/await con múltiples operaciones
Crea función async que:
- Obtenga usuario (puede fallar)
- Obtenga pedidos del usuario (puede fallar)
- Obtenga detalles de cada pedido (puede fallar)
- Use try-catch para manejar cada paso
- Retorne datos o errores apropiados */

// Tu código aquí

/* EJERCICIO 23: Error wrapper
Crea función envolverError(fn, contexto) que:
- Execute fn dentro de try-catch
- Si falla, envuelva error original con más contexto
- Retorne nuevo error con ambas informaciones
- Demuestra con diferentes funciones */

// Tu código aquí

/* EJERCICIO 24: Logger de errores
Crea clase ErrorLogger con:
- log(error) - registra error en array
- getErrors() - retorna todos los errores
- getErrorsByType(tipo) - filtra por tipo
- clear() - limpia logs
- generateReport() - resumen de errores
Úsala en un sistema completo */

// Tu código aquí

/* EJERCICIO 25: Sistema de validación robusto
Crea sistema completo de validación con:

1. Clase base ValidatorError
2. Subclases para diferentes validaciones
3. Clase Validator con métodos:
   - validateString(valor, min, max)
   - validateNumber(valor, min, max)
   - validateEmail(valor)
   - validateDate(valor)
   - validateObject(objeto, schema)

4. Schema de validación:
{
  nombre: { type: 'string', min: 3, max: 50, required: true },
  email: { type: 'email', required: true },
  edad: { type: 'number', min: 18, max: 100 },
  fechaNacimiento: { type: 'date', required: false }
}

5. Acumular todos los errores
6. Retornar resultado detallado */

// Tu código aquí

// ==========================================
// DESAFÍO FINAL: SISTEMA DE PROCESAMIENTO DE PEDIDOS
// ==========================================

/* DESAFÍO: Sistema completo con error handling robusto

Crea un sistema de procesamiento de pedidos que maneje todos los errores posibles:

1. Clases de Error Personalizadas:
   - ProductoNoEncontradoError
   - StockInsuficienteError
   - PagoRechazadoError
   - DireccionInvalidaError
   - PedidoDuplicadoError

2. Clase Pedido con validaciones:
   - validarProductos() - productos existen y hay stock
   - validarPago() - método de pago válido
   - validarDireccion() - dirección completa
   - calcularTotal() - puede fallar si hay errores de precio

3. Función procesarPedido(pedido) que:
   - Valide todos los aspectos
   - Intente procesar pago (puede fallar)
   - Actualice inventario
   - Genere factura
   - Maneje TODOS los posibles errores
   - Haga rollback si algo falla
   - Registre todo en logger

4. Simula múltiples pedidos:
   - Algunos exitosos
   - Algunos con diferentes tipos de errores
   - Demuestra manejo apropiado de cada caso

5. Genera reporte final con:
   - Pedidos exitosos
   - Pedidos fallidos (agrupados por tipo de error)
   - Estadísticas
*/

// Tu código aquí

// ==========================================
// PISTAS PARA EL DESAFÍO FINAL
// ==========================================

/*
PISTA 1 - Estructura de clases de error:
class ProductoNoEncontradoError extends Error {
    constructor(productoId) {
        super(`Producto ${productoId} no encontrado`);
        this.name = 'ProductoNoEncontradoError';
        this.productoId = productoId;
    }
}

PISTA 2 - Clase Pedido:
class Pedido {
    constructor(id, productos, metodoPago, direccion) {
        this.id = id;
        this.productos = productos;
        this.metodoPago = metodoPago;
        this.direccion = direccion;
    }
    
    validar() {
        this.validarProductos();
        this.validarPago();
        this.validarDireccion();
    }
    
    validarProductos() {
        // Validar cada producto
        // Lanzar errores apropiados
    }
}

PISTA 3 - Procesamiento con rollback:
function procesarPedido(pedido) {
    const cambios = []; // Guardar cambios para rollback
    
    try {
        pedido.validar();
        
        // Actualizar stock (guardar cambio)
        const stockUpdate = actualizarStock(pedido);
        cambios.push({ tipo: 'stock', data: stockUpdate });
        
        // Procesar pago (puede fallar)
        const pago = procesarPago(pedido);
        cambios.push({ tipo: 'pago', data: pago });
        
        return { exito: true, pedido };
        
    } catch (error) {
        // Hacer rollback de todos los cambios
        rollback(cambios);
        
        // Registrar error
        errorLogger.log(error);
        
        return { exito: false, error };
    }
}

PISTA 4 - Manejo selectivo:
try {
    procesarPedido(pedido);
} catch (error) {
    if (error instanceof StockInsuficienteError) {
        notificarRestockNecesario(error.productoId);
    } else if (error instanceof PagoRechazadoError) {
        solicitarMetodoPagoAlternativo();
    } else if (error instanceof DireccionInvalidaError) {
        solicitarCorreccionDireccion();
    } else {
        reportarErrorCritico(error);
    }
}

PISTA 5 - Testing completo:
const pedidos = [
    crearPedidoValido(),
    crearPedidoSinStock(),
    crearPedidoPagoInvalido(),
    crearPedidoDireccionMala(),
    crearPedidoDuplicado()
];

const resultados = pedidos.map(p => procesarPedido(p));
generarReporte(resultados);
*/

console.log('\n=== FIN DE LOS EJERCICIOS ===');
