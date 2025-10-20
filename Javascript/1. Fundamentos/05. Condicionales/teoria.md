# 🔀 Condicionales en JavaScript

## 🎯 Introducción

Las estructuras condicionales permiten ejecutar diferentes bloques de código según se cumplan o no ciertas condiciones. Son fundamentales para crear programas que tomen decisiones.

---

## 📚 Estructuras Condicionales

### 1. if (Si) 🎯

Ejecuta un bloque de código si la condición es verdadera.

```javascript
// Sintaxis básica
if (condicion) {
	// Código a ejecutar si la condición es true
}

// Ejemplo
const edad = 20;

if (edad >= 18) {
	console.log('Eres mayor de edad');
}
```

**Caso de uso real: Control de acceso**

```javascript
const usuario = {
	nombre: 'Ana',
	edad: 25,
	tieneSuscripcion: true,
	estaActivo: true,
};

if (usuario.tieneSuscripcion) {
	console.log(
		`Bienvenido ${usuario.nombre}, accediendo al contenido premium...`,
	);
}

if (usuario.edad >= 18) {
	console.log('Puede ver contenido para adultos');
}

if (!usuario.estaActivo) {
	console.log('Tu cuenta está inactiva');
}
```

---

### 2. if...else (Si...sino) ↔️

Ejecuta un bloque si la condición es true, otro si es false.

```javascript
// Sintaxis
if (condicion) {
	// Código si es true
} else {
	// Código si es false
}

// Ejemplo
const temperatura = 15;

if (temperatura > 25) {
	console.log('Hace calor, usa ropa ligera');
} else {
	console.log('Hace frío, abrígate');
}
```

**Caso de uso real: Sistema de login**

```javascript
const username = 'admin';
const password = '12345';

const inputUser = 'admin';
const inputPass = '12345';

if (inputUser === username && inputPass === password) {
	console.log('✅ Login exitoso');
	console.log('Redirigiendo al dashboard...');
} else {
	console.log('❌ Credenciales incorrectas');
	console.log('Por favor intenta de nuevo');
}
```

---

### 3. if...else if...else (Múltiples condiciones) 🔢

Para evaluar múltiples condiciones en secuencia.

```javascript
// Sintaxis
if (condicion1) {
	// Código si condicion1 es true
} else if (condicion2) {
	// Código si condicion2 es true
} else if (condicion3) {
	// Código si condicion3 es true
} else {
	// Código si ninguna condición anterior es true
}
```

**Caso de uso real: Sistema de calificaciones**

```javascript
const puntuacion = 85;
let calificacion;

if (puntuacion >= 90) {
	calificacion = 'A - Excelente';
} else if (puntuacion >= 80) {
	calificacion = 'B - Muy bien';
} else if (puntuacion >= 70) {
	calificacion = 'C - Bien';
} else if (puntuacion >= 60) {
	calificacion = 'D - Suficiente';
} else {
	calificacion = 'F - Insuficiente';
}

console.log(`Puntuación: ${puntuacion}`);
console.log(`Calificación: ${calificacion}`);
```

**Ejemplo: Sistema de envío**

```javascript
const totalCompra = 120;
const destino = 'nacional';
let costoEnvio;
let tiempoEntrega;

if (totalCompra >= 100 && destino === 'nacional') {
	costoEnvio = 0;
	tiempoEntrega = '2-3 días';
	console.log('🎉 ¡Envío gratis por compra mayor a $100!');
} else if (destino === 'nacional') {
	costoEnvio = 8.99;
	tiempoEntrega = '3-5 días';
} else if (destino === 'internacional' && totalCompra >= 200) {
	costoEnvio = 25;
	tiempoEntrega = '7-10 días';
} else if (destino === 'internacional') {
	costoEnvio = 35;
	tiempoEntrega = '10-15 días';
} else {
	costoEnvio = 15;
	tiempoEntrega = '5-7 días';
}

console.log(`Costo de envío: $${costoEnvio}`);
console.log(`Tiempo estimado: ${tiempoEntrega}`);
```

---

### 4. switch (Selector) 🎛️

Evalúa una expresión contra múltiples casos. Útil cuando tienes muchas condiciones basadas en el mismo valor.

```javascript
// Sintaxis
switch (expresion) {
	case valor1:
		// Código si expresion === valor1
		break;
	case valor2:
		// Código si expresion === valor2
		break;
	default:
	// Código si no coincide con ningún case
}
```

**⚠️ Importante: No olvides el `break`**

```javascript
// Sin break (fall-through)
const dia = 2;

switch (dia) {
	case 1:
		console.log('Lunes');
	case 2:
		console.log('Martes'); // Se ejecuta
	case 3:
		console.log('Miércoles'); // También se ejecuta (¡problema!)
		break;
	default:
		console.log('Otro día');
}
// Output: Martes, Miércoles

// Con break (correcto)
switch (dia) {
	case 1:
		console.log('Lunes');
		break;
	case 2:
		console.log('Martes');
		break; // Detiene la ejecución
	case 3:
		console.log('Miércoles');
		break;
	default:
		console.log('Otro día');
}
// Output: Martes
```

