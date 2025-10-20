# Módulo 04: Web APIs Avanzadas

## Índice

1. [Introducción](#introducción)
2. [Intl API - Internacionalización](#intl-api---internacionalización)
   - [DateTimeFormat](#datetimeformat)
   - [NumberFormat](#numberformat)
   - [Collator](#collator)
   - [PluralRules](#pluralrules)
3. [Streams API](#streams-api)
   - [ReadableStream](#readablestream)
   - [WritableStream](#writablestream)
   - [TransformStream](#transformstream)
   - [Piping y Teeing](#piping-y-teeing)

---

## Introducción

Las **Web APIs Avanzadas** son interfaces proporcionadas por los navegadores modernos que permiten acceder a funcionalidades del sistema, hardware, y servicios avanzados. Este módulo cubre 12 APIs esenciales para el desarrollo web moderno.

### ¿Por qué son importantes?

- **Internacionalización**: Soporte multi-idioma y multi-región
- **Performance**: Procesamiento eficiente de datos grandes
- **Almacenamiento**: Bases de datos del lado del cliente
- **Comunicación**: Tiempo real y bidireccional
- **Multimedia**: Canvas, audio, video
- **Concurrencia**: Web Workers, multithreading
- **PWA**: Service Workers, offline-first
- **Hardware**: Geolocalización, notificaciones

### Compatibilidad

Todas las APIs modernas tienen excelente soporte en navegadores actuales, pero siempre verifica:

- [caniuse.com](https://caniuse.com)
- [MDN Browser Compatibility](https://developer.mozilla.org)

---

## Intl API - Internacionalización

La **Intl API** proporciona herramientas para formatear fechas, números, monedas, y realizar comparaciones sensibles al idioma y región (locale).

### ¿Qué es un Locale?

Un **locale** identifica un idioma y región específicos:

- `'en-US'` - Inglés (Estados Unidos)
- `'es-ES'` - Español (España)
- `'es-MX'` - Español (México)
- `'fr-FR'` - Francés (Francia)
- `'de-DE'` - Alemán (Alemania)
- `'ja-JP'` - Japonés (Japón)
- `'zh-CN'` - Chino (China)

---

### DateTimeFormat

Formatea fechas y horas según el locale.

#### Sintaxis Básica

```javascript
const formatter = new Intl.DateTimeFormat(locale, options);
const formattedDate = formatter.format(date);
```

#### Ejemplo 1: Formateo Básico

```javascript
const date = new Date('2025-10-19T15:30:00');

// Español (España)
const esFormatter = new Intl.DateTimeFormat('es-ES');
console.log(esFormatter.format(date));
// "19/10/2025"

// Inglés (Estados Unidos)
const usFormatter = new Intl.DateTimeFormat('en-US');
console.log(usFormatter.format(date));
// "10/19/2025"

// Japonés (Japón)
const jpFormatter = new Intl.DateTimeFormat('ja-JP');
console.log(jpFormatter.format(date));
// "2025/10/19"
```

#### Ejemplo 2: Opciones Avanzadas

```javascript
const date = new Date('2025-10-19T15:30:00');

const options = {
	weekday: 'long', // lunes, martes, etc.
	year: 'numeric', // 2025
	month: 'long', // octubre
	day: 'numeric', // 19
	hour: '2-digit', // 15
	minute: '2-digit', // 30
	timeZoneName: 'short', // GMT+2, etc.
};

const formatter = new Intl.DateTimeFormat('es-ES', options);
console.log(formatter.format(date));
// "domingo, 19 de octubre de 2025, 15:30 GMT+2"
```

#### Ejemplo 3: Formateo Relativo con formatRange

```javascript
const startDate = new Date('2025-10-19');
const endDate = new Date('2025-10-25');

const formatter = new Intl.DateTimeFormat('es-ES', {
	year: 'numeric',
	month: 'long',
	day: 'numeric',
});

console.log(formatter.formatRange(startDate, endDate));
// "19-25 de octubre de 2025"
```

#### Ejemplo 4: Partes de Fecha

```javascript
const date = new Date('2025-10-19T15:30:00');

const formatter = new Intl.DateTimeFormat('es-ES', {
	weekday: 'long',
	year: 'numeric',
	month: 'long',
	day: 'numeric',
});

const parts = formatter.formatToParts(date);
console.log(parts);
/*
[
  { type: 'weekday', value: 'domingo' },
  { type: 'literal', value: ', ' },
  { type: 'day', value: '19' },
  { type: 'literal', value: ' de ' },
  { type: 'month', value: 'octubre' },
  { type: 'literal', value: ' de ' },
  { type: 'year', value: '2025' }
]
*/
```

---

### NumberFormat

Formatea números, monedas, y porcentajes según el locale.

#### Ejemplo 1: Formateo Básico de Números

```javascript
const number = 1234567.89;

// Español (España) - separador de miles con punto
const esFormatter = new Intl.NumberFormat('es-ES');
console.log(esFormatter.format(number));
// "1.234.567,89"

// Inglés (Estados Unidos) - separador de miles con coma
const usFormatter = new Intl.NumberFormat('en-US');
console.log(usFormatter.format(number));
// "1,234,567.89"

// Alemán (Alemania)
const deFormatter = new Intl.NumberFormat('de-DE');
console.log(deFormatter.format(number));
// "1.234.567,89"
```

#### Ejemplo 2: Formateo de Monedas

```javascript
const amount = 1234.56;

// Euros (España)
const eurFormatter = new Intl.NumberFormat('es-ES', {
	style: 'currency',
	currency: 'EUR',
});
console.log(eurFormatter.format(amount));
// "1.234,56 €"

// Dólares (Estados Unidos)
const usdFormatter = new Intl.NumberFormat('en-US', {
	style: 'currency',
	currency: 'USD',
});
console.log(usdFormatter.format(amount));
// "$1,234.56"

// Yenes (Japón)
const jpyFormatter = new Intl.NumberFormat('ja-JP', {
	style: 'currency',
	currency: 'JPY',
});
console.log(jpyFormatter.format(amount));
// "¥1,235" (sin decimales, redondeado)
```

#### Ejemplo 3: Formateo de Porcentajes

```javascript
const percentage = 0.7532;

const percentFormatter = new Intl.NumberFormat('es-ES', {
	style: 'percent',
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

console.log(percentFormatter.format(percentage));
// "75,32 %"
```

#### Ejemplo 4: Notación Compacta

```javascript
const bigNumber = 1234567890;

// Notación compacta corta
const shortFormatter = new Intl.NumberFormat('es-ES', {
	notation: 'compact',
	compactDisplay: 'short',
});
console.log(shortFormatter.format(bigNumber));
// "1235 M" (millones)

// Notación compacta larga
const longFormatter = new Intl.NumberFormat('es-ES', {
	notation: 'compact',
	compactDisplay: 'long',
});
console.log(longFormatter.format(bigNumber));
// "1235 millones"
```

#### Ejemplo 5: Unidades de Medida

```javascript
const distance = 123.45;

const distanceFormatter = new Intl.NumberFormat('es-ES', {
	style: 'unit',
	unit: 'kilometer',
	unitDisplay: 'long',
});
console.log(distanceFormatter.format(distance));
// "123,45 kilómetros"

const temperature = 25;
const tempFormatter = new Intl.NumberFormat('en-US', {
	style: 'unit',
	unit: 'celsius',
	unitDisplay: 'short',
});
console.log(tempFormatter.format(temperature));
// "25°C"
```

---

### Collator

Compara y ordena strings de forma sensible al locale (útil para ordenación alfabética).

#### Ejemplo 1: Comparación Básica

```javascript
const collator = new Intl.Collator('es-ES');

console.log(collator.compare('a', 'b'));
// -1 (a viene antes que b)

console.log(collator.compare('b', 'a'));
// 1 (b viene después de a)

console.log(collator.compare('a', 'a'));
// 0 (son iguales)
```

#### Ejemplo 2: Ordenación de Arrays

```javascript
const words = ['año', 'animal', 'águila', 'avión', 'Barcelona'];

// Ordenación estándar (incorrecta para español)
const standardSort = [...words].sort();
console.log(standardSort);
// ['Barcelona', 'animal', 'avión', 'año', 'águila'] ❌

// Ordenación con Collator (correcta)
const collator = new Intl.Collator('es-ES');
const correctSort = [...words].sort(collator.compare);
console.log(correctSort);
// ['águila', 'animal', 'año', 'avión', 'Barcelona'] ✅
```

#### Ejemplo 3: Sensibilidad de Comparación

```javascript
const baseCollator = new Intl.Collator('es-ES', {
	sensitivity: 'base', // ignora acentos y mayúsculas
});

console.log(baseCollator.compare('café', 'cafe'));
// 0 (iguales)

console.log(baseCollator.compare('HOLA', 'hola'));
// 0 (iguales)

const accentCollator = new Intl.Collator('es-ES', {
	sensitivity: 'accent', // considera acentos
});

console.log(accentCollator.compare('café', 'cafe'));
// 1 (diferentes)
```

#### Ejemplo 4: Ordenación Numérica

```javascript
const files = ['file1.txt', 'file10.txt', 'file2.txt', 'file20.txt'];

// Ordenación estándar (incorrecta)
const standardSort = [...files].sort();
console.log(standardSort);
// ['file1.txt', 'file10.txt', 'file2.txt', 'file20.txt'] ❌

// Ordenación numérica (correcta)
const numericCollator = new Intl.Collator('en-US', {
	numeric: true,
});
const numericSort = [...files].sort(numericCollator.compare);
console.log(numericSort);
// ['file1.txt', 'file2.txt', 'file10.txt', 'file20.txt'] ✅
```

---

### PluralRules

Determina la forma plural correcta según el locale.

#### Ejemplo 1: Pluralización Básica

```javascript
const prEn = new Intl.PluralRules('en-US');

console.log(prEn.select(0)); // 'other'
console.log(prEn.select(1)); // 'one'
console.log(prEn.select(2)); // 'other'
console.log(prEn.select(5)); // 'other'

const prEs = new Intl.PluralRules('es-ES');

console.log(prEs.select(0)); // 'other'
console.log(prEs.select(1)); // 'one'
console.log(prEs.select(2)); // 'other'
```

#### Ejemplo 2: Función de Pluralización

```javascript
function pluralize(count, singular, plural, locale = 'es-ES') {
	const pr = new Intl.PluralRules(locale);
	const rule = pr.select(count);

	const forms = {
		one: singular,
		other: plural,
	};

	return `${count} ${forms[rule]}`;
}

console.log(pluralize(0, 'manzana', 'manzanas')); // "0 manzanas"
console.log(pluralize(1, 'manzana', 'manzanas')); // "1 manzana"
console.log(pluralize(5, 'manzana', 'manzanas')); // "5 manzanas"
```

#### Ejemplo 3: Pluralización Ordinal

```javascript
const prOrdinal = new Intl.PluralRules('en-US', {
	type: 'ordinal',
});

function ordinal(n) {
	const suffixes = {
		one: 'st',
		two: 'nd',
		few: 'rd',
		other: 'th',
	};
	const rule = prOrdinal.select(n);
	return `${n}${suffixes[rule]}`;
}

console.log(ordinal(1)); // "1st"
console.log(ordinal(2)); // "2nd"
console.log(ordinal(3)); // "3rd"
console.log(ordinal(4)); // "4th"
console.log(ordinal(21)); // "21st"
console.log(ordinal(22)); // "22nd"
console.log(ordinal(23)); // "23rd"
```

---

## Streams API

La **Streams API** permite procesar datos de forma incremental (chunk por chunk) sin necesidad de cargar todo en memoria. Es especialmente útil para archivos grandes, streaming de video/audio, y procesamiento de datos en tiempo real.

### Conceptos Clave

- **Chunk**: Fragmento de datos procesado de forma incremental
- **Backpressure**: Mecanismo para controlar flujo de datos
- **Piping**: Conectar streams para flujo automático
- **Teeing**: Dividir un stream en múltiples destinos

---

### ReadableStream

Un **ReadableStream** representa una fuente de datos que puede ser leída de forma incremental.

#### Ejemplo 1: Crear ReadableStream Básico

```javascript
const readableStream = new ReadableStream({
	start(controller) {
		// Enqueue chunks
		controller.enqueue('Chunk 1');
		controller.enqueue('Chunk 2');
		controller.enqueue('Chunk 3');

		// Cerrar stream
		controller.close();
	},
});

// Leer stream
const reader = readableStream.getReader();

async function readStream() {
	while (true) {
		const { done, value } = await reader.read();

		if (done) {
			console.log('Stream terminado');
			break;
		}

		console.log('Chunk:', value);
	}
}

readStream();
// Chunk: Chunk 1
// Chunk: Chunk 2
// Chunk: Chunk 3
// Stream terminado
```

#### Ejemplo 2: Stream con Pull (Demanda)

```javascript
let chunkNumber = 0;

const pullStream = new ReadableStream({
	pull(controller) {
		chunkNumber++;

		if (chunkNumber <= 5) {
			controller.enqueue(`Chunk ${chunkNumber}`);
		} else {
			controller.close();
		}
	},
});

const reader = pullStream.getReader();

async function readWithPull() {
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		console.log(value);
	}
}

readWithPull();
// Chunk 1
// Chunk 2
// Chunk 3
// Chunk 4
// Chunk 5
```

#### Ejemplo 3: Stream desde Fetch

```javascript
async function fetchWithStreaming(url) {
	const response = await fetch(url);
	const reader = response.body.getReader();

	let totalBytes = 0;

	while (true) {
		const { done, value } = await reader.read();

		if (done) {
			console.log(`Descarga completa: ${totalBytes} bytes`);
			break;
		}

		totalBytes += value.length;
		console.log(
			`Recibidos ${value.length} bytes (Total: ${totalBytes})`,
		);

		// Procesar chunk aquí
	}
}

// Ejemplo de uso
// fetchWithStreaming('https://example.com/large-file.json');
```

#### Ejemplo 4: Stream de Números Infinito

```javascript
function createNumberStream(start = 0, interval = 1000) {
	let current = start;

	return new ReadableStream({
		async pull(controller) {
			await new Promise((resolve) => setTimeout(resolve, interval));
			controller.enqueue(current++);
		},

		cancel() {
			console.log('Stream cancelado');
		},
	});
}

const numberStream = createNumberStream(1, 500);
const reader = numberStream.getReader();

// Leer solo 5 números
async function readLimited() {
	for (let i = 0; i < 5; i++) {
		const { value } = await reader.read();
		console.log('Número:', value);
	}

	// Cancelar stream
	await reader.cancel();
}

readLimited();
```

---

### WritableStream

Un **WritableStream** representa un destino donde se pueden escribir datos.

#### Ejemplo 1: WritableStream Básico

```javascript
const writableStream = new WritableStream({
	write(chunk) {
		console.log('Escribiendo:', chunk);
	},

	close() {
		console.log('Stream cerrado');
	},

	abort(reason) {
		console.error('Stream abortado:', reason);
	},
});

const writer = writableStream.getWriter();

async function writeData() {
	await writer.write('Dato 1');
	await writer.write('Dato 2');
	await writer.write('Dato 3');

	await writer.close();
}

writeData();
// Escribiendo: Dato 1
// Escribiendo: Dato 2
// Escribiendo: Dato 3
// Stream cerrado
```

#### Ejemplo 2: WritableStream con Backpressure

```javascript
const slowWriter = new WritableStream({
	async write(chunk) {
		console.log('Procesando:', chunk);
		// Simular procesamiento lento
		await new Promise((resolve) => setTimeout(resolve, 1000));
		console.log('Completado:', chunk);
	},
});

const writer = slowWriter.getWriter();

async function writeWithBackpressure() {
	for (let i = 1; i <= 3; i++) {
		console.log(`Enviando chunk ${i}...`);
		await writer.write(`Chunk ${i}`);
		// El await espera a que termine el write anterior
	}

	await writer.close();
}

writeWithBackpressure();
```

---

### TransformStream

Un **TransformStream** procesa datos entre un ReadableStream y un WritableStream.

#### Ejemplo 1: Transform Básico (Mayúsculas)

```javascript
const uppercaseTransform = new TransformStream({
	transform(chunk, controller) {
		controller.enqueue(chunk.toUpperCase());
	},
});

const readableStream = new ReadableStream({
	start(controller) {
		controller.enqueue('hello');
		controller.enqueue('world');
		controller.close();
	},
});

// Aplicar transformación
const transformedStream = readableStream.pipeThrough(
	uppercaseTransform,
);

const reader = transformedStream.getReader();

async function readTransformed() {
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		console.log(value);
	}
}

readTransformed();
// HELLO
// WORLD
```

#### Ejemplo 2: Transform con JSON Parse

```javascript
const jsonParseTransform = new TransformStream({
	transform(chunk, controller) {
		try {
			const parsed = JSON.parse(chunk);
			controller.enqueue(parsed);
		} catch (error) {
			console.error('Error parsing JSON:', error);
		}
	},
});

const jsonStream = new ReadableStream({
	start(controller) {
		controller.enqueue('{"name": "Alice", "age": 30}');
		controller.enqueue('{"name": "Bob", "age": 25}');
		controller.close();
	},
});

const parsedStream = jsonStream.pipeThrough(jsonParseTransform);

const reader = parsedStream.getReader();

async function readParsed() {
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		console.log(value);
	}
}

readParsed();
// { name: 'Alice', age: 30 }
// { name: 'Bob', age: 25 }
```

---

### Piping y Teeing

#### Ejemplo 1: Piping (ReadableStream → WritableStream)

```javascript
const readableStream = new ReadableStream({
	start(controller) {
		for (let i = 1; i <= 5; i++) {
			controller.enqueue(`Mensaje ${i}`);
		}
		controller.close();
	},
});

const writableStream = new WritableStream({
	write(chunk) {
		console.log('Recibido:', chunk);
	},
});

// Pipe automático
readableStream.pipeTo(writableStream);
// Recibido: Mensaje 1
// Recibido: Mensaje 2
// Recibido: Mensaje 3
// Recibido: Mensaje 4
// Recibido: Mensaje 5
```

#### Ejemplo 2: Teeing (Dividir Stream)

```javascript
const originalStream = new ReadableStream({
	start(controller) {
		controller.enqueue('A');
		controller.enqueue('B');
		controller.enqueue('C');
		controller.close();
	},
});

// Dividir en dos streams
const [stream1, stream2] = originalStream.tee();

async function readBothStreams() {
	const reader1 = stream1.getReader();
	const reader2 = stream2.getReader();

	console.log('Stream 1:');
	while (true) {
		const { done, value } = await reader1.read();
		if (done) break;
		console.log('  -', value);
	}

	console.log('Stream 2:');
	while (true) {
		const { done, value } = await reader2.read();
		if (done) break;
		console.log('  -', value);
	}
}

readBothStreams();
// Stream 1:
//   - A
//   - B
//   - C
// Stream 2:
//   - A
//   - B
//   - C
```

#### Ejemplo 3: Pipeline Completo

```javascript
// 1. ReadableStream (fuente)
const source = new ReadableStream({
	start(controller) {
		for (let i = 1; i <= 5; i++) {
			controller.enqueue(i);
		}
		controller.close();
	},
});

// 2. TransformStream (multiplicar por 2)
const doubleTransform = new TransformStream({
	transform(chunk, controller) {
		controller.enqueue(chunk * 2);
	},
});

// 3. TransformStream (convertir a string)
const stringTransform = new TransformStream({
	transform(chunk, controller) {
		controller.enqueue(`Número: ${chunk}`);
	},
});

// 4. WritableStream (destino)
const destination = new WritableStream({
	write(chunk) {
		console.log(chunk);
	},
});

// Pipeline completo
source
	.pipeThrough(doubleTransform)
	.pipeThrough(stringTransform)
	.pipeTo(destination);

// Número: 2
// Número: 4
// Número: 6
// Número: 8
// Número: 10
```

---

## Resumen de la Parte 1

### Intl API

✅ **DateTimeFormat**: Formateo de fechas según locale  
✅ **NumberFormat**: Formateo de números, monedas, porcentajes  
✅ **Collator**: Comparación y ordenación sensible a locale  
✅ **PluralRules**: Pluralización correcta según idioma

### Streams API

✅ **ReadableStream**: Lectura incremental de datos  
✅ **WritableStream**: Escritura incremental con backpressure  
✅ **TransformStream**: Transformación de datos en tránsito  
✅ **Piping y Teeing**: Conexión y división de streams

### Casos de Uso Prácticos

**Intl API**:

- Sitios web multi-idioma
- E-commerce con múltiples monedas
- Formateo de fechas en aplicaciones globales
- Ordenación alfabética correcta

**Streams API**:

- Descarga de archivos grandes con progreso
- Procesamiento de archivos CSV/JSON grandes
- Video/audio streaming
- Compresión/descompresión incremental
- Upload de archivos con progreso

---

## IndexedDB

**IndexedDB** es una base de datos NoSQL del navegador que permite almacenar grandes cantidades de datos estructurados, incluyendo archivos y blobs. Es asíncrona y transaccional.

### Conceptos Clave

- **Database**: Base de datos que contiene object stores
- **Object Store**: Similar a una tabla en SQL (almacena objetos JavaScript)
- **Transaction**: Grupo de operaciones que se ejecutan juntas
- **Index**: Permite buscar por propiedades que no sean la key
- **Cursor**: Permite iterar sobre múltiples registros
- **Key**: Identificador único de cada registro

### Ventajas de IndexedDB

✅ **Gran capacidad**: Hasta varios GB de almacenamiento  
✅ **Asíncrono**: No bloquea la UI  
✅ **Transaccional**: ACID compliance  
✅ **Indexación**: Búsquedas rápidas  
✅ **Soporte offline**: Datos persisten localmente  
✅ **Tipos complejos**: Objetos, arrays, blobs, etc.

---

### Crear y Abrir Base de Datos

#### Ejemplo 1: Abrir/Crear Database

```javascript
// Abrir (o crear) base de datos
const request = indexedDB.open('MiBaseDeDatos', 1);

request.onerror = (event) => {
	console.error('Error abriendo DB:', event.target.error);
};

request.onsuccess = (event) => {
	const db = event.target.result;
	console.log('Base de datos abierta:', db.name);
	console.log('Versión:', db.version);
};

// Se ejecuta solo en la primera creación o cuando cambia la versión
request.onupgradeneeded = (event) => {
	const db = event.target.result;
	console.log('Actualizando estructura de DB...');

	// Crear object store si no existe
	if (!db.objectStoreNames.contains('usuarios')) {
		const objectStore = db.createObjectStore('usuarios', {
			keyPath: 'id',
			autoIncrement: true,
		});

		// Crear índices
		objectStore.createIndex('email', 'email', { unique: true });
		objectStore.createIndex('nombre', 'nombre', { unique: false });

		console.log('Object store "usuarios" creado');
	}
};
```

#### Ejemplo 2: Función Helper para Abrir DB

```javascript
function openDatabase(dbName, version, onUpgrade) {
	return new Promise((resolve, reject) => {
		const request = indexedDB.open(dbName, version);

		request.onerror = () => reject(request.error);
		request.onsuccess = () => resolve(request.result);
		request.onupgradeneeded = (event) => {
			if (onUpgrade) {
				onUpgrade(event.target.result, event);
			}
		};
	});
}

// Uso
async function initDB() {
	const db = await openDatabase('AppDB', 1, (db) => {
		// Crear stores
		const userStore = db.createObjectStore('users', {
			keyPath: 'id',
		});
		userStore.createIndex('email', 'email', { unique: true });

		const postStore = db.createObjectStore('posts', {
			keyPath: 'id',
		});
		postStore.createIndex('userId', 'userId', { unique: false });
	});

	console.log('DB inicializada:', db.name);
	return db;
}
```

---

### CRUD Operations

#### Ejemplo 1: Create (Agregar Datos)

```javascript
async function addUser(db, user) {
	return new Promise((resolve, reject) => {
		// 1. Crear transacción (modo 'readwrite')
		const transaction = db.transaction(['usuarios'], 'readwrite');

		// 2. Obtener object store
		const objectStore = transaction.objectStore('usuarios');

		// 3. Agregar datos
		const request = objectStore.add(user);

		request.onsuccess = () => {
			console.log('Usuario agregado con ID:', request.result);
			resolve(request.result);
		};

		request.onerror = () => {
			console.error('Error agregando usuario:', request.error);
			reject(request.error);
		};
	});
}

// Uso
const db = await openDatabase('MiBaseDeDatos', 1);

await addUser(db, {
	nombre: 'Juan Pérez',
	email: 'juan@example.com',
	edad: 30,
});

await addUser(db, {
	nombre: 'María García',
	email: 'maria@example.com',
	edad: 25,
});
```

#### Ejemplo 2: Read (Leer Datos)

```javascript
async function getUser(db, id) {
	return new Promise((resolve, reject) => {
		const transaction = db.transaction(['usuarios'], 'readonly');
		const objectStore = transaction.objectStore('usuarios');
		const request = objectStore.get(id);

		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
}

async function getUserByEmail(db, email) {
	return new Promise((resolve, reject) => {
		const transaction = db.transaction(['usuarios'], 'readonly');
		const objectStore = transaction.objectStore('usuarios');
		const index = objectStore.index('email');
		const request = index.get(email);

		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
}

// Uso
const user1 = await getUser(db, 1);
console.log('Usuario por ID:', user1);

const user2 = await getUserByEmail(db, 'juan@example.com');
console.log('Usuario por email:', user2);
```

#### Ejemplo 3: Update (Actualizar Datos)

```javascript
async function updateUser(db, id, updates) {
	return new Promise(async (resolve, reject) => {
		// 1. Obtener usuario actual
		const user = await getUser(db, id);

		if (!user) {
			reject(new Error('Usuario no encontrado'));
			return;
		}

		// 2. Merge con updates
		const updatedUser = { ...user, ...updates };

		// 3. Guardar
		const transaction = db.transaction(['usuarios'], 'readwrite');
		const objectStore = transaction.objectStore('usuarios');
		const request = objectStore.put(updatedUser);

		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
}

// Uso
await updateUser(db, 1, { edad: 31, ciudad: 'Madrid' });
console.log('Usuario actualizado');
```

#### Ejemplo 4: Delete (Eliminar Datos)

```javascript
async function deleteUser(db, id) {
	return new Promise((resolve, reject) => {
		const transaction = db.transaction(['usuarios'], 'readwrite');
		const objectStore = transaction.objectStore('usuarios');
		const request = objectStore.delete(id);

		request.onsuccess = () => {
			console.log('Usuario eliminado');
			resolve();
		};
		request.onerror = () => reject(request.error);
	});
}

// Uso
await deleteUser(db, 1);
```

---

### Cursors (Iterar Registros)

#### Ejemplo 1: Obtener Todos los Registros

```javascript
async function getAllUsers(db) {
	return new Promise((resolve, reject) => {
		const transaction = db.transaction(['usuarios'], 'readonly');
		const objectStore = transaction.objectStore('usuarios');
		const request = objectStore.getAll();

		request.onsuccess = () => resolve(request.result);
		request.onerror = () => reject(request.error);
	});
}

// Uso
const users = await getAllUsers(db);
console.log('Todos los usuarios:', users);
```

#### Ejemplo 2: Usar Cursor para Iterar

```javascript
async function iterateUsers(db, callback) {
	return new Promise((resolve, reject) => {
		const transaction = db.transaction(['usuarios'], 'readonly');
		const objectStore = transaction.objectStore('usuarios');
		const request = objectStore.openCursor();

		request.onsuccess = (event) => {
			const cursor = event.target.result;

			if (cursor) {
				// Procesar registro actual
				callback(cursor.value, cursor.key);

				// Continuar al siguiente
				cursor.continue();
			} else {
				// No hay más registros
				resolve();
			}
		};

		request.onerror = () => reject(request.error);
	});
}

// Uso
await iterateUsers(db, (user, key) => {
	console.log(`Usuario ${key}:`, user.nombre);
});
```

#### Ejemplo 3: Filtrar con Cursor

```javascript
async function getUsersByAgeRange(db, minAge, maxAge) {
	return new Promise((resolve, reject) => {
		const transaction = db.transaction(['usuarios'], 'readonly');
		const objectStore = transaction.objectStore('usuarios');
		const results = [];

		const request = objectStore.openCursor();

		request.onsuccess = (event) => {
			const cursor = event.target.result;

			if (cursor) {
				const user = cursor.value;

				if (user.edad >= minAge && user.edad <= maxAge) {
					results.push(user);
				}

				cursor.continue();
			} else {
				resolve(results);
			}
		};

		request.onerror = () => reject(request.error);
	});
}

// Uso
const adults = await getUsersByAgeRange(db, 25, 35);
console.log('Usuarios entre 25 y 35 años:', adults);
```

---

### Ejemplo Completo: Sistema de Notas

```javascript
class NotesDB {
	constructor() {
		this.db = null;
		this.dbName = 'NotesApp';
		this.version = 1;
	}

	async init() {
		this.db = await openDatabase(this.dbName, this.version, (db) => {
			// Crear object store
			const notesStore = db.createObjectStore('notes', {
				keyPath: 'id',
				autoIncrement: true,
			});

			// Crear índices
			notesStore.createIndex('title', 'title', { unique: false });
			notesStore.createIndex('createdAt', 'createdAt', {
				unique: false,
			});
			notesStore.createIndex('category', 'category', {
				unique: false,
			});
		});

		console.log('NotesDB inicializado');
	}

	async addNote(note) {
		const noteWithTimestamp = {
			...note,
			createdAt: Date.now(),
			updatedAt: Date.now(),
		};

		return new Promise((resolve, reject) => {
			const transaction = this.db.transaction(['notes'], 'readwrite');
			const store = transaction.objectStore('notes');
			const request = store.add(noteWithTimestamp);

			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
	}

	async getNote(id) {
		return new Promise((resolve, reject) => {
			const transaction = this.db.transaction(['notes'], 'readonly');
			const store = transaction.objectStore('notes');
			const request = store.get(id);

			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
	}

	async updateNote(id, updates) {
		const note = await this.getNote(id);
		if (!note) throw new Error('Note not found');

		const updatedNote = {
			...note,
			...updates,
			updatedAt: Date.now(),
		};

		return new Promise((resolve, reject) => {
			const transaction = this.db.transaction(['notes'], 'readwrite');
			const store = transaction.objectStore('notes');
			const request = store.put(updatedNote);

			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
	}

	async deleteNote(id) {
		return new Promise((resolve, reject) => {
			const transaction = this.db.transaction(['notes'], 'readwrite');
			const store = transaction.objectStore('notes');
			const request = store.delete(id);

			request.onsuccess = () => resolve();
			request.onerror = () => reject(request.error);
		});
	}

	async getAllNotes() {
		return new Promise((resolve, reject) => {
			const transaction = this.db.transaction(['notes'], 'readonly');
			const store = transaction.objectStore('notes');
			const request = store.getAll();

			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
	}

	async getNotesByCategory(category) {
		return new Promise((resolve, reject) => {
			const transaction = this.db.transaction(['notes'], 'readonly');
			const store = transaction.objectStore('notes');
			const index = store.index('category');
			const request = index.getAll(category);

			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
	}

	async searchNotes(searchTerm) {
		const allNotes = await this.getAllNotes();
		const term = searchTerm.toLowerCase();

		return allNotes.filter(
			(note) =>
				note.title.toLowerCase().includes(term) ||
				note.content.toLowerCase().includes(term),
		);
	}
}

// Uso del sistema de notas
async function demoNotesDB() {
	const notesDB = new NotesDB();
	await notesDB.init();

	// Agregar notas
	const id1 = await notesDB.addNote({
		title: 'Lista de compras',
		content: 'Leche, pan, huevos',
		category: 'personal',
	});

	const id2 = await notesDB.addNote({
		title: 'Reunión',
		content: 'Reunión de equipo a las 10am',
		category: 'trabajo',
	});

	// Obtener todas las notas
	const allNotes = await notesDB.getAllNotes();
	console.log('Todas las notas:', allNotes);

	// Buscar por categoría
	const workNotes = await notesDB.getNotesByCategory('trabajo');
	console.log('Notas de trabajo:', workNotes);

	// Actualizar nota
	await notesDB.updateNote(id1, {
		content: 'Leche, pan, huevos, café',
	});

	// Buscar
	const results = await notesDB.searchNotes('reunión');
	console.log('Resultados de búsqueda:', results);
}
```

---

## File API

La **File API** permite leer archivos desde el sistema del usuario, trabajar con blobs, y manejar uploads con preview.

### Conceptos Clave

- **File**: Representa un archivo del sistema
- **Blob**: Binary Large Object (datos binarios)
- **FileReader**: Lee contenido de archivos
- **FileList**: Lista de archivos (del input type="file")
- **URL.createObjectURL()**: Crea URL temporal para blob/file

---

### FileReader

#### Ejemplo 1: Leer Archivo como Texto

```javascript
function readFileAsText(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();

		reader.onload = (event) => {
			resolve(event.target.result);
		};

		reader.onerror = () => {
			reject(reader.error);
		};

		reader.readAsText(file);
	});
}

// HTML: <input type="file" id="fileInput" accept=".txt">
const fileInput = document.getElementById('fileInput');

fileInput.addEventListener('change', async (event) => {
	const file = event.target.files[0];

	if (file) {
		console.log('Archivo seleccionado:', file.name);
		console.log('Tamaño:', file.size, 'bytes');
		console.log('Tipo:', file.type);

		const content = await readFileAsText(file);
		console.log('Contenido:', content);
	}
});
```

#### Ejemplo 2: Leer Imagen como Data URL

```javascript
function readFileAsDataURL(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();

		reader.onload = (event) => {
			resolve(event.target.result);
		};

		reader.onerror = () => reject(reader.error);

		reader.readAsDataURL(file);
	});
}

// HTML: <input type="file" id="imageInput" accept="image/*">
// HTML: <img id="preview" style="max-width: 300px">

const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');

imageInput.addEventListener('change', async (event) => {
	const file = event.target.files[0];

	if (file && file.type.startsWith('image/')) {
		const dataURL = await readFileAsDataURL(file);
		preview.src = dataURL;
		preview.style.display = 'block';
	}
});
```

#### Ejemplo 3: Leer como ArrayBuffer

```javascript
function readFileAsArrayBuffer(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();

		reader.onload = (event) => {
			resolve(event.target.result);
		};

		reader.onerror = () => reject(reader.error);

		reader.readAsArrayBuffer(file);
	});
}

async function analyzeFile(file) {
	const arrayBuffer = await readFileAsArrayBuffer(file);
	const bytes = new Uint8Array(arrayBuffer);

	console.log('Tamaño:', arrayBuffer.byteLength, 'bytes');
	console.log('Primeros 10 bytes:', bytes.slice(0, 10));

	// Detectar tipo de archivo por magic numbers
	const signature = bytes.slice(0, 4);
	if (signature[0] === 0xff && signature[1] === 0xd8) {
		console.log('Es un archivo JPEG');
	} else if (signature[0] === 0x89 && signature[1] === 0x50) {
		console.log('Es un archivo PNG');
	}
}
```

#### Ejemplo 4: Progress Event

```javascript
function readFileWithProgress(file, onProgress) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();

		reader.onprogress = (event) => {
			if (event.lengthComputable) {
				const percentComplete = (event.loaded / event.total) * 100;
				onProgress(percentComplete);
			}
		};

		reader.onload = (event) => {
			resolve(event.target.result);
		};

		reader.onerror = () => reject(reader.error);

		reader.readAsDataURL(file);
	});
}

// Uso
const file = document.getElementById('fileInput').files[0];

const content = await readFileWithProgress(file, (percent) => {
	console.log(`Cargando: ${percent.toFixed(2)}%`);
	// Actualizar barra de progreso aquí
});
```

---

### Blob

#### Ejemplo 1: Crear Blob desde Texto

```javascript
const text = 'Hola mundo desde un Blob!';
const blob = new Blob([text], { type: 'text/plain' });

console.log('Blob creado:');
console.log('- Tamaño:', blob.size, 'bytes');
console.log('- Tipo:', blob.type);

// Leer blob
const reader = new FileReader();
reader.onload = () => {
	console.log('Contenido:', reader.result);
};
reader.readAsText(blob);
```

#### Ejemplo 2: Crear y Descargar Archivo

```javascript
function downloadBlob(blob, filename) {
	const url = URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = url;
	a.download = filename;
	a.click();

	// Liberar URL
	URL.revokeObjectURL(url);
}

// Crear archivo de texto
const textBlob = new Blob(['Este es el contenido del archivo'], {
	type: 'text/plain',
});
downloadBlob(textBlob, 'archivo.txt');

// Crear archivo JSON
const data = { nombre: 'Juan', edad: 30 };
const jsonBlob = new Blob([JSON.stringify(data, null, 2)], {
	type: 'application/json',
});
downloadBlob(jsonBlob, 'datos.json');
```

#### Ejemplo 3: Blob desde Canvas

```javascript
// HTML: <canvas id="myCanvas" width="200" height="200"></canvas>

const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

// Dibujar algo
ctx.fillStyle = 'blue';
ctx.fillRect(0, 0, 200, 200);
ctx.fillStyle = 'white';
ctx.font = '30px Arial';
ctx.fillText('Hello!', 50, 100);

// Convertir canvas a blob
canvas.toBlob((blob) => {
	console.log('Blob creado desde canvas:', blob);

	// Descargar imagen
	downloadBlob(blob, 'imagen.png');
}, 'image/png');
```

#### Ejemplo 4: Combinar Blobs

```javascript
const blob1 = new Blob(['Parte 1. '], { type: 'text/plain' });
const blob2 = new Blob(['Parte 2. '], { type: 'text/plain' });
const blob3 = new Blob(['Parte 3.'], { type: 'text/plain' });

const combinedBlob = new Blob([blob1, blob2, blob3], {
	type: 'text/plain',
});

const reader = new FileReader();
reader.onload = () => {
	console.log('Contenido combinado:', reader.result);
	// "Parte 1. Parte 2. Parte 3."
};
reader.readAsText(combinedBlob);
```

---

### File Upload con Preview

#### Ejemplo Completo: Upload con Preview e Info

```javascript
class FileUploader {
	constructor(inputId, previewId, infoId) {
		this.input = document.getElementById(inputId);
		this.preview = document.getElementById(previewId);
		this.info = document.getElementById(infoId);

		this.input.addEventListener('change', (e) =>
			this.handleFileSelect(e),
		);
	}

	async handleFileSelect(event) {
		const file = event.target.files[0];

		if (!file) return;

		// Mostrar información
		this.displayFileInfo(file);

		// Mostrar preview si es imagen
		if (file.type.startsWith('image/')) {
			await this.displayImagePreview(file);
		} else if (file.type === 'text/plain') {
			await this.displayTextPreview(file);
		}
	}

	displayFileInfo(file) {
		const sizeInKB = (file.size / 1024).toFixed(2);
		const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);

		this.info.innerHTML = `
			<strong>Archivo seleccionado:</strong><br>
			Nombre: ${file.name}<br>
			Tipo: ${file.type || 'desconocido'}<br>
			Tamaño: ${sizeInKB} KB (${sizeInMB} MB)<br>
			Última modificación: ${new Date(file.lastModified).toLocaleString()}
		`;
	}

	async displayImagePreview(file) {
		const dataURL = await this.readAsDataURL(file);
		this.preview.innerHTML = `
			<img src="${dataURL}" style="max-width: 100%; max-height: 400px;">
		`;
	}

	async displayTextPreview(file) {
		const text = await this.readAsText(file);
		this.preview.innerHTML = `
			<pre style="background: #f4f4f4; padding: 10px; border-radius: 5px;">
${text.substring(0, 500)}${text.length > 500 ? '...' : ''}
			</pre>
		`;
	}

	readAsDataURL(file) {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = (e) => resolve(e.target.result);
			reader.onerror = reject;
			reader.readAsDataURL(file);
		});
	}

	readAsText(file) {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = (e) => resolve(e.target.result);
			reader.onerror = reject;
			reader.readAsText(file);
		});
	}
}

// HTML necesario:
// <input type="file" id="fileInput" accept="image/*,.txt">
// <div id="fileInfo"></div>
// <div id="filePreview"></div>

// Inicializar
const uploader = new FileUploader(
	'fileInput',
	'filePreview',
	'fileInfo',
);
```

---

### Ejemplo Avanzado: Múltiples Archivos con Drag & Drop

```javascript
class MultiFileUploader {
	constructor(dropZoneId) {
		this.dropZone = document.getElementById(dropZoneId);
		this.files = [];

		this.setupEventListeners();
	}

	setupEventListeners() {
		// Prevenir comportamiento por defecto
		['dragenter', 'dragover', 'dragleave', 'drop'].forEach(
			(eventName) => {
				this.dropZone.addEventListener(eventName, (e) => {
					e.preventDefault();
					e.stopPropagation();
				});
			},
		);

		// Highlight en dragover
		['dragenter', 'dragover'].forEach((eventName) => {
			this.dropZone.addEventListener(eventName, () => {
				this.dropZone.classList.add('highlight');
			});
		});

		['dragleave', 'drop'].forEach((eventName) => {
			this.dropZone.addEventListener(eventName, () => {
				this.dropZone.classList.remove('highlight');
			});
		});

		// Handle drop
		this.dropZone.addEventListener('drop', (e) => {
			const files = Array.from(e.dataTransfer.files);
			this.handleFiles(files);
		});
	}

	async handleFiles(files) {
		this.files = files;

		console.log(`${files.length} archivo(s) seleccionado(s)`);

		for (const file of files) {
			await this.processFile(file);
		}
	}

	async processFile(file) {
		console.log(`Procesando: ${file.name} (${file.type})`);

		if (file.type.startsWith('image/')) {
			const dataURL = await this.readAsDataURL(file);
			this.displayImage(file.name, dataURL);
		}
	}

	readAsDataURL(file) {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = (e) => resolve(e.target.result);
			reader.onerror = reject;
			reader.readAsDataURL(file);
		});
	}

	displayImage(name, dataURL) {
		const img = document.createElement('img');
		img.src = dataURL;
		img.alt = name;
		img.style.maxWidth = '200px';
		img.style.margin = '10px';

		this.dropZone.appendChild(img);
	}
}

// HTML:
// <div id="dropZone" style="border: 2px dashed #ccc; padding: 50px; text-align: center;">
//   Arrastra archivos aquí
// </div>

// CSS:
// .highlight { background-color: #e3f2fd; }

// Inicializar
const multiUploader = new MultiFileUploader('dropZone');
```

---

## Resumen de la Parte 2

### IndexedDB

✅ **Creación de DB**: Abrir/crear con versiones  
✅ **Object Stores**: Crear almacenes de datos  
✅ **Índices**: Búsqueda eficiente  
✅ **CRUD Operations**: Create, Read, Update, Delete  
✅ **Cursors**: Iterar sobre registros  
✅ **Transacciones**: Operaciones ACID

### File API

✅ **FileReader**: Leer archivos (text, dataURL, arrayBuffer)  
✅ **Blob**: Crear y manipular datos binarios  
✅ **File Upload**: Preview de imágenes y texto  
✅ **Progress Events**: Seguimiento de carga  
✅ **Object URLs**: URLs temporales para archivos  
✅ **Drag & Drop**: Múltiples archivos

### Casos de Uso Prácticos

**IndexedDB**:

- 📝 Aplicaciones de notas offline
- 📧 Cliente de email con caché
- 🎮 Guardar progreso de juegos
- 📊 Dashboard con datos en caché
- 🛒 Carrito de compras offline

**File API**:

- 🖼️ Galería de imágenes con preview
- 📄 Editor de texto con carga de archivos
- 📊 Importar CSV/JSON
- 🎨 Editor de imágenes
- 📤 Upload de archivos con progreso

---

## WebSockets

**WebSockets** proporcionan comunicación bidireccional full-duplex entre cliente y servidor sobre una única conexión TCP persistente. Ideal para aplicaciones en tiempo real.

### Conceptos Clave

- **Full-duplex**: Cliente y servidor pueden enviar datos simultáneamente
- **Persistente**: Conexión permanece abierta
- **Bajo overhead**: Menos encabezados que HTTP
- **Tiempo real**: Latencia mínima
- **Protocolo**: `ws://` (inseguro) o `wss://` (seguro con TLS)

### Ventajas sobre HTTP Polling

✅ **Menor latencia**: Sin necesidad de polling  
✅ **Menos overhead**: Sin encabezados HTTP repetidos  
✅ **Bidireccional**: Servidor puede iniciar comunicación  
✅ **Eficiente**: Una sola conexión persistente  
✅ **Tiempo real**: Ideal para chat, juegos, notificaciones

---

### Crear Conexión WebSocket

#### Ejemplo 1: Conexión Básica

```javascript
// Crear conexión WebSocket
const socket = new WebSocket('ws://localhost:8080');

// Event: Conexión establecida
socket.addEventListener('open', (event) => {
	console.log('✅ Conexión WebSocket establecida');

	// Enviar mensaje
	socket.send('Hola servidor!');
});

// Event: Mensaje recibido
socket.addEventListener('message', (event) => {
	console.log('📨 Mensaje del servidor:', event.data);
});

// Event: Error
socket.addEventListener('error', (event) => {
	console.error('❌ Error en WebSocket:', event);
});

// Event: Conexión cerrada
socket.addEventListener('close', (event) => {
	console.log('🔌 Conexión cerrada');
	console.log('- Código:', event.code);
	console.log('- Razón:', event.reason);
	console.log('- Clean:', event.wasClean);
});
```

#### Ejemplo 2: Clase WebSocket Wrapper

```javascript
class WSClient {
	constructor(url) {
		this.url = url;
		this.socket = null;
		this.reconnectAttempts = 0;
		this.maxReconnectAttempts = 5;
		this.reconnectDelay = 1000;
		this.messageHandlers = [];
	}

	connect() {
		return new Promise((resolve, reject) => {
			this.socket = new WebSocket(this.url);

			this.socket.addEventListener('open', () => {
				console.log('✅ Conectado a', this.url);
				this.reconnectAttempts = 0;
				resolve();
			});

			this.socket.addEventListener('message', (event) => {
				this.handleMessage(event.data);
			});

			this.socket.addEventListener('error', (error) => {
				console.error('❌ Error:', error);
				reject(error);
			});

			this.socket.addEventListener('close', (event) => {
				console.log('🔌 Conexión cerrada');

				if (!event.wasClean) {
					this.attemptReconnect();
				}
			});
		});
	}

	send(data) {
		if (this.socket.readyState === WebSocket.OPEN) {
			const message =
				typeof data === 'string' ? data : JSON.stringify(data);

			this.socket.send(message);
			return true;
		} else {
			console.warn('⚠️ WebSocket no está abierto');
			return false;
		}
	}

	onMessage(handler) {
		this.messageHandlers.push(handler);
	}

	handleMessage(data) {
		let parsedData = data;

		try {
			parsedData = JSON.parse(data);
		} catch (e) {
			// No es JSON, usar como string
		}

		this.messageHandlers.forEach((handler) => handler(parsedData));
	}

	attemptReconnect() {
		if (this.reconnectAttempts < this.maxReconnectAttempts) {
			this.reconnectAttempts++;
			console.log(
				`🔄 Reintentando conexión (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`,
			);

			setTimeout(() => {
				this.connect().catch(() => {});
			}, this.reconnectDelay * this.reconnectAttempts);
		} else {
			console.error('❌ Máximo de reintentos alcanzado');
		}
	}

	close() {
		if (this.socket) {
			this.socket.close(1000, 'Cliente cerró la conexión');
		}
	}

	getState() {
		const states = {
			[WebSocket.CONNECTING]: 'CONNECTING',
			[WebSocket.OPEN]: 'OPEN',
			[WebSocket.CLOSING]: 'CLOSING',
			[WebSocket.CLOSED]: 'CLOSED',
		};
		return states[this.socket?.readyState] || 'UNKNOWN';
	}
}

// Uso
const client = new WSClient('ws://localhost:8080');

await client.connect();

client.onMessage((data) => {
	console.log('Mensaje recibido:', data);
});

client.send({ type: 'greeting', message: 'Hola!' });
```

---

### Ejemplo: Chat en Tiempo Real

#### Cliente (Frontend)

```javascript
class ChatClient {
	constructor(url, username) {
		this.url = url;
		this.username = username;
		this.ws = null;
		this.messageCallbacks = [];
		this.statusCallbacks = [];
	}

	connect() {
		return new Promise((resolve, reject) => {
			this.ws = new WebSocket(this.url);

			this.ws.addEventListener('open', () => {
				this.notifyStatus('connected');

				// Enviar mensaje de entrada
				this.send({
					type: 'join',
					username: this.username,
				});

				resolve();
			});

			this.ws.addEventListener('message', (event) => {
				const data = JSON.parse(event.data);
				this.handleMessage(data);
			});

			this.ws.addEventListener('close', () => {
				this.notifyStatus('disconnected');
			});

			this.ws.addEventListener('error', (error) => {
				this.notifyStatus('error');
				reject(error);
			});
		});
	}

	send(data) {
		if (this.ws.readyState === WebSocket.OPEN) {
			this.ws.send(JSON.stringify(data));
		}
	}

	sendMessage(message) {
		this.send({
			type: 'message',
			username: this.username,
			message: message,
			timestamp: Date.now(),
		});
	}

	handleMessage(data) {
		switch (data.type) {
			case 'message':
				this.notifyMessage(data);
				break;
			case 'user_joined':
				this.notifyMessage({
					type: 'system',
					message: `${data.username} se unió al chat`,
				});
				break;
			case 'user_left':
				this.notifyMessage({
					type: 'system',
					message: `${data.username} salió del chat`,
				});
				break;
			case 'user_list':
				this.notifyStatus('users', data.users);
				break;
		}
	}

	onMessage(callback) {
		this.messageCallbacks.push(callback);
	}

	onStatus(callback) {
		this.statusCallbacks.push(callback);
	}

	notifyMessage(data) {
		this.messageCallbacks.forEach((cb) => cb(data));
	}

	notifyStatus(status, data = null) {
		this.statusCallbacks.forEach((cb) => cb(status, data));
	}

	disconnect() {
		if (this.ws) {
			this.send({ type: 'leave' });
			this.ws.close();
		}
	}
}

// Uso del chat
const chat = new ChatClient('ws://localhost:8080', 'Juan');

await chat.connect();

// Escuchar mensajes
chat.onMessage((data) => {
	if (data.type === 'message') {
		console.log(`${data.username}: ${data.message}`);
	} else if (data.type === 'system') {
		console.log(`[Sistema] ${data.message}`);
	}
});

// Escuchar cambios de estado
chat.onStatus((status, data) => {
	if (status === 'connected') {
		console.log('✅ Conectado al chat');
	} else if (status === 'users') {
		console.log('👥 Usuarios online:', data);
	}
});

// Enviar mensaje
chat.sendMessage('Hola a todos!');
```

---

### Heartbeat Pattern (Mantener Conexión Viva)

```javascript
class WSClientWithHeartbeat {
	constructor(url) {
		this.url = url;
		this.socket = null;
		this.heartbeatInterval = null;
		this.heartbeatTimeout = null;
		this.missedHeartbeats = 0;
		this.maxMissedHeartbeats = 3;
	}

	connect() {
		return new Promise((resolve, reject) => {
			this.socket = new WebSocket(this.url);

			this.socket.addEventListener('open', () => {
				console.log('✅ Conectado');
				this.startHeartbeat();
				resolve();
			});

			this.socket.addEventListener('message', (event) => {
				const data = JSON.parse(event.data);

				if (data.type === 'pong') {
					// Respuesta al ping
					this.missedHeartbeats = 0;
					console.log('💓 Heartbeat recibido');
				} else {
					this.handleMessage(data);
				}
			});

			this.socket.addEventListener('close', () => {
				console.log('🔌 Conexión cerrada');
				this.stopHeartbeat();
			});

			this.socket.addEventListener('error', reject);
		});
	}

	startHeartbeat() {
		// Enviar ping cada 30 segundos
		this.heartbeatInterval = setInterval(() => {
			if (this.socket.readyState === WebSocket.OPEN) {
				this.missedHeartbeats++;

				if (this.missedHeartbeats >= this.maxMissedHeartbeats) {
					console.error('❌ Conexión perdida (sin heartbeat)');
					this.socket.close();
					return;
				}

				console.log('💓 Enviando ping...');
				this.socket.send(JSON.stringify({ type: 'ping' }));
			}
		}, 30000);
	}

	stopHeartbeat() {
		if (this.heartbeatInterval) {
			clearInterval(this.heartbeatInterval);
			this.heartbeatInterval = null;
		}
	}

	send(data) {
		if (this.socket.readyState === WebSocket.OPEN) {
			this.socket.send(JSON.stringify(data));
		}
	}

	handleMessage(data) {
		console.log('📨 Mensaje:', data);
	}

	close() {
		this.stopHeartbeat();
		if (this.socket) {
			this.socket.close();
		}
	}
}

// Uso
const client = new WSClientWithHeartbeat('ws://localhost:8080');
await client.connect();
```

---

### Ejemplo: Notificaciones en Tiempo Real

```javascript
class NotificationClient {
	constructor(url, userId) {
		this.url = url;
		this.userId = userId;
		this.socket = null;
		this.notificationHandlers = [];
	}

	async connect() {
		this.socket = new WebSocket(this.url);

		return new Promise((resolve, reject) => {
			this.socket.addEventListener('open', () => {
				// Autenticar
				this.socket.send(
					JSON.stringify({
						type: 'auth',
						userId: this.userId,
					}),
				);

				resolve();
			});

			this.socket.addEventListener('message', (event) => {
				const data = JSON.parse(event.data);

				if (data.type === 'notification') {
					this.handleNotification(data);
				}
			});

			this.socket.addEventListener('error', reject);
		});
	}

	handleNotification(notification) {
		console.log('🔔 Nueva notificación:', notification.message);

		// Llamar handlers
		this.notificationHandlers.forEach((handler) => {
			handler(notification);
		});

		// Mostrar notificación del navegador si está permitido
		if (
			'Notification' in window &&
			Notification.permission === 'granted'
		) {
			new Notification(notification.title, {
				body: notification.message,
				icon: notification.icon || '/icon.png',
			});
		}
	}

	onNotification(handler) {
		this.notificationHandlers.push(handler);
	}

	markAsRead(notificationId) {
		this.socket.send(
			JSON.stringify({
				type: 'mark_read',
				notificationId: notificationId,
			}),
		);
	}
}

// Uso
const notifications = new NotificationClient(
	'ws://localhost:8080',
	'user123',
);

await notifications.connect();

notifications.onNotification((notification) => {
	// Mostrar en UI
	console.log('📬 Notificación:', notification);

	// Marcar como leída después de 3 segundos
	setTimeout(() => {
		notifications.markAsRead(notification.id);
	}, 3000);
});
```

---

## Web Workers

**Web Workers** permiten ejecutar JavaScript en hilos separados (background threads), evitando bloquear el hilo principal de la UI.

### Conceptos Clave

- **Multithreading**: Ejecutar código en paralelo
- **No bloquea UI**: Operaciones pesadas sin congelar la interfaz
- **Comunicación**: `postMessage()` y `onmessage`
- **Sin acceso a DOM**: Workers no pueden manipular DOM
- **Transferable Objects**: Transferir datos sin copiar

### Tipos de Workers

1. **Dedicated Worker**: Un worker para un script específico
2. **Shared Worker**: Un worker compartido entre múltiples scripts/tabs
3. **Service Worker**: Para PWA, caching, offline (veremos en Parte 4)

---

### Crear Worker Básico

#### Ejemplo 1: Worker Simple

**main.js** (hilo principal)

```javascript
// Crear worker
const worker = new Worker('worker.js');

// Enviar mensaje al worker
worker.postMessage('Hola worker!');

// Escuchar mensajes del worker
worker.addEventListener('message', (event) => {
	console.log('Mensaje del worker:', event.data);
});

// Manejar errores
worker.addEventListener('error', (error) => {
	console.error('Error en worker:', error.message);
});

// Terminar worker cuando ya no se necesite
// worker.terminate();
```

**worker.js** (worker)

```javascript
// Escuchar mensajes del hilo principal
self.addEventListener('message', (event) => {
	console.log('Mensaje recibido en worker:', event.data);

	// Procesar datos
	const result = event.data.toUpperCase();

	// Enviar resultado de vuelta
	self.postMessage(result);
});
```

#### Ejemplo 2: Worker con Cálculo Pesado

**main.js**

```javascript
const worker = new Worker('heavy-calc-worker.js');

document
	.getElementById('calculateBtn')
	.addEventListener('click', () => {
		const n = parseInt(document.getElementById('number').value);

		console.log(`Calculando fibonacci(${n})...`);

		// Enviar tarea al worker
		worker.postMessage({ type: 'fibonacci', n: n });
	});

worker.addEventListener('message', (event) => {
	const { type, result, duration } = event.data;

	if (type === 'fibonacci') {
		console.log(`Resultado: ${result}`);
		console.log(`Duración: ${duration}ms`);
		document.getElementById('result').textContent = result;
	} else if (type === 'progress') {
		document.getElementById('progress').textContent = `${result}%`;
	}
});
```

**heavy-calc-worker.js**

```javascript
self.addEventListener('message', (event) => {
	const { type, n } = event.data;

	if (type === 'fibonacci') {
		const startTime = performance.now();

		// Función recursiva pesada
		function fibonacci(n) {
			if (n <= 1) return n;
			return fibonacci(n - 1) + fibonacci(n - 2);
		}

		const result = fibonacci(n);
		const duration = performance.now() - startTime;

		self.postMessage({
			type: 'fibonacci',
			result: result,
			duration: duration.toFixed(2),
		});
	}
});
```

---

### Transferable Objects

Transferir datos sin copiarlos (más eficiente para arrays grandes).

```javascript
// main.js
const worker = new Worker('array-worker.js');

// Crear array grande
const largeArray = new Uint8Array(10_000_000); // 10 MB
for (let i = 0; i < largeArray.length; i++) {
	largeArray[i] = i % 256;
}

console.log('Array creado:', largeArray.length, 'bytes');

// Transferir array (sin copiar)
worker.postMessage(
	{ array: largeArray.buffer },
	[largeArray.buffer], // Lista de transferables
);

console.log('Array transferido. Length ahora:', largeArray.length);
// 0 - el array fue transferido, no copiado

worker.addEventListener('message', (event) => {
	console.log('Resultado del worker:', event.data);
});
```

```javascript
// array-worker.js
self.addEventListener('message', (event) => {
	const buffer = event.data.array;
	const array = new Uint8Array(buffer);

	console.log('Array recibido en worker:', array.length, 'bytes');

	// Procesar array
	let sum = 0;
	for (let i = 0; i < array.length; i++) {
		sum += array[i];
	}

	// Enviar resultado de vuelta
	self.postMessage({
		sum: sum,
		avg: sum / array.length,
	});
});
```

---

### Ejemplo: Procesamiento de Imágenes

```javascript
// main.js
class ImageProcessor {
	constructor() {
		this.worker = new Worker('image-worker.js');
		this.setupWorker();
	}

	setupWorker() {
		this.worker.addEventListener('message', (event) => {
			const { type, imageData } = event.data;

			if (type === 'processed') {
				this.displayProcessedImage(imageData);
			}
		});
	}

	async processImage(file, filter) {
		// Leer imagen
		const bitmap = await createImageBitmap(file);

		// Crear canvas para obtener ImageData
		const canvas = document.createElement('canvas');
		canvas.width = bitmap.width;
		canvas.height = bitmap.height;

		const ctx = canvas.getContext('2d');
		ctx.drawImage(bitmap, 0, 0);

		const imageData = ctx.getImageData(
			0,
			0,
			canvas.width,
			canvas.height,
		);

		// Enviar al worker para procesar
		this.worker.postMessage(
			{
				type: 'process',
				imageData: imageData,
				filter: filter,
			},
			[imageData.data.buffer],
		); // Transferable
	}

	displayProcessedImage(imageData) {
		const canvas = document.getElementById('output');
		canvas.width = imageData.width;
		canvas.height = imageData.height;

		const ctx = canvas.getContext('2d');
		ctx.putImageData(imageData, 0, 0);
	}
}

// Uso
const processor = new ImageProcessor();

document
	.getElementById('imageInput')
	.addEventListener('change', (event) => {
		const file = event.target.files[0];
		const filter = document.getElementById('filterSelect').value;

		if (file) {
			processor.processImage(file, filter);
		}
	});
```

```javascript
// image-worker.js
self.addEventListener('message', (event) => {
	const { type, imageData, filter } = event.data;

	if (type === 'process') {
		const processed = applyFilter(imageData, filter);

		self.postMessage(
			{
				type: 'processed',
				imageData: processed,
			},
			[processed.data.buffer],
		);
	}
});

function applyFilter(imageData, filter) {
	const data = imageData.data;

	switch (filter) {
		case 'grayscale':
			for (let i = 0; i < data.length; i += 4) {
				const avg = (data[i] + data[i + 1] + data[i + 2]) / 3;
				data[i] = avg; // R
				data[i + 1] = avg; // G
				data[i + 2] = avg; // B
				// data[i + 3] es alpha, no se modifica
			}
			break;

		case 'invert':
			for (let i = 0; i < data.length; i += 4) {
				data[i] = 255 - data[i]; // R
				data[i + 1] = 255 - data[i + 1]; // G
				data[i + 2] = 255 - data[i + 2]; // B
			}
			break;

		case 'sepia':
			for (let i = 0; i < data.length; i += 4) {
				const r = data[i];
				const g = data[i + 1];
				const b = data[i + 2];

				data[i] = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189);
				data[i + 1] = Math.min(
					255,
					r * 0.349 + g * 0.686 + b * 0.168,
				);
				data[i + 2] = Math.min(
					255,
					r * 0.272 + g * 0.534 + b * 0.131,
				);
			}
			break;

		case 'brightness':
			const factor = 1.2; // 20% más brillante
			for (let i = 0; i < data.length; i += 4) {
				data[i] = Math.min(255, data[i] * factor);
				data[i + 1] = Math.min(255, data[i + 1] * factor);
				data[i + 2] = Math.min(255, data[i + 2] * factor);
			}
			break;
	}

	return imageData;
}
```

---

### Worker Pool (Múltiples Workers)

```javascript
class WorkerPool {
	constructor(workerScript, poolSize = 4) {
		this.workerScript = workerScript;
		this.poolSize = poolSize;
		this.workers = [];
		this.availableWorkers = [];
		this.taskQueue = [];

		this.initialize();
	}

	initialize() {
		for (let i = 0; i < this.poolSize; i++) {
			const worker = new Worker(this.workerScript);
			worker.id = i;

			worker.addEventListener('message', (event) => {
				this.handleWorkerMessage(worker, event);
			});

			this.workers.push(worker);
			this.availableWorkers.push(worker);
		}

		console.log(`✅ Worker pool creado con ${this.poolSize} workers`);
	}

	async executeTask(data) {
		return new Promise((resolve, reject) => {
			const task = { data, resolve, reject };

			if (this.availableWorkers.length > 0) {
				this.assignTask(task);
			} else {
				this.taskQueue.push(task);
				console.log(`⏳ Tarea en cola (${this.taskQueue.length})`);
			}
		});
	}

	assignTask(task) {
		const worker = this.availableWorkers.pop();
		worker.currentTask = task;

		console.log(`🔄 Worker ${worker.id} ejecutando tarea`);
		worker.postMessage(task.data);
	}

	handleWorkerMessage(worker, event) {
		const task = worker.currentTask;

		if (task) {
			task.resolve(event.data);
			console.log(`✅ Worker ${worker.id} completó tarea`);
		}

		// Liberar worker
		worker.currentTask = null;
		this.availableWorkers.push(worker);

		// Procesar siguiente tarea en cola
		if (this.taskQueue.length > 0) {
			const nextTask = this.taskQueue.shift();
			this.assignTask(nextTask);
		}
	}

	terminate() {
		this.workers.forEach((worker) => worker.terminate());
		this.workers = [];
		this.availableWorkers = [];
		this.taskQueue = [];
	}
}

// Uso
const pool = new WorkerPool('calculation-worker.js', 4);

// Ejecutar múltiples tareas
const tasks = [];
for (let i = 1; i <= 20; i++) {
	tasks.push(pool.executeTask({ type: 'factorial', n: i }));
}

const results = await Promise.all(tasks);
console.log('Todos los resultados:', results);

// Limpiar
pool.terminate();
```

---

### Shared Worker (Compartido entre Tabs)

```javascript
// shared-worker.js
const connections = [];

self.addEventListener('connect', (event) => {
	const port = event.ports[0];
	connections.push(port);

	console.log('Nueva conexión. Total:', connections.length);

	port.addEventListener('message', (event) => {
		console.log('Mensaje recibido:', event.data);

		// Broadcast a todas las conexiones
		connections.forEach((p) => {
			p.postMessage({
				type: 'broadcast',
				message: event.data,
				from: 'shared-worker',
			});
		});
	});

	port.start();

	// Enviar mensaje de bienvenida
	port.postMessage({
		type: 'connected',
		message: 'Conectado a Shared Worker',
	});
});
```

```javascript
// main.js (en múltiples tabs)
const sharedWorker = new SharedWorker('shared-worker.js');

sharedWorker.port.addEventListener('message', (event) => {
	console.log('Mensaje del shared worker:', event.data);
});

sharedWorker.port.start();

// Enviar mensaje
sharedWorker.port.postMessage('Hola desde tab ' + Date.now());
```

---

## Resumen de la Parte 3

### WebSockets

✅ **Conexión bidireccional**: Full-duplex en tiempo real  
✅ **Event handlers**: open, message, error, close  
✅ **Reconnection**: Lógica de reconexión automática  
✅ **Heartbeat**: Mantener conexión viva  
✅ **Chat**: Sistema de chat completo  
✅ **Notificaciones**: Notificaciones push en tiempo real

### Web Workers

✅ **Multithreading**: Ejecutar código sin bloquear UI  
✅ **postMessage**: Comunicación entre hilos  
✅ **Transferable Objects**: Transferir datos eficientemente  
✅ **Worker Pool**: Gestión de múltiples workers  
✅ **Image Processing**: Procesamiento de imágenes pesado  
✅ **Shared Workers**: Compartir worker entre tabs

### Casos de Uso Prácticos

**WebSockets**:

- 💬 Chat en tiempo real
- 🎮 Juegos multijugador
- 📊 Dashboards con datos live
- 🔔 Notificaciones push
- 📈 Trading platforms
- 🎥 Streaming de eventos

**Web Workers**:

- 🖼️ Procesamiento de imágenes/video
- 🧮 Cálculos matemáticos pesados
- 📊 Análisis de datos grandes
- 🗜️ Compresión/descompresión
- 🔐 Encriptación/hash
- 📝 Parsing de archivos grandes (CSV, JSON)

---

**📌 Continúa en la Parte 4: Service Workers + WebRTC**
