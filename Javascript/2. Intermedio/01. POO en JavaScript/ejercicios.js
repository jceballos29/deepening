/*
 * ========================================
 * EJERCICIOS: POO en JavaScript
 * ========================================
 *
 * Temas cubiertos:
 * - Prototypes y Prototype Chain
 * - Constructor Functions
 * - ES6 Classes
 * - Herencia (extends, super)
 * - Getters y Setters
 * - Static methods y properties
 * - Private fields (#)
 * - instanceof y Object.create()
 * - this keyword
 *
 * Instrucciones:
 * 1. Lee cada ejercicio cuidadosamente
 * 2. Implementa la solución debajo del comentario "// Tu código aquí"
 * 3. Verifica tu solución con los casos de prueba
 * 4. No mires la pista a menos que estés atascado
 */

// ============================================
// NIVEL BÁSICO - Prototypes y Constructor Functions
// ============================================

/**
 * Ejercicio 1: Constructor Function Básica
 *
 * Crea una constructor function llamada 'Libro' que:
 * - Acepte parámetros: titulo, autor, paginas
 * - Agregue un método 'leer' al prototype que retorne:
 *   "Leyendo [titulo] de [autor]"
 *
 * Ejemplo:
 * const libro = new Libro('1984', 'George Orwell', 328);
 * libro.leer() → 'Leyendo 1984 de George Orwell'
 */

// Tu código aquí

// Pista: Usa function Libro() {} y Libro.prototype.leer = function() {}

// Pruebas
console.log('--- Ejercicio 1 ---');
// const libro1 = new Libro('El Principito', 'Antoine de Saint-Exupéry', 96);
// console.log(libro1.leer()); // 'Leyendo El Principito de Antoine de Saint-Exupéry'
// console.log(libro1.titulo); // 'El Principito'
// console.log(libro1.paginas); // 96

/**
 * Ejercicio 2: ES6 Class Básica
 *
 * Convierte la constructor function anterior a una ES6 class.
 * Debe tener las mismas propiedades y métodos.
 * Agrega un método 'getInfo' que retorne:
 * "[titulo] - [autor] ([paginas] páginas)"
 */

// Tu código aquí

// Pista: class Libro { constructor() {} metodo() {} }

// Pruebas
console.log('\n--- Ejercicio 2 ---');
// const libro2 = new Libro('Cien años de soledad', 'Gabriel García Márquez', 432);
// console.log(libro2.leer());
// console.log(libro2.getInfo()); // 'Cien años de soledad - Gabriel García Márquez (432 páginas)'

/**
 * Ejercicio 3: Prototype Chain
 *
 * Crea una función 'verificarProtochain' que reciba un objeto
 * y retorne un array con los nombres de todos los prototipos
 * en la cadena hasta llegar a null.
 *
 * Ejemplo:
 * verificarProtochain(libro) → ['Libro', 'Object']
 */

function verificarProtochain(obj) {
	// Tu código aquí
}

// Pista: Usa Object.getPrototypeOf() en un loop hasta llegar a null
// Usa .constructor.name para obtener el nombre

// Pruebas
console.log('\n--- Ejercicio 3 ---');
// const libro3 = new Libro('Don Quijote', 'Cervantes', 1000);
// console.log(verificarProtochain(libro3)); // ['Libro', 'Object']
// console.log(verificarProtochain({})); // ['Object']
// console.log(verificarProtochain([])); // ['Array', 'Object']

/**
 * Ejercicio 4: Getters y Setters
 *
 * Crea una clase 'Rectangulo' con:
 * - Constructor que reciba ancho y alto
 * - Getter 'area' que calcule y retorne el área
 * - Getter 'perimetro' que calcule y retorne el perímetro
 * - Setter 'escalar' que multiplique ancho y alto por un factor
 */

// Tu código aquí

// Pista: get area() { return ... } y set escalar(factor) { this.ancho *= factor }

// Pruebas
console.log('\n--- Ejercicio 4 ---');
// const rect = new Rectangulo(10, 5);
// console.log(rect.area); // 50
// console.log(rect.perimetro); // 30
// rect.escalar = 2;
// console.log(rect.area); // 200

/**
 * Ejercicio 5: Static Methods
 *
 * Crea una clase 'Calculadora' solo con métodos estáticos:
 * - suma(a, b)
 * - resta(a, b)
 * - multiplicacion(a, b)
 * - division(a, b) - debe validar división por cero
 */

