/*
 * =====================================================
 * PROYECTO: Sistema de Validación de Formularios
 *           y Parser de Texto con Regular Expressions
 * =====================================================
 *
 * Este proyecto implementa un sistema completo de validación y procesamiento
 * de texto usando Regular Expressions avanzadas.
 *
 * COMPONENTES A IMPLEMENTAR:
 *
 * 1. VALIDADOR DE FORMULARIOS:
 *    - Validación completa de campos de formulario
 *    - Mensajes de error personalizados
 *    - Formateo automático de datos
 *    - Validación de tarjetas de crédito (algoritmo de Luhn)
 *
 * 2. EXTRACTOR DE DATOS:
 *    - Extraer emails, teléfonos, URLs del texto
 *    - Extraer menciones (@usuario) y hashtags (#etiqueta)
 *    - Extraer fechas, horas, precios
 *    - Detectar información personal (PII)
 *
 * 3. PARSER DE TEXTO:
 *    - Convertir Markdown simple a HTML
 *    - Sanitizar HTML peligroso
 *    - Resaltar sintaxis de código
 *    - Detectar idioma y truncar texto
 *
 * 4. ANALIZADOR DE TEXTO:
 *    - Estadísticas (palabras, caracteres, etc.)
 *    - Detección de spam
 *    - Análisis de sentimiento básico
 *
 * INSTRUCCIONES:
 * 1. Lee cuidadosamente cada TODO
 * 2. Implementa usando los patrones regex de la teoría
 * 3. Prueba con los casos al final del archivo
 * 4. Extiende con tus propias ideas
 */

// =====================================================
// 1. VALIDADOR DE FORMULARIOS
// =====================================================

class ValidadorFormulario {
	constructor(opciones = {}) {
		this.opciones = {
			idiomaErrores: opciones.idiomaErrores || 'es',
			formateoAutomatico: opciones.formateoAutomatico !== false,
		};

		// Estadísticas de validación
		this.stats = {
			validaciones: 0,
			exitosas: 0,
			fallidas: 0,
		};
	}

	/**
	 * TODO 1: Implementar validación de nombre
	 *
	 * Debe:
	 * - Aceptar solo letras, espacios y acentos (á, é, í, ó, ú, ñ)
	 * - Mínimo 2 caracteres, máximo 50
	 * - Capitalizar cada palabra si formateoAutomatico es true
	 * - Retornar: { valido: boolean, error?: string, valorFormateado?: string }
	 *
	 * Pista: Usa /^[a-záéíóúñü\s]{2,50}$/i para validar
	 *        Para capitalizar: split(' '), map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
	 */
	validarNombre(nombre) {
		this.stats.validaciones++;

		// TODO: Implementar validación
		// 1. Validar que no esté vacío
		// 2. Verificar contra regex
		// 3. Si es válido y formateoAutomatico, capitalizar
		// 4. Actualizar stats y retornar resultado
	}

	/**
	 * TODO 2: Implementar validación de email
	 *
	 * Debe:
	 * - Validar formato RFC 5322 simplificado
	 * - Convertir a minúsculas si formateoAutomatico es true
	 * - Retornar: { valido: boolean, error?: string, valorFormateado?: string }
	 *
	 * Pista: Regex básico: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
	 *        Más completo: /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
	 */
	validarEmail(email) {
		this.stats.validaciones++;

		// TODO: Implementar validación de email
	}

	/**
	 * TODO 3: Implementar validación de teléfono
	 *
	 * Debe:
	 * - Aceptar múltiples formatos
	 * - Formatear a formato internacional si es válido
	 * - Para México: convertir a +52 XX XXXX XXXX
	 * - Retornar: { valido: boolean, error?: string, valorFormateado?: string }
	 *
	 * Pista: Regex México: /^(\+?52)?[\s.-]?(\d{2,3})[\s.-]?(\d{3,4})[\s.-]?(\d{4})$/
	 *        Extraer grupos con match() y reformatear
	 */
	validarTelefono(telefono, pais = 'MX') {
		this.stats.validaciones++;

		// TODO: Implementar validación de teléfono
		// Diferentes regex según el país
	}

