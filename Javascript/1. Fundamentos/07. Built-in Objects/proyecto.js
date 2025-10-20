// ══════════════════════════════════════════════════════════════════════════════
// 🎯 PROYECTO: SISTEMA DE GESTIÓN DE BIBLIOTECA DIGITAL
// ══════════════════════════════════════════════════════════════════════════════

/*
📋 DESCRIPCIÓN DEL PROYECTO:
Crear un sistema completo de gestión de una biblioteca digital que permita:
- Registrar libros con información completa
- Gestionar préstamos y devoluciones
- Buscar y filtrar libros
- Generar reportes y estadísticas
- Persistir datos en localStorage

🎯 OBJETIVOS DE APRENDIZAJE:
- Manipular strings (búsqueda, normalización, formato)
- Trabajar con números (cálculos, formateo, validaciones)
- Usar Math (cálculos estadísticos, redondeos)
- Gestionar fechas (préstamos, plazos, cálculos de días)
- Serializar datos con JSON (guardar/recuperar de localStorage)
- Combinar todos los Built-in Objects en un proyecto real

💼 CASO DE USO REAL:
Sistema de biblioteca universitaria que gestiona su catálogo digital,
préstamos a estudiantes, fechas de devolución, multas por retraso,
estadísticas de uso, y reportes para administradores.

📚 ESTRUCTURA DEL PROYECTO:
1. UtilidadesTexto - Funciones para manipular strings
2. UtilidadesNumericas - Funciones para trabajar con números y Math
3. UtilidadesFechas - Funciones para manipular fechas
4. Clase Biblioteca - Sistema principal de gestión
5. Demostración - Código que prueba todas las funcionalidades

⏱️ TIEMPO ESTIMADO: 3-4 horas
🔧 DIFICULTAD: Intermedia
*/

console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('📚 SISTEMA DE GESTIÓN DE BIBLIOTECA DIGITAL');
console.log(
	'═══════════════════════════════════════════════════════════\n',
);

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 1: UTILIDADES DE STRING
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 1:

📌 OBJETIVO: Crear utilidades para manipular texto de libros, autores y búsquedas

🔧 MÉTODOS A IMPLEMENTAR:

1. normalizar(texto)
   - Debe eliminar espacios al inicio/final con .trim()
   - Convertir todo a minúsculas con .toLowerCase()
   - Reemplazar espacios múltiples por uno solo
   💡 Usa: .trim(), .toLowerCase(), .replace(/\s+/g, ' ')

2. capitalizarPalabras(texto)
   - Cada palabra debe empezar con mayúscula
   - Primero pasa todo a minúsculas
   - Separa por espacios con .split(' ')
   - Capitaliza primera letra de cada palabra
   - Une con .join(' ')
   💡 Usa: .toLowerCase(), .split(), .map(), .charAt(0), .toUpperCase(), .slice(1)

3. generarSlug(texto)
   - Convierte "El Principito" en "el-principito"
   - Primero normaliza el texto
   - Elimina caracteres especiales (solo deja letras, números, espacios y guiones)
   - Reemplaza espacios por guiones
   💡 Usa: normalizar(), .replace(/[^a-z0-9\s-]/g, ''), .replace(/\s+/g, '-')

4. truncar(texto, maxCaracteres)
   - Si el texto es más corto que maxCaracteres, devuélvelo tal cual
   - Si es más largo, córtalo y agrega "..."
   - Asegúrate de hacer trim antes del "..."
   💡 Usa: .length, .slice(0, maxCaracteres), .trim()

5. buscarParcial(texto, busqueda)
   - Busca si "garcía" está en "Gabriel García Márquez"
   - Debe ser case-insensitive
   - Normaliza ambos textos antes de buscar
   💡 Usa: normalizar(), .includes()

✅ EJEMPLO DE USO:
UtilidadesTexto.normalizar("  Cien   Años  de Soledad  ")  → "cien años de soledad"
UtilidadesTexto.capitalizarPalabras("gabriel garcía márquez") → "Gabriel García Márquez"
UtilidadesTexto.generarSlug("El Principito (1943)") → "el-principito-1943"
UtilidadesTexto.truncar("Texto muy largo...", 10) → "Texto muy..."
UtilidadesTexto.buscarParcial("García Márquez", "garcía") → true
*/