// Tu código aquí

// Pista: static metodo() {}

// Pruebas
console.log('\n--- Ejercicio 5 ---');
// console.log(Calculadora.suma(10, 5)); // 15
// console.log(Calculadora.resta(10, 5)); // 5
// console.log(Calculadora.multiplicacion(10, 5)); // 50
// console.log(Calculadora.division(10, 5)); // 2
// console.log(Calculadora.division(10, 0)); // Debe lanzar error o retornar mensaje

// ============================================
// NIVEL INTERMEDIO - Herencia y Private Fields
// ============================================

/**
 * Ejercicio 6: Herencia Básica
 *
 * Crea una clase 'Vehiculo' con:
 * - Constructor: marca, modelo, año
 * - Método: getInfo() que retorne "[marca] [modelo] ([año])"
 *
 * Crea una clase 'Coche' que extienda de Vehiculo:
 * - Constructor adicional: puertas
 * - Sobrescribe getInfo() agregando número de puertas
 * - Método nuevo: arrancar() que retorne "El coche está arrancando"
 */

// Tu código aquí

// Pista: class Coche extends Vehiculo { constructor() { super(...) } }

// Pruebas
console.log('\n--- Ejercicio 6 ---');
// const coche = new Coche('Toyota', 'Corolla', 2020, 4);
// console.log(coche.getInfo()); // 'Toyota Corolla (2020) - 4 puertas'
// console.log(coche.arrancar()); // 'El coche está arrancando'

/**
 * Ejercicio 7: Private Fields
 *
 * Crea una clase 'CuentaBancaria' con:
 * - Campo privado: #saldo (inicializado en 0)
 * - Campo público: titular
 * - Método: depositar(cantidad) - validar que sea > 0
 * - Método: retirar(cantidad) - validar saldo suficiente
 * - Getter: saldo - retornar el saldo (readonly)
 */

// Tu código aquí

// Pista: #saldo es privado, usa this.#saldo

// Pruebas
console.log('\n--- Ejercicio 7 ---');
// const cuenta = new CuentaBancaria('Juan Pérez');
// cuenta.depositar(1000);
// console.log(cuenta.saldo); // 1000
// cuenta.retirar(300);
// console.log(cuenta.saldo); // 700
// cuenta.retirar(1000); // Error: saldo insuficiente

/**
 * Ejercicio 8: instanceof
 *
 * Crea una función 'clasificarObjeto' que reciba un objeto
 * y retorne un string indicando su tipo usando instanceof:
 * - Si es Array: "Es un array"
 * - Si es Date: "Es una fecha"
 * - Si es RegExp: "Es una expresión regular"
 * - Si es Object (pero no ninguno de los anteriores): "Es un objeto"
 * - Caso contrario: "Es un tipo primitivo"
 */

function clasificarObjeto(obj) {
	// Tu código aquí
}

// Pista: Usa instanceof en orden: Array, Date, RegExp, Object

// Pruebas
console.log('\n--- Ejercicio 8 ---');
// console.log(clasificarObjeto([])); // 'Es un array'
// console.log(clasificarObjeto(new Date())); // 'Es una fecha'
// console.log(clasificarObjeto(/test/)); // 'Es una expresión regular'
// console.log(clasificarObjeto({})); // 'Es un objeto'
// console.log(clasificarObjeto(42)); // 'Es un tipo primitivo'

/**
 * Ejercicio 9: Object.create()
 *
 * Crea un objeto 'personaPrototipo' con métodos:
 * - saludar() que retorne "Hola, soy [nombre]"
 * - despedirse() que retorne "Adiós, soy [nombre]"
 *
 * Crea una función factory 'crearPersona(nombre, edad)' que:
 * - Use Object.create() con personaPrototipo
 * - Agregue propiedades nombre y edad
 * - Retorne el objeto creado
 */

// Tu código aquí

// Pista: const persona = Object.create(personaPrototipo); persona.nombre = ...

// Pruebas
console.log('\n--- Ejercicio 9 ---');
// const persona1 = crearPersona('Ana', 25);
// console.log(persona1.saludar()); // 'Hola, soy Ana'
// console.log(persona1.despedirse()); // 'Adiós, soy Ana'
// console.log(persona1.edad); // 25