	/**
	 * TODO 4: Implementar validación de fecha con edad mínima
	 *
	 * Debe:
	 * - Aceptar formato DD/MM/YYYY
	 * - Validar que la fecha sea válida (no 32/13/2020)
	 * - Calcular edad y verificar que cumpla con edadMinima
	 * - Retornar: { valido: boolean, error?: string, edad?: number, fecha?: Date }
	 *
	 * Pista: Regex: /^(0[1-9]|[12][0-9]|3[01])[/-](0[1-9]|1[012])[/-](19|20)\d\d$/
	 *        Extraer grupos: const [_, dia, mes, anio] = fecha.match(regex)
	 *        Crear Date y validar: new Date(anio, mes-1, dia)
	 *        Calcular edad: (Date.now() - fechaNac) / (365.25 * 24 * 60 * 60 * 1000)
	 */
	validarFecha(fecha, edadMinima = 18) {
		this.stats.validaciones++;

		// TODO: Implementar validación de fecha y edad
	}

	/**
	 * TODO 5: Implementar validación de username
	 *
	 * Debe:
	 * - 3-20 caracteres alfanuméricos, guiones y guiones bajos
	 * - No puede empezar ni terminar con guión
	 * - Convertir a minúsculas si formateoAutomatico
	 *
	 * Pista: /^[a-zA-Z0-9_-]{3,20}$/
	 */
	validarUsername(username) {
		this.stats.validaciones++;

		// TODO: Implementar
	}

	/**
	 * TODO 6: Implementar validación de password
	 *
	 * Debe:
	 * - Mínimo 8 caracteres
	 * - Al menos 1 mayúscula, 1 minúscula, 1 número, 1 carácter especial
	 * - Calcular fortaleza (0-100)
	 *
	 * Pista: Usar lookaheads:
	 *        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
	 *        Fortaleza: suma puntos por longitud, tipos de caracteres, etc.
	 */
	validarPassword(password) {
		this.stats.validaciones++;

		// TODO: Implementar validación de password y cálculo de fortaleza
	}

	/**
	 * TODO 7: Implementar validación de URL
	 *
	 * Debe:
	 * - Validar protocolo http:// o https://
	 * - Validar dominio y extensión
	 *
	 * Pista: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)$/
	 */
	validarUrl(url) {
		this.stats.validaciones++;

		// TODO: Implementar
	}

	/**
	 * TODO 8: Implementar validación de tarjeta de crédito
	 *
	 * Debe:
	 * - Detectar tipo de tarjeta (Visa, Mastercard, Amex, Discover)
	 * - Validar usando algoritmo de Luhn
	 * - Formatear a XXXX XXXX XXXX XXXX
	 *
	 * Algoritmo de Luhn:
	 * 1. Desde la derecha, duplicar cada segundo dígito
	 * 2. Si el resultado > 9, restar 9
	 * 3. Sumar todos los dígitos
	 * 4. Si la suma % 10 === 0, es válida
	 *
	 * Pista: Visa: /^4[0-9]{12}(?:[0-9]{3})?$/
	 *        Mastercard: /^5[1-5][0-9]{14}$/
	 *        Amex: /^3[47][0-9]{13}$/
	 */
	validarTarjeta(numeroTarjeta) {
		this.stats.validaciones++;

		// TODO: Implementar validación de tarjeta con Luhn

		// Algoritmo de Luhn:
		// const digitos = numeroTarjeta.replace(/\D/g, '').split('').reverse();
		// let suma = 0;
		// for (let i = 0; i < digitos.length; i++) {
		//   let digito = parseInt(digitos[i]);
		//   if (i % 2 === 1) { // Cada segundo dígito desde la derecha
		//     digito *= 2;
		//     if (digito > 9) digito -= 9;
		//   }
		//   suma += digito;
		// }
		// return suma % 10 === 0;
	}