const UtilidadesTexto = {
	normalizar: function (texto) {
		// TODO: Implementa normalización de texto
		// 1. Elimina espacios al inicio y final
		// 2. Convierte a minúsculas
		// 3. Reemplaza múltiples espacios por uno solo
	},

	capitalizarPalabras: function (texto) {
		// TODO: Capitaliza primera letra de cada palabra
		// 1. Convierte todo a minúsculas
		// 2. Separa en palabras (split por espacio)
		// 3. Para cada palabra: primera letra mayúscula + resto minúscula
		// 4. Une las palabras de nuevo
	},

	generarSlug: function (texto) {
		// TODO: Genera un slug válido para URLs
		// 1. Normaliza el texto primero
		// 2. Elimina caracteres especiales (solo letras, números, espacios, guiones)
		// 3. Reemplaza espacios por guiones
	},

	truncar: function (texto, maxCaracteres) {
		// TODO: Trunca texto si es muy largo
		// 1. Si texto.length <= maxCaracteres, devuelve el texto
		// 2. Si no, corta a maxCaracteres, haz trim y agrega "..."
	},

	buscarParcial: function (texto, busqueda) {
		// TODO: Busca coincidencias parciales (case-insensitive)
		// 1. Normaliza tanto texto como busqueda
		// 2. Verifica si busqueda está incluida en texto
	},
};

// 🧪 Prueba tus funciones aquí
console.log('--- PARTE 1: Utilidades de Texto ---');
// Descomenta para probar:
// console.log(UtilidadesTexto.normalizar('  Cien   Años  de Soledad  '));
// console.log(UtilidadesTexto.capitalizarPalabras('gabriel garcía márquez'));
// console.log(UtilidadesTexto.generarSlug('El Principito (Antoine de Saint-Exupéry)'));
// console.log(UtilidadesTexto.truncar('Este es un título muy largo...', 30));
// console.log(UtilidadesTexto.buscarParcial('Don Quijote de la Mancha', 'quijote'));
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 2: UTILIDADES DE NÚMEROS Y MATH
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 2:

📌 OBJETIVO: Crear utilidades numéricas para calcular multas, estadísticas y códigos

🔧 MÉTODOS A IMPLEMENTAR:

1. formatearMoneda(numero)
   - Convierte 25.5 en "$25.50"
   - Usa .toFixed(2) para 2 decimales
   - Concatena "$" al principio
   💡 Usa: .toFixed(2)

2. calcularPorcentaje(valor, total)
   - Si total es 0, devuelve 0
   - Calcula (valor / total) * 100
   - Redondea con Math.round()
   💡 Usa: Math.round(), división

3. redondear(numero, decimales)
   - Redondea 3.14159 a 2 decimales = 3.14
   - Multiplica por 10^decimales
   - Redondea con Math.round
   - Divide por 10^decimales
   💡 Usa: Math.pow(10, decimales), Math.round()

4. promedio(numeros)
   - Recibe array de números [5, 10, 15, 20]
   - Si array vacío, devuelve 0
   - Suma todos los números
   - Divide por cantidad de números
   - Redondea a 2 decimales con this.redondear()
   💡 Usa: .reduce(), .length, this.redondear()

5. maximo(numeros)
   - Encuentra el número más grande del array
   - Usa Math.max con spread operator
   💡 Usa: Math.max(...numeros)

6. minimo(numeros)
   - Encuentra el número más pequeño del array
   💡 Usa: Math.min(...numeros)

7. generarCodigo(longitud)
   - Genera código aleatorio como "AB3K9LM2"
   - Usa caracteres: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
   - Genera número aleatorio entre 0 y longitud de caracteres
   - Toma carácter en esa posición
   - Repite N veces
   💡 Usa: Math.random(), Math.floor(), .charAt(), loop for

✅ EJEMPLO DE USO:
UtilidadesNumericas.formatearMoneda(25.5) → "$25.50"
UtilidadesNumericas.calcularPorcentaje(25, 100) → 25
UtilidadesNumericas.redondear(3.14159, 2) → 3.14
UtilidadesNumericas.promedio([5, 10, 15, 20]) → 12.5
UtilidadesNumericas.maximo([5, 10, 15, 20]) → 20
UtilidadesNumericas.minimo([5, 10, 15, 20]) → 5
UtilidadesNumericas.generarCodigo(8) → "A3K9LM2B" (aleatorio)
*/

