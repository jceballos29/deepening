// ========================================
// EJERCICIOS DE FUNCIONES EN JAVASCRIPT
// ========================================

console.log('=== EJERCICIOS DE FUNCIONES ===\n');

// ==========================================
// EJERCICIOS NIVEL BÁSICO (1-8)
// ==========================================

/* EJERCICIO 1: Función básica de saludo
Crea una función llamada saludar que imprima "¡Hola Mundo!" */

// Tu código aquí

/* EJERCICIO 2: Función con parámetro
Crea una función saludarPersona(nombre) que salude a la persona */

// Tu código aquí

/* EJERCICIO 3: Función que retorna
Crea una función sumar(a, b) que retorne la suma de dos números */

// Tu código aquí

/* EJERCICIO 4: Función con múltiples parámetros
Crea calcularArea(base, altura) que retorne el área de un rectángulo */

// Tu código aquí

/* EJERCICIO 5: Función con parámetro por defecto
Crea saludarConHora(nombre, hora = "día") que salude según la hora */

// Tu código aquí

/* EJERCICIO 6: Arrow function básica
Convierte esta función a arrow function:
function multiplicar(a, b) {
    return a * b;
} */

// Tu código aquí

/* EJERCICIO 7: Función de validación
Crea esMayorDeEdad(edad) que retorne true si edad >= 18 */

// Tu código aquí

/* EJERCICIO 8: Función con condicional
Crea obtenerCalificacion(nota) que retorne:
"Aprobado" si >= 60, "Reprobado" si < 60 */

// Tu código aquí

// ==========================================
// EJERCICIOS NIVEL INTERMEDIO (9-15)
// ==========================================

/* EJERCICIO 9: Calculadora
Crea calculadora(num1, num2, operacion) que:
- Sume si operacion es "suma"
- Reste si es "resta"
- Multiplique si es "multiplicacion"
- Divida si es "division" */

// Tu código aquí

/* EJERCICIO 10: Función con return múltiple
Crea analizarNumero(num) que retorne un objeto con:
{ esPar: boolean, esPositivo: boolean, cuadrado: number } */

// Tu código aquí

/* EJERCICIO 11: Validación de email
Crea validarEmail(email) que verifique:
- Contiene @
- Contiene .
- Tiene al menos 5 caracteres */

// Tu código aquí

/* EJERCICIO 12: Conversión de temperatura
Crea dos funciones:
- celsiusAFahrenheit(celsius)
- fahrenheitACelsius(fahrenheit) */

// Tu código aquí

/* EJERCICIO 13: Calcular descuento
Crea calcularDescuento(precio, porcentaje) que retorne
el precio con descuento aplicado */

// Tu código aquí

/* EJERCICIO 14: Función con loop
Crea contarHasta(n) que imprima números del 1 al n */

// Tu código aquí

/* EJERCICIO 15: Función que usa otra función
Crea calcularPrecioFinal(precio, descuento, iva) que:
1. Use calcularDescuento() para aplicar descuento
2. Luego aplique el IVA
3. Retorne el precio final */

// Tu código aquí

// ==========================================
// EJERCICIOS NIVEL AVANZADO (16-20)
// ==========================================

/* EJERCICIO 16: Función de números primos
Crea esPrimo(numero) que determine si un número es primo */

// Tu código aquí

/* EJERCICIO 17: Función recursiva (factorial)
Crea factorial(n) que calcule el factorial de n
Ejemplo: factorial(5) = 5 * 4 * 3 * 2 * 1 = 120 */

// Tu código aquí

/* EJERCICIO 18: Generador de contraseña
Crea generarPassword(longitud) que genere una contraseña
aleatoria con letras y números */

// Tu código aquí

/* EJERCICIO 19: Sistema de registro completo
Crea estas funciones:
1. validarUsername(username) - min 3 caracteres
2. validarPassword(password) - min 8 caracteres, 1 número
3. validarEmail(email) - formato válido
4. registrarUsuario(username, password, email) - usa las 3 anteriores
   y retorna objeto con resultado y mensajes */

// Tu código aquí

/* EJERCICIO 20: Analizador de array
Crea analizarArray(numeros) que retorne un objeto con:
- suma: suma de todos los números
- promedio: promedio
- mayor: número mayor
- menor: número menor
- pares: cantidad de números pares
- impares: cantidad de números impares */

// Tu código aquí

// ==========================================
// EJERCICIOS AVANZADOS - CLOSURES (21-25)
// ==========================================

/* EJERCICIO 21: Contador privado
Crea una función crearContador() que retorne un objeto con:
- incrementar(): suma 1 al contador
- decrementar(): resta 1 al contador
- obtenerValor(): retorna el valor actual
El contador debe ser privado (no accesible desde fuera) */

