// ══════════════════════════════════════════════════════════════════════════════
// 🎯 PROYECTO: SISTEMA DE VALIDACIÓN Y CONVERSIÓN DE DATOS
// ══════════════════════════════════════════════════════════════════════════════

/*
📋 DESCRIPCIÓN DEL PROYECTO:
Crear un sistema robusto de validación y conversión de datos que procese información
de diferentes fuentes (formularios, APIs, archivos) y la convierta a los tipos correctos,
validando que los datos sean coherentes y seguros.

🎯 OBJETIVOS DE APRENDIZAJE:
- Usar typeof para verificar tipos
- Aplicar conversiones explícitas (String, Number, Boolean, parseInt, parseFloat)
- Implementar validaciones usando truthy/falsy
- Usar comparaciones estrictas (===) correctamente
- Manejar casos edge (NaN, null, undefined)
- Crear funciones de validación robustas

💼 CASO DE USO REAL:
Sistema de e-commerce que recibe datos de productos desde múltiples fuentes:
- Formularios HTML (todo viene como string)
- APIs externas (tipos inconsistentes)
- Archivos CSV (todo texto)
- Bases de datos (tipos mixtos)

El sistema debe normalizar, validar y convertir todos estos datos a un formato consistente.
*/

console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('🎯 SISTEMA DE VALIDACIÓN Y CONVERSIÓN DE DATOS');
console.log(
	'═══════════════════════════════════════════════════════════\n',
);

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 1: UTILIDADES DE VALIDACIÓN DE TIPOS
// ══════════════════════════════════════════════════════════════════════════════

const ValidadorTipos = {
	/**
	 * Verifica si un valor es un string válido (no vacío)
	 */
	esStringValido: function (valor) {
		return typeof valor === 'string' && valor.trim() !== '';
	},

	/**
	 * Verifica si un valor es un número válido (no NaN)
	 */
	esNumeroValido: function (valor) {
		return (
			typeof valor === 'number' && !isNaN(valor) && isFinite(valor)
		);
	},

	/**
	 * Verifica si un valor es un booleano
	 */
	esBooleano: function (valor) {
		return typeof valor === 'boolean';
	},

	/**
	 * Verifica si un valor es null
	 */
	esNull: function (valor) {
		return valor === null;
	},

	/**
	 * Verifica si un valor es undefined
	 */
	esUndefined: function (valor) {
		return valor === undefined;
	},

	/**
	 * Verifica si un valor está vacío (null, undefined, "", 0, false, NaN)
	 */
	estaVacio: function (valor) {
		return !valor; // Usa truthy/falsy
	},

	/**
	 * Verifica si un valor es un array
	 */
	esArray: function (valor) {
		return Array.isArray(valor);
	},

	/**
	 * Verifica si un valor es un objeto (y no null ni array)
	 */
	esObjeto: function (valor) {
		return (
			typeof valor === 'object' &&
			valor !== null &&
			!Array.isArray(valor)
		);
	},
};

// Pruebas de ValidadorTipos
console.log('--- PARTE 1: Validador de Tipos ---');
console.log(
	"esStringValido('Hola'):",
	ValidadorTipos.esStringValido('Hola'),
); // true
console.log("esStringValido(''):", ValidadorTipos.esStringValido('')); // false
console.log('esNumeroValido(42):', ValidadorTipos.esNumeroValido(42)); // true
console.log(
	'esNumeroValido(NaN):',
	ValidadorTipos.esNumeroValido(NaN),
); // false
console.log('estaVacio(null):', ValidadorTipos.estaVacio(null)); // true
console.log("estaVacio('Hola'):", ValidadorTipos.estaVacio('Hola')); // false
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 2: CONVERTIDORES DE TIPOS
// ══════════════════════════════════════════════════════════════════════════════