const UtilidadesNumericas = {
	formatearMoneda: function (numero) {
		// TODO: Formatea número como moneda "$XX.XX"
		// 1. Usa .toFixed(2) para obtener 2 decimales
		// 2. Concatena "$" al principio
	},

	calcularPorcentaje: function (valor, total) {
		// TODO: Calcula porcentaje
		// 1. Si total es 0, devuelve 0 (evitar división por cero)
		// 2. Calcula (valor / total) * 100
		// 3. Redondea con Math.round()
	},

	redondear: function (numero, decimales) {
		// TODO: Redondea a N decimales
		// 1. Calcula multiplicador = 10^decimales (Math.pow)
		// 2. Multiplica numero * multiplicador
		// 3. Redondea con Math.round()
		// 4. Divide entre multiplicador
	},

	promedio: function (numeros) {
		// TODO: Calcula promedio de array
		// 1. Si array vacío, devuelve 0
		// 2. Suma todos los números (usa .reduce)
		// 3. Divide suma entre numeros.length
		// 4. Redondea a 2 decimales con this.redondear()
	},

	maximo: function (numeros) {
		// TODO: Encuentra el valor máximo
		// Usa Math.max con spread operator (...)
	},

	minimo: function (numeros) {
		// TODO: Encuentra el valor mínimo
		// Usa Math.min con spread operator (...)
	},

	generarCodigo: function (longitud) {
		// TODO: Genera código alfanumérico aleatorio
		// 1. Define caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
		// 2. Crea variable codigo = ''
		// 3. Loop de 0 a longitud:
		//    - Genera índice aleatorio: Math.floor(Math.random() * caracteres.length)
		//    - Obtén carácter en ese índice
		//    - Agrégalo a codigo
		// 4. Devuelve codigo
	},
};

// 🧪 Prueba tus funciones aquí
console.log('--- PARTE 2: Utilidades Numéricas ---');
// Descomenta para probar:
// console.log(UtilidadesNumericas.formatearMoneda(25.5));
// console.log(UtilidadesNumericas.calcularPorcentaje(25, 100));
// console.log(UtilidadesNumericas.redondear(3.14159, 2));
// console.log(UtilidadesNumericas.promedio([5, 10, 15, 20]));
// console.log(UtilidadesNumericas.generarCodigo(8));
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 3: UTILIDADES DE FECHAS
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 3:

📌 OBJETIVO: Manipular fechas para gestionar préstamos, devoluciones y plazos

🔧 MÉTODOS A IMPLEMENTAR:

1. formatearFecha(fecha)
   - Convierte Date a "25/12/2024"
   - Obtén día con .getDate() y agrega 0 inicial si es menor a 10
   - Obtén mes con .getMonth() + 1 (los meses empiezan en 0)
   - Obtén año con .getFullYear()
   💡 Usa: .getDate(), .getMonth(), .getFullYear(), .padStart(2, '0')

2. formatearFechaLarga(fecha)
   - Convierte Date a "25 de diciembre de 2024"
   - Define array de nombres de meses
   - Obtén día, mes (como nombre), y año
   - Concatena en formato largo
   💡 Usa: .getDate(), .getMonth(), .getFullYear(), array de meses

3. diferenciaDias(fecha1, fecha2)
   - Calcula cuántos días hay entre dos fechas
   - Obtén diferencia en milisegundos: fecha2.getTime() - fecha1.getTime()
   - Convierte a días: divide entre (1000 * 60 * 60 * 24)
   - Redondea hacia abajo con Math.floor()
   💡 Usa: .getTime(), Math.floor(), aritmética

4. sumarDias(fecha, dias)
   - Suma N días a una fecha
   - Crea nueva Date a partir de la fecha original (no modificar original)
   - Usa .setDate() con .getDate() + dias
   - Devuelve nueva fecha
   💡 Usa: new Date(fecha), .getDate(), .setDate()