// Tu código aquí

// Pista: Usa un closure para mantener la variable privada

/* EJERCICIO 22: Banco personal
Crea crearCuenta(saldoInicial) que retorne:
- depositar(cantidad): añade dinero
- retirar(cantidad): retira si hay fondos suficientes
- verSaldo(): muestra saldo actual
- verHistorial(): muestra array de transacciones
El saldo y historial deben ser privados */

// Tu código aquí

// Pista: Mantén un array de transacciones dentro del closure

/* EJERCICIO 23: Generador de IDs único
Crea crearGeneradorID() que retorne una función que:
- Cada llamada genera un ID único incremental
- Formato: "ID-0001", "ID-0002", etc.
El contador debe ser privado */

// Tu código aquí

// Pista: Usa closure y padStart() para el formato

/* EJERCICIO 24: Cache de funciones
Crea memoizar(fn) que:
- Recibe una función
- Retorna versión con caché de resultados
- Si se llama con mismos argumentos, usa caché
Ejemplo: const sumaLenta = memoizar((a, b) => a + b); */

// Tu código aquí

// Pista: Usa un objeto para almacenar resultados con clave = argumentos

/* EJERCICIO 25: Factory de validadores
Crea crearValidador(tipo) que retorne función validadora:
- tipo "email": valida formato email
- tipo "telefono": valida 9 dígitos
- tipo "edad": valida edad entre 0-120
- tipo "username": valida 3-20 caracteres alfanuméricos */

// Tu código aquí

// Pista: Usa switch dentro del closure

// ==========================================
// EJERCICIOS AVANZADOS - HIGHER-ORDER FUNCTIONS (26-30)
// ==========================================

/* EJERCICIO 26: Aplicar operación
Crea aplicarOperacion(arr, operacion) que:
- Recibe array de números y función
- Aplica la función a cada elemento
- Retorna nuevo array con resultados
Ejemplo: aplicarOperacion([1,2,3], x => x * 2) => [2,4,6] */

// Tu código aquí

// Pista: No uses .map(), crea tu propia implementación

/* EJERCICIO 27: Filtrar con condición
Crea filtrarPor(arr, condicion) que:
- Recibe array y función condición
- Retorna array solo con elementos que cumplan condición
Ejemplo: filtrarPor([1,2,3,4], x => x > 2) => [3,4] */

// Tu código aquí

// Pista: No uses .filter(), implementa tu lógica

/* EJERCICIO 28: Transformador de strings
Crea transformarTexto(texto, ...transformadores) que:
- Recibe texto y funciones transformadoras
- Aplica cada transformación en orden
- Retorna texto final
Ejemplo:
const mayusculas = s => s.toUpperCase();
const exclamacion = s => s + '!';
transformarTexto('hola', mayusculas, exclamacion) => 'HOLA!' */

// Tu código aquí

// Pista: Usa reduce para aplicar transformaciones

/* EJERCICIO 29: Retry automático
Crea retry(fn, intentos) que:
- Ejecuta función fn
- Si falla, reintenta hasta N intentos
- Retorna resultado o lanza error final
Ejemplo: retry(() => fetch(url), 3) */

// Tu código aquí

// Pista: Usa try-catch y recursión o loop

/* EJERCICIO 30: Pipeline de datos
Crea pipeline(...funciones) que:
- Recibe múltiples funciones
- Retorna función que aplica todas en secuencia
Ejemplo:
const procesar = pipeline(
    x => x * 2,
    x => x + 1,
    x => x ** 2
);
procesar(3) => 49 (3*2=6, 6+1=7, 7²=49) */

// Tu código aquí

// Pista: Similar a compose pero orden izquierda a derecha

// ==========================================
// EJERCICIOS AVANZADOS - RECURSIÓN (31-35)
// ==========================================

/* EJERCICIO 31: Potencia recursiva
Crea potencia(base, exponente) usando recursión
Ejemplo: potencia(2, 3) = 8 */

// Tu código aquí

// Pista: Caso base exponente = 0 retorna 1

/* EJERCICIO 32: Fibonacci recursivo
Crea fibonacci(n) que retorne el n-ésimo número Fibonacci
Secuencia: 0, 1, 1, 2, 3, 5, 8, 13...
Ejemplo: fibonacci(6) = 8 */

// Tu código aquí

// Pista: fibonacci(n) = fibonacci(n-1) + fibonacci(n-2)

/* EJERCICIO 33: Suma de dígitos
Crea sumaDigitos(numero) que sume los dígitos usando recursión
Ejemplo: sumaDigitos(1234) = 10 */

// Tu código aquí

// Pista: Usa % 10 para último dígito y Math.floor(n/10) para resto