const ConvertidorTipos = {
	/**
	 * Convierte cualquier valor a string de forma segura
	 */
	aString: function (valor) {
		if (valor === null) return 'null';
		if (valor === undefined) return 'undefined';
		return String(valor);
	},

	/**
	 * Convierte a número entero, retorna null si falla
	 */
	aEntero: function (valor) {
		let numero = parseInt(valor, 10);
		return isNaN(numero) ? null : numero;
	},

	/**
	 * Convierte a número decimal, retorna null si falla
	 */
	aDecimal: function (valor) {
		let numero = parseFloat(valor);
		return isNaN(numero) ? null : numero;
	},

	/**
	 * Convierte a número (int o float según el valor), retorna null si falla
	 */
	aNumero: function (valor) {
		let numero = Number(valor);
		return isNaN(numero) ? null : numero;
	},

	/**
	 * Convierte a booleano de forma inteligente
	 * Strings como "true", "1", "yes" = true
	 * Strings como "false", "0", "no" = false
	 */
	aBooleano: function (valor) {
		// Si ya es booleano, retornarlo
		if (typeof valor === 'boolean') return valor;

		// Si es string, verificar valores específicos
		if (typeof valor === 'string') {
			let valorLower = valor.toLowerCase().trim();
			if (
				valorLower === 'true' ||
				valorLower === '1' ||
				valorLower === 'yes'
			) {
				return true;
			}
			if (
				valorLower === 'false' ||
				valorLower === '0' ||
				valorLower === 'no'
			) {
				return false;
			}
		}

		// Para otros tipos, usar coerción estándar
		return Boolean(valor);
	},

	/**
	 * Convierte a precio (número con 2 decimales)
	 */
	aPrecio: function (valor) {
		let numero = parseFloat(valor);
		if (isNaN(numero)) return null;
		return Math.round(numero * 100) / 100; // 2 decimales
	},
};

// Pruebas de ConvertidorTipos
console.log('--- PARTE 2: Convertidor de Tipos ---');
console.log('aString(123):', ConvertidorTipos.aString(123)); // "123"
console.log('aString(null):', ConvertidorTipos.aString(null)); // "null"
console.log("aEntero('123.99'):", ConvertidorTipos.aEntero('123.99')); // 123
console.log(
	"aDecimal('123.99'):",
	ConvertidorTipos.aDecimal('123.99'),
); // 123.99
console.log("aBooleano('true'):", ConvertidorTipos.aBooleano('true')); // true
console.log("aBooleano('yes'):", ConvertidorTipos.aBooleano('yes')); // true
console.log("aBooleano('0'):", ConvertidorTipos.aBooleano('0')); // false
console.log("aPrecio('99.999'):", ConvertidorTipos.aPrecio('99.999')); // 100
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 3: VALIDADORES DE REGLAS DE NEGOCIO
// ══════════════════════════════════════════════════════════════════════════════

const ValidadorReglas = {
	/**
	 * Valida que un nombre sea válido
	 */
	nombre: function (nombre) {
		if (!ValidadorTipos.esStringValido(nombre)) {
			return {
				valido: false,
				error: 'Nombre debe ser un texto no vacío',
			};
		}
		if (nombre.length < 2) {
			return {
				valido: false,
				error: 'Nombre debe tener al menos 2 caracteres',
			};
		}
		if (nombre.length > 100) {
			return {
				valido: false,
				error: 'Nombre no puede tener más de 100 caracteres',
			};
		}
		return { valido: true };
	},

	/**
	 * Valida que un precio sea válido
	 */
	precio: function (precio) {
		let precioNum = ConvertidorTipos.aPrecio(precio);

		if (precioNum === null) {
			return {
				valido: false,
				error: 'Precio debe ser un número válido',
			};
		}
		if (precioNum < 0) {
			return { valido: false, error: 'Precio no puede ser negativo' };
		}
		if (precioNum > 1000000) {
			return {
				valido: false,
				error: 'Precio no puede exceder 1,000,000',
			};
		}
		return { valido: true, valorConvertido: precioNum };
	},

	/**
	 * Valida que una cantidad sea válida
	 */
	cantidad: function (cantidad) {
		let cantidadNum = ConvertidorTipos.aEntero(cantidad);

		if (cantidadNum === null) {
			return {
				valido: false,
				error: 'Cantidad debe ser un número entero',
			};
		}
		if (cantidadNum < 0) {
			return {
				valido: false,
				error: 'Cantidad no puede ser negativa',
			};
		}
		if (cantidadNum > 10000) {
			return {
				valido: false,
				error: 'Cantidad no puede exceder 10,000',
			};
		}
		return { valido: true, valorConvertido: cantidadNum };
	},

	/**
	 * Valida que un descuento sea válido (0-100%)
	 */
	descuento: function (descuento) {
		let descuentoNum = ConvertidorTipos.aDecimal(descuento);

		if (descuentoNum === null) {
			return {
				valido: false,
				error: 'Descuento debe ser un número válido',
			};
		}
		if (descuentoNum < 0 || descuentoNum > 100) {
			return {
				valido: false,
				error: 'Descuento debe estar entre 0 y 100',
			};
		}
		return { valido: true, valorConvertido: descuentoNum };
	},

	/**
	 * Valida que una categoría sea válida
	 */
	categoria: function (categoria) {
		const categoriasValidas = [
			'Electrónica',
			'Ropa',
			'Alimentos',
			'Hogar',
			'Deportes',
		];

		if (!ValidadorTipos.esStringValido(categoria)) {
			return {
				valido: false,
				error: 'Categoría debe ser un texto no vacío',
			};
		}

		if (!categoriasValidas.includes(categoria)) {
			return {
				valido: false,
				error: `Categoría debe ser una de: ${categoriasValidas.join(
					', ',
				)}`,
			};
		}

		return { valido: true };
	},
};