5. esFechaPasada(fecha)
   - Verifica si fecha es anterior a hoy
   - Compara fecha con new Date() (fecha actual)
   - Devuelve true si es pasada
   💡 Usa: new Date(), operador <

6. nombreDiaSemana(fecha)
   - Devuelve "Lunes", "Martes", etc.
   - Define array con nombres de días ['Domingo', 'Lunes', ...]
   - Obtén índice con .getDay() (0=Domingo, 6=Sábado)
   - Devuelve nombre del array
   💡 Usa: .getDay(), array de días

✅ EJEMPLO DE USO:
let fecha = new Date(2024, 11, 25); // 25 de diciembre de 2024
UtilidadesFechas.formatearFecha(fecha) → "25/12/2024"
UtilidadesFechas.formatearFechaLarga(fecha) → "25 de diciembre de 2024"
UtilidadesFechas.diferenciaDias(hoy, mañana) → 1
UtilidadesFechas.sumarDias(fecha, 7) → 1 de enero de 2025
UtilidadesFechas.esFechaPasada(new Date(2020, 0, 1)) → true
UtilidadesFechas.nombreDiaSemana(fecha) → "Miércoles"
*/

const UtilidadesFechas = {
	formatearFecha: function (fecha) {
		// TODO: Formatea fecha en formato DD/MM/YYYY
		// 1. Obtén día con .getDate() y conviértelo a String
		// 2. Usa .padStart(2, '0') para agregar 0 inicial si es necesario
		// 3. Obtén mes con .getMonth() + 1 (los meses van de 0-11)
		// 4. Convierte mes a String y padStart
		// 5. Obtén año con .getFullYear()
		// 6. Devuelve en formato DD/MM/YYYY
	},

	formatearFechaLarga: function (fecha) {
		// TODO: Formatea fecha en formato largo
		// 1. Define array meses con nombres ['enero', 'febrero', ...]
		// 2. Obtén día con .getDate()
		// 3. Obtén nombre del mes: meses[fecha.getMonth()]
		// 4. Obtén año con .getFullYear()
		// 5. Devuelve string "DD de MMMM de YYYY"
	},

	diferenciaDias: function (fecha1, fecha2) {
		// TODO: Calcula diferencia en días
		// 1. Obtén diferencia en milisegundos: fecha2.getTime() - fecha1.getTime()
		// 2. Convierte a días: divide entre (1000 * 60 * 60 * 24)
		// 3. Usa Math.floor() para redondear hacia abajo
	},

	sumarDias: function (fecha, dias) {
		// TODO: Suma días a una fecha
		// 1. Crea nueva Date: new Date(fecha) (para no modificar original)
		// 2. Obtén día actual: resultado.getDate()
		// 3. Suma días: resultado.setDate(resultado.getDate() + dias)
		// 4. Devuelve resultado
	},

	esFechaPasada: function (fecha) {
		// TODO: Verifica si fecha es pasada
		// 1. Compara fecha con new Date() (fecha actual)
		// 2. Devuelve true si fecha < hoy
	},

	nombreDiaSemana: function (fecha) {
		// TODO: Obtiene nombre del día
		// 1. Define array dias = ['Domingo', 'Lunes', 'Martes', ...]
		// 2. Obtén índice con .getDay() (0=Domingo, 6=Sábado)
		// 3. Devuelve dias[índice]
	},
};

// 🧪 Prueba tus funciones aquí
console.log('--- PARTE 3: Utilidades de Fechas ---');
// Descomenta para probar:
// let hoy = new Date();
// let mañana = UtilidadesFechas.sumarDias(hoy, 1);
// console.log(UtilidadesFechas.formatearFecha(hoy));
// console.log(UtilidadesFechas.formatearFechaLarga(hoy));
// console.log(UtilidadesFechas.nombreDiaSemana(hoy));
// console.log(`Diferencia: ${UtilidadesFechas.diferenciaDias(hoy, mañana)} días`);
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 4: SISTEMA PRINCIPAL - BIBLIOTECA
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARTE 4:

📌 OBJETIVO: Crear el sistema completo de biblioteca que use todas las utilidades

🏗️ ESTRUCTURA DE LA CLASE:

class Biblioteca {
	constructor() {
		this.libros = [];      // Array de libros
		this.prestamos = [];   // Array de préstamos
		this.cargarDatos();    // Cargar desde localStorage
	}
}

