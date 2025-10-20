/*
 * ========================================
 * EJERCICIOS: Regular Expressions
 * ========================================
 *
 * Temas cubiertos:
 * - Sintaxis básica y metacaracteres
 * - Clases de caracteres y cuantificadores
 * - Anclas y límites
 * - Grupos y capturas
 * - Lookahead y lookbehind
 * - Flags
 * - Métodos (test, exec, match, replace, split)
 * - Validaciones comunes
 * - Extracción de datos
 * - Transformación de texto
 *
 * Instrucciones:
 * 1. Lee cada ejercicio cuidadosamente
 * 2. Implementa la solución debajo del comentario "// Tu código aquí"
 * 3. Verifica tu solución con los casos de prueba
 * 4. No mires la pista a menos que estés atascado
 */

// ============================================
// NIVEL BÁSICO - Sintaxis y Metacaracteres
// ============================================

/**
 * Ejercicio 1: Validar Email Básico
 *
 * Crea una función 'validarEmail' que valide un email usando regex.
 * Debe verificar:
 * - Tiene caracteres antes del @
 * - Tiene @ en el medio
 * - Tiene dominio después del @
 * - Tiene extensión (.com, .org, etc.)
 *
 * Ejemplo:
 * validarEmail('user@example.com') → true
 * validarEmail('invalid.email') → false
 */

function validarEmail(email) {
	// Tu código aquí
}

// Pista: /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Pruebas
console.log('--- Ejercicio 1 ---');
// console.log(validarEmail('user@example.com')); // true
// console.log(validarEmail('test.user@domain.co.uk')); // true
// console.log(validarEmail('invalid.email')); // false
// console.log(validarEmail('@example.com')); // false
// console.log(validarEmail('user@')); // false

/**
 * Ejercicio 2: Extraer Números
 *
 * Crea una función 'extraerNumeros' que extraiga todos los números
 * de un string y los retorne como array de números.
 *
 * Ejemplo:
 * extraerNumeros('Tengo 2 gatos y 3 perros') → [2, 3]
 * extraerNumeros('Precio: $100.50') → [100, 50]
 */

function extraerNumeros(texto) {
	// Tu código aquí
}

// Pista: texto.match(/\d+/g) y map a Number

// Pruebas
console.log('\n--- Ejercicio 2 ---');
// console.log(extraerNumeros('Tengo 2 gatos y 3 perros')); // [2, 3]
// console.log(extraerNumeros('Precio: $100.50')); // [100, 50]
// console.log(extraerNumeros('Sin números')); // []

/**
 * Ejercicio 3: Validar Teléfono
 *
 * Crea una función 'validarTelefono' que valide números de teléfono.
 * Formatos aceptados:
 * - 555-123-4567
 * - (555) 123-4567
 * - 555.123.4567
 * - 5551234567
 *
 * Debe tener exactamente 10 dígitos.
 */

function validarTelefono(telefono) {
	// Tu código aquí
}

// Pista: /^\(?(\d{3})\)?[-.\s]?(\d{3})[-.\s]?(\d{4})$/

// Pruebas
console.log('\n--- Ejercicio 3 ---');
// console.log(validarTelefono('555-123-4567')); // true
// console.log(validarTelefono('(555) 123-4567')); // true
// console.log(validarTelefono('555.123.4567')); // true
// console.log(validarTelefono('5551234567')); // true
// console.log(validarTelefono('123-45-67')); // false

/**
 * Ejercicio 4: Buscar Palabras Completas
 *
 * Crea una función 'buscarPalabra' que busque una palabra completa
 * en un texto (no como parte de otra palabra).
 *
 * Ejemplo:
 * buscarPalabra('cat', 'I have a cat') → true
 * buscarPalabra('cat', 'category') → false
 */

function buscarPalabra(palabra, texto) {
	// Tu código aquí
}

// Pista: new RegExp(`\\b${palabra}\\b`, 'i')

// Pruebas
console.log('\n--- Ejercicio 4 ---');
// console.log(buscarPalabra('cat', 'I have a cat')); // true
// console.log(buscarPalabra('cat', 'The cat is black')); // true
// console.log(buscarPalabra('cat', 'category')); // false
// console.log(buscarPalabra('is', 'This is a test')); // true
// console.log(buscarPalabra('is', 'island')); // false

/**
 * Ejercicio 5: Contar Vocales
 *
 * Crea una función 'contarVocales' que cuente cuántas vocales
 * (mayúsculas y minúsculas) tiene un string.
 *
 * Ejemplo:
 * contarVocales('Hello World') → 3
 */