/**
 * Ejercicio 10: this Keyword - Implicit Binding
 *
 * Crea una clase 'Contador' con:
 * - Propiedad privada: #cuenta (inicia en 0)
 * - Método: incrementar() - aumenta cuenta y retorna this (para chaining)
 * - Método: decrementar() - disminuye cuenta y retorna this
 * - Método: reset() - pone cuenta en 0 y retorna this
 * - Getter: valor - retorna #cuenta
 *
 * Debe permitir method chaining.
 */

// Tu código aquí

// Pista: return this al final de cada método

// Pruebas
console.log('\n--- Ejercicio 10 ---');
// const contador = new Contador();
// contador.incrementar().incrementar().incrementar();
// console.log(contador.valor); // 3
// contador.decrementar().reset();
// console.log(contador.valor); // 0

// ============================================
// NIVEL AVANZADO - Conceptos Combinados
// ============================================

/**
 * Ejercicio 11: Herencia Multinivel
 *
 * Crea una jerarquía de clases:
 *
 * 1. Clase base 'Figura':
 *    - Método abstracto: calcularArea() (lanza error "Debe implementarse")
 *
 * 2. Clase 'FiguraConBorde' extends Figura:
 *    - Propiedad: grosorBorde
 *    - Método: calcularAreaConBorde() que use calcularArea()
 *
 * 3. Clase 'Circulo' extends FiguraConBorde:
 *    - Propiedad: radio
 *    - Implementa: calcularArea() → Math.PI * radio²
 */

// Tu código aquí

// Pista: throw new Error('...') para métodos abstractos

// Pruebas
console.log('\n--- Ejercicio 11 ---');
// const circulo = new Circulo(5, 2);
// console.log(circulo.calcularArea().toFixed(2)); // 78.54
// const figura = new Figura();
// figura.calcularArea(); // Error: "Debe implementarse"

/**
 * Ejercicio 12: Factory Method con Static
 *
 * Crea una clase 'Usuario' con:
 * - Propiedades privadas: #nombre, #email, #rol
 * - Constructor normal
 * - Getters para las propiedades
 * - Static method: fromJSON(json) - crea Usuario desde JSON string
 * - Static method: fromArray([nombre, email, rol]) - crea desde array
 * - Static method: admin(nombre, email) - crea usuario con rol 'admin'
 */

// Tu código aquí

// Pista: static fromJSON(json) { const data = JSON.parse(json); return new Usuario(...) }

// Pruebas
console.log('\n--- Ejercicio 12 ---');
// const u1 = Usuario.fromJSON('{"nombre":"Ana","email":"ana@mail.com","rol":"user"}');
// console.log(u1.nombre); // 'Ana'
// const u2 = Usuario.fromArray(['Juan', 'juan@mail.com', 'user']);
// console.log(u2.email); // 'juan@mail.com'
// const u3 = Usuario.admin('Admin', 'admin@mail.com');
// console.log(u3.rol); // 'admin'

/**
 * Ejercicio 13: Composición vs Herencia
 *
 * En lugar de herencia, usa composición:
 *
 * Crea clases para capacidades:
 * - Nadador: método nadar()
 * - Volador: método volar()
 * - Corredor: método correr()
 *
 * Crea una clase 'Animal' que acepte capacidades en el constructor
 * y exponga sus métodos dinámicamente.
 */

// Tu código aquí

// Pista: Asigna métodos de las capacidades a this en el constructor
// this.nadar = nadador.nadar.bind(nadador) si tiene nadador

// Pruebas
console.log('\n--- Ejercicio 13 ---');
// const pato = new Animal('Pato', [new Nadador(), new Volador()]);
// pato.nadar(); // 'Nadando'
// pato.volar(); // 'Volando'
// pato.correr(); // Error o undefined

/**
 * Ejercicio 14: Proxy Pattern
 *
 * Crea una clase 'BaseDatos' con:
 * - Método: query(sql) que retorna "Ejecutando: [sql]"
 *
 * Crea una clase 'ProxyBaseDatos' que:
 * - Tenga una instancia de BaseDatos
 * - Método: query(sql) que:
 *   1. Valide que sql no esté vacío
 *   2. Loguee "Log: Ejecutando query"
 *   3. Llame al query real de BaseDatos
 *   4. Retorne el resultado
 */