📚 ESTRUCTURA DE UN LIBRO:
{
	isbn: "978-3-16-148410-0",
	titulo: "Cien Años De Soledad",
	autor: "Gabriel García Márquez",
	año: 1967,
	categoria: "Ficción",
	copias: 3,
	copiasDisponibles: 2,
	slug: "cien-anos-de-soledad",
	fechaRegistro: Date
}

📋 ESTRUCTURA DE UN PRÉSTAMO:
{
	codigo: "A3K9LM2B",
	isbn: "978-3-16-148410-0",
	tituloLibro: "Cien Años De Soledad",
	usuario: "Ana García",
	fechaPrestamo: Date,
	fechaDevolucionEsperada: Date,
	fechaDevolucionReal: null,
	devuelto: false,
	multa: 0
}

🔧 MÉTODOS A IMPLEMENTAR:

═════════════════════════════════════════════════════════════
SECCIÓN 1: GESTIÓN DE LIBROS
═════════════════════════════════════════════════════════════

1. agregarLibro(isbn, titulo, autor, año, categoria, copias)
   💡 PISTAS:
   - Valida que ISBN sea único: usa .some() para buscar si ya existe
   - Si existe, devuelve {exito: false, mensaje: '...'}
   - Capitaliza titulo y autor con UtilidadesTexto.capitalizarPalabras()
   - Genera slug con UtilidadesTexto.generarSlug()
   - Crea objeto libro con todas las propiedades
   - copiasDisponibles = copias (inicialmente)
   - fechaRegistro = new Date()
   - Agrega libro a this.libros
   - Llama this.guardarDatos()
   - Devuelve {exito: true, mensaje: '...', libro: libro}

2. buscarLibros(termino)
   💡 PISTAS:
   - Usa .filter() en this.libros
   - Busca en titulo, autor y categoria
   - Usa UtilidadesTexto.buscarParcial() para cada campo
   - Devuelve array con libros que coincidan

3. obtenerLibroPorISBN(isbn)
   💡 PISTAS:
   - Usa .find() en this.libros
   - Busca donde libro.isbn === isbn
   - Devuelve el libro o undefined

4. listarLibrosPorCategoria(categoria)
   💡 PISTAS:
   - Usa .filter() en this.libros
   - Compara libro.categoria (en minúsculas) con categoria (en minúsculas)
   - Devuelve array filtrado

═════════════════════════════════════════════════════════════
SECCIÓN 2: GESTIÓN DE PRÉSTAMOS
═════════════════════════════════════════════════════════════

5. prestarLibro(isbn, nombreUsuario, diasPrestamo = 14)
   💡 PISTAS:
   - Busca libro con this.obtenerLibroPorISBN(isbn)
   - Si no existe: devuelve {exito: false, mensaje: 'Libro no encontrado'}
   - Si copiasDisponibles === 0: devuelve error
   - Calcula fechaPrestamo = new Date()
   - Calcula fechaDevolucion con UtilidadesFechas.sumarDias()
   - Genera codigo con UtilidadesNumericas.generarCodigo(8)
   - Capitaliza nombreUsuario
   - Crea objeto prestamo con todas las propiedades
   - Agrega prestamo a this.prestamos
   - Decrementa libro.copiasDisponibles
   - Llama this.guardarDatos()
   - Devuelve {exito: true, mensaje: '...', prestamo: prestamo}

6. devolverLibro(codigoPrestamo)
   💡 PISTAS:
   - Busca prestamo con .find() en this.prestamos
   - Si no existe o ya está devuelto: devuelve error
   - Obtén libro con this.obtenerLibroPorISBN()
   - Marca fechaDevolucionReal = new Date()
   - Marca prestamo.devuelto = true
   - Calcula días de retraso con UtilidadesFechas.diferenciaDias()
   - Si hay retraso (> 0): calcula multa = diasRetraso * 2.5
   - Incrementa libro.copiasDisponibles
   - Llama this.guardarDatos()
   - Devuelve mensaje con multa si aplica

7. listarPrestamosActivos()
   💡 PISTAS:
   - Usa .filter() en this.prestamos
   - Filtra donde prestamo.devuelto === false
   - Devuelve array filtrado