	/**
	 * TODO 9: Implementar validateAll - valida un objeto completo
	 *
	 * Debe:
	 * - Recibir datos (objeto) y esquema (define qué validar)
	 * - Ejecutar validación correspondiente para cada campo
	 * - Retornar: { valido: boolean, errores: {}, datosFormateados: {} }
	 *
	 * Ejemplo esquema:
	 * {
	 *   nombre: { tipo: 'nombre', requerido: true },
	 *   email: { tipo: 'email', requerido: true },
	 *   telefono: { tipo: 'telefono', requerido: false, opciones: { pais: 'MX' } }
	 * }
	 */
	validateAll(datos, esquema) {
		// TODO: Implementar validación completa de formulario
	}

	/**
	 * Obtener estadísticas de validación
	 */
	obtenerEstadisticas() {
		return {
			...this.stats,
			tasaExito:
				this.stats.validaciones > 0
					? (
							(this.stats.exitosas / this.stats.validaciones) *
							100
					  ).toFixed(2) + '%'
					: '0%',
		};
	}
}

// =====================================================
// 2. EXTRACTOR DE DATOS
// =====================================================

class ExtractorDatos {
	/**
	 * TODO 10: Implementar extracción de emails
	 *
	 * Debe:
	 * - Encontrar todos los emails en un texto
	 * - Retornar array de emails únicos
	 *
	 * Pista: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g
	 *        Usar match() con flag global
	 */
	extraerEmails(texto) {
		// TODO: Implementar
	}

	/**
	 * TODO 11: Implementar extracción de teléfonos
	 *
	 * Debe:
	 * - Encontrar teléfonos en múltiples formatos
	 * - Retornar array de teléfonos
	 *
	 * Pista: /(\+?\d{1,3}[-.\s]?)?\(?\d{2,4}\)?[-.\s]?\d{3,4}[-.\s]?\d{4}/g
	 */
	extraerTelefonos(texto) {
		// TODO: Implementar
	}

	/**
	 * TODO 12: Implementar extracción de URLs
	 *
	 * Pista: /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/g
	 */
	extraerURLs(texto) {
		// TODO: Implementar
	}

	/**
	 * TODO 13: Implementar extracción de menciones (@usuario)
	 *
	 * Pista: /@([a-zA-Z0-9_]+)/g
	 *        Retornar solo el nombre de usuario sin @
	 */
	extraerMenciones(texto) {
		// TODO: Implementar
	}

	/**
	 * TODO 14: Implementar extracción de hashtags (#etiqueta)
	 *
	 * Pista: /#([a-zA-Z0-9_]+)/g
	 */
	extraerHashtags(texto) {
		// TODO: Implementar
	}

	/**
	 * TODO 15: Implementar extracción de fechas
	 *
	 * Debe encontrar fechas en formatos:
	 * - DD/MM/YYYY
	 * - DD-MM-YYYY
	 * - YYYY-MM-DD
	 *
	 * Pista: /\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b|\b\d{4}-\d{2}-\d{2}\b/g
	 */
	extraerFechas(texto) {
		// TODO: Implementar
	}

	/**
	 * TODO 16: Implementar extracción de precios
	 *
	 * Debe encontrar precios con símbolos de moneda ($, €, £)
	 *
	 * Pista: /[$€£]\s?\d{1,3}(,\d{3})*(\.\d{2})?/g
	 */
	extraerPrecios(texto) {
		// TODO: Implementar
	}

	/**
	 * TODO 17: Implementar extraerTodo
	 *
	 * Debe retornar un objeto con todos los datos extraídos:
	 * { emails: [], telefonos: [], urls: [], menciones: [], hashtags: [], fechas: [], precios: [] }
	 */
	extraerTodo(texto) {
		// TODO: Usar todos los métodos anteriores
	}