function contarVocales(texto) {
	// Tu código aquí
}

// Pista: texto.match(/[aeiou]/gi) y .length

// Pruebas
console.log('\n--- Ejercicio 5 ---');
// console.log(contarVocales('Hello World')); // 3
// console.log(contarVocales('AEIOU')); // 5
// console.log(contarVocales('xyz')); // 0
// console.log(contarVocales('JavaScript')); // 3

// ============================================
// NIVEL INTERMEDIO - Grupos y Capturas
// ============================================

/**
 * Ejercicio 6: Extraer Fecha
 *
 * Crea una función 'extraerFecha' que extraiga día, mes y año
 * de una fecha en formato DD/MM/YYYY o DD-MM-YYYY.
 * Debe retornar un objeto { dia, mes, año }.
 *
 * Ejemplo:
 * extraerFecha('25/12/2023') → { dia: '25', mes: '12', año: '2023' }
 */

function extraerFecha(fecha) {
	// Tu código aquí
}

// Pista: /(?<dia>\d{2})[/-](?<mes>\d{2})[/-](?<año>\d{4})/

// Pruebas
console.log('\n--- Ejercicio 6 ---');
// console.log(extraerFecha('25/12/2023')); // { dia: '25', mes: '12', año: '2023' }
// console.log(extraerFecha('01-01-2024')); // { dia: '01', mes: '01', año: '2024' }
// console.log(extraerFecha('invalid')); // null

/**
 * Ejercicio 7: Invertir Nombre
 *
 * Crea una función 'invertirNombre' que reciba "Nombre Apellido"
 * y retorne "Apellido, Nombre" usando replace y grupos.
 *
 * Ejemplo:
 * invertirNombre('John Doe') → 'Doe, John'
 */

function invertirNombre(nombre) {
	// Tu código aquí
}

// Pista: nombre.replace(/(\w+) (\w+)/, '$2, $1')

// Pruebas
console.log('\n--- Ejercicio 7 ---');
// console.log(invertirNombre('John Doe')); // 'Doe, John'
// console.log(invertirNombre('Jane Smith')); // 'Smith, Jane'

/**
 * Ejercicio 8: Validar Contraseña Segura
 *
 * Crea una función 'validarPassword' que valide una contraseña.
 * Requisitos:
 * - Al menos 8 caracteres
 * - Al menos 1 mayúscula
 * - Al menos 1 minúscula
 * - Al menos 1 dígito
 * - Al menos 1 carácter especial (@$!%*?&)
 *
 * Usa lookahead assertions.
 */

function validarPassword(password) {
	// Tu código aquí
}

// Pista: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/

// Pruebas
console.log('\n--- Ejercicio 8 ---');
// console.log(validarPassword('Pass123!')); // true
// console.log(validarPassword('weakpass')); // false
// console.log(validarPassword('NODIGIT!')); // false
// console.log(validarPassword('NoSpecial1')); // false
// console.log(validarPassword('Short1!')); // false

/**
 * Ejercicio 9: Extraer Hashtags
 *
 * Crea una función 'extraerHashtags' que extraiga todos los hashtags
 * de un texto. Un hashtag empieza con # y contiene letras/números.
 *
 * Ejemplo:
 * extraerHashtags('I love #JavaScript and #WebDev!')
 * → ['#JavaScript', '#WebDev']
 */

function extraerHashtags(texto) {
	// Tu código aquí
}

// Pista: texto.match(/#[a-zA-Z0-9]+/g)

// Pruebas
console.log('\n--- Ejercicio 9 ---');
// console.log(extraerHashtags('I love #JavaScript and #WebDev!')); // ['#JavaScript', '#WebDev']
// console.log(extraerHashtags('#coding is fun #JS #Dev')); // ['#coding', '#JS', '#Dev']
// console.log(extraerHashtags('No hashtags here')); // []

/**
 * Ejercicio 10: Formatear Número de Tarjeta
 *
 * Crea una función 'formatearTarjeta' que tome un número de tarjeta
 * de 16 dígitos y lo formatee en grupos de 4 separados por guiones.
 *
 * Ejemplo:
 * formatearTarjeta('1234567890123456') → '1234-5678-9012-3456'
 */

function formatearTarjeta(numero) {
	// Tu código aquí
}

// Pista: numero.replace(/(\d{4})(?=\d)/g, '$1-')

// Pruebas
console.log('\n--- Ejercicio 10 ---');
// console.log(formatearTarjeta('1234567890123456')); // '1234-5678-9012-3456'
// console.log(formatearTarjeta('4532148803436467')); // '4532-1488-0343-6467'

