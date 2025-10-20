# 🎨 Programación Orientada a Objetos (POO) en JavaScript

## 🎯 Introducción

La Programación Orientada a Objetos (POO) es un paradigma de programación que organiza el código en torno a **objetos** que contienen datos (propiedades) y comportamiento (métodos).

JavaScript tiene un enfoque único de POO basado en **prototypes**, pero desde ES6 también soporta **clases** (que son azúcar sintáctico sobre prototypes).

---

## 📚 Índice

1. [Prototypes y Prototype Chain](#1-prototypes-y-prototype-chain)
2. [Constructor Functions](#2-constructor-functions)
3. [ES6 Classes](#3-es6-classes)
4. [Herencia](#4-herencia)
5. [Getters y Setters](#5-getters-y-setters)
6. [Static Methods y Properties](#6-static-methods-y-properties)
7. [Private Fields](#7-private-fields)
8. [instanceof y Object.create()](#8-instanceof-y-objectcreate)
9. [this Keyword](#9-this-keyword)
10. [Comparación: Prototypes vs Classes](#10-comparación-prototypes-vs-classes)
11. [Mejores Prácticas](#11-mejores-prácticas)

---

## 1. Prototypes y Prototype Chain

### ¿Qué son los Prototypes?

En JavaScript, **cada objeto tiene un prototipo** del cual puede heredar propiedades y métodos. Esto es fundamental para entender cómo funciona la herencia en JavaScript.

```javascript
// Cada función tiene una propiedad 'prototype'
function Persona() {}

console.log(Persona.prototype); // { constructor: Persona }

// Cada objeto tiene un [[Prototype]] interno (accesible vía __proto__)
const persona = new Persona();
console.log(persona.__proto__ === Persona.prototype); // true
```

### Prototype Chain (Cadena de Prototipos)

Cuando accedes a una propiedad de un objeto, JavaScript:

1. Busca en el objeto mismo
2. Si no la encuentra, busca en su prototype
3. Si no la encuentra, busca en el prototype del prototype
4. Continúa hasta llegar a `null`

```javascript
function Animal(nombre) {
	this.nombre = nombre;
}

// Agregar método al prototype
Animal.prototype.saludar = function () {
	console.log(`Hola, soy ${this.nombre}`);
};

const perro = new Animal('Rex');

// 1. Busca 'nombre' en perro → ✅ Encontrado
console.log(perro.nombre); // 'Rex'

// 2. Busca 'saludar' en perro → ❌ No encontrado
// 3. Busca 'saludar' en Animal.prototype → ✅ Encontrado
perro.saludar(); // 'Hola, soy Rex'

// 4. Busca 'toString' en perro → ❌
// 5. Busca en Animal.prototype → ❌
// 6. Busca en Object.prototype → ✅ Encontrado
console.log(perro.toString()); // '[object Object]'
```

### Visualización de la Prototype Chain

```javascript
function Vehiculo(tipo) {
	this.tipo = tipo;
}

Vehiculo.prototype.moverse = function () {
	console.log('El vehículo se mueve');
};

const coche = new Vehiculo('terrestre');

// Cadena de prototipos:
console.log(coche.__proto__ === Vehiculo.prototype); // true
console.log(Vehiculo.prototype.__proto__ === Object.prototype); // true
console.log(Object.prototype.__proto__ === null); // true

// Visualización:
// coche → Vehiculo.prototype → Object.prototype → null
```

### Métodos de Prototype

```javascript
// Object.getPrototypeOf() - Obtener el prototype de un objeto
const prototipo = Object.getPrototypeOf(coche);
console.log(prototipo === Vehiculo.prototype); // true

// Object.setPrototypeOf() - Cambiar el prototype (NO RECOMENDADO)
const nuevoProto = { metodo: () => console.log('Nuevo método') };
Object.setPrototypeOf(coche, nuevoProto); // Afecta performance

// hasOwnProperty() - Verifica si la propiedad es propia (no heredada)
console.log(coche.hasOwnProperty('tipo')); // true
console.log(coche.hasOwnProperty('moverse')); // false (está en prototype)

// isPrototypeOf() - Verifica si un objeto está en la cadena
console.log(Vehiculo.prototype.isPrototypeOf(coche)); // true
console.log(Object.prototype.isPrototypeOf(coche)); // true
```

### ⚠️ Diferencia: \_\_proto\_\_ vs prototype

```javascript
function Persona(nombre) {
	this.nombre = nombre;
}

const juan = new Persona('Juan');

// prototype: Propiedad de las FUNCIONES constructoras
console.log(Persona.prototype); // Objeto con propiedades compartidas

// __proto__: Propiedad de las INSTANCIAS (objetos)
console.log(juan.__proto__); // Referencia al prototype del constructor

// Son el mismo objeto:
console.log(juan.__proto__ === Persona.prototype); // true
```

**Regla de oro**:

- `prototype` → Solo en funciones constructoras
- `__proto__` → En todos los objetos (referencia al prototype del constructor)

---

## 2. Constructor Functions

### ¿Qué son?

Las **constructor functions** son funciones normales usadas con `new` para crear objetos.

```javascript
// Constructor Function (PascalCase por convención)
function Persona(nombre, edad) {
	// 'this' se refiere al nuevo objeto creado
	this.nombre = nombre;
	this.edad = edad;

	// ❌ MAL: No definir métodos aquí (se duplican en cada instancia)
	// this.saludar = function() { console.log('Hola'); };
}

// ✅ BIEN: Métodos en el prototype (compartidos)
Persona.prototype.saludar = function () {
	console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años`);
};

Persona.prototype.cumpleanios = function () {
	this.edad++;
	console.log(`¡Feliz cumpleaños! Ahora tengo ${this.edad} años`);
};

// Crear instancias con 'new'
const juan = new Persona('Juan', 25);
const maria = new Persona('María', 30);

juan.saludar(); // 'Hola, soy Juan y tengo 25 años'
maria.saludar(); // 'Hola, soy María y tengo 30 años'

// Métodos compartidos (mismo objeto en memoria)
console.log(juan.saludar === maria.saludar); // true
```

### ¿Qué hace `new`?

Cuando usas `new Constructor()`, JavaScript:

1. Crea un nuevo objeto vacío: `{}`
2. Establece el `__proto__` del objeto al `Constructor.prototype`
3. Ejecuta el constructor con `this` apuntando al nuevo objeto
4. Retorna el nuevo objeto (a menos que el constructor retorne otro objeto)

```javascript
// Simulación de lo que hace 'new'
function simularNew(Constructor, ...args) {
	// 1. Crear objeto vacío
	const obj = {};

	// 2. Establecer prototype
	Object.setPrototypeOf(obj, Constructor.prototype);

	// 3. Ejecutar constructor
	const resultado = Constructor.apply(obj, args);

	// 4. Retornar objeto (o resultado si es objeto)
	return typeof resultado === 'object' && resultado !== null
		? resultado
		: obj;
}

// Uso
const persona = simularNew(Persona, 'Ana', 28);
persona.saludar(); // Funciona igual que con 'new'
```

### ⚠️ Olvidar `new`

```javascript
function Coche(marca) {
	this.marca = marca; // 'this' apunta a window/global si no usas 'new'
}

// ❌ Sin 'new' - ERROR
const coche1 = Coche('Toyota'); // this = window (modo no estricto)
console.log(coche1); // undefined
console.log(window.marca); // 'Toyota' (¡variable global!)

// ✅ Con 'new' - CORRECTO
const coche2 = new Coche('Honda');
console.log(coche2.marca); // 'Honda'
```

**Solución**: Verificar el uso de `new`

```javascript
function CocheSeguro(marca) {
	// Verificar si se llamó con 'new'
	if (!(this instanceof CocheSeguro)) {
		return new CocheSeguro(marca);
	}

	this.marca = marca;
}

// Ahora funciona con o sin 'new'
const coche3 = CocheSeguro('Mazda'); // Funciona
console.log(coche3.marca); // 'Mazda'
```

### Propiedades del Constructor

```javascript
function Producto(nombre, precio) {
	this.nombre = nombre;
	this.precio = precio;
}

const laptop = new Producto('Laptop', 1000);

// constructor: Referencia a la función constructora
console.log(laptop.constructor === Producto); // true
console.log(laptop.constructor.name); // 'Producto'

// Crear nuevas instancias usando el constructor
const tablet = new laptop.constructor('Tablet', 500);
console.log(tablet.nombre); // 'Tablet'
```

---

## 3. ES6 Classes

### Sintaxis Básica

Las **clases** son azúcar sintáctico sobre constructor functions y prototypes.

```javascript
// ES6 Class
class Persona {
	// Constructor (se ejecuta al crear instancia)
	constructor(nombre, edad) {
		this.nombre = nombre;
		this.edad = edad;
	}

	// Métodos (se agregan al prototype automáticamente)
	saludar() {
		console.log(`Hola, soy ${this.nombre}`);
	}

	cumpleanios() {
		this.edad++;
		console.log(`Ahora tengo ${this.edad} años`);
	}

	// Método que retorna valor
	getInfo() {
		return `${this.nombre} tiene ${this.edad} años`;
	}
}

// Crear instancias (igual que constructor functions)
const juan = new Persona('Juan', 25);
const maria = new Persona('María', 30);

juan.saludar(); // 'Hola, soy Juan'
maria.cumpleanios(); // 'Ahora tengo 31 años'
console.log(juan.getInfo()); // 'Juan tiene 25 años'
```

### Características de las Clases

```javascript
class Coche {
	constructor(marca, modelo, año) {
		// Propiedades de instancia
		this.marca = marca;
		this.modelo = modelo;
		this.año = año;
		this.kilometraje = 0;
	}

	// Método
	conducir(km) {
		this.kilometraje += km;
		return `Conducido ${km}km. Total: ${this.kilometraje}km`;
	}

	// Método con lógica
	getEdad() {
		const añoActual = new Date().getFullYear();
		return añoActual - this.año;
	}

	// Método que usa otros métodos
	getDescripcion() {
		return `${this.marca} ${this.modelo} (${this.getEdad()} años)`;
	}
}

const coche = new Coche('Toyota', 'Corolla', 2020);
console.log(coche.conducir(100)); // 'Conducido 100km. Total: 100km'
console.log(coche.getDescripcion()); // 'Toyota Corolla (5 años)'
```

### Class Expressions

Al igual que las funciones, las clases pueden ser expresiones:

```javascript
// Named class expression
const Rectangulo = class Rect {
	constructor(ancho, alto) {
		this.ancho = ancho;
		this.alto = alto;
	}

	getArea() {
		return this.ancho * this.alto;
	}
};

const rect = new Rectangulo(10, 5);
console.log(rect.getArea()); // 50

// Anonymous class expression
const Circulo = class {
	constructor(radio) {
		this.radio = radio;
	}

	getArea() {
		return Math.PI * this.radio ** 2;
	}
};

const circulo = new Circulo(5);
console.log(circulo.getArea().toFixed(2)); // 78.54
```

### ⚠️ Diferencias: Classes vs Constructor Functions

```javascript
// 1. Las clases NO se elevan (hoisting)
// ❌ Error: Cannot access 'MiClase' before initialization
// const obj = new MiClase();
class MiClase {}

// 2. El código en clases está en modo estricto automáticamente
class Estricta {
	constructor() {
		// 'use strict' implícito
		// octales = 0755; // Error en modo estricto
	}
}

// 3. Los métodos de clase no son enumerables
class Persona {
	constructor(nombre) {
		this.nombre = nombre;
	}
	saludar() {}
}

const p = new Persona('Ana');
console.log(Object.keys(p)); // ['nombre'] - saludar no aparece

// 4. Las clases deben llamarse con 'new'
// ❌ Error: Class constructor cannot be invoked without 'new'
// Persona('Juan');
```

---

## 4. Herencia

### extends y super

La herencia permite crear clases basadas en otras clases.

```javascript
// Clase base (padre/superclase)
class Animal {
	constructor(nombre, edad) {
		this.nombre = nombre;
		this.edad = edad;
	}

	comer() {
		console.log(`${this.nombre} está comiendo`);
	}

	dormir() {
		console.log(`${this.nombre} está durmiendo`);
	}

	getInfo() {
		return `${this.nombre} tiene ${this.edad} años`;
	}
}

// Clase derivada (hijo/subclase)
class Perro extends Animal {
	constructor(nombre, edad, raza) {
		// super() DEBE llamarse antes de usar 'this'
		super(nombre, edad); // Llama al constructor de Animal

		// Propiedades adicionales
		this.raza = raza;
	}

	// Método nuevo (específico de Perro)
	ladrar() {
		console.log(`${this.nombre} dice: ¡Guau guau!`);
	}

	// Sobrescribir método (override)
	getInfo() {
		// Llamar al método del padre con super
		const infoBase = super.getInfo();
		return `${infoBase} y es un ${this.raza}`;
	}
}

const perro = new Perro('Rex', 3, 'Labrador');

// Métodos heredados
perro.comer(); // 'Rex está comiendo'
perro.dormir(); // 'Rex está durmiendo'

// Métodos propios
perro.ladrar(); // 'Rex dice: ¡Guau guau!'

// Método sobrescrito
console.log(perro.getInfo()); // 'Rex tiene 3 años y es un Labrador'
```

### Herencia Multinivel

```javascript
// Nivel 1: Base
class SerVivo {
	constructor(nombre) {
		this.nombre = nombre;
		this.vivo = true;
	}

	respirar() {
		console.log(`${this.nombre} está respirando`);
	}
}

// Nivel 2: Deriva de SerVivo
class Animal extends SerVivo {
	constructor(nombre, tipo) {
		super(nombre);
		this.tipo = tipo;
	}

	moverse() {
		console.log(`${this.nombre} se está moviendo`);
	}
}

// Nivel 3: Deriva de Animal
class Gato extends Animal {
	constructor(nombre, raza) {
		super(nombre, 'felino');
		this.raza = raza;
	}

	maullar() {
		console.log(`${this.nombre} dice: ¡Miau!`);
	}
}

const gato = new Gato('Mishi', 'Siamés');

// Métodos de todos los niveles
gato.respirar(); // De SerVivo
gato.moverse(); // De Animal
gato.maullar(); // De Gato

console.log(gato.vivo); // true (de SerVivo)
console.log(gato.tipo); // 'felino' (de Animal)
console.log(gato.raza); // 'Siamés' (de Gato)
```

### super en Métodos

```javascript
class Empleado {
	constructor(nombre, salario) {
		this.nombre = nombre;
		this.salario = salario;
	}

	getSalarioAnual() {
		return this.salario * 12;
	}

	getDescripcion() {
		return `${this.nombre} - Salario: $${this.salario}`;
	}
}

class Gerente extends Empleado {
	constructor(nombre, salario, departamento) {
		super(nombre, salario);
		this.departamento = departamento;
		this.bonus = 0;
	}

	setBonus(cantidad) {
		this.bonus = cantidad;
	}

	// Sobrescribir con super
	getSalarioAnual() {
		// Llamar método del padre
		const salarioBase = super.getSalarioAnual();
		// Agregar bonus
		return salarioBase + this.bonus;
	}

	getDescripcion() {
		// Reutilizar descripción del padre
		const descBase = super.getDescripcion();
		return `${descBase} | Depto: ${this.departamento}`;
	}
}

const gerente = new Gerente('Ana', 5000, 'Ventas');
gerente.setBonus(10000);

console.log(gerente.getSalarioAnual()); // 70000 (60000 + 10000)
console.log(gerente.getDescripcion()); // 'Ana - Salario: $5000 | Depto: Ventas'
```

### ⚠️ Reglas de super

```javascript
class Base {
	constructor(valor) {
		this.valor = valor;
	}
}

class Derivada extends Base {
	constructor(valor, extra) {
		// ❌ ERROR: Debe llamar super() antes de usar 'this'
		// this.extra = extra; // ReferenceError

		// ✅ CORRECTO: super() primero
		super(valor);
		this.extra = extra; // Ahora sí
	}

	metodo() {
		// super.metodo() - Para llamar métodos del padre
		// super.propiedad - Para acceder a propiedades del padre
	}
}
```

---

## 5. Getters y Setters

### Sintaxis

Los **getters** y **setters** permiten controlar el acceso a propiedades.

```javascript
class Persona {
	constructor(nombre, apellido) {
		this._nombre = nombre; // _ indica "privado por convención"
		this._apellido = apellido;
	}

	// Getter: Se accede como propiedad (sin paréntesis)
	get nombreCompleto() {
		return `${this._nombre} ${this._apellido}`;
	}

	// Setter: Se asigna como propiedad
	set nombreCompleto(valor) {
		const partes = valor.split(' ');
		this._nombre = partes[0];
		this._apellido = partes[1];
	}

	get nombre() {
		return this._nombre;
	}

	set nombre(valor) {
		if (valor.length < 2) {
			throw new Error('Nombre debe tener al menos 2 caracteres');
		}
		this._nombre = valor;
	}
}

const persona = new Persona('Juan', 'Pérez');

// Usar getter (sin paréntesis)
console.log(persona.nombreCompleto); // 'Juan Pérez'

// Usar setter (asignación)
persona.nombreCompleto = 'Ana García';
console.log(persona.nombre); // 'Ana'
console.log(persona.apellido); // undefined (porque split solo tiene 2 elementos)

// Validación en setter
try {
	persona.nombre = 'A'; // Error: muy corto
} catch (error) {
	console.log(error.message);
}
```

### Propiedades Calculadas

```javascript
class Rectangulo {
	constructor(ancho, alto) {
		this._ancho = ancho;
		this._alto = alto;
	}

	// Getter para propiedad calculada
	get area() {
		return this._ancho * this._alto;
	}

	get perimetro() {
		return 2 * (this._ancho + this._alto);
	}

	// Setter para actualizar dimensiones proporcionales
	set area(valor) {
		// Mantener proporción
		const factor = Math.sqrt(valor / this.area);
		this._ancho *= factor;
		this._alto *= factor;
	}

	get ancho() {
		return this._ancho;
	}

	set ancho(valor) {
		if (valor <= 0) {
			throw new Error('El ancho debe ser positivo');
		}
		this._ancho = valor;
	}

	get alto() {
		return this._alto;
	}

	set alto(valor) {
		if (valor <= 0) {
			throw new Error('El alto debe ser positivo');
		}
		this._alto = valor;
	}
}

const rect = new Rectangulo(10, 5);
console.log(rect.area); // 50
console.log(rect.perimetro); // 30

// Cambiar dimensión con validación
rect.ancho = 20;
console.log(rect.area); // 100

// Escalar manteniendo proporción
rect.area = 200;
console.log(rect.ancho.toFixed(2)); // 28.28
console.log(rect.alto.toFixed(2)); // 7.07
```

### Validaciones con Setters

```javascript
class CuentaBancaria {
	constructor(titular, saldoInicial = 0) {
		this._titular = titular;
		this._saldo = saldoInicial;
		this._transacciones = [];
	}

	get saldo() {
		return this._saldo;
	}

	// No hay setter para saldo (solo se modifica con depositar/retirar)

	get titular() {
		return this._titular;
	}

	set titular(valor) {
		if (typeof valor !== 'string' || valor.trim() === '') {
			throw new Error('Titular inválido');
		}
		this._titular = valor;
	}

	depositar(cantidad) {
		if (cantidad <= 0) {
			throw new Error('Cantidad debe ser positiva');
		}
		this._saldo += cantidad;
		this._transacciones.push({
			tipo: 'depósito',
			cantidad,
			fecha: new Date(),
		});
	}

	retirar(cantidad) {
		if (cantidad <= 0) {
			throw new Error('Cantidad debe ser positiva');
		}
		if (cantidad > this._saldo) {
			throw new Error('Saldo insuficiente');
		}
		this._saldo -= cantidad;
		this._transacciones.push({
			tipo: 'retiro',
			cantidad,
			fecha: new Date(),
		});
	}

	get historial() {
		return [...this._transacciones]; // Copia para evitar modificaciones
	}
}

const cuenta = new CuentaBancaria('Juan Pérez', 1000);

// Getter
console.log(cuenta.saldo); // 1000

// Métodos con validación
cuenta.depositar(500);
console.log(cuenta.saldo); // 1500

try {
	cuenta.retirar(2000); // Error: saldo insuficiente
} catch (error) {
	console.log(error.message);
}

// Historial (getter que retorna array)
console.log(cuenta.historial.length); // 1 transacción
```

---

## 6. Static Methods y Properties

### Métodos Estáticos

Los **métodos estáticos** pertenecen a la clase, no a las instancias.

```javascript
class Matematica {
	// Método estático (se llama con la clase, no con instancias)
	static suma(a, b) {
		return a + b;
	}

	static resta(a, b) {
		return a - b;
	}

	static factorial(n) {
		if (n === 0 || n === 1) return 1;
		return n * Matematica.factorial(n - 1);
	}

	static esPrimo(num) {
		if (num < 2) return false;
		for (let i = 2; i <= Math.sqrt(num); i++) {
			if (num % i === 0) return false;
		}
		return true;
	}
}

// Llamar métodos estáticos con la clase
console.log(Matematica.suma(5, 3)); // 8
console.log(Matematica.factorial(5)); // 120
console.log(Matematica.esPrimo(17)); // true

// ❌ No se pueden llamar desde instancias
const mat = new Matematica();
// mat.suma(1, 2); // Error: mat.suma is not a function
```

### Propiedades Estáticas

```javascript
class Configuracion {
	// Propiedad estática
	static apiUrl = 'https://api.ejemplo.com';
	static timeout = 5000;
	static version = '1.0.0';

	static get baseUrl() {
		return `${this.apiUrl}/v${this.version.split('.')[0]}`;
	}

	static actualizarUrl(nuevaUrl) {
		this.apiUrl = nuevaUrl;
	}
}

// Acceder a propiedades estáticas
console.log(Configuracion.apiUrl); // 'https://api.ejemplo.com'
console.log(Configuracion.baseUrl); // 'https://api.ejemplo.com/v1'

// Modificar propiedades estáticas
Configuracion.actualizarUrl('https://nueva-api.com');
console.log(Configuracion.apiUrl); // 'https://nueva-api.com'
```

### Uso Práctico: Factory Methods

```javascript
class Persona {
	constructor(nombre, edad, email) {
		this.nombre = nombre;
		this.edad = edad;
		this.email = email;
	}

	// Método estático factory
	static fromJSON(json) {
		const data = JSON.parse(json);
		return new Persona(data.nombre, data.edad, data.email);
	}

	static fromObject(obj) {
		return new Persona(obj.nombre, obj.edad, obj.email);
	}

	static fromArray([nombre, edad, email]) {
		return new Persona(nombre, edad, email);
	}

	// Método estático de validación
	static validarEmail(email) {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	}
}

// Usar factory methods
const p1 = Persona.fromJSON(
	'{"nombre":"Ana","edad":25,"email":"ana@mail.com"}',
);
const p2 = Persona.fromObject({
	nombre: 'Juan',
	edad: 30,
	email: 'juan@mail.com',
});
const p3 = Persona.fromArray(['María', 28, 'maria@mail.com']);

console.log(p1.nombre); // 'Ana'
console.log(Persona.validarEmail('test@ejemplo.com')); // true
```

### Contador de Instancias

```javascript
class Usuario {
	static contador = 0; // Propiedad estática
	static usuarios = []; // Array estático

	constructor(nombre) {
		this.nombre = nombre;
		this.id = ++Usuario.contador; // Incrementar contador
		Usuario.usuarios.push(this); // Agregar a array estático
	}

	static getTotal() {
		return Usuario.contador;
	}

	static getTodos() {
		return Usuario.usuarios;
	}

	static buscarPorId(id) {
		return Usuario.usuarios.find((u) => u.id === id);
	}

	static buscarPorNombre(nombre) {
		return Usuario.usuarios.filter((u) =>
			u.nombre.toLowerCase().includes(nombre.toLowerCase()),
		);
	}
}

const u1 = new Usuario('Ana');
const u2 = new Usuario('Juan');
const u3 = new Usuario('María');

console.log(Usuario.getTotal()); // 3
console.log(Usuario.buscarPorId(2)); // Usuario { nombre: 'Juan', id: 2 }
console.log(Usuario.buscarPorNombre('a')); // [Ana, María]
```

---

## 7. Private Fields

### Sintaxis con

Los **campos privados** (# prefix) son verdaderamente privados y no accesibles fuera de la clase.

```javascript
class CuentaBancaria {
	// Campos privados (con #)
	#saldo;
	#pin;

	// Campo público
	titular;

	constructor(titular, saldoInicial, pin) {
		this.titular = titular;
		this.#saldo = saldoInicial;
		this.#pin = pin;
	}

	// Método privado
	#verificarPin(pin) {
		return this.#pin === pin;
	}

	// Métodos públicos que usan campos privados
	getSaldo(pin) {
		if (!this.#verificarPin(pin)) {
			throw new Error('PIN incorrecto');
		}
		return this.#saldo;
	}

	depositar(cantidad) {
		if (cantidad <= 0) {
			throw new Error('Cantidad inválida');
		}
		this.#saldo += cantidad;
		return `Nuevo saldo: $${this.#saldo}`;
	}

	retirar(cantidad, pin) {
		if (!this.#verificarPin(pin)) {
			throw new Error('PIN incorrecto');
		}
		if (cantidad > this.#saldo) {
			throw new Error('Saldo insuficiente');
		}
		this.#saldo -= cantidad;
		return `Retirado: $${cantidad}. Saldo: $${this.#saldo}`;
	}

	cambiarPin(pinActual, pinNuevo) {
		if (!this.#verificarPin(pinActual)) {
			throw new Error('PIN actual incorrecto');
		}
		this.#pin = pinNuevo;
		return 'PIN actualizado correctamente';
	}
}

const cuenta = new CuentaBancaria('Juan Pérez', 1000, '1234');

// ✅ Acceder a campos públicos
console.log(cuenta.titular); // 'Juan Pérez'

// ❌ No se puede acceder a campos privados
// console.log(cuenta.#saldo); // SyntaxError: Private field '#saldo'
// cuenta.#pin; // SyntaxError

// ✅ Usar métodos públicos
console.log(cuenta.getSaldo('1234')); // 1000
console.log(cuenta.depositar(500)); // 'Nuevo saldo: $1500'
console.log(cuenta.retirar(200, '1234')); // 'Retirado: $200. Saldo: $1300'

// ❌ PIN incorrecto
try {
	cuenta.getSaldo('0000'); // Error: PIN incorrecto
} catch (error) {
	console.log(error.message);
}
```

### Private Getters y Setters

```javascript
class Empleado {
	#nombre;
	#salario;
	#nivel;

	constructor(nombre, salarioBase) {
		this.#nombre = nombre;
		this.#salario = salarioBase;
		this.#nivel = 1;
	}

	// Getter privado
	get #salarioConBonificacion() {
		return this.#salario * (1 + this.#nivel * 0.1);
	}

	// Setter privado
	set #incrementarNivel(cantidad) {
		this.#nivel += cantidad;
		if (this.#nivel > 10) this.#nivel = 10;
	}

	// Métodos públicos que usan privados
	getNombre() {
		return this.#nombre;
	}

	getSalarioTotal() {
		return this.#salarioConBonificacion;
	}

	promocionar() {
		this.#incrementarNivel = 1;
		return `${this.#nombre} promovido a nivel ${this.#nivel}`;
	}

	getInfo() {
		return {
			nombre: this.#nombre,
			nivel: this.#nivel,
			salarioBase: this.#salario,
			salarioTotal: this.#salarioConBonificacion,
		};
	}
}

const emp = new Empleado('Ana García', 3000);
console.log(emp.getSalarioTotal()); // 3300 (3000 + 10%)
console.log(emp.promocionar()); // 'Ana García promovido a nivel 2'
console.log(emp.getSalarioTotal()); // 3600 (3000 + 20%)
console.log(emp.getInfo());
// { nombre: 'Ana García', nivel: 2, salarioBase: 3000, salarioTotal: 3600 }
```

### Comparación: # vs \_ (Private vs Convención)

```javascript
class Ejemplo {
	// Convención (NO es privado)
	_propiedadPrivada = 'valor';

	// Verdaderamente privado
	#propiedadPrivada = 'valor';

	// Public field
	propiedadPublica = 'valor';
}

const obj = new Ejemplo();

// _propiedad: Accesible (solo convención)
console.log(obj._propiedadPrivada); // 'valor' (funciona pero no deberías)

// #propiedad: NO accesible (error)
// console.log(obj.#propiedadPrivada); // SyntaxError

// Propiedad pública: Accesible
console.log(obj.propiedadPublica); // 'valor'
```

**Cuándo usar cada uno**:

- `#campo` → Cuando necesitas privacidad REAL (datos sensibles)
- `_campo` → Cuando quieres indicar "interno" pero permitir acceso si es necesario
- `campo` → Cuando la propiedad es parte de la API pública

---

## 8. instanceof y Object.create()

### instanceof Operator

Verifica si un objeto es instancia de una clase específica.

```javascript
class Animal {}
class Perro extends Animal {}
class Gato extends Animal {}

const perro = new Perro();
const gato = new Gato();

// instanceof verifica la cadena de prototipos
console.log(perro instanceof Perro); // true
console.log(perro instanceof Animal); // true (herencia)
console.log(perro instanceof Object); // true (todo hereda de Object)

console.log(perro instanceof Gato); // false

// Funciona con tipos built-in
console.log([] instanceof Array); // true
console.log({} instanceof Object); // true
console.log(new Date() instanceof Date); // true

// Verificar múltiples tipos
function procesarAnimal(animal) {
	if (animal instanceof Perro) {
		console.log('Es un perro');
	} else if (animal instanceof Gato) {
		console.log('Es un gato');
	} else if (animal instanceof Animal) {
		console.log('Es otro tipo de animal');
	} else {
		console.log('No es un animal');
	}
}

procesarAnimal(perro); // 'Es un perro'
procesarAnimal(gato); // 'Es un gato'
```

### Object.create()

Crea un objeto con un prototipo específico.

```javascript
// Objeto prototipo
const animalProto = {
	comer() {
		console.log(`${this.nombre} está comiendo`);
	},
	dormir() {
		console.log(`${this.nombre} está durmiendo`);
	},
};

// Crear objeto con Object.create()
const perro = Object.create(animalProto);
perro.nombre = 'Rex';
perro.raza = 'Labrador';

perro.comer(); // 'Rex está comiendo'
perro.dormir(); // 'Rex está durmiendo'

// Verificar prototype
console.log(Object.getPrototypeOf(perro) === animalProto); // true
console.log(perro.hasOwnProperty('nombre')); // true (propio)
console.log(perro.hasOwnProperty('comer')); // false (del prototype)
```

### Herencia con Object.create()

```javascript
// Patrón de herencia sin clases
const persona = {
	saludar() {
		console.log(`Hola, soy ${this.nombre}`);
	},
	getInfo() {
		return `${this.nombre}, ${this.edad} años`;
	},
};

const empleado = Object.create(persona);
empleado.trabajar = function () {
	console.log(`${this.nombre} está trabajando`);
};
empleado.getSalario = function () {
	return this.salario;
};

// Crear instancia
const juan = Object.create(empleado);
juan.nombre = 'Juan';
juan.edad = 30;
juan.salario = 3000;

juan.saludar(); // De persona
juan.trabajar(); // De empleado
console.log(juan.getInfo()); // De persona
console.log(juan.getSalario()); // De empleado

// Cadena de prototipos:
// juan → empleado → persona → Object.prototype → null
```

### Factory con Object.create()

```javascript
function crearPersona(nombre, edad) {
	// Prototype compartido
	const personaProto = {
		saludar() {
			console.log(`Hola, soy ${this.nombre}`);
		},
		cumpleanios() {
			this.edad++;
			console.log(`Ahora tengo ${this.edad} años`);
		},
	};

	// Crear objeto con prototype
	const persona = Object.create(personaProto);
	persona.nombre = nombre;
	persona.edad = edad;

	return persona;
}

const p1 = crearPersona('Ana', 25);
const p2 = crearPersona('Juan', 30);

p1.saludar(); // 'Hola, soy Ana'
p2.cumpleanios(); // 'Ahora tengo 31 años'

// Comparten el mismo prototype
console.log(Object.getPrototypeOf(p1) === Object.getPrototypeOf(p2)); // true
```

---

## 9. this Keyword

### Las 4 Reglas de this

JavaScript determina el valor de `this` según cómo se llama la función.

#### 1. Default Binding (Por defecto)

```javascript
function mostrarThis() {
	console.log(this);
}

// En modo no estricto: this = window/global
// En modo estricto: this = undefined
mostrarThis(); // window (o undefined en 'use strict')

('use strict');
function mostrarThisEstricto() {
	console.log(this); // undefined
}
```

#### 2. Implicit Binding (Implícito - Objeto)

```javascript
const persona = {
	nombre: 'Juan',
	saludar() {
		console.log(`Hola, soy ${this.nombre}`);
		console.log(this); // El objeto 'persona'
	},
};

persona.saludar(); // 'this' = persona
// 'Hola, soy Juan'
```

#### 3. Explicit Binding (Explícito - call, apply, bind)

```javascript
function presentarse(saludo, extra) {
	console.log(`${saludo}, soy ${this.nombre}. ${extra}`);
}

const persona1 = { nombre: 'Ana' };
const persona2 = { nombre: 'Juan' };

// call(thisArg, arg1, arg2, ...)
presentarse.call(persona1, 'Hola', '¿Cómo estás?');
// 'Hola, soy Ana. ¿Cómo estás?'

// apply(thisArg, [args])
presentarse.apply(persona2, ['Buenos días', 'Encantado']);
// 'Buenos días, soy Juan. Encantado'

// bind(thisArg) - Retorna nueva función
const saludarAna = presentarse.bind(persona1);
saludarAna('Hey', 'Todo bien?');
// 'Hey, soy Ana. Todo bien?'
```

#### 4. new Binding (Constructor)

```javascript
function Persona(nombre) {
	this.nombre = nombre;
	console.log(this); // El nuevo objeto creado
}

const persona = new Persona('María');
// this = { nombre: 'María' }
```

### Precedencia de las Reglas

```javascript
// Orden de precedencia (mayor a menor):
// 1. new binding
// 2. explicit binding (call, apply, bind)
// 3. implicit binding (objeto.método)
// 4. default binding

function test() {
	console.log(this.valor);
}

const obj = {
	valor: 'objeto',
	test: test,
};

const valorBind = { valor: 'bind' };

// 4. Default
test(); // undefined (o error en strict mode)

// 3. Implicit
obj.test(); // 'objeto'

// 2. Explicit (vence a implicit)
obj.test.call(valorBind); // 'bind'

// 1. new (vence a todo)
function Constructora() {
	this.valor = 'constructor';
}
const testBind = Constructora.bind(valorBind);
const instancia = new testBind();
console.log(instancia.valor); // 'constructor' (new venció a bind)
```

### Arrow Functions y this

Las **arrow functions NO tienen su propio this**, heredan el `this` del scope externo.

```javascript
const objeto = {
	nombre: 'Objeto',

	// Método normal
	metodoNormal() {
		console.log('Normal:', this.nombre); // 'Objeto'

		// setTimeout con función normal
		setTimeout(function () {
			console.log('Timeout normal:', this.nombre); // undefined (this = window)
		}, 100);

		// setTimeout con arrow function
		setTimeout(() => {
			console.log('Timeout arrow:', this.nombre); // 'Objeto' (hereda this)
		}, 200);
	},

	// Arrow function como método (❌ NO RECOMENDADO)
	metodoArrow: () => {
		console.log('Arrow method:', this.nombre); // undefined (this = window)
	},
};

objeto.metodoNormal();
objeto.metodoArrow(); // undefined (arrow no tiene this propio)
```

### Soluciones al Problema de this

```javascript
class Boton {
	constructor(texto) {
		this.texto = texto;
		this.clicks = 0;
	}

	// Problema: perder this en callbacks
	manejarClick() {
		this.clicks++;
		console.log(`${this.texto} clickeado ${this.clicks} veces`);
	}

	// Solución 1: Arrow function (recomendado)
	manejarClickArrow = () => {
		this.clicks++;
		console.log(`${this.texto} clickeado ${this.clicks} veces`);
	};

	// Solución 2: Bind en constructor
	constructor2(texto) {
		this.texto = texto;
		this.clicks = 0;
		this.manejarClick = this.manejarClick.bind(this);
	}
}

const boton = new Boton('Mi Botón');

// ❌ Problema: pierde this
const handler = boton.manejarClick;
// handler(); // Error: Cannot read property 'clicks' of undefined

// ✅ Solución 1: Arrow function
const handlerArrow = boton.manejarClickArrow;
handlerArrow(); // Funciona correctamente

// ✅ Solución 2: Bind
const handlerBind = boton.manejarClick.bind(boton);
handlerBind(); // Funciona correctamente
```

### this en Diferentes Contextos

```javascript
class Ejemplo {
	constructor() {
		this.valor = 42;

		// 1. Método normal
		this.metodo1 = function () {
			console.log('Método 1:', this.valor);
		};

		// 2. Arrow function
		this.metodo2 = () => {
			console.log('Método 2:', this.valor);
		};
	}

	// 3. Método de prototipo
	metodo3() {
		console.log('Método 3:', this.valor);
	}

	// 4. Arrow en prototype (❌ NO FUNCIONA)
	// metodo4 = () => {} // Esto no va al prototype
}

const obj = new Ejemplo();

// Todos funcionan cuando se llaman directamente
obj.metodo1(); // 42
obj.metodo2(); // 42
obj.metodo3(); // 42

// Al pasarlos como callbacks
setTimeout(obj.metodo1, 100); // undefined (pierde this)
setTimeout(obj.metodo2, 100); // 42 (arrow mantiene this)
setTimeout(obj.metodo3, 100); // undefined (pierde this)

// Solución para métodos normales
setTimeout(obj.metodo1.bind(obj), 100); // 42
setTimeout(() => obj.metodo3(), 100); // 42
```

---

## 10. Comparación: Prototypes vs Classes

### Sintaxis

```javascript
// CONSTRUCTOR FUNCTION + PROTOTYPE
function Persona(nombre, edad) {
	this.nombre = nombre;
	this.edad = edad;
}

Persona.prototype.saludar = function () {
	console.log(`Hola, soy ${this.nombre}`);
};

Persona.crearDesdeJSON = function (json) {
	const data = JSON.parse(json);
	return new Persona(data.nombre, data.edad);
};

// ES6 CLASS
class PersonaClass {
	constructor(nombre, edad) {
		this.nombre = nombre;
		this.edad = edad;
	}

	saludar() {
		console.log(`Hola, soy ${this.nombre}`);
	}

	static crearDesdeJSON(json) {
		const data = JSON.parse(json);
		return new PersonaClass(data.nombre, data.edad);
	}
}
```

### Equivalencias

| Constructor Function                       | Class ES6                           |
| ------------------------------------------ | ----------------------------------- |
| `function Persona() {}`                    | `class Persona {}`                  |
| `this.propiedad = valor`                   | `this.propiedad = valor`            |
| `Persona.prototype.metodo = function() {}` | `metodo() {}`                       |
| `Persona.metodoEstatico = function() {}`   | `static metodoEstatico() {}`        |
| Herencia con `Object.create()`             | `extends`                           |
| Propiedades por convención `_privado`      | `#privado` (verdaderamente privado) |

### Ventajas y Desventajas

**Constructor Functions + Prototypes**:

- ✅ Más flexible (puedes modificar prototype en runtime)
- ✅ Compatible con navegadores antiguos
- ✅ Más explícito (ves exactamente qué hace)
- ❌ Sintaxis más verbosa
- ❌ Fácil olvidar `new`
- ❌ No hay privacidad real

**ES6 Classes**:

- ✅ Sintaxis más limpia y familiar (similar a otros lenguajes)
- ✅ `super` hace herencia más fácil
- ✅ Privacidad real con `#`
- ✅ Métodos no enumerables por defecto
- ✅ Modo estricto automático
- ❌ Solo azúcar sintáctico (debajo usa prototypes)
- ❌ Menos flexible (no puedes modificar tan fácilmente)
- ❌ Require transpilación para navegadores antiguos

---

## 11. Mejores Prácticas

### ✅ DO (Hacer)

```javascript
// 1. Usar PascalCase para clases
class MiClase {}

// 2. Usar métodos en prototype/class, no en constructor
class Persona {
	constructor(nombre) {
		this.nombre = nombre;
		// ❌ NO: this.saludar = function() {}
	}

	// ✅ SÍ: Método en clase
	saludar() {
		console.log(`Hola, soy ${this.nombre}`);
	}
}

// 3. Llamar super() primero en clases derivadas
class Empleado extends Persona {
	constructor(nombre, cargo) {
		super(nombre); // ✅ Primero
		this.cargo = cargo;
	}
}

// 4. Usar # para privacidad real
class CuentaBancaria {
	#saldo = 0;

	depositar(cantidad) {
		this.#saldo += cantidad;
	}
}

// 5. Usar static para utilidades
class Utilidades {
	static formatearFecha(fecha) {
		return fecha.toLocaleDateString();
	}
}

// 6. Validar en setters
class Usuario {
	#edad;

	set edad(valor) {
		if (valor < 0 || valor > 150) {
			throw new Error('Edad inválida');
		}
		this.#edad = valor;
	}
}
```

### ❌ DON'T (No Hacer)

```javascript
// 1. NO modificar prototypes nativos
// ❌ MAL
Array.prototype.miMetodo = function () {};

// 2. NO olvidar 'new'
// ❌ MAL
const persona = Persona('Juan'); // Sin new

// ✅ BIEN
const persona = new Persona('Juan');

// 3. NO usar arrow functions para métodos de clase
class Objeto {
	// ❌ MAL: No tendrá this correcto
	// metodo = () => {} // Va a la instancia, no al prototype

	// ✅ BIEN
	metodo() {}
}

// 4. NO acceder a this antes de super()
class Derivada extends Base {
	constructor() {
		// ❌ MAL
		// this.propiedad = valor; // Error

		// ✅ BIEN
		super();
		this.propiedad = valor;
	}
}

// 5. NO usar getters/setters para operaciones pesadas
class Clase {
	// ❌ MAL: Getter que hace cálculo pesado
	get datosComplejos() {
		return this.calcularAlgoMuyPesado();
	}

	// ✅ BIEN: Método explícito
	calcularDatosComplejos() {
		return this.calcularAlgoMuyPesado();
	}
}
```

### Convenciones de Nomenclatura

```javascript
class EjemploConvenciones {
	// Público
	propiedadPublica = 'valor';

	// Privado por convención (accesible pero no recomendado)
	_propiedadInterna = 'valor';

	// Privado real (no accesible)
	#propiedadPrivada = 'valor';

	// Constantes (en mayúsculas)
	static MAX_INTENTOS = 3;
	static API_URL = 'https://api.com';

	constructor() {
		// Variables locales (camelCase)
		const variableLocal = 'valor';

		// Propiedades (camelCase)
		this.nombreCompleto = 'Juan Pérez';
	}

	// Métodos (camelCase)
	metodoCamelCase() {}

	// Getters/Setters (sin 'get'/'set' en el nombre)
	get valorCalculado() {
		return this.#propiedadPrivada;
	}

	set valorCalculado(valor) {
		this.#propiedadPrivada = valor;
	}

	// Métodos privados
	#metodoPrivado() {}

	// Métodos estáticos
	static metodoEstatico() {}
}
```

---

## 📚 Resumen de Conceptos Clave

### Prototypes

- Todo objeto tiene un `__proto__` que apunta a su prototype
- Las funciones tienen `prototype` que se usa al crear instancias con `new`
- La búsqueda de propiedades sigue la prototype chain

### Constructor Functions

- Funciones usadas con `new` para crear objetos
- `this` se refiere al nuevo objeto
- Métodos deben ir en el `prototype`, no en el constructor

### ES6 Classes

- Azúcar sintáctico sobre prototypes
- Sintaxis más limpia y familiar
- Soportan herencia con `extends` y `super`

### Herencia

- `extends` crea relación de herencia
- `super()` llama al constructor padre
- `super.metodo()` llama a métodos del padre

### Getters/Setters

- Controlan acceso a propiedades
- Permiten validación y lógica
- Se usan como propiedades (sin paréntesis)

### Static

- Pertenecen a la clase, no a instancias
- Útiles para utilidades y factory methods
- No tienen acceso a `this` de instancias

### Private Fields

- Prefijo `#` para privacidad real
- No accesibles desde fuera de la clase
- Incluye propiedades y métodos

### this

- 4 reglas: default, implicit, explicit, new
- Arrow functions heredan `this` del scope externo
- Usar `bind`, arrow functions o mantener contexto

---

## 🎯 Siguiente Paso

Ahora que dominas POO en JavaScript, estás listo para:

- **Resolver ejercicios prácticos** (ejercicios.js)
- **Crear tu proyecto** (proyecto.js)
- **Avanzar al siguiente tema**: Object Manipulation Avanzada

---

📅 **Creado**: 19 de Octubre de 2025  
📝 **Nivel**: Intermedio  
⏱️ **Tiempo de estudio**: 3-4 horas  
🎯 **Siguiente**: Ejercicios de POO