	/**
	 * TODO 18: Implementar detectar PII (Personal Identifiable Information)
	 *
	 * Debe detectar:
	 * - Números de seguro social (SSN): XXX-XX-XXXX
	 * - Números de tarjeta: 16 dígitos agrupados
	 * - Retornar: { contienePII: boolean, tipos: [] }
	 *
	 * Pista SSN: /\b\d{3}-\d{2}-\d{4}\b/
	 * Pista Tarjeta: /\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b/
	 */
	detectarPII(texto) {
		// TODO: Implementar detección de información personal
	}
}

// =====================================================
// 3. PARSER DE TEXTO
// =====================================================

class ParserTexto {
	/**
	 * TODO 19: Implementar conversión de Markdown a HTML (básico)
	 *
	 * Debe convertir:
	 * - # Título → <h1>Título</h1>
	 * - ## Subtítulo → <h2>Subtítulo</h2>
	 * - negrita doble asterisco → <strong>negrita</strong>
	 * - cursiva asterisco → <em>cursiva</em>
	 * - código con backticks → <code>código</code>
	 * - enlaces [texto](url) → <a href="url">texto</a>
	 * - listas con guión → <li>Item</li>
	 *
	 * Pista: Usar replace() múltiples veces con diferentes regex
	 */
	markdownToHTML(markdown) {
		// TODO: Implementar conversión Markdown → HTML
	}

	/**
	 * TODO 20: Implementar sanitización de HTML
	 *
	 * Debe remover:
	 * - Tags <script>...</script>
	 * - Atributos peligrosos: onclick, onerror, onload
	 * - URLs javascript:
	 *
	 * Pista: /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi
	 *        /on\w+\s*=\s*["'][^"']*["']/gi
	 *        /javascript:/gi
	 */
	sanitizarHTML(html) {
		// TODO: Implementar sanitización
	}

	/**
	 * TODO 21: Implementar resaltado de sintaxis simple
	 *
	 * Para JavaScript, resaltar:
	 * - Palabras clave: const, let, var, function, return, if, else
	 * - Strings: comillas dobles o simples
	 * - Números
	 * - Comentarios con doble slash
	 *
	 * Retornar HTML con elementos span con clases CSS
	 *
	 * Pista: Usar regex con replace() para cada tipo de token
	 */
	resaltarSintaxis(codigo, lenguaje = 'javascript') {
		// TODO: Implementar resaltado de sintaxis
	}

	/**
	 * TODO 22: Implementar truncar texto inteligente
	 *
	 * Debe:
	 * - Cortar en maxCaracteres
	 * - No cortar palabras a la mitad
	 * - Agregar '...' al final
	 *
	 * Pista: Buscar el último espacio antes de maxCaracteres
	 */
	truncar(texto, maxCaracteres = 100) {
		// TODO: Implementar truncado inteligente
	}

	/**
	 * TODO 23: Implementar detección de idioma simple
	 *
	 * Detectar español vs inglés basado en palabras comunes
	 *
	 * Retornar: 'es', 'en' o 'unknown'
	 *
	 * Pista: Contar apariciones de palabras como:
	 *        Español: /\b(el|la|los|las|un|una|de|del|que|en|es|por|para)\b/gi
	 *        Inglés: /\b(the|a|an|of|in|to|is|for|and|on|with)\b/gi
	 */
	detectarIdioma(texto) {
		// TODO: Implementar detección de idioma
	}
}

// =====================================================
// 4. ANALIZADOR DE TEXTO
// =====================================================