/* EJERCICIO 34: Invertir string recursivamente
Crea invertirString(str) usando recursión
Ejemplo: invertirString('hola') = 'aloh' */

// Tu código aquí

// Pista: Toma último carácter + invertir resto

/* EJERCICIO 35: Aplanar array anidado
Crea aplanar(arr) que convierta array anidado en plano usando recursión
Ejemplo: aplanar([1, [2, [3, 4], 5]]) = [1,2,3,4,5] */

// Tu código aquí

// Pista: Verifica si elemento es array con Array.isArray()

// ==========================================
// EJERCICIOS AVANZADOS - CURRYING (36-40)
// ==========================================

/* EJERCICIO 36: Suma currificada
Crea sumarCurry que permita:
sumarCurry(1)(2)(3) = 6
sumarCurry(5)(10)(20) = 35 */

// Tu código aquí

// Pista: Retorna función que retorna función

/* EJERCICIO 37: Calculadora currificada
Crea calcular(operacion)(a)(b) que:
- calcular('suma')(5)(3) = 8
- calcular('resta')(10)(4) = 6
- calcular('multiplicar')(2)(7) = 14 */

// Tu código aquí

// Pista: Primera función retorna función con operación fijada

/* EJERCICIO 38: Generador de URLs
Crea crearURL(protocolo)(dominio)(ruta) que construya URLs
Ejemplo:
crearURL('https')('ejemplo.com')('/api/users') 
= 'https://ejemplo.com/api/users' */

// Tu código aquí

// Pista: Concatena las partes en la última función

/* EJERCICIO 39: Logger currificado
Crea log(nivel)(categoria)(mensaje) que imprima:
[NIVEL] [CATEGORIA] mensaje
Ejemplo:
log('INFO')('API')('Usuario autenticado')
= [INFO] [API] Usuario autenticado */

// Tu código aquí

// Pista: Similar a URL pero con template strings

/* EJERCICIO 40: Multiplicador flexible
Crea multiplicar que funcione así:
multiplicar(2)(3) = 6
multiplicar(2)(3)(4) = 24
multiplicar(5) = función que multiplica por 5 */

// Tu código aquí

// Pista: Usa técnica de currificación avanzada con acumulador

// ==========================================
// DESAFÍO FINAL: SISTEMA FUNCIONAL COMPLETO
// ==========================================

/* DESAFÍO: Sistema de procesamiento de pedidos
Crea un sistema que combine todos los conceptos:

1. crearTienda() que retorne objeto con:
   - agregarProducto(nombre, precio, stock)
   - buscarProducto(nombre)
   - actualizarStock(nombre, cantidad)
   - procesarPedido(nombreProducto, cantidad)
   - verInventario()
   
2. Requisitos:
   - Usa closures para datos privados
   - Usa higher-order functions para filtros
   - Valida datos con funciones puras
   - Historial de pedidos privado
   
3. Funciones auxiliares:
   - validarPrecio(precio) - debe ser > 0
   - validarStock(stock) - debe ser >= 0
   - aplicarDescuento(precio)(porcentaje) - currificada
   
4. Procesamiento:
   - procesarPedido debe:
     * Validar stock disponible
     * Actualizar inventario
     * Registrar en historial
     * Calcular total
     * Retornar objeto con resultado

Implementa el sistema completo: */

// Tu código aquí

// ==========================================
// PISTAS PARA EL DESAFÍO FINAL
// ==========================================

/*
PISTA 1 - Estructura básica:
function crearTienda() {
    // Variables privadas
    let productos = [];
    let historial = [];
    
    // Funciones auxiliares privadas
    
    // Retornar objeto con métodos públicos
    return {
        agregarProducto: function() {},
        // ... resto de métodos
    };
}

PISTA 2 - Validaciones:
const validarPrecio = precio => precio > 0;
const validarStock = stock => stock >= 0;
const aplicarDescuento = precio => porcentaje => 
    precio * (1 - porcentaje / 100);

PISTA 3 - Buscar producto:
function buscarProducto(nombre) {
    return productos.find(p => p.nombre === nombre);
}

PISTA 4 - Procesar pedido:
function procesarPedido(nombreProducto, cantidad) {
    // 1. Buscar producto
    // 2. Verificar stock
    // 3. Actualizar stock
    // 4. Registrar en historial
    // 5. Retornar resultado
}

PISTA 5 - Testing:
const tienda = crearTienda();
tienda.agregarProducto('Laptop', 1000, 5);
tienda.agregarProducto('Mouse', 25, 20);
console.log(tienda.procesarPedido('Laptop', 2));
console.log(tienda.verInventario());
*/

console.log('\n=== FIN DE LOS EJERCICIOS ===');