═════════════════════════════════════════════════════════════
SECCIÓN 3: REPORTES Y ESTADÍSTICAS
═════════════════════════════════════════════════════════════

8. obtenerEstadisticas()
   💡 PISTAS:
   - Calcula totalLibros = this.libros.length
   - Calcula totalCopias sumando todas las copias de todos los libros
   - Calcula copiasDisponibles sumando todas las disponibles
   - Calcula totalPrestamos = this.prestamos.length
   - Calcula prestamosActivos = this.listarPrestamosActivos().length
   - Calcula prestamosCompletados = prestamos donde devuelto === true
   - Calcula multasGeneradas sumando todas las multas
   - Formatea multasGeneradas con UtilidadesNumericas.formatearMoneda()
   - Devuelve objeto con todas las estadísticas

9. librosPopulares()
   💡 PISTAS:
   - Crea objeto para contar préstamos por ISBN
   - Recorre this.prestamos y cuenta cuántas veces se prestó cada libro
   - Convierte a array y ordena por cantidad de préstamos (mayor a menor)
   - Toma los primeros 5 (o menos)
   - Para cada uno, busca información del libro
   - Devuelve array con libro + cantidad de préstamos

10. usuariosConMultas()
    💡 PISTAS:
    - Filtra prestamos donde multa > 0
    - Agrupa por usuario
    - Para cada usuario, suma sus multas totales
    - Ordena por multa (mayor a menor)
    - Formatea multas con UtilidadesNumericas.formatearMoneda()

═════════════════════════════════════════════════════════════
SECCIÓN 4: PERSISTENCIA (LOCALSTORAGE + JSON)
═════════════════════════════════════════════════════════════

11. guardarDatos()
    💡 PISTAS:
    - Crea objeto datos = {libros: this.libros, prestamos: this.prestamos}
    - Convierte a JSON con JSON.stringify(datos)
    - Guarda en localStorage.setItem('bibliotecaData', jsonString)

12. cargarDatos()
    💡 PISTAS:
    - Obtén datos con localStorage.getItem('bibliotecaData')
    - Si no existe, return (usa valores por defecto [])
    - Si existe, parsea con JSON.parse()
    - Asigna this.libros = datos.libros || []
    - Asigna this.prestamos = datos.prestamos || []
    - IMPORTANTE: Convierte strings de fechas de vuelta a Date objects
      (JSON.stringify convierte Dates a strings)

13. exportarJSON()
    💡 PISTAS:
    - Obtén todas las estadísticas
    - Crea objeto completo con libros, prestamos, estadísticas
    - Convierte a JSON con JSON.stringify(objeto, null, 2) para formato legible
    - Devuelve string JSON

14. importarJSON(jsonString)
    💡 PISTAS:
    - Intenta parsear JSON con try/catch
    - Si hay error, devuelve {exito: false, mensaje: 'JSON inválido'}
    - Valida que tenga propiedades necesarias
    - Asigna datos parseados a this.libros y this.prestamos
    - Llama this.guardarDatos()
    - Devuelve {exito: true, mensaje: '...'}
*/

class Biblioteca {
	constructor() {
		// TODO: Inicializa arrays y carga datos
	}

	// ═══════════════════════════════════════════════════════════
	// GESTIÓN DE LIBROS
	// ═══════════════════════════════════════════════════════════

	agregarLibro(isbn, titulo, autor, año, categoria, copias) {
		// TODO: Implementa agregar libro
		// Valida ISBN único, capitaliza textos, genera slug, guarda
	}

	buscarLibros(termino) {
		// TODO: Implementa búsqueda
		// Filtra por titulo, autor o categoria
	}

	obtenerLibroPorISBN(isbn) {
		// TODO: Busca libro por ISBN
	}

	listarLibrosPorCategoria(categoria) {
		// TODO: Filtra libros por categoría
	}

	// ═══════════════════════════════════════════════════════════
	// GESTIÓN DE PRÉSTAMOS
	// ═══════════════════════════════════════════════════════════

	prestarLibro(isbn, nombreUsuario, diasPrestamo = 14) {
		// TODO: Implementa préstamo
		// Valida libro existe y hay copias, genera código, calcula fechas
	}