class AnalizadorTexto {
	/**
	 * TODO 24: Implementar estadísticas de texto
	 *
	 * Debe retornar:
	 * {
	 *   caracteres: number,
	 *   caracteresNoEspacios: number,
	 *   palabras: number,
	 *   oraciones: number,
	 *   parrafos: number,
	 *   palabraMasLarga: string,
	 *   palabraMasFrecuente: string,
	 *   promedioCaracteresPorPalabra: number,
	 *   promedioPalabrasPorOracion: number
	 * }
	 *
	 * Pista: Oraciones: /[.!?]+/
	 *        Párrafos: /\n\n+/
	 *        Palabras: /\b\w+\b/g
	 */
	obtenerEstadisticas(texto) {
		// TODO: Implementar análisis estadístico
	}

	/**
	 * TODO 25: Implementar detector de spam
	 *
	 * Detectar spam basándose en:
	 * - Palabras en mayúsculas (>50%)
	 * - Signos de exclamación múltiples (!!!)
	 * - Palabras spam comunes: "gratis", "ganador", "click", "urgente", "premio"
	 * - Muchos emojis o caracteres especiales
	 *
	 * Retornar: { esSpam: boolean, puntuacion: number (0-100), razones: [] }
	 *
	 * Pista: Sumar puntos por cada característica detectada
	 */
	detectarSpam(texto) {
		// TODO: Implementar detector de spam
	}

	/**
	 * TODO 26: Implementar análisis de sentimiento básico
	 *
	 * Clasificar texto como: 'positivo', 'negativo' o 'neutro'
	 * Basado en palabras positivas/negativas
	 *
	 * Positivas: excelente, bueno, genial, increíble, maravilloso, fantástico
	 * Negativas: malo, terrible, horrible, pésimo, desastre, odio
	 *
	 * Retornar: { sentimiento: string, puntuacion: number (-100 a 100) }
	 *
	 * Pista: Contar palabras positivas y negativas, calcular diferencia
	 */
	analizarSentimiento(texto) {
		// TODO: Implementar análisis de sentimiento
	}

	/**
	 * TODO 27: Implementar generarReporte
	 *
	 * Combina todas las funciones anteriores en un reporte completo
	 */
	generarReporte(texto) {
		// TODO: Retornar objeto con estadísticas, spam y sentimiento
	}
}

// =====================================================
// CASOS DE PRUEBA
// =====================================================

console.log('='.repeat(60));
console.log('SISTEMA DE VALIDACIÓN Y PARSER - PROYECTO REGEX');
console.log('='.repeat(60));

/**
 * Prueba 1: Validador de Formularios
 */
console.log('\n--- PRUEBA 1: VALIDADOR DE FORMULARIOS ---\n');

const validador = new ValidadorFormulario();

// TODO: Descomentar cuando implementes los métodos
/*
console.log('Validar nombre:');
console.log(validador.validarNombre('juan pérez'));
console.log(validador.validarNombre('123')); // Debe fallar

console.log('\nValidar email:');
console.log(validador.validarEmail('usuario@example.com'));
console.log(validador.validarEmail('invalid.email')); // Debe fallar

console.log('\nValidar teléfono:');
console.log(validador.validarTelefono('5551234567', 'MX'));

console.log('\nValidar fecha (mayor de edad):');
console.log(validador.validarFecha('15/05/2000'));
console.log(validador.validarFecha('15/05/2010')); // Menor de edad, debe fallar

console.log('\nValidar password:');
console.log(validador.validarPassword('SecurePass123!'));
console.log(validador.validarPassword('weak')); // Debe fallar

console.log('\nValidar tarjeta:');
console.log(validador.validarTarjeta('4532148803436467')); // Visa válida (Luhn)
console.log(validador.validarTarjeta('1234567890123456')); // Inválida

console.log('\nEstadísticas:');
console.log(validador.obtenerEstadisticas());
*/

/**
 * Prueba 2: Extractor de Datos
 */
console.log('\n--- PRUEBA 2: EXTRACTOR DE DATOS ---\n');