**Caso de uso real: Menú de opciones**

```javascript
const opcionMenu = 'perfil';

switch (opcionMenu) {
	case 'inicio':
		console.log('📱 Mostrando página de inicio');
		console.log('Cargando últimas publicaciones...');
		break;

	case 'perfil':
		console.log('👤 Mostrando perfil de usuario');
		console.log('Cargando información personal...');
		break;

	case 'mensajes':
		console.log('💬 Mostrando bandeja de mensajes');
		console.log('Tienes 3 mensajes nuevos');
		break;

	case 'configuracion':
		console.log('⚙️ Mostrando configuración');
		break;

	case 'salir':
		console.log('👋 Cerrando sesión...');
		break;

	default:
		console.log('❌ Opción no válida');
}
```

**Casos agrupados**

```javascript
const mes = 'julio';
let estacion;

switch (mes) {
	case 'diciembre':
	case 'enero':
	case 'febrero':
		estacion = 'Invierno';
		break;

	case 'marzo':
	case 'abril':
	case 'mayo':
		estacion = 'Primavera';
		break;

	case 'junio':
	case 'julio':
	case 'agosto':
		estacion = 'Verano';
		break;

	case 'septiembre':
	case 'octubre':
	case 'noviembre':
		estacion = 'Otoño';
		break;

	default:
		estacion = 'Mes inválido';
}

console.log(`${mes} pertenece a ${estacion}`);
```

**Ejemplo: Sistema de permisos**

```javascript
const rol = 'editor';
let permisos = [];

switch (rol) {
	case 'admin':
		permisos.push('eliminar');
		permisos.push('editar');
		permisos.push('crear');
		permisos.push('leer');
		console.log('🔓 Acceso total - Administrador');
		break;

	case 'editor':
		permisos.push('editar');
		permisos.push('crear');
		permisos.push('leer');
		console.log('✏️ Puede editar y crear contenido');
		break;

	case 'autor':
		permisos.push('crear');
		permisos.push('leer');
		console.log('📝 Puede crear contenido');
		break;

	case 'lector':
		permisos.push('leer');
		console.log('👁️ Solo lectura');
		break;

	default:
		console.log('❌ Rol no reconocido - Sin permisos');
}

console.log('Permisos:', permisos.join(', '));
```

---

## 🔄 if vs switch: ¿Cuándo usar cada uno?

### Usa **if/else if** cuando:

- Las condiciones son diferentes entre sí
- Necesitas rangos de valores
- Usas operadores de comparación (>, <, >=, <=)
- Las condiciones son complejas con múltiples operadores lógicos

```javascript
// ✅ BIEN - if/else if
const edad = 25;
const saldo = 1000;

if (edad < 18) {
	console.log('Cuenta junior');
} else if (edad >= 18 && edad < 65 && saldo > 5000) {
	console.log('Cuenta premium');
} else if (edad >= 65) {
	console.log('Cuenta senior');
} else {
	console.log('Cuenta estándar');
}
```

### Usa **switch** cuando:

- Evalúas el mismo valor contra múltiples opciones
- Tienes muchos casos específicos
- Los casos son valores exactos (no rangos)
- Quieres código más legible para múltiples opciones

```javascript
// ✅ BIEN - switch
const metodoPago = 'tarjeta';

switch (metodoPago) {
	case 'efectivo':
		console.log('Pago en efectivo - Descuento 5%');
		break;
	case 'tarjeta':
		console.log('Pago con tarjeta');
		break;
	case 'transferencia':
		console.log('Pago por transferencia');
		break;
	case 'paypal':
		console.log('Pago con PayPal');
		break;
	default:
		console.log('Método no válido');
}
```

---

## 🎯 Condicionales Anidados

Puedes tener condicionales dentro de otros condicionales.

```javascript
const esClienteVIP = true;
const totalCompra = 150;
const tieneCupon = true;
const valorCupon = 20;

if (esClienteVIP) {
	console.log('Cliente VIP identificado');

	if (totalCompra >= 100) {
		console.log('Descuento VIP 15% aplicado');
		let descuento = totalCompra * 0.15;

		if (tieneCupon) {
			console.log(`Cupón adicional de $${valorCupon} aplicado`);
			descuento += valorCupon;
		}

		const totalFinal = totalCompra - descuento;
		console.log(`Total a pagar: $${totalFinal.toFixed(2)}`);
	} else {
		console.log('Compra mínima $100 para descuento VIP');
	}
} else {
	console.log('Cliente regular');

	if (totalCompra >= 50) {
		console.log('Envío gratis aplicado');
	}
}
```

**⚠️ Evita anidar demasiado (más de 3 niveles)**

```javascript
// ❌ MAL - Muy anidado (difícil de leer)
if (condicion1) {
	if (condicion2) {
		if (condicion3) {
			if (condicion4) {
				// Código muy profundo
			}
		}
	}
}

// ✅ BIEN - Retornos tempranos
function validarUsuario(usuario) {
	if (!usuario) {
		console.log('Usuario no encontrado');
		return false;
	}

	if (!usuario.activo) {
		console.log('Usuario inactivo');
		return false;
	}

	if (!usuario.verificado) {
		console.log('Usuario no verificado');
		return false;
	}

	console.log('Usuario válido');
	return true;
}
```