	devolverLibro(codigoPrestamo) {
		// TODO: Implementa devolución
		// Busca préstamo, calcula multa si hay retraso, actualiza disponibilidad
	}

	listarPrestamosActivos() {
		// TODO: Lista préstamos no devueltos
	}

	// ═══════════════════════════════════════════════════════════
	// REPORTES Y ESTADÍSTICAS
	// ═══════════════════════════════════════════════════════════

	obtenerEstadisticas() {
		// TODO: Calcula todas las estadísticas
		// Total libros, copias, préstamos, multas, etc.
	}

	librosPopulares() {
		// TODO: Top 5 libros más prestados
		// Cuenta préstamos por ISBN, ordena, devuelve top 5
	}

	usuariosConMultas() {
		// TODO: Lista usuarios con multas
		// Agrupa por usuario, suma multas, ordena
	}

	// ═══════════════════════════════════════════════════════════
	// PERSISTENCIA (LOCALSTORAGE + JSON)
	// ═══════════════════════════════════════════════════════════

	guardarDatos() {
		// TODO: Guarda en localStorage
		// Convierte a JSON y guarda en localStorage
	}

	cargarDatos() {
		// TODO: Carga desde localStorage
		// Parsea JSON, reconstruye objetos Date
	}

	exportarJSON() {
		// TODO: Exporta datos como JSON legible
	}

	importarJSON(jsonString) {
		// TODO: Importa datos desde JSON
		// Valida y parsea JSON, actualiza datos
	}
}

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 5: DEMOSTRACIÓN Y PRUEBAS
// ══════════════════════════════════════════════════════════════════════════════

/*
💡 PISTAS PARA LA DEMOSTRACIÓN:

Una vez implementada tu clase Biblioteca, pruébala con estos pasos:

1. Crear instancia de biblioteca
2. Agregar varios libros con diferentes categorías
3. Buscar libros por término
4. Realizar préstamos a diferentes usuarios
5. Devolver algunos libros (algunos con retraso para generar multas)
6. Consultar estadísticas
7. Ver libros populares
8. Ver usuarios con multas
9. Exportar/importar JSON

Ejemplo de uso:

let biblio = new Biblioteca();

// Agregar libros
biblio.agregarLibro('978-1', 'Cien Años de Soledad', 'Gabriel García Márquez', 
                   1967, 'Ficción', 3);
biblio.agregarLibro('978-2', 'El Principito', 'Antoine de Saint-Exupéry',
                   1943, 'Infantil', 2);
biblio.agregarLibro('978-3', 'Don Quijote de la Mancha', 'Miguel de Cervantes',
                   1605, 'Clásico', 4);

// Realizar préstamos
let resultado1 = biblio.prestarLibro('978-1', 'Ana García', 7);
console.log(resultado1.mensaje);

let resultado2 = biblio.prestarLibro('978-2', 'Carlos López', 14);
console.log(resultado2.mensaje);

// Buscar libros
let resultados = biblio.buscarLibros('garcía');
console.log('Libros encontrados:', resultados);

// Devolver libro
let devolucion = biblio.devolverLibro(resultado1.prestamo.codigo);
console.log(devolucion.mensaje);

// Consultar estadísticas
let stats = biblio.obtenerEstadisticas();
console.log('Estadísticas:', stats);

// Exportar datos
let jsonData = biblio.exportarJSON();
console.log('Datos exportados:', jsonData);
*/

console.log('--- PARTE 4 y 5: Sistema de Biblioteca ---');
console.log('Implementa la clase Biblioteca y pruébala aquí');
console.log();

// 🧪 Espacio para tus pruebas:

// let biblio = new Biblioteca();

// TODO: Implementa y prueba tu sistema de biblioteca aquí
// Agrega libros, realiza préstamos, consulta estadísticas, etc.

// ══════════════════════════════════════════════════════════════════════════════
console.log('\n✅ ¡Proyecto de Biblioteca Digital Completo!');
console.log(
	'💡 Has trabajado con: String, Number, Math, Date, JSON y localStorage',
);
console.log(
	'🎯 Siguiente paso: Implementa todas las funcionalidades y prueba el sistema',
);
// ══════════════════════════════════════════════════════════════════════════════