const extractor = new ExtractorDatos();
const textoEjemplo = `
	Contacta a Juan en juan@example.com o llama al 555-123-4567.
	También puedes visitar https://example.com o seguirnos en @company.
	Usa los hashtags #JavaScript y #WebDev.
	La reunión es el 25/10/2025 a las 14:30.
	El precio es $1,299.99.
`;

// TODO: Descomentar cuando implementes
/*
console.log('Extraer emails:', extractor.extraerEmails(textoEjemplo));
console.log('Extraer teléfonos:', extractor.extraerTelefonos(textoEjemplo));
console.log('Extraer URLs:', extractor.extraerURLs(textoEjemplo));
console.log('Extraer menciones:', extractor.extraerMenciones(textoEjemplo));
console.log('Extraer hashtags:', extractor.extraerHashtags(textoEjemplo));
console.log('Extraer fechas:', extractor.extraerFechas(textoEjemplo));
console.log('Extraer precios:', extractor.extraerPrecios(textoEjemplo));
console.log('Extraer todo:', extractor.extraerTodo(textoEjemplo));
*/

/**
 * Prueba 3: Parser de Texto
 */
console.log('\n--- PRUEBA 3: PARSER DE TEXTO ---\n');

const parser = new ParserTexto();

const markdown = `
# Título Principal
## Subtítulo
Este es un texto con **negrita** y *cursiva*.
Aquí hay \`código inline\`.
`;

// TODO: Descomentar
/*
console.log('Markdown a HTML:');
console.log(parser.markdownToHTML(markdown));

const htmlPeligroso = '<p>Texto</p><script>alert("XSS")</script>';
console.log('\nSanitizar HTML:');
console.log(parser.sanitizarHTML(htmlPeligroso));

const codigo = 'const x = 10; // comentario';
console.log('\nResaltar sintaxis:');
console.log(parser.resaltarSintaxis(codigo));

console.log('\nDetectar idioma:');
console.log(parser.detectarIdioma('Este es un texto en español'));
console.log(parser.detectarIdioma('This is a text in English'));
*/

/**
 * Prueba 4: Analizador de Texto
 */
console.log('\n--- PRUEBA 4: ANALIZADOR DE TEXTO ---\n');

const analizador = new AnalizadorTexto();
const textoAnalisis = `
	JavaScript es un lenguaje de programación increíble y versátil.
	Es usado para desarrollo web, aplicaciones móviles y más.
	La comunidad es excelente y siempre está dispuesta a ayudar.
`;

// TODO: Descomentar
/*
console.log('Estadísticas:', analizador.obtenerEstadisticas(textoAnalisis));

const textoSpam = '¡¡¡GANASTE UN PREMIO!!! CLICK AQUÍ GRATIS!!!';
console.log('\nDetectar spam:', analizador.detectarSpam(textoSpam));

const textoPositivo = 'Este producto es excelente, me encanta!';
console.log('\nSentimiento:', analizador.analizarSentimiento(textoPositivo));

console.log('\nReporte completo:', analizador.generarReporte(textoAnalisis));
*/

console.log('\n' + '='.repeat(60));
console.log('INSTRUCCIONES:');
console.log('1. Implementa todos los TODOs (27 en total)');
console.log('2. Descomenta los tests y verifica que funcionen');
console.log('3. Agrega tus propias validaciones y extractores');
console.log('='.repeat(60));

/*
 * 🎯 RETOS ADICIONALES (Opcional):
 *
 * 1. Validación de RFC y CURP (documentos mexicanos)
 * 2. Extractor de direcciones IP
 * 3. Detector de emojis
 * 4. Convertir números escritos a dígitos (uno → 1)
 * 5. Remover acentos de texto
 * 6. Contar frecuencia de palabras
 * 7. Detectar y resaltar código en múltiples lenguajes
 * 8. Convertir HTML a Markdown
 * 9. Validador de IBAN (código bancario internacional)
 * 10. Extractor de coordenadas geográficas
 */