// Pruebas de ValidadorReglas
console.log('--- PARTE 3: Validador de Reglas ---');
console.log("nombre('Juan'):", ValidadorReglas.nombre('Juan'));
console.log("nombre('A'):", ValidadorReglas.nombre('A'));
console.log("precio('99.99'):", ValidadorReglas.precio('99.99'));
console.log("precio('-10'):", ValidadorReglas.precio('-10'));
console.log("cantidad('5'):", ValidadorReglas.cantidad('5'));
console.log("descuento('50'):", ValidadorReglas.descuento('50'));
console.log("descuento('150'):", ValidadorReglas.descuento('150'));
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 4: PROCESADOR DE PRODUCTOS
// ══════════════════════════════════════════════════════════════════════════════

const ProcesadorProductos = {
	/**
	 * Procesa y valida un producto completo
	 */
	procesarProducto: function (datosProducto) {
		let errores = [];
		let productoConvertido = {};

		// Validar nombre
		let validacionNombre = ValidadorReglas.nombre(
			datosProducto.nombre,
		);
		if (!validacionNombre.valido) {
			errores.push(validacionNombre.error);
		} else {
			productoConvertido.nombre = ConvertidorTipos.aString(
				datosProducto.nombre,
			);
		}

		// Validar precio
		let validacionPrecio = ValidadorReglas.precio(
			datosProducto.precio,
		);
		if (!validacionPrecio.valido) {
			errores.push(validacionPrecio.error);
		} else {
			productoConvertido.precio = validacionPrecio.valorConvertido;
		}

		// Validar cantidad
		let validacionCantidad = ValidadorReglas.cantidad(
			datosProducto.cantidad,
		);
		if (!validacionCantidad.valido) {
			errores.push(validacionCantidad.error);
		} else {
			productoConvertido.cantidad =
				validacionCantidad.valorConvertido;
		}

		// Validar categoría
		let validacionCategoria = ValidadorReglas.categoria(
			datosProducto.categoria,
		);
		if (!validacionCategoria.valido) {
			errores.push(validacionCategoria.error);
		} else {
			productoConvertido.categoria = ConvertidorTipos.aString(
				datosProducto.categoria,
			);
		}

		// Validar disponible (booleano)
		productoConvertido.disponible = ConvertidorTipos.aBooleano(
			datosProducto.disponible,
		);

		// Validar descuento (opcional)
		if (
			datosProducto.descuento !== undefined &&
			datosProducto.descuento !== null
		) {
			let validacionDescuento = ValidadorReglas.descuento(
				datosProducto.descuento,
			);
			if (!validacionDescuento.valido) {
				errores.push(validacionDescuento.error);
			} else {
				productoConvertido.descuento =
					validacionDescuento.valorConvertido;
			}
		} else {
			productoConvertido.descuento = 0;
		}

		// Calcular precio final
		if (errores.length === 0) {
			productoConvertido.precioFinal =
				productoConvertido.precio *
				(1 - productoConvertido.descuento / 100);
			productoConvertido.precioFinal = ConvertidorTipos.aPrecio(
				productoConvertido.precioFinal,
			);
		}

		return {
			valido: errores.length === 0,
			errores: errores,
			producto: errores.length === 0 ? productoConvertido : null,
		};
	},

	/**
	 * Procesa múltiples productos
	 */
	procesarLote: function (productos) {
		let resultados = {
			total: productos.length,
			exitosos: 0,
			fallidos: 0,
			productosValidos: [],
			erroresPorProducto: [],
		};

		for (let i = 0; i < productos.length; i++) {
			let resultado = this.procesarProducto(productos[i]);

			if (resultado.valido) {
				resultados.exitosos++;
				resultados.productosValidos.push(resultado.producto);
			} else {
				resultados.fallidos++;
				resultados.erroresPorProducto.push({
					indice: i,
					datosOriginales: productos[i],
					errores: resultado.errores,
				});
			}
		}

		return resultados;
	},
};

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 5: PRUEBAS DEL SISTEMA COMPLETO
// ══════════════════════════════════════════════════════════════════════════════