// ============================================
// NIVEL AVANZADO - Lookaround y Casos Complejos
// ============================================

/**
 * Ejercicio 11: Validar URL
 *
 * Crea una función 'validarURL' que valide URLs.
 * Debe aceptar:
 * - http:// o https://
 * - www opcional
 * - Dominio válido
 * - Path y query string opcionales
 *
 * Ejemplos válidos:
 * - https://www.example.com
 * - http://example.com/path
 * - https://example.com/path?query=value
 */

function validarURL(url) {
	// Tu código aquí
}

// Pista: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)$/

// Pruebas
console.log('\n--- Ejercicio 11 ---');
// console.log(validarURL('https://www.example.com')); // true
// console.log(validarURL('http://example.com/path')); // true
// console.log(validarURL('https://example.com/path?query=value')); // true
// console.log(validarURL('not-a-url')); // false
// console.log(validarURL('ftp://example.com')); // false

/**
 * Ejercicio 12: Extraer URLs de Texto
 *
 * Crea una función 'extraerURLs' que extraiga todas las URLs
 * de un texto.
 *
 * Ejemplo:
 * extraerURLs('Visit https://google.com and http://github.com')
 * → ['https://google.com', 'http://github.com']
 */

function extraerURLs(texto) {
	// Tu código aquí
}

// Pista: texto.match(/https?:\/\/[^\s]+/g)

// Pruebas
console.log('\n--- Ejercicio 12 ---');
// const texto = 'Visit https://google.com and http://github.com for more info';
// console.log(extraerURLs(texto)); // ['https://google.com', 'http://github.com']

/**
 * Ejercicio 13: Sanitizar HTML
 *
 * Crea una función 'sanitizarHTML' que remueva todas las etiquetas
 * HTML de un string, dejando solo el contenido de texto.
 *
 * Ejemplo:
 * sanitizarHTML('<p>Hello <b>World</b>!</p>') → 'Hello World!'
 */

function sanitizarHTML(html) {
	// Tu código aquí
}

// Pista: html.replace(/<[^>]*>/g, '')

// Pruebas
console.log('\n--- Ejercicio 13 ---');
// console.log(sanitizarHTML('<p>Hello <b>World</b>!</p>')); // 'Hello World!'
// console.log(sanitizarHTML('<div>Text</div>')); // 'Text'
// console.log(sanitizarHTML('No HTML here')); // 'No HTML here'

/**
 * Ejercicio 14: Validar Código Postal
 *
 * Crea una función 'validarCodigoPostal' que valide códigos postales.
 * Formatos aceptados:
 * - 5 dígitos: 12345
 * - 5+4 dígitos: 12345-6789
 *
 * Debe retornar el código postal sin guiones.
 */

function validarCodigoPostal(codigo) {
	// Tu código aquí
}

// Pista: /^\d{5}(-\d{4})?$/

// Pruebas
console.log('\n--- Ejercicio 14 ---');
// console.log(validarCodigoPostal('12345')); // true
// console.log(validarCodigoPostal('12345-6789')); // true
// console.log(validarCodigoPostal('1234')); // false
// console.log(validarCodigoPostal('12345-678')); // false

/**
 * Ejercicio 15: Extraer Menciones
 *
 * Crea una función 'extraerMenciones' que extraiga todas las menciones
 * (@usuario) de un texto estilo Twitter.
 *
 * Ejemplo:
 * extraerMenciones('Hey @john and @jane!')
 * → ['@john', '@jane']
 */

function extraerMenciones(texto) {
	// Tu código aquí
}

// Pista: texto.match(/@\w+/g)

// Pruebas
console.log('\n--- Ejercicio 15 ---');
// console.log(extraerMenciones('Hey @john and @jane!')); // ['@john', '@jane']
// console.log(extraerMenciones('@admin check this @user')); // ['@admin', '@user']
// console.log(extraerMenciones('No mentions here')); // []

/**
 * Ejercicio 16: Reemplazar Palabras Censuradas
 *
 * Crea una función 'censurar' que reemplace palabras de una lista
 * con asteriscos. Debe ser case-insensitive y respetar límites de palabra.
 *
 * Ejemplo:
 * censurar('This is bad and BAD', ['bad']) → 'This is *** and ***'
 */

function censurar(texto, palabrasCensuradas) {
	// Tu código aquí
}

// Pista: palabrasCensuradas.forEach(p => { regex = new RegExp(`\\b${p}\\b`, 'gi'); texto = texto.replace(regex, '***') })

