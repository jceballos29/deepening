// ========================================
// PROYECTO: SISTEMA DE ANÁLISIS DE VENTAS
// ========================================
// Objetivo: Procesar y analizar datos de ventas usando todos
// los tipos de loops para generar reportes y estadísticas.

console.log(
	'╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║      SISTEMA DE ANÁLISIS DE VENTAS - Q4 2025        ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝\n',
);

// ==========================================
// PARTE 1: DATOS DE VENTAS
// ==========================================
/*
Define un array de ventas con los siguientes datos:
[
  { id: 1, producto: "Laptop Pro", cantidad: 3, precioUnitario: 1200, vendedor: "Ana", fecha: "2025-10-01", categoria: "Electrónica" },
  { id: 2, producto: "Mouse Inalámbrico", cantidad: 15, precioUnitario: 25, vendedor: "Juan", fecha: "2025-10-02", categoria: "Accesorios" },
  { id: 3, producto: "Teclado Mecánico", cantidad: 8, precioUnitario: 80, vendedor: "Ana", fecha: "2025-10-03", categoria: "Accesorios" },
  { id: 4, producto: "Monitor 4K", cantidad: 5, precioUnitario: 350, vendedor: "María", fecha: "2025-10-05", categoria: "Electrónica" },
  { id: 5, producto: "Webcam HD", cantidad: 12, precioUnitario: 60, vendedor: "Juan", fecha: "2025-10-07", categoria: "Electrónica" },
  { id: 6, producto: "Auriculares", cantidad: 20, precioUnitario: 45, vendedor: "Pedro", fecha: "2025-10-10", categoria: "Accesorios" },
  { id: 7, producto: "SSD 1TB", cantidad: 10, precioUnitario: 120, vendedor: "Ana", fecha: "2025-10-12", categoria: "Componentes" },
  { id: 8, producto: "RAM 16GB", cantidad: 7, precioUnitario: 80, vendedor: "María", fecha: "2025-10-15", categoria: "Componentes" },
  { id: 9, producto: "Router WiFi", cantidad: 6, precioUnitario: 90, vendedor: "Pedro", fecha: "2025-10-18", categoria: "Redes" },
  { id: 10, producto: "Cable HDMI", cantidad: 30, precioUnitario: 15, vendedor: "Juan", fecha: "2025-10-19", categoria: "Accesorios" }
]
*/

console.log('═══ 1. DATOS CARGADOS ===');

// Tu código aquí - Define el array de ventas

// Imprime el número total de transacciones
// Tu código aquí

// ==========================================
// PARTE 2: CÁLCULO DE TOTALES
// ==========================================
/*
Usa for...of para calcular:
1. Total de ventas (suma de cantidad * precioUnitario de todas las ventas)
2. Total de productos vendidos (suma de cantidades)
3. Ticket promedio (total ventas / número de transacciones)

Imprime cada resultado.
*/

console.log('\n═══ 2. TOTALES GENERALES ===');

// Tu código aquí

// ==========================================
// PARTE 3: VENTAS POR CATEGORÍA
// ==========================================
/*
Usa loops para calcular el total de ventas por cada categoría.
Crea un objeto que tenga:
{
  "Electrónica": total,
  "Accesorios": total,
  "Componentes": total,
  "Redes": total
}

Imprime un reporte por categoría.
*/

console.log('\n═══ 3. VENTAS POR CATEGORÍA ===');

// Tu código aquí

// ==========================================
// PARTE 4: RANKING DE VENDEDORES
// ==========================================
/*
Calcula:
1. Total de ventas por cada vendedor
2. Número de transacciones por vendedor
3. Ticket promedio por vendedor

Usa un objeto para almacenar los datos:
{
  "Ana": { ventas: X, transacciones: Y, promedio: Z },
  ...
}

Imprime un ranking ordenado de mayor a menor ventas.
*/

console.log('\n═══ 4. RANKING DE VENDEDORES ===');

// Tu código aquí

