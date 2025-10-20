# JavaScript Moderno (ES2015+)

## Índice

1. [Optional Chaining (?.)](#optional-chaining)
2. [Nullish Coalescing (??)](#nullish-coalescing)
3. [Logical Assignment](#logical-assignment)
4. [BigInt](#bigint)
5. [Numeric Separators](#numeric-separators)
6. [Private Class Fields](#private-class-fields)
7. [Static Initialization Blocks](#static-initialization-blocks)
8. [Top-level Await](#top-level-await)
9. [Proxy](#proxy)
10. [Reflect API](#reflect-api)
11. [Symbols](#symbols)
12. [Generators](#generators)
13. [Iterators](#iterators)
14. [Async Generators](#async-generators)
15. [WeakRef y FinalizationRegistry](#weakref-y-finalizationregistry)

---

## Optional Chaining (?.)

### ¿Qué es?

El **optional chaining** (`?.`) permite acceder a propiedades anidadas de un objeto sin tener que validar explícitamente cada referencia en la cadena.

### Sintaxis

```javascript
obj?.prop; // Acceso a propiedad
obj?.[expr]; // Acceso dinámico
func?.(); // Llamada a función opcional
```

### Antes de Optional Chaining

```javascript
// ❌ Sin optional chaining - Código verbose
const street = user && user.address && user.address.street;

// ❌ Múltiples validaciones
let name;
if (user && user.profile && user.profile.name) {
	name = user.profile.name;
}

// ❌ Validación de funciones
const result = callback && callback();
```

### Con Optional Chaining

```javascript
// ✅ Mucho más limpio
const street = user?.address?.street;

// ✅ Acceso dinámico
const value = obj?.[dynamicKey];

// ✅ Llamadas opcionales
const result = callback?.();

// ✅ En arrays
const firstItem = arr?.[0];

// ✅ Combinado con métodos
const upperName = user?.profile?.name?.toUpperCase();
```

### Ejemplos Prácticos

```javascript
// API Response
const data = {
	user: {
		id: 1,
		profile: {
			name: 'Ana',
			settings: {
				theme: 'dark',
			},
		},
	},
};

// Acceso seguro a propiedades anidadas
console.log(data?.user?.profile?.name); // 'Ana'
console.log(data?.user?.profile?.age); // undefined
console.log(data?.admin?.permissions); // undefined

// En lugar de TypeError, retorna undefined
```

### Con Funciones

```javascript
const config = {
	onSuccess: (data) => console.log('Success:', data),
	// onError no está definido
};

// ✅ No lanza error si la función no existe
config.onSuccess?.({ message: 'OK' }); // Ejecuta
config.onError?.({ error: 'Failed' }); // No lanza error, simplemente no ejecuta

// Con métodos de objetos
const calculator = {
	add: (a, b) => a + b,
};

console.log(calculator.add?.(5, 3)); // 8
console.log(calculator.subtract?.(5, 3)); // undefined
```

### ⚠️ Importante

```javascript
// Optional chaining se detiene en el primer undefined/null
const value = obj?.prop1?.prop2?.prop3;
// Si obj es null/undefined → undefined
// Si prop1 es null/undefined → undefined
// etc.

// NO funciona con asignaciones
obj?.prop = 'value'; // ❌ SyntaxError

// Short-circuit: el resto no se evalúa
let count = 0;
const value = obj?.prop?.[count++];
// Si obj es null, count++ nunca se ejecuta
```

---

## Nullish Coalescing (??)

### ¿Qué es?

El operador **nullish coalescing** (`??`) retorna el operando derecho cuando el izquierdo es `null` o `undefined`, a diferencia del OR (`||`) que considera todos los valores falsy.

### Problema con OR (||)

```javascript
// ❌ Problema con valores falsy
const count = 0;
const value1 = count || 10; // 10 (pero queríamos 0)

const message = '';
const value2 = message || 'Default'; // 'Default' (pero '' es válido)

const isEnabled = false;
const value3 = isEnabled || true; // true (pero queríamos false)
```

### Solución con ??

```javascript
// ✅ Solo considera null/undefined
const count = 0;
const value1 = count ?? 10; // 0 ✓

const message = '';
const value2 = message ?? 'Default'; // '' ✓

const isEnabled = false;
const value3 = isEnabled ?? true; // false ✓

// Solo null/undefined activan el default
const value4 = null ?? 'default'; // 'default'
const value5 = undefined ?? 'default'; // 'default'
```

### Comparación ?? vs ||

```javascript
const values = {
	zero: 0,
	emptyString: '',
	falseBool: false,
	nullValue: null,
	undefinedValue: undefined,
};

// Con ||
console.log(values.zero || 'default'); // 'default' ❌
console.log(values.emptyString || 'default'); // 'default' ❌
console.log(values.falseBool || 'default'); // 'default' ❌
console.log(values.nullValue || 'default'); // 'default' ✓
console.log(values.undefinedValue || 'default'); // 'default' ✓

// Con ??
console.log(values.zero ?? 'default'); // 0 ✓
console.log(values.emptyString ?? 'default'); // '' ✓
console.log(values.falseBool ?? 'default'); // false ✓
console.log(values.nullValue ?? 'default'); // 'default' ✓
console.log(values.undefinedValue ?? 'default'); // 'default' ✓
```

### Casos de Uso

```javascript
// Configuración con valores por defecto
function createUser(options = {}) {
	return {
		name: options.name ?? 'Anonymous',
		age: options.age ?? 18,
		isActive: options.isActive ?? true,
		score: options.score ?? 0, // 0 es válido
	};
}

console.log(createUser({ score: 0 }));
// { name: 'Anonymous', age: 18, isActive: true, score: 0 }

console.log(createUser({ score: null }));
// { name: 'Anonymous', age: 18, isActive: true, score: 0 }
```

### Combinado con Optional Chaining

```javascript
// 🔥 Patrón poderoso: ?. + ??
const theme = user?.preferences?.theme ?? 'light';
const timeout = config?.network?.timeout ?? 5000;
const callback = options?.onComplete ?? (() => {});

// Acceso a API response
const userName = apiResponse?.data?.user?.name ?? 'Guest';
```

### ⚠️ Importante

```javascript
// No se puede combinar directamente con && o ||
const value1 = a ?? b || c; // ❌ SyntaxError
const value2 = a ?? (b || c); // ✓ Usar paréntesis

// Encadenamiento
const value = a ?? b ?? c ?? 'default';
// Retorna el primer valor que no sea null/undefined
```

---

## Logical Assignment

### Tipos

JavaScript tiene tres operadores de asignación lógica:

1. `&&=` - AND assignment
2. `||=` - OR assignment
3. `??=` - Nullish coalescing assignment

### AND Assignment (&&=)

Asigna solo si el valor actual es truthy.

```javascript
// Antes
if (obj.prop) {
	obj.prop = obj.prop.trim();
}

// Con &&=
obj.prop &&= obj.prop.trim();

// Equivalente a:
obj.prop = obj.prop && obj.prop.trim();
```

**Ejemplos:**

```javascript
let message = 'Hello World';
message &&= message.toUpperCase(); // 'HELLO WORLD'

let emptyMessage = '';
emptyMessage &&= emptyMessage.toUpperCase(); // '' (no se asigna)

// Uso práctico: sanitización condicional
let input = '  user@email.com  ';
input &&= input.trim().toLowerCase();
console.log(input); // 'user@email.com'
```

### OR Assignment (||=)

Asigna solo si el valor actual es falsy.

```javascript
// Antes
if (!obj.prop) {
	obj.prop = 'default';
}

// Con ||=
obj.prop ||= 'default';

// Equivalente a:
obj.prop = obj.prop || 'default';
```

**Ejemplos:**

```javascript
let count;
count ||= 0; // 0

let name = 'Ana';
name ||= 'Guest'; // 'Ana' (no se asigna)

// Uso práctico: valores por defecto
const options = {
	timeout: null,
};

options.timeout ||= 5000;
options.retries ||= 3;
options.cache ||= true;

console.log(options);
// { timeout: 5000, retries: 3, cache: true }
```

### Nullish Assignment (??=)

Asigna solo si el valor actual es `null` o `undefined`.

```javascript
// Con ??=
obj.prop ??= 'default';

// Equivalente a:
obj.prop = obj.prop ?? 'default';
```

**Ejemplos:**

```javascript
let count = 0;
count ??= 10; // 0 (no se asigna, 0 no es null/undefined)

let value = null;
value ??= 'default'; // 'default'

let bool = false;
bool ??= true; // false (no se asigna)

// Uso práctico: configuración
const config = {
	port: 3000,
	host: null,
	debug: false,
};

config.port ??= 8080; // 3000 (no cambia)
config.host ??= 'localhost'; // 'localhost'
config.debug ??= true; // false (no cambia, false es válido)

console.log(config);
// { port: 3000, host: 'localhost', debug: false }
```

### Comparación

```javascript
const obj = {
	a: 0,
	b: '',
	c: false,
	d: null,
	e: undefined,
};

// OR assignment (||=)
obj.a ||= 10; // 10 (0 es falsy)
obj.b ||= 'default'; // 'default' ('' es falsy)
obj.c ||= true; // true (false es falsy)

// Nullish assignment (??=)
obj.a ??= 10; // 0 (0 no es null/undefined)
obj.b ??= 'default'; // '' ('' no es null/undefined)
obj.c ??= true; // false (false no es null/undefined)
obj.d ??= 'value'; // 'value' (null es nullish)
obj.e ??= 'value'; // 'value' (undefined es nullish)
```

### Casos de Uso Reales

```javascript
// 1. Caché lazy
class DataService {
	#cache;

	getData() {
		// Solo hace fetch si no hay cache
		this.#cache ??= this.fetchData();
		return this.#cache;
	}
}

// 2. Configuración por defecto
function processOptions(options = {}) {
	options.retries ??= 3;
	options.timeout ??= 5000;
	options.cache ??= true;

	return options;
}

// 3. Sanitización condicional
function sanitizeInput(input) {
	input &&= input.trim();
	input &&= input.toLowerCase();
	return input;
}

// 4. Valores acumulados
let total = 0;
items.forEach((item) => {
	total &&= total + item.price;
	// Solo suma si total no es 0
});
```

---

## BigInt

### ¿Qué es?

`BigInt` es un tipo de dato numérico que puede representar enteros con precisión arbitraria, más allá del límite de `Number.MAX_SAFE_INTEGER`.

### Problema con Number

```javascript
// ❌ Problema: pérdida de precisión
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
console.log(Number.MAX_SAFE_INTEGER + 1); // 9007199254740992 ✓
console.log(Number.MAX_SAFE_INTEGER + 2); // 9007199254740992 ❌ (mismo resultado!)
console.log(Number.MAX_SAFE_INTEGER + 3); // 9007199254740994 ❌

// Operaciones grandes pierden precisión
const bigNumber = 9007199254740992;
console.log(bigNumber === bigNumber + 1); // true ❌
```

### Creación de BigInt

```javascript
// Método 1: Sufijo 'n'
const big1 = 1234567890123456789012345678901234567890n;

// Método 2: Función BigInt()
const big2 = BigInt('1234567890123456789012345678901234567890');
const big3 = BigInt(123); // 123n

// ❌ NO funciona con decimales
const bad = BigInt(3.14); // RangeError
```

### Operaciones

```javascript
// Operaciones aritméticas
const a = 10n;
const b = 20n;

console.log(a + b); // 30n
console.log(a * b); // 200n
console.log(b - a); // 10n
console.log(b / a); // 2n (división entera)
console.log(b % a); // 0n

// Potencias
console.log(2n ** 100n); // 1267650600228229401496703205376n

// Comparaciones
console.log(5n > 3n); // true
console.log(10n === 10n); // true
console.log(10n == 10); // true
console.log(10n === 10); // false (diferentes tipos)
```

### ⚠️ Limitaciones

```javascript
// ❌ NO se puede mezclar BigInt con Number
const mixed = 10n + 5; // TypeError

// ✅ Convertir primero
const result1 = 10n + BigInt(5); // 15n
const result2 = Number(10n) + 5; // 15

// ❌ NO funciona con Math
Math.sqrt(4n); // TypeError
Math.max(1n, 2n); // TypeError

// ❌ NO se puede usar en JSON.stringify directamente
const obj = { value: 123n };
JSON.stringify(obj); // TypeError

// ✅ Solución: reemplazar
JSON.stringify(obj, (key, value) =>
	typeof value === 'bigint' ? value.toString() : value,
);
// '{"value":"123"}'

// ❌ División retorna parte entera
console.log(10n / 3n); // 3n (no 3.333...)

// ❌ Operadores unitarios + -
+10n; // TypeError
-10n; // ✓ Funciona
```

### Casos de Uso

```javascript
// 1. IDs de bases de datos (Twitter Snowflake IDs)
const tweetId = 1234567890123456789n;

// 2. Criptografía
const prime = 2n ** 521n - 1n;

// 3. Cálculos financieros exactos
const centavos = 123456789012345678n; // centavos
const euros = centavos / 100n; // conversión sin pérdida

// 4. Timestamps precisos
const nanoseconds = BigInt(Date.now()) * 1000000n;

// 5. Contadores grandes
let visitas = 9007199254740992n;
visitas++;
console.log(visitas); // 9007199254740993n (exacto)
```

### Métodos Útiles

```javascript
const big = 123456789n;

// toString con base
console.log(big.toString()); // '123456789'
console.log(big.toString(16)); // '75bcd15' (hexadecimal)
console.log(big.toString(2)); // '111010110111100110100010101' (binario)

// valueOf
console.log(big.valueOf()); // 123456789n

// Conversión a Number (con precaución)
console.log(Number(big)); // 123456789

// BigInt.asIntN y BigInt.asUintN (operaciones de bits)
console.log(BigInt.asIntN(8, 128n)); // -128n (8-bit signed)
console.log(BigInt.asUintN(8, 128n)); // 128n (8-bit unsigned)
```

---

## Numeric Separators

### ¿Qué es?

Los **separadores numéricos** (`_`) permiten hacer números grandes más legibles sin afectar su valor.

### Sintaxis

```javascript
// Antes - difícil de leer
const billion = 1000000000;
const bytes = 1073741824;
const price = 123456.789;

// Con separadores - mucho más claro
const billion = 1_000_000_000;
const bytes = 1_073_741_824;
const price = 123_456.789;

// En binario
const binary = 0b1010_0001_1000_0101;

// En hexadecimal
const hex = 0x0a_1b_2c_3d;

// En octal
const octal = 0o12_34_56;

// Con BigInt
const bigNumber = 1_234_567_890_123_456_789n;

// En notación científica
const scientific = 1_000e-3;
```

### Reglas

```javascript
// ✅ Permitido
const n1 = 1_000_000;
const n2 = 1_2_3_4;
const n3 = 0.000_001;
const n4 = 1e10_000;

// ❌ NO permitido
const bad1 = _1000; // Error
const bad2 = 1000_; // Error
const bad3 = 0_x1234; // Error
const bad4 = 0x_1234; // Error
const bad5 = 3._14; // Error
const bad6 = 3_.14; // Error
```

### Casos de Uso

```javascript
// 1. Dinero
const salary = 50_000; // $50,000
const budget = 1_250_000.5; // $1,250,000.50

// 2. Tamaños de archivo
const KB = 1_024;
const MB = 1_024 * KB;
const GB = 1_024 * MB;

// 3. Constantes científicas
const SPEED_OF_LIGHT = 299_792_458; // m/s
const AVOGADRO = 6.022_140_76e23;

// 4. Direcciones de memoria
const address = 0xdead_beef;

// 5. Máscaras de bits
const READ = 0b0000_0100;
const WRITE = 0b0000_0010;
const EXECUTE = 0b0000_0001;

// 6. Números de tarjeta de crédito (formato visual)
const card = 1234_5678_9012_3456;

// 7. Números telefónicos
const phone = 555_123_4567;
```

### En Strings y Parsing

```javascript
// ⚠️ Los separadores NO funcionan en strings
const str = '1_000_000';
Number(str); // NaN ❌

// Solución: remover separadores
const cleanStr = str.replace(/_/g, '');
Number(cleanStr); // 1000000 ✓

// parseInt tampoco funciona
parseInt('1_000'); // 1 (se detiene en el _)
```

---

## Private Class Fields

### ¿Qué son?

Los **campos privados** (`#`) son propiedades de clase que solo son accesibles dentro de la clase misma, proporcionando verdadera encapsulación.

### Sintaxis

```javascript
class BankAccount {
	// Campos privados
	#balance = 0;
	#pin;

	constructor(initialBalance, pin) {
		this.#balance = initialBalance;
		this.#pin = pin;
	}

	// Métodos pueden acceder a campos privados
	deposit(amount) {
		if (amount > 0) {
			this.#balance += amount;
		}
	}

	getBalance(pin) {
		if (this.#verifyPin(pin)) {
			return this.#balance;
		}
		throw new Error('Invalid PIN');
	}

	// Método privado
	#verifyPin(pin) {
		return this.#pin === pin;
	}
}

const account = new BankAccount(1000, '1234');
account.deposit(500);
console.log(account.getBalance('1234')); // 1500

// ❌ No se puede acceder desde fuera
console.log(account.#balance); // SyntaxError
console.log(account.#verifyPin('1234')); // SyntaxError
```

### Private vs Public

```javascript
class User {
	// Público
	name = 'Ana';
	email = 'ana@example.com';

	// Privado
	#password = 'secret123';
	#id = Math.random();

	getInfo() {
		return {
			name: this.name,
			email: this.email,
			id: this.#id, // Accesible dentro de la clase
		};
	}

	verifyPassword(password) {
		return this.#password === password;
	}
}

const user = new User();

// ✅ Acceso a campos públicos
console.log(user.name); // 'Ana'
user.email = 'new@example.com';

// ❌ No hay acceso a campos privados
console.log(user.#password); // SyntaxError
user.#id = 123; // SyntaxError

// ✅ Solo a través de métodos públicos
console.log(user.verifyPassword('secret123')); // true
```

### Métodos Privados

```javascript
class Calculator {
	#history = [];

	calculate(operation, a, b) {
		const result = this.#performOperation(operation, a, b);
		this.#addToHistory(operation, a, b, result);
		return result;
	}

	// Método privado
	#performOperation(op, a, b) {
		switch (op) {
			case 'add':
				return a + b;
			case 'subtract':
				return a - b;
			case 'multiply':
				return a * b;
			case 'divide':
				return b !== 0 ? a / b : NaN;
			default:
				throw new Error('Unknown operation');
		}
	}

	// Método privado
	#addToHistory(operation, a, b, result) {
		this.#history.push({
			operation,
			a,
			b,
			result,
			timestamp: Date.now(),
		});
	}

	getHistory() {
		return [...this.#history]; // Copia defensiva
	}
}

const calc = new Calculator();
console.log(calc.calculate('add', 5, 3)); // 8

// ❌ Métodos privados no accesibles
calc.#performOperation('add', 1, 2); // SyntaxError
```

### Getters y Setters Privados

```javascript
class Temperature {
	#celsius = 0;

	get temperature() {
		return this.#celsius;
	}

	set temperature(value) {
		this.#celsius = this.#validateTemp(value);
	}

	// Getter privado
	get #fahrenheit() {
		return (this.#celsius * 9) / 5 + 32;
	}

	// Setter privado
	set #fahrenheit(value) {
		this.#celsius = ((value - 32) * 5) / 9;
	}

	// Método privado de validación
	#validateTemp(value) {
		if (typeof value !== 'number') {
			throw new TypeError('Temperature must be a number');
		}
		if (value < -273.15) {
			throw new RangeError('Below absolute zero');
		}
		return value;
	}

	setFahrenheit(value) {
		this.#fahrenheit = value; // Usa setter privado
	}

	getFahrenheit() {
		return this.#fahrenheit; // Usa getter privado
	}
}

const temp = new Temperature();
temp.temperature = 25;
console.log(temp.getFahrenheit()); // 77
```

### Static Private Fields

```javascript
class Database {
	// Campo privado estático
	static #instance;
	static #connectionCount = 0;

	constructor() {
		if (Database.#instance) {
			throw new Error('Database is singleton');
		}
		Database.#instance = this;
		Database.#connectionCount++;
	}

	static getInstance() {
		if (!Database.#instance) {
			Database.#instance = new Database();
		}
		return Database.#instance;
	}

	static getConnectionCount() {
		return Database.#connectionCount;
	}

	// Método privado estático
	static #validateConnection() {
		// lógica de validación
	}
}

const db1 = Database.getInstance();
const db2 = Database.getInstance();
console.log(db1 === db2); // true (mismo singleton)
console.log(Database.getConnectionCount()); // 1
```

### Herencia y Campos Privados

```javascript
class Animal {
	#age = 0;

	constructor(age) {
		this.#age = age;
	}

	getAge() {
		return this.#age;
	}
}

class Dog extends Animal {
	#breed;

	constructor(age, breed) {
		super(age);
		this.#breed = breed;
	}

	// ⚠️ NO puede acceder a #age del padre
	getInfo() {
		return {
			age: this.getAge(), // ✓ Usa método público
			// age: this.#age,  // ❌ SyntaxError
			breed: this.#breed, // ✓ Accede a su propio #breed
		};
	}
}

const dog = new Dog(3, 'Labrador');
console.log(dog.getInfo());
// { age: 3, breed: 'Labrador' }
```

### ⚠️ Diferencias con \_ Convención

```javascript
// ❌ Antiguo: convención con _
class OldWay {
	constructor() {
		this._private = 'not really private';
	}
}

const old = new OldWay();
console.log(old._private); // ✓ Accesible (solo convención)

// ✅ Nuevo: verdaderamente privado con #
class NewWay {
	#private = 'truly private';
}

const modern = new NewWay();
console.log(modern.#private); // ❌ SyntaxError
```

### Caso de Uso Real

```javascript
class ShoppingCart {
	#items = [];
	#discount = 0;
	#taxRate = 0.21;

	addItem(product, quantity) {
		this.#validateProduct(product);
		this.#items.push({ ...product, quantity });
	}

	#validateProduct(product) {
		if (!product.id || !product.price || !product.name) {
			throw new Error('Invalid product');
		}
	}

	#calculateSubtotal() {
		return this.#items.reduce(
			(sum, item) => sum + item.price * item.quantity,
			0,
		);
	}

	#calculateTax(subtotal) {
		return subtotal * this.#taxRate;
	}

	#applyDiscount(total) {
		return total * (1 - this.#discount);
	}

	getTotal() {
		const subtotal = this.#calculateSubtotal();
		const tax = this.#calculateTax(subtotal);
		const total = subtotal + tax;
		return this.#applyDiscount(total);
	}

	applyDiscountCode(code) {
		// Validación compleja...
		this.#discount = 0.1; // 10%
	}

	getItems() {
		return this.#items.map((item) => ({ ...item })); // Copia defensiva
	}
}

const cart = new ShoppingCart();
cart.addItem({ id: 1, name: 'Laptop', price: 1000 }, 1);
console.log(cart.getTotal()); // 1210 (con IVA)

// ❌ No se puede manipular directamente
cart.#items = []; // SyntaxError
cart.#discount = 0.5; // SyntaxError
```

---

## Static Initialization Blocks

### ¿Qué son?

Los **bloques de inicialización estáticos** permiten ejecutar código complejo durante la inicialización de una clase, similar a los constructores estáticos en otros lenguajes.

### Sintaxis

```javascript
class Configuration {
	static apiKey;
	static environment;
	static initialized = false;

	// Bloque de inicialización estático
	static {
		console.log('Initializing Configuration...');

		// Código complejo de inicialización
		const env = process.env.NODE_ENV || 'development';
		this.environment = env;

		if (env === 'production') {
			this.apiKey = this.#fetchApiKey();
		} else {
			this.apiKey = 'dev-key-123';
		}

		this.initialized = true;
		console.log('Configuration initialized');
	}

	static #fetchApiKey() {
		// Lógica compleja para obtener API key
		return 'prod-key-xyz';
	}
}

// El bloque se ejecuta automáticamente al cargar la clase
console.log(Configuration.environment); // 'development'
console.log(Configuration.initialized); // true
```

### Múltiples Bloques

```javascript
class Database {
	static connections = [];
	static config = {};

	// Primer bloque: configuración
	static {
		console.log('Step 1: Loading config');
		this.config = {
			host: 'localhost',
			port: 5432,
			database: 'mydb',
		};
	}

	// Segundo bloque: inicialización de conexiones
	static {
		console.log('Step 2: Creating connection pool');
		for (let i = 0; i < 5; i++) {
			this.connections.push({
				id: i,
				host: this.config.host,
				connected: false,
			});
		}
	}

	// Tercer bloque: validación
	static {
		console.log('Step 3: Validating');
		if (this.connections.length === 0) {
			throw new Error('No connections created');
		}
	}
}

// Los bloques se ejecutan en orden
// Output:
// Step 1: Loading config
// Step 2: Creating connection pool
// Step 3: Validating
```

### Acceso a Miembros Privados

```javascript
class Counter {
	static #count = 0;
	static #instances = [];

	// El bloque puede acceder a miembros privados estáticos
	static {
		console.log('Initial count:', this.#count);
		this.#count = 100;
	}

	constructor(name) {
		this.name = name;
		Counter.#count++;
		Counter.#instances.push(this);
	}

	static getCount() {
		return this.#count;
	}

	static getInstances() {
		return [...this.#instances];
	}
}

console.log(Counter.getCount()); // 100 (inicializado en el bloque)
new Counter('A');
new Counter('B');
console.log(Counter.getCount()); // 102
```

### Manejo de Errores

```javascript
class Service {
	static #config;
	static isReady = false;

	static {
		try {
			console.log('Loading configuration...');

			// Simular carga de configuración
			const configData = this.#loadConfig();

			// Validar configuración
			if (!configData.apiKey) {
				throw new Error('API key is required');
			}

			this.#config = configData;
			this.isReady = true;

			console.log('Service initialized successfully');
		} catch (error) {
			console.error('Failed to initialize:', error.message);
			this.isReady = false;
		}
	}

	static #loadConfig() {
		// Simulación de carga de config
		return {
			apiKey: 'abc123',
			endpoint: 'https://api.example.com',
		};
	}

	static getConfig() {
		if (!this.isReady) {
			throw new Error('Service not initialized');
		}
		return { ...this.#config };
	}
}
```

### Inicialización de Datos Complejos

```javascript
class Locale {
	static #translations = new Map();
	static #currentLocale = 'en';

	static {
		// Cargar traducciones
		const translations = {
			en: {
				greeting: 'Hello',
				farewell: 'Goodbye',
			},
			es: {
				greeting: 'Hola',
				farewell: 'Adiós',
			},
			fr: {
				greeting: 'Bonjour',
				farewell: 'Au revoir',
			},
		};

		// Poblar Map
		for (const [lang, texts] of Object.entries(translations)) {
			this.#translations.set(lang, texts);
		}

		// Detectar idioma del navegador
		if (typeof navigator !== 'undefined') {
			const browserLang = navigator.language.split('-')[0];
			if (this.#translations.has(browserLang)) {
				this.#currentLocale = browserLang;
			}
		}

		console.log(`Locale initialized: ${this.#currentLocale}`);
	}

	static t(key) {
		return this.#translations.get(this.#currentLocale)?.[key] || key;
	}

	static setLocale(locale) {
		if (this.#translations.has(locale)) {
			this.#currentLocale = locale;
		}
	}
}

console.log(Locale.t('greeting')); // "Hello" o "Hola" según navegador
```

### Con Herencia

```javascript
class Base {
	static baseValue;

	static {
		console.log('Base static block');
		this.baseValue = 'from base';
	}
}

class Derived extends Base {
	static derivedValue;

	static {
		console.log('Derived static block');
		this.derivedValue = 'from derived';

		// Puede acceder a miembros del padre
		console.log('Parent value:', this.baseValue);
	}
}

// Output:
// Base static block
// Derived static block
// Parent value: from base
```

### Caso de Uso: Registry Pattern

```javascript
class ComponentRegistry {
	static #components = new Map();
	static #initialized = false;

	static {
		console.log('Initializing Component Registry...');

		// Auto-registrar componentes built-in
		const builtInComponents = [
			{ name: 'Button', component: ButtonComponent },
			{ name: 'Input', component: InputComponent },
			{ name: 'Modal', component: ModalComponent },
		];

		for (const { name, component } of builtInComponents) {
			this.#components.set(name, component);
		}

		this.#initialized = true;
		console.log(`Registered ${this.#components.size} components`);
	}

	static register(name, component) {
		if (!this.#initialized) {
			throw new Error('Registry not initialized');
		}
		this.#components.set(name, component);
	}

	static get(name) {
		return this.#components.get(name);
	}
}

// Componentes simulados
class ButtonComponent {}
class InputComponent {}
class ModalComponent {}

// Registry ya está inicializado al cargar la clase
console.log(ComponentRegistry.get('Button')); // ButtonComponent
```

---

## Top-level Await

### ¿Qué es?

**Top-level await** permite usar `await` fuera de funciones async, directamente en el nivel superior de módulos ES.

### Antes de Top-level Await

```javascript
// ❌ Tenías que usar IIFE
(async () => {
	const data = await fetchData();
	console.log(data);
})();

// O promesas con .then()
fetchData().then((data) => {
	console.log(data);
});
```

### Con Top-level Await

```javascript
// ✅ Directamente en el módulo
const data = await fetchData();
console.log(data);

// ✅ Múltiples awaits
const users = await fetch('/api/users').then((r) => r.json());
const posts = await fetch('/api/posts').then((r) => r.json());

console.log(users, posts);
```

### Carga de Configuración

```javascript
// config.js
const response = await fetch('/api/config');
const config = await response.json();

export const API_KEY = config.apiKey;
export const API_URL = config.apiUrl;
export default config;

// app.js
import config, { API_KEY } from './config.js';
// El módulo espera a que config.js termine de cargar

console.log('API Key:', API_KEY);
```

### Inicialización de Base de Datos

```javascript
// db.js
import Database from './database-lib.js';

const db = new Database();
await db.connect();
await db.migrate();

export default db;

// main.js
import db from './db.js';
// db ya está conectado y migrado

const users = await db.query('SELECT * FROM users');
console.log(users);
```

### Carga Condicional

```javascript
// feature-flags.js
const response = await fetch('/api/feature-flags');
const flags = await response.json();

let analytics;
if (flags.analyticsEnabled) {
	// Dynamic import condicional con await
	const module = await import('./analytics.js');
	analytics = module.default;
	await analytics.initialize();
}

export { flags, analytics };
```

### Manejo de Errores

```javascript
// service.js
let apiClient;

try {
	const config = await fetch('/api/config').then((r) => r.json());

	apiClient = new APIClient(config);
	await apiClient.authenticate();

	console.log('Service initialized successfully');
} catch (error) {
	console.error('Failed to initialize service:', error);
	// Usar configuración por defecto
	apiClient = new APIClient({ offline: true });
}

export default apiClient;
```

### Promise.all con Top-level Await

```javascript
// resources.js
const [users, posts, comments] = await Promise.all([
	fetch('/api/users').then((r) => r.json()),
	fetch('/api/posts').then((r) => r.json()),
	fetch('/api/comments').then((r) => r.json()),
]);

export { users, posts, comments };

// main.js
import { users, posts, comments } from './resources.js';
// Todos los recursos están cargados en paralelo

console.log(`Loaded ${users.length} users`);
console.log(`Loaded ${posts.length} posts`);
console.log(`Loaded ${comments.length} comments`);
```

### Dependencias Asíncronas

```javascript
// translations.js
const locale = navigator.language.split('-')[0];
const translations = await import(`./locales/${locale}.js`);

export default translations.default;

// app.js
import t from './translations.js';
// Las traducciones ya están cargadas

document.title = t('app.title');
```

### ⚠️ Consideraciones

```javascript
// ❌ Solo funciona en módulos ES
// package.json debe tener "type": "module"
// o el archivo debe tener extensión .mjs

// ❌ NO funciona en scripts regulares
<script>await fetch('/api/data'); // SyntaxError</script>;

// ✅ Funciona en módulos
<script type='module'>await fetch('/api/data'); // ✓</script>;

// ⚠️ Los módulos que usan top-level await bloquean a sus importadores
// module-a.js
console.log('A: before await');
await delay(2000);
console.log('A: after await');
export const a = 'A';

// module-b.js
console.log('B: importing A');
import { a } from './module-a.js'; // Espera 2 segundos
console.log('B: imported A');
```

### Patrón de Inicialización

```javascript
// app.js
console.log('Starting application...');

// 1. Cargar configuración
const config = await fetch('/api/config').then((r) => r.json());

// 2. Inicializar servicios en paralelo
const [auth, db, cache] = await Promise.all([
	initAuth(config.auth),
	initDatabase(config.db),
	initCache(config.cache),
]);

// 3. Verificar estado
if (!auth.isReady || !db.isConnected) {
	throw new Error('Failed to initialize services');
}

// 4. Exportar servicios listos
export { auth, db, cache, config };

console.log('Application ready!');

// main.js
import { auth, db, config } from './app.js';
// Todo está inicializado y listo para usar

async function start() {
	const user = await auth.getCurrentUser();
	console.log('Welcome', user.name);
}

start();
```

### Fallback y Retry

```javascript
// api.js
let baseURL;
const RETRY_ATTEMPTS = 3;

for (let attempt = 1; attempt <= RETRY_ATTEMPTS; attempt++) {
	try {
		const response = await fetch('/api/config');
		const config = await response.json();
		baseURL = config.apiURL;
		break;
	} catch (error) {
		console.warn(`Attempt ${attempt} failed:`, error.message);
		if (attempt === RETRY_ATTEMPTS) {
			console.error('Using fallback configuration');
			baseURL = 'https://api-fallback.example.com';
		} else {
			// Esperar antes de reintentar
			await new Promise((resolve) =>
				setTimeout(resolve, 1000 * attempt),
			);
		}
	}
}

export { baseURL };
```

---

## Proxy

### ¿Qué es?

Un **Proxy** es un objeto que envuelve otro objeto (target) y permite interceptar y redefinir operaciones fundamentales como lectura, escritura, eliminación de propiedades, etc.

### Sintaxis Básica

```javascript
const proxy = new Proxy(target, handler);
```

- **target**: Objeto original a envolver
- **handler**: Objeto con "traps" (interceptores)

### Traps Principales

#### 1. get - Interceptar lectura de propiedades

```javascript
const user = {
	name: 'Alice',
	age: 30,
};

const proxy = new Proxy(user, {
	get(target, property) {
		console.log(`Getting ${property}`);
		return target[property];
	},
});

console.log(proxy.name); // Logs: "Getting name", luego "Alice"
console.log(proxy.age); // Logs: "Getting age", luego 30
```

#### 2. set - Interceptar escritura de propiedades

```javascript
const user = {
	name: 'Alice',
	age: 30,
};

const proxy = new Proxy(user, {
	set(target, property, value) {
		console.log(`Setting ${property} to ${value}`);

		// Validación
		if (property === 'age' && typeof value !== 'number') {
			throw new TypeError('Age must be a number');
		}

		if (property === 'age' && value < 0) {
			throw new RangeError('Age cannot be negative');
		}

		target[property] = value;
		return true; // Indica éxito
	},
});

proxy.age = 31; // ✅ OK
proxy.age = -5; // ❌ Error: Age cannot be negative
proxy.age = '30'; // ❌ Error: Age must be a number
```

#### 3. has - Interceptar el operador `in`

```javascript
const secrets = {
	_password: '123456',
	username: 'alice',
};

const proxy = new Proxy(secrets, {
	has(target, property) {
		// Ocultar propiedades privadas
		if (property.startsWith('_')) {
			return false;
		}
		return property in target;
	},
});

console.log('username' in proxy); // true
console.log('_password' in proxy); // false (ocultado)
console.log('_password' in secrets); // true (en el objeto real sí existe)
```

#### 4. deleteProperty - Interceptar `delete`

```javascript
const user = {
	name: 'Alice',
	age: 30,
	id: 123,
};

const proxy = new Proxy(user, {
	deleteProperty(target, property) {
		// Proteger ciertas propiedades
		if (property === 'id') {
			throw new Error('Cannot delete id property');
		}

		delete target[property];
		return true;
	},
});

delete proxy.name; // ✅ OK
delete proxy.id; // ❌ Error: Cannot delete id property
```

#### 5. ownKeys - Interceptar `Object.keys()`, `for...in`, etc.

```javascript
const user = {
	name: 'Alice',
	age: 30,
	_password: 'secret',
	_token: 'xyz',
};

const proxy = new Proxy(user, {
	ownKeys(target) {
		// Filtrar propiedades privadas
		return Object.keys(target).filter((key) => !key.startsWith('_'));
	},
});

console.log(Object.keys(proxy)); // ["name", "age"]
console.log(Object.keys(user)); // ["name", "age", "_password", "_token"]
```

#### 6. apply - Interceptar llamadas a funciones

```javascript
function sum(a, b) {
	return a + b;
}

const proxy = new Proxy(sum, {
	apply(target, thisArg, argumentsList) {
		console.log(`Called with args: ${argumentsList}`);
		return target.apply(thisArg, argumentsList);
	},
});

console.log(proxy(5, 3)); // Logs: "Called with args: 5,3", luego 8
```

#### 7. construct - Interceptar `new` operator

```javascript
class User {
	constructor(name) {
		this.name = name;
	}
}

const ProxyUser = new Proxy(User, {
	construct(target, args) {
		console.log(`Creating user with args: ${args}`);
		return new target(...args);
	},
});

const user = new ProxyUser('Alice'); // Logs: "Creating user with args: Alice"
console.log(user.name); // "Alice"
```

### Todos los Traps Disponibles

```javascript
const handler = {
	// Propiedades
	get(target, property, receiver) {},
	set(target, property, value, receiver) {},
	has(target, property) {},
	deleteProperty(target, property) {},
	ownKeys(target) {},
	getOwnPropertyDescriptor(target, property) {},
	defineProperty(target, property, descriptor) {},

	// Prototype
	getPrototypeOf(target) {},
	setPrototypeOf(target, prototype) {},

	// Extensibilidad
	isExtensible(target) {},
	preventExtensions(target) {},

	// Funciones
	apply(target, thisArg, argumentsList) {},
	construct(target, argumentsList, newTarget) {},
};
```

### Caso de Uso: Validación Reactiva

```javascript
function createReactive(obj, onChange) {
	return new Proxy(obj, {
		set(target, property, value) {
			const oldValue = target[property];
			target[property] = value;

			// Notificar cambio
			if (oldValue !== value) {
				onChange(property, value, oldValue);
			}

			return true;
		},
	});
}

// Uso
const state = createReactive(
	{
		count: 0,
		name: 'Alice',
	},
	(prop, newVal, oldVal) => {
		console.log(`${prop} changed from ${oldVal} to ${newVal}`);
	},
);

state.count = 1; // Logs: "count changed from 0 to 1"
state.count = 1; // No log (mismo valor)
state.name = 'Bob'; // Logs: "name changed from Alice to Bob"
```

### Caso de Uso: Array con Índices Negativos

```javascript
function createArray(arr) {
	return new Proxy(arr, {
		get(target, property) {
			const index = Number(property);

			// Soporte para índices negativos (como Python)
			if (index < 0) {
				return target[target.length + index];
			}

			return target[property];
		},
	});
}

const arr = createArray([10, 20, 30, 40, 50]);

console.log(arr[-1]); // 50 (último elemento)
console.log(arr[-2]); // 40 (penúltimo elemento)
console.log(arr[0]); // 10 (normal)
```

### Caso de Uso: Valores por Defecto

```javascript
function withDefaults(target, defaults) {
	return new Proxy(target, {
		get(target, property) {
			return property in target
				? target[property]
				: defaults[property];
		},
	});
}

const config = withDefaults(
	{
		host: 'localhost',
	},
	{
		host: '0.0.0.0',
		port: 3000,
		debug: false,
	},
);

console.log(config.host); // "localhost" (definido)
console.log(config.port); // 3000 (default)
console.log(config.debug); // false (default)
```

### Proxy Revocable

```javascript
const { proxy, revoke } = Proxy.revocable(
	{ name: 'Alice' },
	{
		get(target, property) {
			return target[property];
		},
	},
);

console.log(proxy.name); // "Alice"

revoke(); // Revocar el proxy

console.log(proxy.name); // ❌ TypeError: Cannot perform 'get' on a proxy that has been revoked
```

### Advertencias

⚠️ **Performance**: Los proxies son más lentos que acceso directo
⚠️ **Identidad**: `proxy !== target`
⚠️ **this binding**: Cuidado con métodos que usan `this`

---

## Reflect API

### ¿Qué es?

**Reflect** es un objeto built-in que proporciona métodos para operaciones interceptables de JavaScript. Trabaja en conjunto con Proxy.

### ¿Por qué usar Reflect?

1. **Métodos como funciones** en lugar de operadores
2. **Valores de retorno útiles** en lugar de excepciones
3. **Complemento perfecto para Proxy** handlers

### Los 13 Métodos de Reflect

#### 1. Reflect.get(target, property, receiver)

```javascript
const obj = { name: 'Alice', age: 30 };

// Antes
console.log(obj.name); // "Alice"

// Con Reflect
console.log(Reflect.get(obj, 'name')); // "Alice"

// Con receiver (contexto de this)
const handler = {
	get(target, property, receiver) {
		console.log('Accessing:', property);
		return Reflect.get(target, property, receiver);
	},
};

const proxy = new Proxy(obj, handler);
console.log(proxy.name); // Logs "Accessing: name", luego "Alice"
```

#### 2. Reflect.set(target, property, value, receiver)

```javascript
const obj = { count: 0 };

// Antes
obj.count = 5;

// Con Reflect (retorna boolean)
const success = Reflect.set(obj, 'count', 10);
console.log(success); // true
console.log(obj.count); // 10

// En Proxy
const handler = {
	set(target, property, value, receiver) {
		console.log(`Setting ${property} = ${value}`);
		return Reflect.set(target, property, value, receiver);
	},
};
```

#### 3. Reflect.has(target, property)

```javascript
const obj = { name: 'Alice' };

// Antes
console.log('name' in obj); // true

// Con Reflect
console.log(Reflect.has(obj, 'name')); // true
console.log(Reflect.has(obj, 'age')); // false
```

#### 4. Reflect.deleteProperty(target, property)

```javascript
const obj = { name: 'Alice', age: 30 };

// Antes
delete obj.age; // true o false (en strict mode)

// Con Reflect
const deleted = Reflect.deleteProperty(obj, 'age');
console.log(deleted); // true
console.log(obj); // { name: "Alice" }
```

#### 5. Reflect.ownKeys(target)

```javascript
const obj = {
	name: 'Alice',
	age: 30,
	[Symbol('id')]: 123,
};

// Antes (no incluye symbols)
console.log(Object.keys(obj)); // ["name", "age"]

// Con Reflect (incluye symbols)
console.log(Reflect.ownKeys(obj)); // ["name", "age", Symbol(id)]
```

#### 6. Reflect.getOwnPropertyDescriptor(target, property)

```javascript
const obj = { name: 'Alice' };

// Equivalente a Object.getOwnPropertyDescriptor
const descriptor = Reflect.getOwnPropertyDescriptor(obj, 'name');
console.log(descriptor);
// {
//   value: "Alice",
//   writable: true,
//   enumerable: true,
//   configurable: true
// }
```

#### 7. Reflect.defineProperty(target, property, descriptor)

```javascript
const obj = {};

// Retorna boolean en lugar de lanzar error
const success = Reflect.defineProperty(obj, 'name', {
	value: 'Alice',
	writable: false,
	enumerable: true,
	configurable: false,
});

console.log(success); // true
console.log(obj.name); // "Alice"
```

#### 8. Reflect.getPrototypeOf(target)

```javascript
const obj = {};

// Equivalente a Object.getPrototypeOf
const proto = Reflect.getPrototypeOf(obj);
console.log(proto === Object.prototype); // true
```

#### 9. Reflect.setPrototypeOf(target, prototype)

```javascript
const obj = {};
const proto = {
	greet() {
		return 'Hello';
	},
};

// Retorna boolean
const success = Reflect.setPrototypeOf(obj, proto);
console.log(success); // true
console.log(obj.greet()); // "Hello"
```

#### 10. Reflect.isExtensible(target)

```javascript
const obj = {};

console.log(Reflect.isExtensible(obj)); // true

Object.preventExtensions(obj);
console.log(Reflect.isExtensible(obj)); // false
```

#### 11. Reflect.preventExtensions(target)

```javascript
const obj = { name: 'Alice' };

const success = Reflect.preventExtensions(obj);
console.log(success); // true

obj.age = 30; // No se agrega
console.log(obj.age); // undefined
```

#### 12. Reflect.apply(target, thisArg, argumentsList)

```javascript
function greet(greeting, punctuation) {
	return `${greeting}, ${this.name}${punctuation}`;
}

const context = { name: 'Alice' };

// Antes
console.log(greet.apply(context, ['Hello', '!'])); // "Hello, Alice!"

// Con Reflect
console.log(Reflect.apply(greet, context, ['Hello', '!'])); // "Hello, Alice!"
```

#### 13. Reflect.construct(target, argumentsList, newTarget)

```javascript
class User {
	constructor(name, age) {
		this.name = name;
		this.age = age;
	}
}

// Antes
const user1 = new User('Alice', 30);

// Con Reflect
const user2 = Reflect.construct(User, ['Bob', 25]);
console.log(user2); // User { name: "Bob", age: 25 }

// Con newTarget diferente
class Admin extends User {}
const admin = Reflect.construct(User, ['Charlie', 35], Admin);
console.log(admin instanceof Admin); // true
```

### Reflect vs Operadores Tradicionales

```javascript
// 1. Operadores pueden lanzar errores
try {
	Object.defineProperty(obj, 'prop', desc);
} catch (e) {
	// Manejar error
}

// Reflect retorna boolean
if (!Reflect.defineProperty(obj, 'prop', desc)) {
	// Manejar fallo
}

// 2. Algunos operadores no retornan valores útiles
delete obj.prop; // true/false pero inconsistente

// Reflect siempre retorna boolean
const deleted = Reflect.deleteProperty(obj, 'prop');

// 3. Reflect hace explícito lo que es implícito
'prop' in obj; // Operador
Reflect.has(obj, 'prop'); // Método (más claro)
```

### Uso con Proxy

```javascript
// ✅ Mejor práctica: Usar Reflect en Proxy handlers
const handler = {
	get(target, property, receiver) {
		console.log(`Getting ${property}`);
		// Delegar al comportamiento por defecto con Reflect
		return Reflect.get(target, property, receiver);
	},

	set(target, property, value, receiver) {
		console.log(`Setting ${property} = ${value}`);
		// Validación personalizada
		if (property === 'age' && typeof value !== 'number') {
			throw new TypeError('Age must be a number');
		}
		// Delegar a Reflect
		return Reflect.set(target, property, value, receiver);
	},

	has(target, property) {
		// Ocultar propiedades privadas
		if (property.startsWith('_')) {
			return false;
		}
		return Reflect.has(target, property);
	},

	deleteProperty(target, property) {
		// Proteger propiedades
		if (property === 'id') {
			return false;
		}
		return Reflect.deleteProperty(target, property);
	},
};

const proxy = new Proxy(
	{ name: 'Alice', age: 30, _password: 'secret' },
	handler,
);
```

### Ventajas de Reflect

✅ **Consistencia**: Todos los métodos retornan valores predecibles
✅ **Funcional**: Métodos en lugar de operadores
✅ **Proxy-friendly**: Diseñado para trabajar con Proxies
✅ **No lanza errores**: Retorna `false` en lugar de lanzar (en la mayoría)

---

## Symbols

### ¿Qué es un Symbol?

Un **Symbol** es un tipo de dato primitivo único e inmutable, introducido en ES6. Cada Symbol es único, incluso si tienen la misma descripción.

### Creación de Symbols

```javascript
// Symbol único
const sym1 = Symbol();
const sym2 = Symbol();

console.log(sym1 === sym2); // false (cada Symbol es único)

// Symbol con descripción (para debugging)
const id = Symbol('id');
console.log(id.toString()); // "Symbol(id)"
console.log(id.description); // "id"
```

### Uso como Propiedades de Objetos

```javascript
const id = Symbol('id');
const user = {
	name: 'Alice',
	[id]: 123, // Propiedad con clave Symbol
};

console.log(user[id]); // 123
console.log(user.id); // undefined (no es lo mismo)

// Los Symbols no aparecen en iteraciones normales
console.log(Object.keys(user)); // ["name"]
console.log(Object.getOwnPropertyNames(user)); // ["name"]

// Pero sí se pueden obtener
console.log(Object.getOwnPropertySymbols(user)); // [Symbol(id)]
console.log(Reflect.ownKeys(user)); // ["name", Symbol(id)]
```

### Symbol.for() - Registro Global

```javascript
// Crear/obtener Symbol del registro global
const sym1 = Symbol.for('app.id');
const sym2 = Symbol.for('app.id');

console.log(sym1 === sym2); // true (mismo Symbol del registro)

// Obtener la clave de un Symbol registrado
console.log(Symbol.keyFor(sym1)); // "app.id"

// Symbol normal (no registrado)
const sym3 = Symbol('id');
console.log(Symbol.keyFor(sym3)); // undefined
```

### Diferencia: Symbol() vs Symbol.for()

```javascript
// Symbol() - Siempre crea uno nuevo
const s1 = Symbol('test');
const s2 = Symbol('test');
console.log(s1 === s2); // false

// Symbol.for() - Reutiliza del registro global
const s3 = Symbol.for('test');
const s4 = Symbol.for('test');
console.log(s3 === s4); // true
```

### Well-Known Symbols

JavaScript tiene Symbols predefinidos que controlan el comportamiento interno:

#### Symbol.iterator

```javascript
const iterable = {
	data: [1, 2, 3],
	[Symbol.iterator]() {
		let index = 0;
		const data = this.data;

		return {
			next() {
				if (index < data.length) {
					return { value: data[index++], done: false };
				}
				return { done: true };
			},
		};
	},
};

// Ahora es iterable
for (const value of iterable) {
	console.log(value); // 1, 2, 3
}

console.log([...iterable]); // [1, 2, 3]
```

#### Symbol.toStringTag

```javascript
class MyClass {
	get [Symbol.toStringTag]() {
		return 'MyCustomClass';
	}
}

const obj = new MyClass();
console.log(Object.prototype.toString.call(obj)); // "[object MyCustomClass]"
console.log(obj.toString()); // "[object MyCustomClass]"
```

#### Symbol.toPrimitive

```javascript
const user = {
	name: 'Alice',
	age: 30,

	[Symbol.toPrimitive](hint) {
		if (hint === 'number') {
			return this.age;
		}
		if (hint === 'string') {
			return this.name;
		}
		return null;
	},
};

console.log(+user); // 30 (number hint)
console.log(`${user}`); // "Alice" (string hint)
console.log(user + 10); // null10 (default hint)
```

#### Symbol.hasInstance

```javascript
class MyArray {
	static [Symbol.hasInstance](instance) {
		return Array.isArray(instance);
	}
}

console.log([] instanceof MyArray); // true
console.log({} instanceof MyArray); // false
```

### Otros Well-Known Symbols

```javascript
// Symbol.isConcatSpreadable
const arr1 = [1, 2];
const arr2 = [3, 4];
arr2[Symbol.isConcatSpreadable] = false;

console.log([].concat(arr1, arr2)); // [1, 2, [3, 4]]

// Symbol.species
class MyArray extends Array {
	static get [Symbol.species]() {
		return Array; // Los métodos retornarán Array en lugar de MyArray
	}
}

const arr = new MyArray(1, 2, 3);
const mapped = arr.map((x) => x * 2); // Retorna Array, no MyArray
console.log(mapped instanceof Array); // true
console.log(mapped instanceof MyArray); // false

// Symbol.match, Symbol.replace, Symbol.search, Symbol.split
class MyMatcher {
	[Symbol.match](string) {
		return string.includes('hello');
	}
}

console.log('hello world'.match(new MyMatcher())); // true
```

### Caso de Uso: Propiedades Privadas (antes de #)

```javascript
const _password = Symbol('password');

class User {
	constructor(name, password) {
		this.name = name;
		this[_password] = password;
	}

	checkPassword(password) {
		return this[_password] === password;
	}
}

const user = new User('Alice', 'secret123');
console.log(user.name); // "Alice"
console.log(user.password); // undefined
console.log(user[_password]); // No funciona sin tener referencia al Symbol
console.log(user.checkPassword('secret123')); // true
```

### Caso de Uso: Metadatos en Objetos

```javascript
const metadata = Symbol('metadata');

class Task {
	constructor(title) {
		this.title = title;
		this[metadata] = {
			createdAt: new Date(),
			updatedAt: new Date(),
			version: 1,
		};
	}

	update(title) {
		this.title = title;
		this[metadata].updatedAt = new Date();
		this[metadata].version++;
	}

	getMetadata() {
		return this[metadata];
	}
}

const task = new Task('Buy milk');
console.log(Object.keys(task)); // ["title"] (metadata no aparece)
console.log(task.getMetadata()); // { createdAt: ..., updatedAt: ..., version: 1 }
```

### Lista de Well-Known Symbols

```javascript
// Iteración
Symbol.iterator;
Symbol.asyncIterator;

// RegExp
Symbol.match;
Symbol.replace;
Symbol.search;
Symbol.split;

// Conversión de tipos
Symbol.toPrimitive;
Symbol.toStringTag;

// Instancias
Symbol.hasInstance;
Symbol.species;

// Arrays
Symbol.isConcatSpreadable;
Symbol.unscopables;
```

---

## Generators

### ¿Qué es un Generator?

Un **generator** es una función especial que puede pausar su ejecución y reanudarla más tarde, produciendo múltiples valores a lo largo del tiempo.

### Sintaxis

```javascript
function* generatorFunction() {
	yield 1;
	yield 2;
	yield 3;
}

// Crear un generator
const gen = generatorFunction();

// Obtener valores
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }
```

### yield - Pausar y Producir Valores

```javascript
function* count() {
	console.log('Start');
	yield 1;
	console.log('After 1');
	yield 2;
	console.log('After 2');
	yield 3;
	console.log('End');
}

const gen = count();

console.log(gen.next()); // Logs: "Start", retorna { value: 1, done: false }
console.log(gen.next()); // Logs: "After 1", retorna { value: 2, done: false }
console.log(gen.next()); // Logs: "After 2", retorna { value: 3, done: false }
console.log(gen.next()); // Logs: "End", retorna { value: undefined, done: true }
```

### Pasar Valores a yield

```javascript
function* dialog() {
	const name = yield 'What is your name?';
	console.log(`Hello, ${name}`);

	const age = yield 'How old are you?';
	console.log(`You are ${age} years old`);

	return 'Done';
}

const gen = dialog();

console.log(gen.next()); // { value: "What is your name?", done: false }
console.log(gen.next('Alice')); // Logs: "Hello, Alice", { value: "How old are you?", done: false }
console.log(gen.next(30)); // Logs: "You are 30 years old", { value: "Done", done: true }
```

### yield\* - Delegar a Otro Generator

```javascript
function* gen1() {
	yield 1;
	yield 2;
}

function* gen2() {
	yield 'a';
	yield* gen1(); // Delegar a gen1
	yield 'b';
}

const gen = gen2();

console.log([...gen]); // ["a", 1, 2, "b"]
```

### return en Generators

```javascript
function* gen() {
	yield 1;
	yield 2;
	return 3; // Valor final (done: true)
	yield 4; // Nunca se alcanza
}

const g = gen();

console.log(g.next()); // { value: 1, done: false }
console.log(g.next()); // { value: 2, done: false }
console.log(g.next()); // { value: 3, done: true }
console.log(g.next()); // { value: undefined, done: true }

// En for...of, return no se incluye
console.log([...gen()]); // [1, 2] (sin el 3)
```

### Caso de Uso: Secuencias Infinitas

```javascript
function* fibonacci() {
	let a = 0,
		b = 1;

	while (true) {
		yield a;
		[a, b] = [b, a + b];
	}
}

const fib = fibonacci();

console.log(fib.next().value); // 0
console.log(fib.next().value); // 1
console.log(fib.next().value); // 1
console.log(fib.next().value); // 2
console.log(fib.next().value); // 3
console.log(fib.next().value); // 5

// Obtener primeros N números
function* take(gen, n) {
	for (let i = 0; i < n; i++) {
		yield gen.next().value;
	}
}

console.log([...take(fibonacci(), 10)]);
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
```

### Caso de Uso: Generador de IDs

```javascript
function* idGenerator(prefix = 'ID') {
	let id = 1;
	while (true) {
		yield `${prefix}-${id++}`;
	}
}

const userIds = idGenerator('USER');
const postIds = idGenerator('POST');

console.log(userIds.next().value); // "USER-1"
console.log(userIds.next().value); // "USER-2"
console.log(postIds.next().value); // "POST-1"
console.log(userIds.next().value); // "USER-3"
```

### Caso de Uso: Iteración Personalizada

```javascript
function* range(start, end, step = 1) {
	for (let i = start; i <= end; i += step) {
		yield i;
	}
}

console.log([...range(1, 10)]); // [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
console.log([...range(0, 20, 5)]); // [0, 5, 10, 15, 20]

// Usar en for...of
for (const num of range(1, 5)) {
	console.log(num); // 1, 2, 3, 4, 5
}
```

### Caso de Uso: Tree Traversal

```javascript
const tree = {
	value: 1,
	left: {
		value: 2,
		left: { value: 4 },
		right: { value: 5 },
	},
	right: {
		value: 3,
		left: { value: 6 },
		right: { value: 7 },
	},
};

function* inorderTraversal(node) {
	if (node.left) yield* inorderTraversal(node.left);
	yield node.value;
	if (node.right) yield* inorderTraversal(node.right);
}

console.log([...inorderTraversal(tree)]);
// [4, 2, 5, 1, 6, 3, 7]
```

### throw() - Lanzar Error en Generator

```javascript
function* gen() {
	try {
		yield 1;
		yield 2;
		yield 3;
	} catch (e) {
		console.log('Caught:', e.message);
	}
}

const g = gen();

console.log(g.next()); // { value: 1, done: false }
console.log(g.throw(new Error('Oops!'))); // Logs: "Caught: Oops!", { value: undefined, done: true }
```

### return() - Terminar Generator

```javascript
function* gen() {
	yield 1;
	yield 2;
	yield 3;
}

const g = gen();

console.log(g.next()); // { value: 1, done: false }
console.log(g.return('Stopped')); // { value: "Stopped", done: true }
console.log(g.next()); // { value: undefined, done: true }
```

---

## Iterators

### ¿Qué es un Iterator?

Un **iterator** es un objeto que define una secuencia y potencialmente un valor de retorno al finalizar. Implementa el método `next()`.

### Protocolo de Iteración

Un objeto es un **iterator** si tiene un método `next()` que retorna:

```javascript
{
  value: any,      // Valor actual
  done: boolean    // true si la iteración terminó
}
```

### Iterator Manual

```javascript
const iterator = {
	current: 0,
	last: 5,

	next() {
		if (this.current <= this.last) {
			return { value: this.current++, done: false };
		} else {
			return { done: true };
		}
	},
};

console.log(iterator.next()); // { value: 0, done: false }
console.log(iterator.next()); // { value: 1, done: false }
console.log(iterator.next()); // { value: 2, done: false }
// ...
console.log(iterator.next()); // { value: 5, done: false }
console.log(iterator.next()); // { done: true }
```

### Protocolo Iterable

Un objeto es **iterable** si implementa el método `[Symbol.iterator]()` que retorna un iterator.

```javascript
const iterable = {
	[Symbol.iterator]() {
		let current = 0;
		const last = 5;

		return {
			next() {
				if (current <= last) {
					return { value: current++, done: false };
				}
				return { done: true };
			},
		};
	},
};

// Ahora podemos usar for...of
for (const value of iterable) {
	console.log(value); // 0, 1, 2, 3, 4, 5
}

// Y spread operator
console.log([...iterable]); // [0, 1, 2, 3, 4, 5]

// Y destructuring
const [first, second, ...rest] = iterable;
console.log(first, second, rest); // 0 1 [2, 3, 4, 5]
```

### Iterables Built-in

```javascript
// Strings
for (const char of 'Hello') {
	console.log(char); // H, e, l, l, o
}

// Arrays
for (const item of [1, 2, 3]) {
	console.log(item); // 1, 2, 3
}

// Maps
const map = new Map([
	['a', 1],
	['b', 2],
]);
for (const [key, value] of map) {
	console.log(key, value); // "a" 1, "b" 2
}

// Sets
const set = new Set([1, 2, 3]);
for (const value of set) {
	console.log(value); // 1, 2, 3
}
```

### Custom Iterable: Range

```javascript
function range(start, end, step = 1) {
	return {
		[Symbol.iterator]() {
			let current = start;
			return {
				next() {
					if (current <= end) {
						const value = current;
						current += step;
						return { value, done: false };
					}
					return { done: true };
				},
			};
		},
	};
}

for (const num of range(1, 10, 2)) {
	console.log(num); // 1, 3, 5, 7, 9
}

console.log([...range(5, 10)]); // [5, 6, 7, 8, 9, 10]
```

### Custom Iterable: Linked List

```javascript
class Node {
	constructor(value, next = null) {
		this.value = value;
		this.next = next;
	}
}

class LinkedList {
	constructor() {
		this.head = null;
	}

	add(value) {
		if (!this.head) {
			this.head = new Node(value);
		} else {
			let current = this.head;
			while (current.next) {
				current = current.next;
			}
			current.next = new Node(value);
		}
	}

	[Symbol.iterator]() {
		let current = this.head;

		return {
			next() {
				if (current) {
					const value = current.value;
					current = current.next;
					return { value, done: false };
				}
				return { done: true };
			},
		};
	}
}

const list = new LinkedList();
list.add(1);
list.add(2);
list.add(3);

for (const value of list) {
	console.log(value); // 1, 2, 3
}

console.log([...list]); // [1, 2, 3]
```

### Iterator Return

```javascript
const iterable = {
	[Symbol.iterator]() {
		let count = 0;

		return {
			next() {
				count++;
				return { value: count, done: count > 5 };
			},
			return() {
				console.log('Iterator terminado antes de tiempo');
				return { done: true };
			},
		};
	},
};

// return() se llama si la iteración se interrumpe
for (const value of iterable) {
	console.log(value);
	if (value === 3) break; // Logs: "Iterator terminado antes de tiempo"
}
```

### Generators como Iterators

```javascript
// Generators automáticamente son iterables
function* fibonacci() {
	let [a, b] = [0, 1];
	while (true) {
		yield a;
		[a, b] = [b, a + b];
	}
}

const fib = fibonacci();

console.log(fib.next().value); // 0
console.log(fib.next().value); // 1
console.log(fib.next().value); // 1
console.log(fib.next().value); // 2

// También es iterable
for (const num of fibonacci()) {
	if (num > 100) break;
	console.log(num); // 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89
}
```

### Diferencia Iterator vs Iterable

```javascript
// Iterable: tiene Symbol.iterator
const iterable = {
	[Symbol.iterator]() {
		// retorna iterator
	},
};

// Iterator: tiene next()
const iterator = {
	next() {
		// retorna { value, done }
	},
};

// Un objeto puede ser ambos
const both = {
	current: 0,
	last: 5,

	[Symbol.iterator]() {
		return this; // Retorna a sí mismo como iterator
	},

	next() {
		if (this.current <= this.last) {
			return { value: this.current++, done: false };
		}
		return { done: true };
	},
};
```

---

## Async Generators

### ¿Qué es un Async Generator?

Un **async generator** combina generators con async/await, permitiendo yield de Promises y await dentro del generator.

### Sintaxis

```javascript
async function* asyncGenerator() {
	yield await Promise.resolve(1);
	yield await Promise.resolve(2);
	yield await Promise.resolve(3);
}
```

### Uso Básico

```javascript
async function* countdown(start) {
	for (let i = start; i > 0; i--) {
		await new Promise((resolve) => setTimeout(resolve, 1000));
		yield i;
	}
}

// Consumir con for await...of
(async () => {
	for await (const num of countdown(5)) {
		console.log(num); // 5, 4, 3, 2, 1 (uno por segundo)
	}
})();
```

### Async Iterator Protocol

```javascript
const asyncIterable = {
	async *[Symbol.asyncIterator]() {
		yield await Promise.resolve(1);
		yield await Promise.resolve(2);
		yield await Promise.resolve(3);
	},
};

(async () => {
	for await (const value of asyncIterable) {
		console.log(value); // 1, 2, 3
	}
})();
```

### Caso de Uso: Streaming de Datos

```javascript
async function* fetchPages(url, totalPages) {
	for (let page = 1; page <= totalPages; page++) {
		const response = await fetch(`${url}?page=${page}`);
		const data = await response.json();
		yield data;
	}
}

// Uso
(async () => {
	for await (const pageData of fetchPages(
		'https://api.example.com/items',
		5,
	)) {
		console.log('Página recibida:', pageData);
		// Procesar datos de la página
	}
})();
```

### Caso de Uso: Lectura de Archivos

```javascript
const fs = require('fs').promises;

async function* readLines(filePath) {
	const content = await fs.readFile(filePath, 'utf-8');
	const lines = content.split('\n');

	for (const line of lines) {
		// Simular procesamiento asíncrono
		await new Promise((resolve) => setTimeout(resolve, 100));
		yield line;
	}
}

// Uso
(async () => {
	for await (const line of readLines('data.txt')) {
		console.log('Línea:', line);
	}
})();
```

### Caso de Uso: Polling de API

```javascript
async function* pollApi(url, interval = 5000) {
	while (true) {
		try {
			const response = await fetch(url);
			const data = await response.json();
			yield data;
		} catch (error) {
			yield { error: error.message };
		}

		await new Promise((resolve) => setTimeout(resolve, interval));
	}
}

// Uso (polling cada 5 segundos)
(async () => {
	for await (const data of pollApi(
		'https://api.example.com/status',
	)) {
		console.log('Status actualizado:', data);

		// Detener si cierta condición se cumple
		if (data.status === 'complete') break;
	}
})();
```

### Caso de Uso: Event Stream

```javascript
async function* watchFileChanges(filePath, interval = 1000) {
	let lastModified = null;

	while (true) {
		try {
			const stats = await fs.stat(filePath);
			const modified = stats.mtime.getTime();

			if (lastModified !== null && modified !== lastModified) {
				yield {
					type: 'modified',
					path: filePath,
					timestamp: modified,
				};
			}

			lastModified = modified;
		} catch (error) {
			yield {
				type: 'error',
				message: error.message,
			};
		}

		await new Promise((resolve) => setTimeout(resolve, interval));
	}
}

// Uso
(async () => {
	for await (const event of watchFileChanges('config.json')) {
		console.log('Archivo cambió:', event);
	}
})();
```

### next() en Async Generators

```javascript
async function* gen() {
	yield await Promise.resolve(1);
	yield await Promise.resolve(2);
	yield await Promise.resolve(3);
}

const asyncGen = gen();

(async () => {
	console.log(await asyncGen.next()); // { value: 1, done: false }
	console.log(await asyncGen.next()); // { value: 2, done: false }
	console.log(await asyncGen.next()); // { value: 3, done: false }
	console.log(await asyncGen.next()); // { value: undefined, done: true }
})();
```

### return() y throw() en Async Generators

```javascript
async function* gen() {
	try {
		yield 1;
		yield 2;
		yield 3;
	} catch (error) {
		console.log('Error capturado:', error.message);
	} finally {
		console.log('Limpieza');
	}
}

const asyncGen = gen();

(async () => {
	console.log(await asyncGen.next()); // { value: 1, done: false }

	// Terminar antes de tiempo
	console.log(await asyncGen.return('finished')); // Logs: "Limpieza", { value: "finished", done: true }
})();
```

### Combinar Async Generators

```javascript
async function* gen1() {
	yield 1;
	yield 2;
}

async function* gen2() {
	yield 'a';
	yield* gen1(); // Delegar
	yield 'b';
}

(async () => {
	for await (const value of gen2()) {
		console.log(value); // "a", 1, 2, "b"
	}
})();
```

---

## WeakRef y FinalizationRegistry

### WeakRef

#### ¿Qué es?

**WeakRef** permite mantener una referencia "débil" a un objeto sin prevenir que sea recolectado por el garbage collector.

#### Sintaxis

```javascript
const obj = { name: 'Alice' };
const weakRef = new WeakRef(obj);

// Obtener el objeto (puede ser undefined si fue recolectado)
const deref = weakRef.deref();
if (deref) {
	console.log(deref.name); // "Alice"
}
```

#### Uso Básico

```javascript
class Cache {
	constructor() {
		this.cache = new Map();
	}

	set(key, value) {
		this.cache.set(key, new WeakRef(value));
	}

	get(key) {
		const weakRef = this.cache.get(key);
		if (!weakRef) return undefined;

		const value = weakRef.deref();
		if (!value) {
			// Objeto fue recolectado, limpiar entrada
			this.cache.delete(key);
			return undefined;
		}

		return value;
	}
}

const cache = new Cache();
let obj = { data: 'important' };

cache.set('key1', obj);
console.log(cache.get('key1')); // { data: "important" }

obj = null; // Eliminar referencia fuerte

// Después de GC (no predecible cuándo)
// cache.get('key1') puede retornar undefined
```

#### ⚠️ Advertencias

```javascript
// ❌ MAL - No usar WeakRef para caching crítico
const weakRef = new WeakRef(obj);
obj = null;
// No hay garantía de cuándo (o si) será recolectado

// ✅ BIEN - Solo para optimizaciones opcionales
// Siempre tener un fallback si deref() retorna undefined
```

### FinalizationRegistry

#### ¿Qué es?

**FinalizationRegistry** permite ejecutar un callback cuando un objeto es recolectado por el GC.

#### Sintaxis

```javascript
const registry = new FinalizationRegistry((heldValue) => {
	console.log(`Objeto ${heldValue} fue recolectado`);
});

// Registrar objeto
let obj = { name: 'Alice' };
registry.register(obj, 'mi-objeto');

obj = null; // Después de GC, el callback será llamado
```

#### Uso Básico

```javascript
const registry = new FinalizationRegistry((id) => {
	console.log(`Objeto con id ${id} fue limpiado`);
});

function createUser(id, name) {
	const user = { id, name };
	registry.register(user, id);
	return user;
}

let user1 = createUser(1, 'Alice');
let user2 = createUser(2, 'Bob');

user1 = null; // Eventualmente logs: "Objeto con id 1 fue limpiado"
```

#### Caso de Uso: Liberar Recursos

```javascript
class FileHandler {
	static registry = new FinalizationRegistry((filePath) => {
		console.log(`Closing file: ${filePath}`);
		// Aquí iría código para cerrar el archivo
		// Por ejemplo: fs.closeSync(fd)
	});

	constructor(filePath) {
		this.filePath = filePath;
		// Registrar para limpieza automática
		FileHandler.registry.register(this, filePath);
	}

	// ... métodos para trabajar con el archivo
}

let file = new FileHandler('/tmp/data.txt');
file = null; // Eventualmente se cerrará automáticamente
```

#### Unregister

```javascript
const registry = new FinalizationRegistry((value) => {
	console.log('Limpiado:', value);
});

const obj = { name: 'Alice' };
const token = {}; // Token único para unregister

registry.register(obj, 'mi-objeto', token);

// Más tarde, si quieres cancelar la limpieza
registry.unregister(token);
```

### Caso de Uso Combinado: Cache Avanzado

```javascript
class SmartCache {
	constructor(cleanupCallback) {
		this.cache = new Map();
		this.registry = new FinalizationRegistry((key) => {
			console.log(`Limpiando cache entry: ${key}`);
			this.cache.delete(key);
			if (cleanupCallback) {
				cleanupCallback(key);
			}
		});
	}

	set(key, value) {
		// Guardar WeakRef
		this.cache.set(key, new WeakRef(value));

		// Registrar para limpieza cuando sea recolectado
		this.registry.register(value, key, value);
	}

	get(key) {
		const weakRef = this.cache.get(key);
		if (!weakRef) return undefined;

		const value = weakRef.deref();
		if (value === undefined) {
			// Ya fue recolectado
			this.cache.delete(key);
		}

		return value;
	}

	delete(key) {
		const weakRef = this.cache.get(key);
		if (weakRef) {
			const value = weakRef.deref();
			if (value) {
				this.registry.unregister(value);
			}
		}
		this.cache.delete(key);
	}

	size() {
		return this.cache.size;
	}
}

// Uso
const cache = new SmartCache((key) => {
	console.log(`Resource ${key} released`);
});

let bigData1 = { id: 1, data: new Array(1000000).fill('x') };
let bigData2 = { id: 2, data: new Array(1000000).fill('y') };

cache.set('data1', bigData1);
cache.set('data2', bigData2);

console.log(cache.get('data1')); // { id: 1, data: [...] }

bigData1 = null; // Liberar referencia fuerte

// Después de GC, el callback se ejecutará automáticamente
```

### ⚠️ Advertencias Importantes

```javascript
// ❌ No usar para lógica crítica
// El GC es no-determinista, no sabes cuándo se ejecutará

// ❌ No usar para cleanup de recursos críticos
// Usar try-finally o destructores explícitos

// ✅ Usar solo para:
// - Optimizaciones opcionales
// - Logs y métricas
// - Limpieza de caches no críticos

// ❌ MAL
const registry = new FinalizationRegistry((fd) => {
	fs.closeSync(fd); // Crítico, no debería depender de GC
});

// ✅ BIEN
class File {
	close() {
		// Cleanup explícito
		fs.closeSync(this.fd);
	}

	// WeakRef/Registry solo como backup
}
```

### Cuándo Usar

**WeakRef**:

- ✅ Caches opcionales que pueden ser reconstruidos
- ✅ Memoization no crítica
- ✅ Evitar memory leaks en referencias circulares opcionales
- ❌ **NO** para datos críticos que deben persistir

**FinalizationRegistry**:

- ✅ Logs de debugging sobre recolección
- ✅ Métricas y telemetría
- ✅ Limpieza de recursos no críticos como backup
- ❌ **NO** para cleanup crítico (usar destructores explícitos)

---

## 🎓 Conclusión

¡Has completado la guía de **JavaScript Moderno (ES2015+)**! 🎉

Ahora dominas:

1. ✅ **Optional Chaining** y **Nullish Coalescing** - Código más seguro
2. ✅ **Logical Assignment** - Asignaciones condicionales elegantes
3. ✅ **BigInt** - Números enteros arbitrariamente grandes
4. ✅ **Numeric Separators** - Código más legible
5. ✅ **Private Class Fields** - Verdadera encapsulación
6. ✅ **Static Initialization Blocks** - Inicialización de clases
7. ✅ **Top-level Await** - Módulos async simples
8. ✅ **Proxy** - Interceptar operaciones de objetos
9. ✅ **Reflect** - API de reflexión consistente
10. ✅ **Symbols** - Propiedades únicas y metaprogramación
11. ✅ **Generators** - Funciones pausables
12. ✅ **Iterators** - Protocolo de iteración personalizado
13. ✅ **Async Generators** - Iteración asíncrona
14. ✅ **WeakRef** - Referencias débiles
15. ✅ **FinalizationRegistry** - Callbacks de limpieza

### 📚 Próximos Pasos

1. Completa los **20 ejercicios** de práctica
2. Implementa el **proyecto integrador**
3. Continúa con **Programación Funcional**

---

**¡Sigue practicando y construyendo! 🚀**