// Pruebas
console.log('\n--- Ejercicio 16 ---');
// console.log(censurar('This is bad and BAD', ['bad'])); // 'This is *** and ***'
// console.log(censurar('Damn it', ['damn', 'hell'])); // '*** it'

/**
 * Ejercicio 17: Validar IPv4
 *
 * Crea una función 'validarIPv4' que valide direcciones IPv4.
 * Cada octeto debe ser 0-255.
 *
 * Ejemplos válidos:
 * - 192.168.1.1
 * - 10.0.0.0
 * - 255.255.255.255
 *
 * Inválidos:
 * - 256.1.1.1 (octeto > 255)
 * - 192.168.1 (faltan octetos)
 */

function validarIPv4(ip) {
	// Tu código aquí
}

// Pista: /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/

// Pruebas
console.log('\n--- Ejercicio 17 ---');
// console.log(validarIPv4('192.168.1.1')); // true
// console.log(validarIPv4('10.0.0.0')); // true
// console.log(validarIPv4('255.255.255.255')); // true
// console.log(validarIPv4('256.1.1.1')); // false
// console.log(validarIPv4('192.168.1')); // false

/**
 * Ejercicio 18: Formatear Número con Separadores
 *
 * Crea una función 'formatearNumero' que agregue separadores de miles
 * a un número. Debe manejar decimales.
 *
 * Ejemplo:
 * formatearNumero(1234567) → '1,234,567'
 * formatearNumero(1234567.89) → '1,234,567.89'
 */

function formatearNumero(numero) {
	// Tu código aquí
}

// Pista: numero.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')

// Pruebas
console.log('\n--- Ejercicio 18 ---');
// console.log(formatearNumero(1234567)); // '1,234,567'
// console.log(formatearNumero(1234567.89)); // '1,234,567.89'
// console.log(formatearNumero(1234)); // '1,234'

/**
 * Ejercicio 19: Detectar Palabras Duplicadas
 *
 * Crea una función 'detectarDuplicadas' que encuentre palabras
 * que aparecen dos veces consecutivas.
 *
 * Ejemplo:
 * detectarDuplicadas('The the cat sat sat on the mat')
 * → ['the', 'sat']
 */

function detectarDuplicadas(texto) {
	// Tu código aquí
}

// Pista: texto.match(/\b(\w+)\s+\1\b/gi)

// Pruebas
console.log('\n--- Ejercicio 19 ---');
// console.log(detectarDuplicadas('The the cat sat sat on the mat')); // ['the the', 'sat sat']
// console.log(detectarDuplicadas('Hello world')); // []

/**
 * Ejercicio 20: Parser Simple de Markdown
 *
 * Crea una función 'parsearMarkdown' que convierta markdown básico a HTML:
 * - **texto** → <strong>texto</strong>
 * - *texto* → <em>texto</em>
 * - [texto](url) → <a href="url">texto</a>
 * - # Título → <h1>Título</h1>
 *
 * Debe procesar todas las conversiones.
 */

function parsearMarkdown(markdown) {
	// Tu código aquí
}

// Pista: Múltiples .replace() encadenados

// Pruebas
console.log('\n--- Ejercicio 20 ---');
// const md = '# Título\n**Bold** and *italic* text. [Link](https://example.com)';
// console.log(parsearMarkdown(md));
// Expected: '<h1>Título</h1>\n<strong>Bold</strong> and <em>italic</em> text. <a href="https://example.com">Link</a>'

// ============================================
// 🎯 DESAFÍO FINAL - Validador de Formulario Completo
// ============================================

/**
 * Crea un sistema completo de validación de formulario que valide:
 *
 * 1. Nombre completo (2-50 caracteres, solo letras y espacios)
 * 2. Email válido
 * 3. Teléfono (formato flexible)
 * 4. Fecha de nacimiento (DD/MM/YYYY, edad >= 18 años)
 * 5. Username (3-20 caracteres, alfanumérico y guiones bajos)
 * 6. Password seguro (requisitos complejos)
 * 7. URL de sitio web (opcional)
 * 8. Código postal (5 o 9 dígitos)
 *
 * La clase debe:
 * - Validar cada campo con regex
 * - Retornar errores específicos para cada campo
 * - Tener método validate(campo, valor) que retorne { valido: bool, error?: string }
 * - Tener método validateAll(datos) que valide todo el formulario
 * - Limpiar/formatear datos antes de validar
 *
 * Además implementa:
 * - Método para extraer todos los emails de un texto
 * - Método para extraer todos los teléfonos de un texto
 * - Método para sanitizar input del usuario (remover caracteres peligrosos)
 * - Método para detectar y extraer URLs de un texto
 * - Método para validar que no haya palabras prohibidas
 *
 * Bonus:
 * - Validación de tarjeta de crédito con algoritmo de Luhn
 * - Detección de números de seguro social
 * - Validación de IBAN
 * - Parser de direcciones (calle, número, ciudad, estado, zip)
 */

