// ========================================
// PROYECTO: SISTEMA DE GESTIÓN DE TIENDA ONLINE
// ========================================
// Objetivo: Crear un sistema básico de gestión para una tienda online
// que maneje productos, clientes, ventas y descuentos.
//
// INSTRUCCIONES:
// 1. Lee cuidadosamente cada sección
// 2. Completa el código donde se indique
// 3. Usa las mejores prácticas de declaración de variables (const/let)
// 4. Utiliza nombres descriptivos para todas las variables
// 5. Imprime los resultados de forma clara y organizada
//
// CONTEXTO:
// Eres el desarrollador de "TechGadgets", una tienda online de productos electrónicos.
// Debes implementar la lógica para gestionar un día de operaciones de la tienda.

console.log(
	'╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║       SISTEMA DE GESTIÓN - TECHGADGETS              ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝\n',
);

// ==========================================
// PARTE 1: CONFIGURACIÓN DE LA TIENDA
// ==========================================
/*
Define las constantes de configuración de la tienda:
- NOMBRE_TIENDA: "TechGadgets"
- IVA: 21% (0.21)
- ENVIO_GRATIS_DESDE: 75 (compras superiores tienen envío gratis)
- COSTO_ENVIO_ESTANDAR: 8.50
- DESCUENTO_CLIENTE_VIP: 12% (0.12)
*/

console.log('═══ 1. CONFIGURACIÓN DE LA TIENDA ═══');

// Tu código aquí - Define las constantes

// ==========================================
// PARTE 2: INVENTARIO DE PRODUCTOS
// ==========================================
/*
Define los productos disponibles con sus respectivos datos:

Producto 1 - Auriculares Bluetooth:
- nombre
- precio: 89.99
- stock: 15
- categoría: "Audio"

Producto 2 - Teclado Mecánico:
- nombre
- precio: 129.50
- stock: 8
- categoría: "Periféricos"

Producto 3 - Mouse Gaming:
- nombre  
- precio: 45.99
- stock: 23
- categoría: "Periféricos"

Producto 4 - Webcam HD:
- nombre
- precio: 69.99
- stock: 12
- categoría: "Video"
*/

console.log('\n═══ 2. INVENTARIO DE PRODUCTOS ═══');

// Tu código aquí - Define las variables de cada producto

// Imprime el inventario completo
// Tu código aquí

// ==========================================
// PARTE 3: DATOS DEL CLIENTE
// ==========================================
/*
Define los datos del cliente que va a realizar una compra:
- nombreCliente
- emailCliente
- esClienteVIP (boolean) - Este cliente SÍ es VIP
- direccionEnvio
*/

console.log('\n═══ 3. DATOS DEL CLIENTE ═══');

// Tu código aquí - Define los datos del cliente

// Imprime los datos del cliente
// Tu código aquí

// ==========================================
// PARTE 4: PROCESAMIENTO DE LA COMPRA
// ==========================================
/*
El cliente va a comprar:
- 2 Auriculares Bluetooth
- 1 Teclado Mecánico
- 3 Mouse Gaming

Debes:
1. Calcular el subtotal de cada producto (precio × cantidad)
2. Actualizar el stock de cada producto
3. Calcular el subtotal general (suma de todos los productos)
4. Mostrar el detalle de la compra
*/

console.log('\n═══ 4. PROCESAMIENTO DE LA COMPRA ═══');

// Tu código aquí - Define las cantidades a comprar

// Calcula los subtotales
// Tu código aquí

// Actualiza el stock
// Tu código aquí

// Calcula el subtotal general
// Tu código aquí

// Imprime el detalle de compra
console.log('Detalle de la compra:');
// Tu código aquí

// ==========================================
// PARTE 5: CÁLCULO DE DESCUENTOS
// ==========================================
/*
Aplica descuentos si corresponde:
1. Si el cliente es VIP, aplica el DESCUENTO_CLIENTE_VIP al subtotal
2. Calcula el monto del descuento
3. Calcula el nuevo subtotal después del descuento
*/

console.log('\n═══ 5. APLICACIÓN DE DESCUENTOS ═══');

// Tu código aquí - Calcula los descuentos

// Imprime información del descuento
// Tu código aquí

// ==========================================
// PARTE 6: CÁLCULO DE ENVÍO
// ==========================================
/*
Calcula el costo de envío:
1. Si el subtotal (después del descuento) es >= ENVIO_GRATIS_DESDE, envío gratis
2. Si no, el costo es COSTO_ENVIO_ESTANDAR
3. Almacena el resultado en una variable costoEnvio
*/

console.log('\n═══ 6. CÁLCULO DE ENVÍO ═══');

// Tu código aquí - Calcula el costo de envío

// Imprime información del envío
// Tu código aquí

// ==========================================
// PARTE 7: CÁLCULO FINAL
// ==========================================
/*
Calcula el total final:
1. Suma el subtotal (después del descuento) + costo de envío = Total sin IVA
2. Calcula el monto del IVA
3. Calcula el total final (Total sin IVA + IVA)
*/

console.log('\n═══ 7. CÁLCULO FINAL ═══');

// Tu código aquí - Realiza los cálculos finales

// ==========================================
// PARTE 8: FACTURA FINAL
// ==========================================
/*
Imprime una factura bien formateada con:
- Encabezado de la tienda
- Datos del cliente
- Detalle de productos comprados
- Subtotal
- Descuento (si aplica)
- Subtotal con descuento
- Costo de envío
- Subtotal + envío
- IVA (21%)
- TOTAL A PAGAR

Usa console.log() para crear una factura visualmente atractiva
*/

console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║                  FACTURA DE COMPRA                   ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

// Tu código aquí - Imprime la factura completa

// ==========================================
// PARTE 9: STOCK ACTUALIZADO
// ==========================================
/*
Muestra el inventario actualizado después de la venta
*/

console.log('\n═══ 9. INVENTARIO ACTUALIZADO ═══');

// Tu código aquí - Imprime el stock actualizado de cada producto

// ==========================================
// PARTE 10: ESTADÍSTICAS DE LA VENTA
// ==========================================
/*
Calcula y muestra estadísticas:
- Total de productos vendidos (suma de cantidades)
- Producto más caro vendido
- Ahorro total del cliente (descuentos + envío gratis si aplica)
*/

console.log('\n═══ 10. ESTADÍSTICAS DE LA VENTA ═══');

// Tu código aquí - Calcula y muestra las estadísticas

// ==========================================
// FIN DEL PROYECTO
// ==========================================
console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║           ¡COMPRA PROCESADA EXITOSAMENTE!           ║',
);
console.log(
	'║          Gracias por comprar en TechGadgets         ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

/*
DESAFÍOS ADICIONALES (Opcional):
1. Agrega validación para verificar que hay suficiente stock antes de la venta
2. Implementa diferentes niveles de descuento según el monto total
3. Calcula el margen de ganancia si el costo de cada producto es 60% de su precio
4. Simula múltiples clientes y lleva un registro de ventas totales del día
5. Implementa un sistema de puntos: 1 punto por cada $10 gastados
*/