// Tu código aquí

// Pista: class ProxyBaseDatos { constructor() { this.db = new BaseDatos() } }

// Pruebas
console.log('\n--- Ejercicio 14 ---');
// const db = new ProxyBaseDatos();
// console.log(db.query('SELECT * FROM users')); // Log + resultado

/**
 * Ejercicio 15: Singleton Pattern
 *
 * Crea una clase 'ConfiguracionApp' que implemente Singleton:
 * - Solo puede existir una instancia
 * - Tiene propiedades: apiUrl, timeout, version
 * - Método estático: getInstance() que retorna la única instancia
 * - Si se intenta crear con 'new', debe lanzar error
 */

// Tu código aquí

// Pista: Usa una variable privada estática para guardar la instancia
// En el constructor, verifica si ya existe

// Pruebas
console.log('\n--- Ejercicio 15 ---');
// const config1 = ConfiguracionApp.getInstance();
// const config2 = ConfiguracionApp.getInstance();
// console.log(config1 === config2); // true (misma instancia)

/**
 * Ejercicio 16: Mixins
 *
 * Crea funciones mixin que agreguen funcionalidad a clases:
 *
 * - timestampMixin: agrega propiedades createdAt y updatedAt
 * - validationMixin: agrega método validate() que verifica propiedades requeridas
 *
 * Aplica ambos mixins a una clase 'Producto'.
 */

// Tu código aquí

// Pista: function mixin(Base) { return class extends Base { ... } }
// class Producto extends validationMixin(timestampMixin(BaseClass)) {}

// Pruebas
console.log('\n--- Ejercicio 16 ---');
// const producto = new Producto('Laptop', 1000);
// console.log(producto.createdAt instanceof Date); // true
// producto.validate(); // Verifica campos requeridos

/**
 * Ejercicio 17: this con Arrow Functions
 *
 * Crea una clase 'Temporizador' con:
 * - Propiedad privada: #segundos (inicia en 0)
 * - Método: iniciar() que use setInterval para incrementar #segundos cada segundo
 * - Método: detener() que detenga el intervalo
 * - Getter: segundos
 *
 * IMPORTANTE: Usa arrow function en setInterval para mantener this correcto.
 */

// Tu código aquí

// Pista: this.intervalo = setInterval(() => { this.#segundos++ }, 1000)

// Pruebas (comentadas por ser asíncrono)
console.log('\n--- Ejercicio 17 ---');
// const timer = new Temporizador();
// timer.iniciar();
// setTimeout(() => {
//   console.log(timer.segundos); // ~3
//   timer.detener();
// }, 3000);

/**
 * Ejercicio 18: Encadenamiento con Proxy
 *
 * Crea una clase 'Constructor' que permita construir objetos con sintaxis fluida:
 *
 * const persona = new Constructor()
 *   .set('nombre', 'Ana')
 *   .set('edad', 25)
 *   .set('email', 'ana@mail.com')
 *   .build();
 *
 * Método set(key, value) debe retornar this
 * Método build() debe retornar el objeto construido
 */

// Tu código aquí

// Pista: Usa un objeto interno para guardar propiedades

// Pruebas
console.log('\n--- Ejercicio 18 ---');
// const obj = new Constructor()
//   .set('nombre', 'Juan')
//   .set('edad', 30)
//   .build();
// console.log(obj); // { nombre: 'Juan', edad: 30 }

/**
 * Ejercicio 19: Observers Pattern
 *
 * Crea una clase 'Observable' con:
 * - Método: subscribe(observer) - agrega observador
 * - Método: unsubscribe(observer) - remueve observador
 * - Método: notify(data) - notifica a todos los observadores
 *
 * Los observadores deben tener un método update(data).
 */

// Tu código aquí

// Pista: Guarda observadores en un array privado

// Pruebas
console.log('\n--- Ejercicio 19 ---');
// const observable = new Observable();
// const observer1 = { update: (data) => console.log('Observer 1:', data) };
// const observer2 = { update: (data) => console.log('Observer 2:', data) };
// observable.subscribe(observer1);
// observable.subscribe(observer2);
// observable.notify('Hola'); // Ambos reciben 'Hola'