class ValidadorFormulario {
	constructor() {
		// Regex patterns
		this.patterns = {
			// TODO: Define todos los patterns necesarios
			nombre: null,
			email: null,
			telefono: null,
			fecha: null,
			username: null,
			password: null,
			url: null,
			codigoPostal: null,
		};

		// Mensajes de error
		this.mensajes = {
			// TODO: Define mensajes de error
		};

		// Palabras prohibidas
		this.palabrasProhibidas = ['spam', 'scam', 'fake'];
	}

	// TODO: Implementar validarNombre(nombre)
	validarNombre(nombre) {}

	// TODO: Implementar validarEmail(email)
	validarEmail(email) {}

	// TODO: Implementar validarTelefono(telefono)
	validarTelefono(telefono) {}

	// TODO: Implementar validarFecha(fecha)
	// Debe verificar que sea mayor de 18 años
	validarFecha(fecha) {}

	// TODO: Implementar validarUsername(username)
	validarUsername(username) {}

	// TODO: Implementar validarPassword(password)
	validarPassword(password) {}

	// TODO: Implementar validarURL(url)
	validarURL(url) {}

	// TODO: Implementar validarCodigoPostal(codigo)
	validarCodigoPostal(codigo) {}

	// TODO: Implementar validate(campo, valor)
	validate(campo, valor) {}

	// TODO: Implementar validateAll(datos)
	validateAll(datos) {}

	// TODO: Implementar extraerEmails(texto)
	extraerEmails(texto) {}

	// TODO: Implementar extraerTelefonos(texto)
	extraerTelefonos(texto) {}

	// TODO: Implementar sanitizarInput(texto)
	sanitizarInput(texto) {}

	// TODO: Implementar extraerURLs(texto)
	extraerURLs(texto) {}

	// TODO: Implementar detectarPalabrasProhibidas(texto)
	detectarPalabrasProhibidas(texto) {}
}

// Pruebas del desafío
console.log('\n--- DESAFÍO FINAL ---');
// const validador = new ValidadorFormulario();

// Validar campos individuales
// console.log(validador.validarNombre('John Doe')); // { valido: true }
// console.log(validador.validarEmail('test@example.com')); // { valido: true }
// console.log(validador.validarTelefono('555-123-4567')); // { valido: true }

// Validar formulario completo
// const datos = {
//   nombre: 'John Doe',
//   email: 'john@example.com',
//   telefono: '555-123-4567',
//   fechaNacimiento: '01/01/1990',
//   username: 'john_doe',
//   password: 'SecurePass123!',
//   sitioWeb: 'https://johndoe.com',
//   codigoPostal: '12345'
// };

// const resultado = validador.validateAll(datos);
// console.log(resultado);
// { valido: true, errores: {} } o { valido: false, errores: { campo: 'mensaje', ... } }

// Extracciones
// const texto = 'Contact: john@email.com or call 555-1234. Visit https://site.com';
// console.log(validador.extraerEmails(texto)); // ['john@email.com']
// console.log(validador.extraerTelefonos(texto)); // ['555-1234']
// console.log(validador.extraerURLs(texto)); // ['https://site.com']

// ============================================
// 🎉 ¡Felicitaciones!
// ============================================

/*
 * Has completado los ejercicios de Regular Expressions.
 *
 * Conceptos dominados:
 * ✅ Sintaxis básica y metacaracteres
 * ✅ Clases de caracteres (\d, \w, \s, [abc])
 * ✅ Cuantificadores (*, +, ?, {n,m})
 * ✅ Anclas y límites (^, $, \b)
 * ✅ Grupos de captura y backreferences
 * ✅ Grupos nombrados
 * ✅ Lookahead y lookbehind
 * ✅ Flags (g, i, m, s, u)
 * ✅ Métodos (test, exec, match, replace, split)
 * ✅ Validaciones comunes (email, teléfono, URL)
 * ✅ Extracción de datos
 * ✅ Transformación de texto
 *
 * Siguiente paso:
 * - Implementa el proyecto.js
 * - Practica en https://regex101.com
 * - Avanza al siguiente tema: Asincronía
 */