// ==========================================
// PARTE 5: ANÁLISIS DE PRODUCTOS
// ==========================================
/*
Encuentra y reporta:
1. El producto más vendido (mayor cantidad)
2. El producto que generó más ingresos
3. Los 3 productos con menor rotación
4. Productos con ventas superiores a $1000

Usa loops y variables para tracking.
*/

console.log('\n═══ 5. ANÁLISIS DE PRODUCTOS ===');

// Tu código aquí

// ==========================================
// PARTE 6: FILTRADO DE VENTAS
// ==========================================
/*
Crea arrays filtrados con:
1. Ventas de categoría "Electrónica"
2. Ventas mayores a $500 (total de esa venta)
3. Ventas realizadas por "Ana"
4. Ventas con cantidad >= 10 unidades

Usa for...of con continue o if para filtrar.
Imprime el número de elementos en cada filtro.
*/

console.log('\n═══ 6. VENTAS FILTRADAS ===');

// Tu código aquí

// ==========================================
// PARTE 7: GENERACIÓN DE REPORTE DE VENTAS
// ==========================================
/*
Genera un reporte detallado en formato tabla:

ID  | Producto           | Cant | Precio | Total    | Vendedor
----|--------------------|----- |--------|----------|----------
1   | Laptop Pro         | 3    | $1200  | $3600    | Ana
2   | Mouse Inalámbrico  | 15   | $25    | $375     | Juan
...

Usa loops para generar cada línea.
Asegúrate de que las columnas estén alineadas.
*/

console.log('\n═══ 7. REPORTE DETALLADO DE VENTAS ===');

// Tu código aquí

// ==========================================
// PARTE 8: BÚSQUEDA Y VALIDACIÓN
// ==========================================
/*
Implementa búsquedas:
1. Buscar venta por ID (ejemplo: buscar ID 5)
   - Usar break cuando se encuentre
2. Verificar si existe una venta de "Monitor 4K"
3. Contar cuántas ventas superan los $1000
4. Buscar la primera venta de más de 15 unidades

Usa loops con break y continue apropiadamente.
*/

console.log('\n═══ 8. BÚSQUEDAS ===');

// Tu código aquí

// ==========================================
// PARTE 9: ESTADÍSTICAS AVANZADAS
// ==========================================
/*
Calcula:
1. Precio unitario promedio de todos los productos
2. Desviación estándar de las ventas totales
3. Mediana de las cantidades vendidas
4. Moda (valor más frecuente) de precios unitarios

Usa loops para todos los cálculos.
*/

console.log('\n═══ 9. ESTADÍSTICAS AVANZADAS ===');

// Tu código aquí

// ==========================================
// PARTE 10: RESUMEN EJECUTIVO
// ==========================================
/*
Genera un resumen ejecutivo visualmente atractivo que incluya:
- Ventas totales y productos vendidos
- Top 3 vendedores
- Top 3 productos
- Categoría más vendida
- Recomendaciones basadas en los datos
  (ej: "Reabastecer Accesorios", "Premiar a Ana")

Usa template literals y loops para generar el reporte.
*/

console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║            RESUMEN EJECUTIVO - Q4 2025              ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

// Tu código aquí

console.log(
	'\n╔══════════════════════════════════════════════════════╗',
);
console.log(
	'║        ANÁLISIS COMPLETADO EXITOSAMENTE             ║',
);
console.log(
	'╚══════════════════════════════════════════════════════╝',
);

/*
DESAFÍOS ADICIONALES:
1. Implementa búsqueda binaria para ventas ordenadas por ID
2. Crea un sistema de paginación (mostrar 5 ventas por página)
3. Genera gráficos ASCII de barras para visualizar ventas por categoría
4. Implementa filtros combinados (ej: Electrónica Y Ana Y >$500)
5. Calcula tendencias (comparar primera mitad vs segunda mitad)
6. Sistema de alertas (stock bajo, bajo rendimiento, etc.)
*/