console.log('--- PARTE 4 y 5: Sistema Completo ---\n');

// Datos de prueba: Productos de diferentes fuentes
const productosFormulario = [
	{
		nombre: 'Laptop Dell',
		precio: '899.99',
		cantidad: '15',
		categoria: 'Electrónica',
		disponible: 'true',
		descuento: '10',
	},
	{
		nombre: 'Mouse Inalámbrico',
		precio: '25.50',
		cantidad: '50',
		categoria: 'Electrónica',
		disponible: '1',
		descuento: '0',
	},
	{
		nombre: 'Teclado Mecánico',
		precio: '75.00',
		cantidad: '30',
		categoria: 'Electrónica',
		disponible: 'yes',
		descuento: '15',
	},
];

const productosAPI = [
	{
		nombre: 'Camiseta Nike',
		precio: 45.99,
		cantidad: 100,
		categoria: 'Ropa',
		disponible: true,
		descuento: 20,
	},
	{
		nombre: 'Zapatillas Adidas',
		precio: 89.99,
		cantidad: 75,
		categoria: 'Ropa',
		disponible: true,
		descuento: null,
	},
];

const productosCSV = [
	{
		nombre: 'Arroz 1kg',
		precio: '3.50',
		cantidad: '200',
		categoria: 'Alimentos',
		disponible: 'true',
		descuento: '5',
	},
	{
		nombre: 'Aceite 1L',
		precio: '5.99',
		cantidad: '150',
		categoria: 'Alimentos',
		disponible: 'true',
		descuento: '',
	},
];

// Productos con errores
const productosConErrores = [
	{
		nombre: '', // Error: nombre vacío
		precio: '99.99',
		cantidad: '10',
		categoria: 'Electrónica',
		disponible: 'true',
	},
	{
		nombre: 'Producto',
		precio: '-50', // Error: precio negativo
		cantidad: '10',
		categoria: 'Electrónica',
		disponible: 'true',
	},
	{
		nombre: 'Producto',
		precio: '99.99',
		cantidad: '-5', // Error: cantidad negativa
		categoria: 'Electrónica',
		disponible: 'true',
	},
	{
		nombre: 'Producto',
		precio: '99.99',
		cantidad: '10',
		categoria: 'Categoría Inválida', // Error: categoría no válida
		disponible: 'true',
	},
];

// Procesar productos de formulario
console.log('=== PROCESANDO PRODUCTOS DE FORMULARIO ===');
let resultadoFormulario = ProcesadorProductos.procesarLote(
	productosFormulario,
);
console.log(`Total: ${resultadoFormulario.total}`);
console.log(`Exitosos: ${resultadoFormulario.exitosos}`);
console.log(`Fallidos: ${resultadoFormulario.fallidos}`);
console.log('\nProductos válidos:');
resultadoFormulario.productosValidos.forEach((prod, i) => {
	console.log(
		`${i + 1}. ${prod.nombre} - $${prod.precio} (${
			prod.descuento
		}% desc) = $${prod.precioFinal}`,
	);
});
console.log();

// Procesar productos de API
console.log('=== PROCESANDO PRODUCTOS DE API ===');
let resultadoAPI = ProcesadorProductos.procesarLote(productosAPI);
console.log(`Total: ${resultadoAPI.total}`);
console.log(`Exitosos: ${resultadoAPI.exitosos}`);
console.log(`Fallidos: ${resultadoAPI.fallidos}`);
console.log('\nProductos válidos:');
resultadoAPI.productosValidos.forEach((prod, i) => {
	console.log(
		`${i + 1}. ${prod.nombre} - $${prod.precio} (${
			prod.descuento
		}% desc) = $${prod.precioFinal}`,
	);
});
console.log();

// Procesar productos de CSV
console.log('=== PROCESANDO PRODUCTOS DE CSV ===');
let resultadoCSV = ProcesadorProductos.procesarLote(productosCSV);
console.log(`Total: ${resultadoCSV.total}`);
console.log(`Exitosos: ${resultadoCSV.exitosos}`);
console.log(`Fallidos: ${resultadoCSV.fallidos}`);
console.log('\nProductos válidos:');
resultadoCSV.productosValidos.forEach((prod, i) => {
	console.log(
		`${i + 1}. ${prod.nombre} - $${prod.precio} (${
			prod.descuento
		}% desc) = $${prod.precioFinal}`,
	);
});
console.log();