/**
 * Ejercicio 20: Polimorfismo
 *
 * Crea una jerarquía que demuestre polimorfismo:
 *
 * Clase base 'Empleado':
 * - Método: calcularSalario() (abstracto)
 *
 * Clases derivadas:
 * - EmpleadoPorHora: salario = horas * tarifaPorHora
 * - EmpleadoAsalariado: salario fijo
 * - EmpleadoComision: salario = salarioBase + (ventas * comision)
 *
 * Crea una función procesarPlanilla(empleados[]) que calcule el total
 * usando polimorfismo (llamando calcularSalario() sin saber el tipo).
 */

// Tu código aquí

// Pista: Cada subclase sobrescribe calcularSalario() con su lógica

// Pruebas
console.log('\n--- Ejercicio 20 ---');
// const empleados = [
//   new EmpleadoPorHora('Ana', 160, 15),
//   new EmpleadoAsalariado('Juan', 3000),
//   new EmpleadoComision('María', 2000, 10000, 0.05)
// ];
// const total = procesarPlanilla(empleados);
// console.log(total); // Suma de todos los salarios

// ============================================
// 🎯 DESAFÍO FINAL - Sistema de Gestión de Biblioteca
// ============================================

/**
 * Crea un sistema completo de gestión de biblioteca con:
 *
 * 1. Clase 'Publicacion' (abstracta):
 *    - Propiedades: titulo, autor, año
 *    - Método abstracto: getTipo()
 *
 * 2. Clases derivadas:
 *    - Libro extends Publicacion: paginas, isbn
 *    - Revista extends Publicacion: numero, mes
 *    - DVD extends Publicacion: duracion (minutos)
 *
 * 3. Clase 'Miembro':
 *    - Propiedades privadas: #nombre, #id, #prestamos[]
 *    - Métodos: prestar(publicacion), devolver(publicacion)
 *    - Getter: prestamosActivos
 *    - Límite: Máximo 3 préstamos simultáneos
 *
 * 4. Clase 'Biblioteca' (Singleton):
 *    - Propiedades privadas: #catalogo[], #miembros[]
 *    - Métodos: agregarPublicacion, registrarMiembro
 *    - Método: buscar(criterio) que busque por título o autor
 *    - Método: generarReporte() con estadísticas
 *    - Static: getInstance()
 *
 * 5. Implementa:
 *    - Validaciones apropiadas
 *    - Manejo de errores
 *    - Method chaining donde tenga sentido
 *    - Uso de getters/setters
 *    - Métodos estáticos útiles
 *
 * Bonus:
 * - Sistema de multas por retraso
 * - Reservas de publicaciones
 * - Categorías y filtros
 */

// Tu código aquí para el desafío final

// Pruebas del desafío
console.log('\n--- DESAFÍO FINAL ---');
// const biblioteca = Biblioteca.getInstance();

// const libro1 = new Libro('1984', 'George Orwell', 1949, 328, '978-0451524935');
// const revista1 = new Revista('National Geographic', 'Varios', 2024, 156, 'Enero');
// const dvd1 = new DVD('Inception', 'Christopher Nolan', 2010, 148);

// biblioteca.agregarPublicacion(libro1);
// biblioteca.agregarPublicacion(revista1);
// biblioteca.agregarPublicacion(dvd1);

// const miembro1 = new Miembro('Ana García', 'M001');
// biblioteca.registrarMiembro(miembro1);

// miembro1.prestar(libro1);
// console.log(miembro1.prestamosActivos); // 1

// const resultados = biblioteca.buscar('1984');
// console.log(resultados); // [libro1]

// console.log(biblioteca.generarReporte());

// ============================================
// 🎉 ¡Felicitaciones!
// ============================================

/*
 * Has completado los ejercicios de POO en JavaScript.
 *
 * Conceptos dominados:
 * ✅ Prototypes y Prototype Chain
 * ✅ Constructor Functions
 * ✅ ES6 Classes
 * ✅ Herencia (extends, super)
 * ✅ Getters y Setters
 * ✅ Static methods y properties
 * ✅ Private fields (#)
 * ✅ instanceof y Object.create()
 * ✅ this keyword
 * ✅ Patrones de diseño (Singleton, Factory, Observer, etc.)
 *
 * Siguiente paso:
 * - Implementa el proyecto.js
 * - Practica con proyectos reales
 * - Avanza al siguiente tema: Object Manipulation Avanzada
 */