---

## 🎨 Truthy y Falsy en Condicionales

JavaScript convierte automáticamente valores a booleanos en condicionales.

```javascript
// Valores Falsy
if (0) {
} // No se ejecuta
if ('') {
} // No se ejecuta
if (null) {
} // No se ejecuta
if (undefined) {
} // No se ejecuta
if (NaN) {
} // No se ejecuta
if (false) {
} // No se ejecuta

// Valores Truthy (todos los demás)
if (1) {
	console.log('Se ejecuta');
}
if ('texto') {
	console.log('Se ejecuta');
}
if (true) {
	console.log('Se ejecuta');
}
if ([]) {
	console.log('Se ejecuta');
}
if ({}) {
	console.log('Se ejecuta');
}
```

**Caso práctico: Validación de datos**

```javascript
const nombreUsuario = '';
const email = 'usuario@email.com';
const edad = 0; // ¡Cuidado! 0 es falsy pero puede ser válido

// Verificar si hay nombre
if (nombreUsuario) {
	console.log(`Bienvenido ${nombreUsuario}`);
} else {
	console.log('Por favor ingresa tu nombre');
}

// Verificar email
if (email) {
	console.log(`Email registrado: ${email}`);
} else {
	console.log('Email requerido');
}

// Cuidado con números
if (edad) {
	// ¡0 es falsy!
	console.log(`Edad: ${edad}`);
} else {
	console.log('Edad no especificada'); // Se ejecuta aunque edad sea 0
}

// Mejor práctica para números
if (edad !== undefined && edad !== null) {
	console.log(`Edad: ${edad}`);
} else {
	console.log('Edad no especificada');
}
```

---

## 💡 Buenas Prácticas

### 1. Usa comparación estricta (===)

```javascript
// ❌ MAL
if (cantidad == '0') {
}

// ✅ BIEN
if (cantidad === 0) {
}
```

### 2. Condiciones claras y descriptivas

```javascript
// ❌ MAL
if (u && u.a && u.s > 100) {
}

// ✅ BIEN
const usuarioExiste = usuario !== null;
const usuarioActivo = usuario.activo === true;
const saldoSuficiente = usuario.saldo > 100;

if (usuarioExiste && usuarioActivo && saldoSuficiente) {
	// Código claro
}
```

### 3. Evita condiciones negativas complejas

```javascript
// ❌ MAL
if (!(!usuario || !usuario.activo)) {
}

// ✅ BIEN
if (usuario && usuario.activo) {
}
```

### 4. Usa el caso default en switch

```javascript
// ✅ BIEN
switch (opcion) {
	case 1:
		// código
		break;
	case 2:
		// código
		break;
	default:
		console.log('Opción no válida');
}
```

### 5. Extrae condiciones complejas a variables

```javascript
// ❌ MAL
if (
	usuario.edad >= 18 &&
	usuario.pais === 'ES' &&
	(usuario.tipo === 'premium' || usuario.tipo === 'vip') &&
	!usuario.bloqueado
) {
	// código
}

// ✅ BIEN
const esMayorDeEdad = usuario.edad >= 18;
const esDeEspana = usuario.pais === 'ES';
const tieneSuscripcionPremium =
	usuario.tipo === 'premium' || usuario.tipo === 'vip';
const noEstaBloqueado = !usuario.bloqueado;

if (
	esMayorDeEdad &&
	esDeEspana &&
	tieneSuscripcionPremium &&
	noEstaBloqueado
) {
	// Código mucho más legible
}
```

---

## 📊 Tabla Comparativa

| Estructura            | Uso ideal                 | Ejemplo                                        |
| --------------------- | ------------------------- | ---------------------------------------------- |
| `if`                  | Una sola condición        | Verificar si usuario está logueado             |
| `if...else`           | Dos opciones              | Mayor/menor de edad                            |
| `if...else if...else` | Múltiples rangos          | Calificaciones (A, B, C, D, F)                 |
| `switch`              | Múltiples valores exactos | Días de la semana, menús                       |
| Operador ternario     | Asignación simple         | `const tipo = edad >= 18 ? "adulto" : "menor"` |

---

## ✅ Resumen

1. **if** - Para una condición simple
2. **if...else** - Para dos alternativas
3. **if...else if...else** - Para múltiples condiciones secuenciales
4. **switch** - Para múltiples casos con el mismo valor
5. **Comparación estricta** - Siempre usa === y !==
6. **Legibilidad** - Extrae condiciones complejas a variables
7. **Truthy/Falsy** - Entiende las conversiones automáticas
8. **Evita anidar** - Usa retornos tempranos

---

## 🎯 Siguiente Paso

Practica con los ejercicios en `ejercicios.js` y desarrolla el proyecto en `proyecto.js` para dominar las estructuras condicionales.