// Procesar productos con errores
console.log('=== PROCESANDO PRODUCTOS CON ERRORES ===');
let resultadoErrores = ProcesadorProductos.procesarLote(
	productosConErrores,
);
console.log(`Total: ${resultadoErrores.total}`);
console.log(`Exitosos: ${resultadoErrores.exitosos}`);
console.log(`Fallidos: ${resultadoErrores.fallidos}`);
console.log('\nErrores detectados:');
resultadoErrores.erroresPorProducto.forEach((error, i) => {
	console.log(`\nProducto ${error.indice + 1}:`);
	error.errores.forEach((err) => console.log(`  - ${err}`));
});
console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 6: ESTADÍSTICAS Y RESUMEN
// ══════════════════════════════════════════════════════════════════════════════

console.log('=== ESTADÍSTICAS GLOBALES ===');

let todosLosProductos = [
	...productosFormulario,
	...productosAPI,
	...productosCSV,
	...productosConErrores,
];

let resultadoTotal =
	ProcesadorProductos.procesarLote(todosLosProductos);

console.log(
	`\nTotal de productos procesados: ${resultadoTotal.total}`,
);
console.log(
	`Productos válidos: ${resultadoTotal.exitosos} (${Math.round(
		(resultadoTotal.exitosos / resultadoTotal.total) * 100,
	)}%)`,
);
console.log(
	`Productos con errores: ${resultadoTotal.fallidos} (${Math.round(
		(resultadoTotal.fallidos / resultadoTotal.total) * 100,
	)}%)`,
);

// Calcular estadísticas de productos válidos
if (resultadoTotal.productosValidos.length > 0) {
	let precioTotal = resultadoTotal.productosValidos.reduce(
		(sum, p) => sum + p.precioFinal,
		0,
	);
	let precioPromedio =
		precioTotal / resultadoTotal.productosValidos.length;
	let cantidadTotal = resultadoTotal.productosValidos.reduce(
		(sum, p) => sum + p.cantidad,
		0,
	);

	console.log(
		`\nPrecio promedio: $${ConvertidorTipos.aPrecio(precioPromedio)}`,
	);
	console.log(`Cantidad total en stock: ${cantidadTotal} unidades`);
	console.log(
		`Valor total del inventario: $${ConvertidorTipos.aPrecio(
			precioTotal,
		)}`,
	);
}

console.log();

// ══════════════════════════════════════════════════════════════════════════════
// PARTE 7: COMPARADOR DE TIPOS
// ══════════════════════════════════════════════════════════════════════════════

console.log('=== DEMOSTRACIÓN: COMPARACIONES ESTRICTAS ===\n');

function demostrarComparacion(valor1, valor2, descripcion) {
	console.log(`${descripcion}:`);
	console.log(`  Valor 1: ${valor1} (${typeof valor1})`);
	console.log(`  Valor 2: ${valor2} (${typeof valor2})`);
	console.log(`  == (débil): ${valor1 == valor2}`);
	console.log(`  === (estricta): ${valor1 === valor2}`);
	console.log();
}

demostrarComparacion(5, '5', 'Número vs String');
demostrarComparacion(0, false, 'Cero vs False');
demostrarComparacion('', 0, 'String vacío vs Cero');
demostrarComparacion(null, undefined, 'Null vs Undefined');

console.log(
	'💡 LECCIÓN: Siempre usa === para evitar comportamientos inesperados\n',
);

// ══════════════════════════════════════════════════════════════════════════════
console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('✅ PROYECTO COMPLETADO');
console.log(
	'═══════════════════════════════════════════════════════════',
);
console.log('\n📚 Conceptos aplicados:');
console.log('  ✓ typeof para verificar tipos');
console.log(
	'  ✓ Conversiones explícitas (String, Number, Boolean, parseInt, parseFloat)',
);
console.log('  ✓ Validaciones usando truthy/falsy');
console.log('  ✓ Comparaciones estrictas (===)');
console.log('  ✓ Manejo de casos especiales (NaN, null, undefined)');
console.log('  ✓ Sistema robusto de validación y conversión');
console.log(
	'\n🎯 ¡Has creado un sistema profesional de procesamiento de datos!',
);
// ══════════════════════════════════════════════════════════════════════════════
