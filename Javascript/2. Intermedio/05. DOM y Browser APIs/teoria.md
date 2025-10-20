# DOM y Browser APIs

## Índice

1. [¿Qué es el DOM?](#qué-es-el-dom)
2. [Selección de Elementos](#selección-de-elementos)
3. [Manipulación del DOM](#manipulación-del-dom)
4. [Atributos y Propiedades](#atributos-y-propiedades)
5. [Clases y Estilos](#clases-y-estilos)
6. [Creación y Eliminación de Elementos](#creación-y-eliminación-de-elementos)
7. [Eventos del DOM](#eventos-del-dom)
8. [Event Delegation](#event-delegation)
9. [Traversing (Navegación del DOM)](#traversing-navegación-del-dom)
10. [Browser APIs - LocalStorage y SessionStorage](#browser-apis---localstorage-y-sessionstorage)
11. [Browser APIs - Geolocation](#browser-apis---geolocation)
12. [Browser APIs - Web Workers](#browser-apis---web-workers)
13. [Browser APIs - Intersection Observer](#browser-apis---intersection-observer)
14. [Browser APIs - Otras APIs Útiles](#browser-apis---otras-apis-útiles)
15. [Best Practices](#best-practices)

---

## ¿Qué es el DOM?

### Document Object Model

El **DOM (Document Object Model)** es una representación en forma de árbol de un documento HTML. JavaScript puede acceder y manipular el DOM para cambiar dinámicamente el contenido, estructura y estilo de una página web.

```html
<!DOCTYPE html>
<html>
	<head>
		<title>Mi Página</title>
	</head>
	<body>
		<h1>Título</h1>
		<p>Párrafo de texto</p>
	</body>
</html>
```

**Árbol DOM:**

```
document
  └── html
      ├── head
      │   └── title
      │       └── "Mi Página"
      └── body
          ├── h1
          │   └── "Título"
          └── p
              └── "Párrafo de texto"
```

### Nodos del DOM

Existen diferentes tipos de nodos en el DOM:

1. **Element nodes** - Elementos HTML (`<div>`, `<p>`, etc.)
2. **Text nodes** - Contenido de texto
3. **Attribute nodes** - Atributos de elementos
4. **Comment nodes** - Comentarios HTML

```javascript
// Acceder al document
console.log(document); // Objeto Document completo

// Nodo raíz
console.log(document.documentElement); // <html>

// Partes del documento
console.log(document.head); // <head>
console.log(document.body); // <body>

// Información del documento
console.log(document.title); // Título de la página
console.log(document.URL); // URL actual
console.log(document.domain); // Dominio
```

---

## Selección de Elementos

### getElementById()

Selecciona un elemento por su ID (retorna **un** elemento o `null`).

```html
<div id="miDiv">Contenido</div>
```

```javascript
const elemento = document.getElementById('miDiv');
console.log(elemento); // <div id="miDiv">Contenido</div>
console.log(elemento.textContent); // "Contenido"

// Si no existe
const noExiste = document.getElementById('noExiste');
console.log(noExiste); // null
```

### getElementsByClassName()

Selecciona elementos por clase (retorna **HTMLCollection** - live).

```html
<div class="caja">Caja 1</div>
<div class="caja">Caja 2</div>
<div class="caja">Caja 3</div>
```

```javascript
const cajas = document.getElementsByClassName('caja');
console.log(cajas); // HTMLCollection(3) [div.caja, div.caja, div.caja]
console.log(cajas.length); // 3
console.log(cajas[0]); // Primera caja

// Iterar
for (let i = 0; i < cajas.length; i++) {
	console.log(cajas[i].textContent);
}

// Convertir a Array para usar métodos de arrays
const cajasArray = Array.from(cajas);
cajasArray.forEach((caja) => console.log(caja.textContent));
```

### getElementsByTagName()

Selecciona elementos por etiqueta (retorna **HTMLCollection**).

```html
<p>Párrafo 1</p>
<p>Párrafo 2</p>
<p>Párrafo 3</p>
```

```javascript
const parrafos = document.getElementsByTagName('p');
console.log(parrafos); // HTMLCollection(3)

// Seleccionar todos los elementos
const todosElementos = document.getElementsByTagName('*');
console.log(todosElementos.length); // Todos los elementos del DOM
```

### querySelector() ⭐

Selecciona el **primer** elemento que coincida con un selector CSS (retorna **un** elemento o `null`).

```html
<div class="container">
	<p class="texto destacado">Primer párrafo</p>
	<p class="texto">Segundo párrafo</p>
</div>
```

```javascript
// Por clase
const texto = document.querySelector('.texto');
console.log(texto); // Primer elemento con clase "texto"

// Por ID
const container = document.querySelector('#miId');

// Por etiqueta
const primerParrafo = document.querySelector('p');

// Selectores complejos
const destacado = document.querySelector('.texto.destacado');
const dentroContainer = document.querySelector('.container .texto');

// Pseudo-clases
const primerHijo = document.querySelector('div:first-child');
const ultimoParrafo = document.querySelector('p:last-of-type');

// Atributos
const conDataId = document.querySelector('[data-id="123"]');
const inputEmail = document.querySelector('input[type="email"]');
```

### querySelectorAll() ⭐⭐⭐

Selecciona **todos** los elementos que coincidan (retorna **NodeList** - static).

```html
<ul>
	<li class="item">Item 1</li>
	<li class="item">Item 2</li>
	<li class="item">Item 3</li>
</ul>
```

```javascript
const items = document.querySelectorAll('.item');
console.log(items); // NodeList(3)

// NodeList tiene forEach nativo
items.forEach((item, index) => {
	console.log(`${index}: ${item.textContent}`);
});

// También se puede convertir a array
const itemsArray = Array.from(items);
const itemsArray2 = [...items]; // Spread operator

// Métodos de array
itemsArray.map((item) => item.textContent);
itemsArray.filter((item) => item.textContent.includes('2'));

// Selectores avanzados
const pares = document.querySelectorAll('li:nth-child(even)');
const conTexto = document.querySelectorAll('li:not(.vacio)');
```

### Comparación de métodos

| Método                     | Retorna        | Live/Static | Velocidad  |
| -------------------------- | -------------- | ----------- | ---------- |
| `getElementById()`         | Elemento único | N/A         | Muy rápida |
| `getElementsByClassName()` | HTMLCollection | Live        | Rápida     |
| `getElementsByTagName()`   | HTMLCollection | Live        | Rápida     |
| `querySelector()`          | Elemento único | N/A         | Media      |
| `querySelectorAll()`       | NodeList       | Static      | Media      |

**Live vs Static:**

- **Live**: Se actualiza automáticamente si el DOM cambia
- **Static**: No se actualiza (snapshot del momento de la consulta)

```javascript
// Live collection
const divs = document.getElementsByTagName('div');
console.log(divs.length); // 5

// Agregar nuevo div
const nuevoDiv = document.createElement('div');
document.body.appendChild(nuevoDiv);

console.log(divs.length); // 6 (se actualizó automáticamente)

// Static collection
const parrafos = document.querySelectorAll('p');
console.log(parrafos.length); // 3

const nuevoP = document.createElement('p');
document.body.appendChild(nuevoP);

console.log(parrafos.length); // 3 (NO se actualizó)
```

---

## Manipulación del DOM

### textContent vs innerHTML vs innerText

```html
<div id="ejemplo">
	<strong>Texto en negrita</strong>
	<span style="display: none;">Texto oculto</span>
</div>
```

```javascript
const div = document.getElementById('ejemplo');

// textContent - Todo el texto, incluido oculto
console.log(div.textContent);
// "Texto en negrita Texto oculto"

// innerHTML - HTML interno completo
console.log(div.innerHTML);
// "<strong>Texto en negrita</strong> <span style="display: none;">Texto oculto</span>"

// innerText - Solo texto visible
console.log(div.innerText);
// "Texto en negrita" (sin el texto oculto)

// Modificar contenido
div.textContent = 'Nuevo texto'; // Texto plano
div.innerHTML = '<em>Texto en cursiva</em>'; // HTML
div.innerText = 'Solo texto visible';
```

⚠️ **Seguridad**: `innerHTML` puede ser peligroso con contenido de usuario (XSS).

```javascript
// ❌ Peligroso
const userInput = '<img src=x onerror="alert(\'XSS\')">';
div.innerHTML = userInput; // Ejecuta el script!

// ✅ Seguro
div.textContent = userInput; // Muestra como texto literal
```

### Modificar valores de inputs

```html
<input type="text" id="nombre" value="Juan" />
<textarea id="descripcion">Texto inicial</textarea>
<select id="pais">
	<option value="mx">México</option>
	<option value="es">España</option>
</select>
```

```javascript
const nombre = document.getElementById('nombre');
const descripcion = document.getElementById('descripcion');
const pais = document.getElementById('pais');

// Obtener valores
console.log(nombre.value); // "Juan"
console.log(descripcion.value); // "Texto inicial"
console.log(pais.value); // "mx"

// Modificar valores
nombre.value = 'María';
descripcion.value = 'Nueva descripción';
pais.value = 'es';

// Limpiar
nombre.value = '';

// Focus
nombre.focus(); // Dar foco al input
```

---

## Atributos y Propiedades

### getAttribute() y setAttribute()

```html
<a href="https://google.com" id="enlace" data-custom="valor">Link</a>
<img src="imagen.jpg" alt="Descripción" width="200" />
```

```javascript
const enlace = document.getElementById('enlace');
const imagen = document.querySelector('img');

// Obtener atributos
console.log(enlace.getAttribute('href')); // "https://google.com"
console.log(enlace.getAttribute('data-custom')); // "valor"
console.log(imagen.getAttribute('alt')); // "Descripción"

// Establecer atributos
enlace.setAttribute('href', 'https://github.com');
enlace.setAttribute('target', '_blank');
imagen.setAttribute('width', '300');

// Verificar si existe un atributo
console.log(enlace.hasAttribute('href')); // true
console.log(enlace.hasAttribute('title')); // false

// Remover atributo
enlace.removeAttribute('target');

// Listar todos los atributos
console.log(enlace.attributes); // NamedNodeMap
for (let attr of enlace.attributes) {
	console.log(`${attr.name}: ${attr.value}`);
}
```

### Propiedades del DOM vs Atributos HTML

```html
<input type="text" id="email" value="test@example.com" />
```

```javascript
const input = document.getElementById('email');

// Atributo HTML (inicial)
console.log(input.getAttribute('value')); // "test@example.com"

// Propiedad DOM (actual)
console.log(input.value); // "test@example.com"

// Usuario cambia el valor a "new@example.com"
// El atributo NO cambia
console.log(input.getAttribute('value')); // "test@example.com"

// Pero la propiedad SÍ cambia
console.log(input.value); // "new@example.com"

// Acceso directo a propiedades comunes
input.id = 'nuevoId';
input.type = 'email';
input.disabled = true;
input.checked = true; // Para checkboxes y radios
```

### Data Attributes

```html
<div
	id="producto"
	data-id="123"
	data-precio="99.99"
	data-categoria="electronics"
>
	Producto
</div>
```

```javascript
const producto = document.getElementById('producto');

// Acceso mediante getAttribute
console.log(producto.getAttribute('data-id')); // "123"

// Acceso mediante dataset (mejor práctica)
console.log(producto.dataset.id); // "123"
console.log(producto.dataset.precio); // "99.99"
console.log(producto.dataset.categoria); // "electronics"

// Establecer data attributes
producto.dataset.stock = '50';
producto.dataset.enOferta = 'true';

// Camel case se convierte en kebab-case
producto.dataset.fechaCreacion = '2024-01-01';
// Crea: data-fecha-creacion="2024-01-01"

console.log(producto.dataset);
// DOMStringMap { id: "123", precio: "99.99", categoria: "electronics", ... }
```

---

## Clases y Estilos

### classList

Interfaz moderna para manipular clases CSS.

```html
<div id="caja" class="box active">Contenido</div>
```

```javascript
const caja = document.getElementById('caja');

// Obtener todas las clases
console.log(caja.classList); // DOMTokenList(2) ["box", "active"]
console.log(caja.classList.length); // 2

// Agregar clases
caja.classList.add('nueva-clase');
caja.classList.add('clase1', 'clase2', 'clase3');

// Remover clases
caja.classList.remove('active');
caja.classList.remove('clase1', 'clase2');

// Toggle (agregar si no existe, remover si existe)
caja.classList.toggle('active'); // Agrega si no tiene, remueve si tiene
caja.classList.toggle('visible'); // true si agregó, false si removió

// Verificar si tiene una clase
if (caja.classList.contains('box')) {
	console.log('Tiene la clase box');
}

// Reemplazar clase
caja.classList.replace('box', 'container');

// Iterar sobre clases
caja.classList.forEach((clase) => console.log(clase));
```

### Manipulación de estilos inline

```html
<div id="elemento">Elemento</div>
```

```javascript
const elemento = document.getElementById('elemento');

// Establecer estilos inline
elemento.style.color = 'red';
elemento.style.backgroundColor = 'yellow'; // CSS: background-color
elemento.style.fontSize = '20px';
elemento.style.padding = '10px';
elemento.style.border = '2px solid black';

// Obtener estilos inline
console.log(elemento.style.color); // "red"

// Múltiples estilos a la vez
elemento.style.cssText =
	'color: blue; font-size: 24px; margin: 20px;';

// ⚠️ style solo lee estilos INLINE
// No lee estilos de CSS externo o <style>
```

### getComputedStyle()

Para obtener estilos calculados (incluyendo CSS externo).

```html
<style>
	.caja {
		width: 200px;
		height: 100px;
		background-color: blue;
	}
</style>

<div class="caja" id="miCaja"></div>
```

```javascript
const caja = document.getElementById('miCaja');

// Obtener estilos computados
const estilos = getComputedStyle(caja);

console.log(estilos.width); // "200px"
console.log(estilos.height); // "100px"
console.log(estilos.backgroundColor); // "rgb(0, 0, 255)"
console.log(estilos.display); // "block"

// Propiedad específica
const ancho = getComputedStyle(caja).width;

// También funciona con pseudo-elementos
const before = getComputedStyle(caja, '::before');
console.log(before.content);
```

---

## Creación y Eliminación de Elementos

### createElement()

```javascript
// Crear elemento
const div = document.createElement('div');
const parrafo = document.createElement('p');
const enlace = document.createElement('a');

// Configurar elemento
div.id = 'miDiv';
div.className = 'container';
div.textContent = 'Contenido del div';

parrafo.textContent = 'Este es un párrafo';
parrafo.classList.add('texto', 'destacado');

enlace.href = 'https://google.com';
enlace.textContent = 'Ir a Google';
enlace.target = '_blank';

console.log(div);
// <div id="miDiv" class="container">Contenido del div</div>
```

### appendChild() y append()

```html
<div id="contenedor"></div>
```

```javascript
const contenedor = document.getElementById('contenedor');

// appendChild() - Agrega al final (solo Nodes)
const p1 = document.createElement('p');
p1.textContent = 'Párrafo 1';
contenedor.appendChild(p1);

// append() - Agrega al final (Nodes y strings)
const p2 = document.createElement('p');
p2.textContent = 'Párrafo 2';
contenedor.append(p2);

// append() puede agregar múltiples elementos
contenedor.append(
	document.createElement('p'),
	'Texto directo',
	document.createElement('span'),
);

// append() puede agregar texto
contenedor.append('Solo texto'); // ✅ Funciona
// contenedor.appendChild('Solo texto'); // ❌ Error
```

### insertBefore() y insertAdjacentElement()

```html
<ul id="lista">
	<li>Item 1</li>
	<li id="item2">Item 2</li>
	<li>Item 3</li>
</ul>
```

```javascript
const lista = document.getElementById('lista');
const item2 = document.getElementById('item2');

// insertBefore(nuevoNodo, nodoReferencia)
const nuevoItem = document.createElement('li');
nuevoItem.textContent = 'Nuevo Item';
lista.insertBefore(nuevoItem, item2);
// Resultado: Item 1, Nuevo Item, Item 2, Item 3

// insertAdjacentElement(posicion, elemento)
const otroItem = document.createElement('li');
otroItem.textContent = 'Otro Item';

// Posiciones:
// - 'beforebegin': Antes del elemento
// - 'afterbegin': Primer hijo
// - 'beforeend': Último hijo
// - 'afterend': Después del elemento

item2.insertAdjacentElement('beforebegin', otroItem);
item2.insertAdjacentElement('afterend', otroItem.cloneNode(true));
```

### insertAdjacentHTML() y insertAdjacentText()

```html
<div id="contenedor">
	<p>Contenido existente</p>
</div>
```

```javascript
const contenedor = document.getElementById('contenedor');

// insertAdjacentHTML - Inserta HTML como string
contenedor.insertAdjacentHTML('afterbegin', '<h2>Título</h2>');
contenedor.insertAdjacentHTML('beforeend', '<p>Nuevo párrafo</p>');

// insertAdjacentText - Inserta texto plano (seguro)
contenedor.insertAdjacentText(
	'beforeend',
	'<script>alert("XSS")</script>',
);
// No ejecuta el script, lo muestra como texto

/*
Resultado:
<div id="contenedor">
  <h2>Título</h2>
  <p>Contenido existente</p>
  <p>Nuevo párrafo</p>
  &lt;script&gt;alert("XSS")&lt;/script&gt;
</div>
*/
```

### Clonar elementos

```html
<div id="original" class="caja">
	<p>Contenido</p>
</div>
```

```javascript
const original = document.getElementById('original');

// cloneNode(deep)
// deep = true: clona el elemento y sus hijos
// deep = false: clona solo el elemento

const clonProfundo = original.cloneNode(true);
console.log(clonProfundo);
// <div id="original" class="caja"><p>Contenido</p></div>

const clonSuperficial = original.cloneNode(false);
console.log(clonSuperficial);
// <div id="original" class="caja"></div>

// Modificar y agregar al DOM
clonProfundo.id = 'copia';
document.body.appendChild(clonProfundo);
```

### Eliminar elementos

```html
<div id="contenedor">
	<p id="parrafo1">Párrafo 1</p>
	<p id="parrafo2">Párrafo 2</p>
</div>
```

```javascript
const contenedor = document.getElementById('contenedor');
const p1 = document.getElementById('parrafo1');

// remove() - Moderno (elimina el elemento)
p1.remove();

// removeChild() - Clásico (desde el padre)
const p2 = document.getElementById('parrafo2');
contenedor.removeChild(p2);

// Eliminar todos los hijos
contenedor.innerHTML = ''; // Rápido pero no recomendado

// Mejor práctica: eliminar uno por uno
while (contenedor.firstChild) {
	contenedor.removeChild(contenedor.firstChild);
}

// O usar replaceChildren (moderno)
contenedor.replaceChildren(); // Vacía el contenedor
```

### replaceChild() y replaceWith()

```html
<div id="contenedor">
	<p id="viejo">Contenido viejo</p>
</div>
```

```javascript
const contenedor = document.getElementById('contenedor');
const viejo = document.getElementById('viejo');

// replaceChild(nuevo, viejo) - Desde el padre
const nuevo = document.createElement('p');
nuevo.textContent = 'Contenido nuevo';
contenedor.replaceChild(nuevo, viejo);

// replaceWith() - Desde el elemento mismo (moderno)
const viejo2 = document.querySelector('p');
viejo2.replaceWith('<h2>Título</h2>'); // String
viejo2.replaceWith(document.createElement('h2')); // Elemento
```

---

## Eventos del DOM

### addEventListener()

La forma moderna y recomendada de manejar eventos.

```html
<button id="boton">Click me</button>
```

```javascript
const boton = document.getElementById('boton');

// addEventListener(evento, función, opciones)
boton.addEventListener('click', function () {
	console.log('Botón clickeado!');
});

// Con arrow function
boton.addEventListener('click', () => {
	console.log('Click con arrow function');
});

// Con función nombrada (para poder removerla después)
function manejarClick() {
	console.log('Click manejado');
}
boton.addEventListener('click', manejarClick);

// Acceso al elemento mediante 'this' (no funciona con arrow functions)
boton.addEventListener('click', function () {
	console.log(this); // El botón
	this.style.backgroundColor = 'red';
});
```

### Event Object

```javascript
boton.addEventListener('click', function (event) {
	console.log(event); // Objeto Event completo

	// Propiedades comunes
	console.log(event.type); // "click"
	console.log(event.target); // Elemento que disparó el evento
	console.log(event.currentTarget); // Elemento con el listener (igual a 'this')
	console.log(event.timeStamp); // Timestamp del evento

	// Prevenir comportamiento por defecto
	event.preventDefault();

	// Detener propagación
	event.stopPropagation();
});
```

### Eventos comunes

```javascript
// Mouse events
elemento.addEventListener('click', handler);
elemento.addEventListener('dblclick', handler);
elemento.addEventListener('mousedown', handler);
elemento.addEventListener('mouseup', handler);
elemento.addEventListener('mouseenter', handler); // No hace bubble
elemento.addEventListener('mouseleave', handler); // No hace bubble
elemento.addEventListener('mouseover', handler); // Hace bubble
elemento.addEventListener('mouseout', handler); // Hace bubble
elemento.addEventListener('mousemove', handler);

// Keyboard events
document.addEventListener('keydown', (e) => {
	console.log(e.key); // Tecla presionada: "a", "Enter", "Escape"
	console.log(e.code); // Código físico: "KeyA", "Enter", "Escape"
	console.log(e.ctrlKey); // true si Ctrl está presionado
	console.log(e.shiftKey); // true si Shift está presionado
	console.log(e.altKey); // true si Alt está presionado
});

document.addEventListener('keyup', handler);
document.addEventListener('keypress', handler); // Deprecated

// Form events
formulario.addEventListener('submit', (e) => {
	e.preventDefault(); // Prevenir envío por defecto
	console.log('Formulario enviado');
});

input.addEventListener('input', handler); // Cualquier cambio
input.addEventListener('change', handler); // Cambio y pérdida de foco
input.addEventListener('focus', handler);
input.addEventListener('blur', handler);

// Document/Window events
window.addEventListener('load', handler); // Cuando TODO carga (imágenes, etc)
document.addEventListener('DOMContentLoaded', handler); // Cuando DOM está listo
window.addEventListener('resize', handler);
window.addEventListener('scroll', handler);
window.addEventListener('beforeunload', handler); // Antes de cerrar pestaña
```

### Eventos de mouse con coordenadas

```javascript
elemento.addEventListener('click', (e) => {
	// Coordenadas relativas a la ventana
	console.log(e.clientX, e.clientY);

	// Coordenadas relativas al documento
	console.log(e.pageX, e.pageY);

	// Coordenadas relativas al elemento
	console.log(e.offsetX, e.offsetY);

	// Coordenadas de pantalla
	console.log(e.screenX, e.screenY);
});
```

### removeEventListener()

```javascript
function manejarClick() {
	console.log('Click!');
}

// Agregar
boton.addEventListener('click', manejarClick);

// Remover (debe ser la MISMA función)
boton.removeEventListener('click', manejarClick);

// ❌ Esto NO funciona (son funciones diferentes)
boton.addEventListener('click', () => console.log('Click'));
boton.removeEventListener('click', () => console.log('Click'));
```

### Event listeners con opciones

```javascript
// Opciones del tercer parámetro
elemento.addEventListener('click', handler, {
	capture: false, // Fase de captura (antes de burbujeo)
	once: true, // Se ejecuta una sola vez y se remueve
	passive: true, // No llamará preventDefault() (mejor performance)
});

// Ejemplo: listener que se ejecuta una sola vez
boton.addEventListener(
	'click',
	() => {
		console.log('Solo una vez');
	},
	{ once: true },
);
```

### Event Bubbling y Capturing

```html
<div id="padre">
	<div id="hijo">
		<button id="boton">Click</button>
	</div>
</div>
```

```javascript
const padre = document.getElementById('padre');
const hijo = document.getElementById('hijo');
const boton = document.getElementById('boton');

// Event Bubbling (default) - De dentro hacia fuera
boton.addEventListener('click', () => console.log('Botón'));
hijo.addEventListener('click', () => console.log('Hijo'));
padre.addEventListener('click', () => console.log('Padre'));

// Click en botón:
// "Botón" → "Hijo" → "Padre"

// Event Capturing - De fuera hacia dentro
padre.addEventListener('click', () => console.log('Padre'), true);
hijo.addEventListener('click', () => console.log('Hijo'), true);
boton.addEventListener('click', () => console.log('Botón'), true);

// Click en botón:
// "Padre" → "Hijo" → "Botón"
```

### stopPropagation()

```javascript
boton.addEventListener('click', (e) => {
	console.log('Botón');
	e.stopPropagation(); // Detiene el bubbling
});

hijo.addEventListener('click', () => {
	console.log('Hijo'); // No se ejecuta
});

padre.addEventListener('click', () => {
	console.log('Padre'); // No se ejecuta
});
```

---

## Event Delegation

Técnica para manejar eventos de múltiples elementos usando un solo listener en un ancestro.

### Sin Event Delegation

```html
<ul id="lista">
	<li>Item 1</li>
	<li>Item 2</li>
	<li>Item 3</li>
</ul>
```

```javascript
// ❌ Ineficiente: un listener por cada <li>
const items = document.querySelectorAll('li');
items.forEach((item) => {
	item.addEventListener('click', function () {
		console.log(this.textContent);
	});
});

// Problema: Si agregamos nuevos items dinámicamente, no tienen listeners
```

### Con Event Delegation ✅

```javascript
const lista = document.getElementById('lista');

// Un solo listener en el padre
lista.addEventListener('click', function (e) {
	// Verificar que se hizo click en un <li>
	if (e.target.tagName === 'LI') {
		console.log(e.target.textContent);
		e.target.classList.toggle('activo');
	}
});

// Agregar items dinámicamente - funcionan automáticamente
const nuevoItem = document.createElement('li');
nuevoItem.textContent = 'Item 4';
lista.appendChild(nuevoItem); // Ya tiene el evento!
```

### Event Delegation con matches()

```html
<div id="contenedor">
	<button class="btn">Botón 1</button>
	<button class="btn">Botón 2</button>
	<a href="#" class="link">Link 1</a>
	<a href="#" class="link">Link 2</a>
</div>
```

```javascript
const contenedor = document.getElementById('contenedor');

contenedor.addEventListener('click', (e) => {
	// Manejar botones
	if (e.target.matches('.btn')) {
		console.log('Botón clickeado:', e.target.textContent);
	}

	// Manejar links
	if (e.target.matches('.link')) {
		e.preventDefault();
		console.log('Link clickeado:', e.target.textContent);
	}

	// También funciona con selectores complejos
	if (e.target.matches('button.btn.primario')) {
		console.log('Botón primario');
	}
});
```

### Event Delegation con closest()

```html
<ul id="lista">
	<li data-id="1">
		<span>Item 1</span>
		<button class="delete">×</button>
	</li>
	<li data-id="2">
		<span>Item 2</span>
		<button class="delete">×</button>
	</li>
</ul>
```

```javascript
const lista = document.getElementById('lista');

lista.addEventListener('click', (e) => {
	// closest() busca el ancestro más cercano que coincida
	const deleteBtn = e.target.closest('.delete');

	if (deleteBtn) {
		const li = deleteBtn.closest('li');
		const id = li.dataset.id;
		console.log('Eliminar item:', id);
		li.remove();
	}
});
```

---

## Traversing (Navegación del DOM)

### Relaciones entre nodos

```html
<div id="padre">
	<p id="hijo1">Primer hijo</p>
	<p id="hijo2">Segundo hijo</p>
	<p id="hijo3">Tercer hijo</p>
</div>
```

```javascript
const padre = document.getElementById('padre');
const hijo2 = document.getElementById('hijo2');

// Hijos
console.log(padre.children); // HTMLCollection de elementos hijos
console.log(padre.firstElementChild); // <p id="hijo1">
console.log(padre.lastElementChild); // <p id="hijo3">
console.log(padre.childElementCount); // 3

// Padre
console.log(hijo2.parentElement); // <div id="padre">

// Hermanos
console.log(hijo2.previousElementSibling); // <p id="hijo1">
console.log(hijo2.nextElementSibling); // <p id="hijo3">

// Ancestros
console.log(hijo2.closest('#padre')); // <div id="padre">
console.log(hijo2.closest('body')); // <body>
```

### childNodes vs children

```html
<div id="contenedor">
	Texto
	<p>Párrafo</p>
	Más texto
</div>
```

```javascript
const contenedor = document.getElementById('contenedor');

// childNodes - TODOS los nodos (incluyendo texto y comentarios)
console.log(contenedor.childNodes);
// NodeList(5) [text, p, text]

// children - Solo ELEMENTOS
console.log(contenedor.children);
// HTMLCollection(1) [p]

// firstChild vs firstElementChild
console.log(contenedor.firstChild); // Text node
console.log(contenedor.firstElementChild); // <p>

// lastChild vs lastElementChild
console.log(contenedor.lastChild); // Text node
console.log(contenedor.lastElementChild); // <p>
```

### Navegación compleja

```javascript
// Encontrar todos los párrafos dentro de un div
const div = document.querySelector('.container');
const parrafos = div.querySelectorAll('p');

// Encontrar el ancestro más cercano con una clase
const ancestro = elemento.closest('.clase-ancestro');

// Verificar si un elemento contiene otro
const contiene = padre.contains(hijo); // true/false

// Comparar posición de elementos
const posicion = elemento1.compareDocumentPosition(elemento2);
```

---

## Browser APIs - LocalStorage y SessionStorage

### LocalStorage

Almacenamiento persistente (no expira).

```javascript
// Guardar datos
localStorage.setItem('nombre', 'Juan');
localStorage.setItem('edad', '30');
localStorage.setItem('activo', 'true');

// Leer datos
const nombre = localStorage.getItem('nombre');
console.log(nombre); // "Juan"

// Los valores siempre son strings
const edad = localStorage.getItem('edad');
console.log(typeof edad); // "string"
console.log(parseInt(edad)); // 30

// Eliminar un item
localStorage.removeItem('edad');

// Limpiar todo
localStorage.clear();

// Verificar si existe
if (localStorage.getItem('nombre')) {
	console.log('Existe');
}

// Número de items
console.log(localStorage.length);

// Iterar
for (let i = 0; i < localStorage.length; i++) {
	const key = localStorage.key(i);
	const value = localStorage.getItem(key);
	console.log(`${key}: ${value}`);
}
```

### Guardar objetos y arrays

```javascript
// ❌ No funciona directamente
const usuario = { nombre: 'Ana', edad: 25 };
localStorage.setItem('usuario', usuario);
console.log(localStorage.getItem('usuario')); // "[object Object]"

// ✅ Usar JSON.stringify y JSON.parse
localStorage.setItem('usuario', JSON.stringify(usuario));

const usuarioGuardado = JSON.parse(localStorage.getItem('usuario'));
console.log(usuarioGuardado); // { nombre: 'Ana', edad: 25 }

// Arrays
const tareas = ['Tarea 1', 'Tarea 2', 'Tarea 3'];
localStorage.setItem('tareas', JSON.stringify(tareas));

const tareasGuardadas = JSON.parse(localStorage.getItem('tareas'));
console.log(tareasGuardadas); // ["Tarea 1", "Tarea 2", "Tarea 3"]
```

### SessionStorage

Igual que localStorage pero se borra al cerrar la pestaña.

```javascript
// Mismo API que localStorage
sessionStorage.setItem('token', 'abc123');
const token = sessionStorage.getItem('token');
sessionStorage.removeItem('token');
sessionStorage.clear();
```

### Storage Event

Detecta cambios en localStorage desde otras pestañas.

```javascript
window.addEventListener('storage', (e) => {
	console.log('Storage cambió:', e);
	console.log('Key:', e.key);
	console.log('Valor antiguo:', e.oldValue);
	console.log('Valor nuevo:', e.newValue);
	console.log('URL:', e.url);
});
```

### Wrapper para LocalStorage

```javascript
class Storage {
	static set(key, value) {
		try {
			localStorage.setItem(key, JSON.stringify(value));
			return true;
		} catch (error) {
			console.error('Error al guardar:', error);
			return false;
		}
	}

	static get(key, defaultValue = null) {
		try {
			const item = localStorage.getItem(key);
			return item ? JSON.parse(item) : defaultValue;
		} catch (error) {
			console.error('Error al leer:', error);
			return defaultValue;
		}
	}

	static remove(key) {
		localStorage.removeItem(key);
	}

	static clear() {
		localStorage.clear();
	}
}

// Uso
Storage.set('usuario', { nombre: 'Juan', edad: 30 });
const usuario = Storage.get('usuario');
console.log(usuario); // { nombre: 'Juan', edad: 30 }
```

---

## Browser APIs - Geolocation

```javascript
// Verificar soporte
if ('geolocation' in navigator) {
	console.log('Geolocation disponible');
} else {
	console.log('Geolocation no disponible');
}

// Obtener ubicación actual (una vez)
navigator.geolocation.getCurrentPosition(
	// Success callback
	(position) => {
		console.log('Latitud:', position.coords.latitude);
		console.log('Longitud:', position.coords.longitude);
		console.log('Precisión:', position.coords.accuracy, 'metros');
		console.log('Altitud:', position.coords.altitude);
		console.log('Timestamp:', position.timestamp);
	},
	// Error callback
	(error) => {
		console.error('Error:', error.message);
		/*
    Error codes:
    1: PERMISSION_DENIED
    2: POSITION_UNAVAILABLE
    3: TIMEOUT
    */
	},
	// Opciones
	{
		enableHighAccuracy: true, // Más preciso (usa GPS si disponible)
		timeout: 5000, // Timeout en ms
		maximumAge: 0, // No usar caché
	},
);

// Observar ubicación (continuo)
const watchId = navigator.geolocation.watchPosition(
	(position) => {
		console.log('Nueva posición:', position.coords);
	},
	(error) => {
		console.error('Error:', error);
	},
);

// Detener observación
navigator.geolocation.clearWatch(watchId);
```

---

## Browser APIs - Web Workers

Ejecutar JavaScript en segundo plano (sin bloquear el UI).

**worker.js:**

```javascript
// En el worker (archivo separado)
self.addEventListener('message', (e) => {
	console.log('Worker recibió:', e.data);

	// Hacer trabajo pesado
	let resultado = 0;
	for (let i = 0; i < e.data; i++) {
		resultado += i;
	}

	// Enviar resultado
	self.postMessage(resultado);
});
```

**main.js:**

```javascript
// Crear worker
const worker = new Worker('worker.js');

// Escuchar mensajes del worker
worker.addEventListener('message', (e) => {
	console.log('Resultado del worker:', e.data);
});

// Escuchar errores
worker.addEventListener('error', (e) => {
	console.error('Error en worker:', e.message);
});

// Enviar mensaje al worker
worker.postMessage(1000000);

// Terminar worker
worker.terminate();
```

---

## Browser APIs - Intersection Observer

Detectar cuando un elemento entra o sale del viewport.

```html
<div class="item" data-index="1">Item 1</div>
<div class="item" data-index="2">Item 2</div>
<div class="item" data-index="3">Item 3</div>
```

```javascript
// Crear observer
const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				console.log('Elemento visible:', entry.target);
				entry.target.classList.add('visible');

				// Opción: dejar de observar después de la primera vez
				// observer.unobserve(entry.target);
			} else {
				entry.target.classList.remove('visible');
			}
		});
	},
	{
		root: null, // null = viewport
		rootMargin: '0px', // Margen alrededor del root
		threshold: 0.5, // 0.5 = 50% visible
	},
);

// Observar elementos
const items = document.querySelectorAll('.item');
items.forEach((item) => observer.observe(item));

// Dejar de observar
observer.unobserve(items[0]);

// Desconectar observer
observer.disconnect();
```

### Lazy loading de imágenes

```html
<img data-src="imagen.jpg" alt="Descripción" class="lazy" />
```

```javascript
const lazyImages = document.querySelectorAll('img.lazy');

const imageObserver = new IntersectionObserver((entries) => {
	entries.forEach((entry) => {
		if (entry.isIntersecting) {
			const img = entry.target;
			img.src = img.dataset.src;
			img.classList.remove('lazy');
			imageObserver.unobserve(img);
		}
	});
});

lazyImages.forEach((img) => imageObserver.observe(img));
```

---

## Browser APIs - Otras APIs Útiles

### Clipboard API

```javascript
// Copiar texto al portapapeles
async function copiarTexto(texto) {
	try {
		await navigator.clipboard.writeText(texto);
		console.log('Texto copiado');
	} catch (error) {
		console.error('Error al copiar:', error);
	}
}

// Leer del portapapeles
async function leerPortapapeles() {
	try {
		const texto = await navigator.clipboard.readText();
		console.log('Portapapeles:', texto);
		return texto;
	} catch (error) {
		console.error('Error al leer:', error);
	}
}

// Uso
copiarTexto('Hola mundo');
```

### Notification API

```javascript
// Solicitar permiso
async function solicitarPermiso() {
	const permiso = await Notification.requestPermission();
	return permiso === 'granted';
}

// Mostrar notificación
async function mostrarNotificacion(titulo, opciones) {
	if (await solicitarPermiso()) {
		new Notification(titulo, {
			body: opciones.body || '',
			icon: opciones.icon || '',
			tag: opciones.tag || 'default',
			requireInteraction: false,
		});
	}
}

// Uso
mostrarNotificacion('Nuevo mensaje', {
	body: 'Tienes un mensaje nuevo',
	icon: '/icon.png',
});
```

### Fullscreen API

```javascript
const elemento = document.getElementById('video');

// Entrar en fullscreen
async function entrarFullscreen() {
	try {
		await elemento.requestFullscreen();
	} catch (error) {
		console.error('Error:', error);
	}
}

// Salir de fullscreen
async function salirFullscreen() {
	try {
		await document.exitFullscreen();
	} catch (error) {
		console.error('Error:', error);
	}
}

// Verificar si está en fullscreen
console.log(document.fullscreenElement); // Elemento actual o null

// Evento de cambio
document.addEventListener('fullscreenchange', () => {
	if (document.fullscreenElement) {
		console.log('Entrando a fullscreen');
	} else {
		console.log('Saliendo de fullscreen');
	}
});
```

### Page Visibility API

```javascript
// Detectar cuando la pestaña está visible/oculta
document.addEventListener('visibilitychange', () => {
	if (document.hidden) {
		console.log('Pestaña oculta');
		// Pausar video, detener animaciones, etc.
	} else {
		console.log('Pestaña visible');
		// Reanudar video, animaciones, etc.
	}
});
```

---

## Best Practices

### ✅ DO

1. **Usar querySelector/querySelectorAll para selecciones complejas**

```javascript
// ✅ Bueno
const activos = document.querySelectorAll('.item.activo');
const primerInput = document.querySelector('form input[type="text"]');
```

2. **Usar Event Delegation para listas dinámicas**

```javascript
// ✅ Bueno
lista.addEventListener('click', (e) => {
	if (e.target.matches('.item')) {
		// Manejar click
	}
});
```

3. **Usar textContent en lugar de innerHTML cuando sea posible**

```javascript
// ✅ Seguro
elemento.textContent = userInput;

// ❌ Peligroso con input de usuario
elemento.innerHTML = userInput;
```

4. **Cachear selecciones del DOM**

```javascript
// ✅ Bueno
const boton = document.getElementById('boton');
boton.addEventListener('click', handler);

// ❌ Malo (selecciona cada vez)
document.getElementById('boton').addEventListener('click', () => {
	document.getElementById('resultado').textContent = 'Click';
});
```

5. **Usar dataset para data attributes**

```javascript
// ✅ Bueno
const id = elemento.dataset.id;

// ❌ Menos legible
const id = elemento.getAttribute('data-id');
```

6. **Remover event listeners cuando ya no se necesiten**

```javascript
// ✅ Bueno
const handler = () => console.log('Click');
elemento.addEventListener('click', handler);
// Más tarde...
elemento.removeEventListener('click', handler);
```

### ❌ DON'T

1. **No usar innerHTML con contenido de usuario sin sanitizar**

```javascript
// ❌ Muy peligroso
div.innerHTML = userInput; // Puede ejecutar scripts

// ✅ Seguro
div.textContent = userInput;
```

2. **No seleccionar elementos en loops**

```javascript
// ❌ Malo
for (let i = 0; i < 100; i++) {
	document.getElementById('contador').textContent = i;
}

// ✅ Bueno
const contador = document.getElementById('contador');
for (let i = 0; i < 100; i++) {
	contador.textContent = i;
}
```

3. **No modificar estilos individuales en loops**

```javascript
// ❌ Malo (causa muchos reflows)
elementos.forEach((el) => {
	el.style.width = '100px';
	el.style.height = '100px';
	el.style.margin = '10px';
});

// ✅ Bueno (un reflow por elemento)
elementos.forEach((el) => {
	el.style.cssText = 'width: 100px; height: 100px; margin: 10px';
});

// ✅ Mejor (usar clases)
elementos.forEach((el) => {
	el.classList.add('estilo-completo');
});
```

4. **No usar atributos inline para eventos**

```html
<!-- ❌ Malo -->
<button onclick="manejarClick()">Click</button>

<!-- ✅ Bueno -->
<button id="boton">Click</button>
<script>
	document
		.getElementById('boton')
		.addEventListener('click', manejarClick);
</script>
```

5. **No abusar de querySelectorAll cuando hay alternativas más rápidas**

```javascript
// ❌ Lento
const elemento = document.querySelectorAll('#miId')[0];

// ✅ Rápido
const elemento = document.getElementById('miId');
```

---

## 🎯 Resumen

### Conceptos clave dominados:

✅ **DOM**: Estructura de árbol del documento  
✅ **Selección**: getElementById, querySelector, querySelectorAll  
✅ **Manipulación**: textContent, innerHTML, value  
✅ **Atributos**: getAttribute, setAttribute, dataset  
✅ **Clases**: classList (add, remove, toggle, contains)  
✅ **Creación**: createElement, appendChild, append  
✅ **Eventos**: addEventListener, Event object, delegation  
✅ **Traversing**: parent, children, siblings, closest  
✅ **LocalStorage**: Almacenamiento persistente  
✅ **Browser APIs**: Geolocation, Workers, Observers

### Siguiente paso:

- Practica con los ejercicios
- Implementa el proyecto
- Continúa con: **Módulos ES6**

---

**Recursos adicionales:**

- MDN: [DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- MDN: [Web APIs](https://developer.mozilla.org/en-US/docs/Web/API)
- JavaScript.info: [DOM](https://javascript.info/document)
