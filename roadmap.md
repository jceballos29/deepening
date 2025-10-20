# Roadmap de Programación: JavaScript, TypeScript y C#

## De Cero a Superexperto

---

## 🟨 JavaScript

### 📘 Nivel 1: Fundamentos

#### Sintaxis Básica

- Variables (var, let, const)
- Tipos de datos primitivos (String, Number, Boolean, Null, Undefined, Symbol, BigInt)
- Operadores (aritméticos, asignación, comparación, lógicos, ternario)
- Condicionales (if, else if, else, switch, operador ternario)
- Loops (for, while, do-while, for...in, for...of)
- Funciones básicas (declaración, expresión, parámetros, return)

#### Type System y Conversiones

- Type coercion (implicit vs explicit)
- Truthy y Falsy values
- typeof operator
- Type conversion methods (String(), Number(), Boolean())
- parseInt y parseFloat
- Comparación estricta (===) vs débil (==)

#### Built-in Objects

- **String methods**: length, charAt, indexOf, slice, substring, substr, toLowerCase, toUpperCase, trim, split, replace, includes, startsWith, endsWith, repeat, padStart, padEnd
- **Number methods**: toFixed, toPrecision, toExponential, isNaN, isFinite, isInteger
- **Math object**: floor, ceil, round, random, max, min, abs, pow, sqrt, trunc
- **Date object**: new Date(), getters (getFullYear, getMonth, getDate, getHours, etc.), setters, toISOString, toLocaleDateString
- **JSON**: JSON.parse(), JSON.stringify(), serialización y deserialización

#### Scope y Execution Context

- Lexical scope
- Global scope vs Local scope
- Function scope vs Block scope
- Scope chain
- Variable shadowing
- Hoisting (var, function, let, const)
- Temporal Dead Zone (TDZ)
- 'use strict' mode

#### Estructuras de Datos

- **Arrays**: creación, acceso, length, mutabilidad
- **Array methods básicos**: push, pop, shift, unshift, slice, splice, concat, join, reverse, sort
- **Array methods intermedios**: indexOf, lastIndexOf, includes, find, findIndex, filter, map
- **Array methods avanzados**: reduce, reduceRight, forEach, some, every, flat, flatMap
- Objetos literales (creación, acceso, modificación)
- Object methods: Object.keys, Object.values, Object.entries, Object.assign
- Map y Set (básicos)
- WeakMap y WeakSet
- Destructuring (arrays y objetos)
- Spread operator (...)
- Rest parameters (...)

#### Funciones Avanzadas

- Arrow functions (sintaxis, this binding)
- Callbacks y Higher-order functions
- Closures (concepto, casos de uso)
- IIFE (Immediately Invoked Function Expression)
- Function methods: call, apply, bind
- Default parameters
- Rest parameters
- Recursión (casos base, casos recursivos)

#### Error Handling

- try-catch-finally
- throw statement
- Error object
- Custom errors
- Error types (TypeError, ReferenceError, SyntaxError, etc.)

---

### ⚡ Nivel 2: Intermedio

#### POO en JavaScript

- Prototypes (prototype chain, **proto**, Object.getPrototypeOf)
- Constructor functions
- Classes (ES6+): constructor, methods, inheritance
- Herencia (extends, super)
- Getters y Setters
- Static methods y properties
- Private fields (#)
- Public fields
- instanceof operator
- Object.create()
- this keyword (implicit binding, explicit binding, new binding, arrow functions)

#### Object Manipulation Avanzada

- Object.freeze() y Object.seal()
- Object.defineProperty() y Object.defineProperties()
- Property descriptors (writable, enumerable, configurable)
- Object.getOwnPropertyDescriptor()
- Object.getOwnPropertyNames()
- Object.is()
- Object.hasOwnProperty() vs Object.hasOwn()
- Computed property names
- Property shorthand
- Method definitions

#### Regular Expressions

- Regex syntax y patterns
- Flags (g, i, m, s, u, y)
- Character classes y groups
- Quantifiers (\*, +, ?, {n}, {n,m})
- Anchors (^, $)
- Lookahead y lookbehind
- Methods: test(), exec(), match(), matchAll(), search(), replace(), replaceAll(), split()

#### Asincronía

- Event Loop (call stack, callback queue, microtask queue, macrotask queue)
- Callbacks avanzados (callback hell, error-first callbacks)
- Promises (creación, estados, then, catch, finally)
- Promise chaining
- Async/Await (sintaxis, error handling)
- Promise.all() (parallel execution)
- Promise.race() (first settled)
- Promise.allSettled() (all results)
- Promise.any() (first fulfilled)
- Manejo de errores async (try-catch, .catch())
- Async iteration

#### DOM y Browser APIs

- **DOM Manipulation**: querySelector, querySelectorAll, getElementById, getElementsByClassName
- createElement, appendChild, removeChild, replaceChild, insertBefore
- textContent vs innerText vs innerHTML
- setAttribute, getAttribute, removeAttribute
- classList (add, remove, toggle, contains)
- **Event Handling**: addEventListener, removeEventListener
- Event object (target, currentTarget, preventDefault, stopPropagation)
- Event bubbling y capturing
- Event delegation (patrón avanzado)
- Custom Events (new Event, dispatchEvent)
- **Storage APIs**: localStorage, sessionStorage (setItem, getItem, removeItem, clear)
- **Cookies**: document.cookie (lectura, escritura, expiración)
- **Fetch API**: fetch(), Request, Response, Headers
- HTTP methods (GET, POST, PUT, DELETE, PATCH)
- Request/Response headers
- Status codes handling
- Fetch con async/await
- AbortController (cancelación de requests)
- **History API**: pushState, replaceState, back, forward, go
- **Observers**: IntersectionObserver, MutationObserver, ResizeObserver
- **Web Workers**: creación, postMessage, onmessage, terminación
- **Geolocation API**: getCurrentPosition, watchPosition
- **Notifications API**: notification permission, show notification

#### Módulos

- ES Modules (import, export, export default, named exports)
- Import aliases (as)
- Import everything (import \* as)
- CommonJS (require, module.exports, exports)
- Dynamic imports (import())
- Module patterns (Revealing Module, Module Pattern)
- Tree shaking (eliminación de código muerto)
- Circular dependencies

---

### 🧠 Nivel 3: Avanzado

#### JavaScript Moderno (ES2015+)

- Optional chaining (?.)
- Nullish coalescing (??)
- Logical assignment (&&=, ||=, ??=)
- BigInt (creación, operaciones, limitaciones)
- Numeric separators (1_000_000)
- Private class fields (#privateField)
- Static initialization blocks
- Top-level await
- Proxy (traps, handler, target)
- Reflect API (Reflect methods)
- Symbols (Symbol(), Symbol.for(), well-known symbols)
- Generators (function*, yield, yield*)
- Iterators (Symbol.iterator, next(), done, value)
- Async generators y async iterators
- WeakRef y FinalizationRegistry

#### Programación Funcional

- Inmutabilidad (Object.freeze, immutable patterns)
- Pure functions (sin side effects)
- Function composition (compose, pipe)
- Currying (partial application)
- Point-free style
- Functors y Monads (conceptos básicos)
- Transducers
- Higher-order functions avanzadas
- Lazy evaluation
- Recursion optimization (tail call optimization)

#### Patrones de Diseño

- **Creational**: Singleton, Factory, Abstract Factory, Builder, Prototype
- **Structural**: Module, Revealing Module, Decorator, Adapter, Facade, Proxy
- **Behavioral**: Observer, Pub/Sub, Mediator, Strategy, Command, Iterator
- Dependency Injection
- Mixin pattern
- Chain of Responsibility

#### Web APIs Avanzadas

- **Intl API**: DateTimeFormat, NumberFormat, Collator, PluralRules
- **Streams API**: ReadableStream, WritableStream, TransformStream
- Piping y teeing
- **IndexedDB**: databases, object stores, transactions, cursors, indexes
- **WebSockets**: conexión, envío/recepción de mensajes, manejo de eventos
- **WebRTC**: peer connections, data channels, media streams (básico)
- **Canvas API**: 2D context, drawing shapes, text, images, transformations
- **WebGL**: fundamentals, shaders, buffers (introducción)
- **Web Crypto API**: subtle crypto, hashing, encryption, key generation
- **Service Workers**: lifecycle, caching strategies, push notifications
- **Temporal API**: nueva API de fechas (stage 3)
- **Clipboard API**: read, write, readText, writeText
- **Web Speech API**: recognition, synthesis

#### Performance y Optimización

- Debouncing y Throttling (implementación y casos de uso)
- Memoization (cache de resultados)
- Lazy loading (código, imágenes, componentes)
- Code splitting (dynamic imports)
- Memory management (identificación de leaks)
- Virtual scrolling
- Request Animation Frame
- Intersection Observer para lazy load
- Resource hints (preload, prefetch, preconnect)
- Critical rendering path
- Web Vitals (LCP, FID, CLS)
- V8 internals básicos (hidden classes, inline caching)

---

### 👑 Nivel 4: Experto

#### Meta-programación

- Proxies avanzados (todos los traps, revocable proxies)
- Reflect API completa (13 métodos)
- Property descriptors avanzados
- Object.defineProperty y Object.defineProperties
- Decorators (TC39 proposal, stage 3)
- Class decorators, method decorators, field decorators
- Decorator metadata

#### Concurrencia y Paralelismo

- SharedArrayBuffer (memoria compartida)
- Atomics (operaciones atómicas: add, sub, load, store, wait, notify)
- Web Workers avanzado (transferable objects, structured clone)
- Worker pools y threading strategies
- Service Workers avanzado (update cycle, skip waiting, clients API)
- Worklets (paint, animation, audio)
- Async iterators avanzados
- Microtasks vs Macrotasks profundo

#### Engine Internals (V8/SpiderMonkey/JSC)

- Hidden classes y shapes
- Inline caching (monomorphic, polymorphic, megamorphic)
- JIT compilation (TurboFan, Ignition)
- Deoptimization
- Garbage collection (generational GC, mark-and-sweep, incremental marking)
- Memory profiling (heap snapshots, allocation timeline)
- Optimization killers (argumentos, eval, with, delete)
- TurboFan optimizations
- Inline functions y function inlining
- Escape analysis

#### AST y Tooling Internals

- Abstract Syntax Trees (AST) parsing
- Babel plugins development
- Custom AST transformations
- ESLint custom rules
- Prettier plugins
- Bundlers internals (Webpack, Rollup, Vite, esbuild)
- Module resolution algorithms
- Tree shaking profundo
- Source maps (generation, consumption)

#### Testing Avanzado

- Testing frameworks (Jest, Vitest, Mocha, Jasmine)
- Test runners y configuration
- Mocking strategies (functions, modules, timers)
- Spies, stubs, fakes
- Coverage (line, branch, function, statement)
- E2E testing (Playwright, Cypress)
- Visual regression testing
- Performance testing
- Mutation testing

#### WebAssembly (WASM)

- WASM basics (wat format)
- Compiling to WASM (C, Rust, AssemblyScript)
- JavaScript/WASM interop
- Memory management en WASM
- Performance comparisons
- Use cases y cuando usarlo

#### Arquitectura y Patrones Avanzados

- SOLID principles en JavaScript
- Clean Code principles
- Dependency Injection avanzada
- Inversion of Control (IoC)
- MVC, MVP, MVVM patterns
- Flux y Redux patterns
- Event Sourcing
- CQRS (Command Query Responsibility Segregation)
- Microservices en frontend (Module Federation)

#### Seguridad

- XSS prevention (sanitization, escaping, CSP)
- CSRF protection (tokens, same-site cookies)
- Content Security Policy (CSP) headers
- Same-origin policy y CORS
- Subresource Integrity (SRI)
- Sanitización de inputs (DOMPurify)
- Secure contexts (HTTPS only APIs)
- JWT security (storage, validation, refresh tokens)
- OAuth 2.0 y OpenID Connect
- Cryptographic best practices

---

## 🔷 TypeScript

### 📘 Nivel 1: Fundamentos

#### Tipos Básicos

- Anotaciones de tipo (type annotations)
- Tipos primitivos (string, number, boolean, null, undefined)
- Arrays (T[] vs Array<T>)
- Tuplas (fixed-length arrays con tipos)
- Enums (numeric, string, const enums)
- Literal types (string literals, numeric literals, boolean literals)
- Any (escape hatch, cuando usarlo)
- Unknown (tipo seguro para valores desconocidos)
- Never (funciones que nunca retornan)
- Void (funciones sin valor de retorno)
- Type assertions (as syntax, angle-bracket syntax)
- Non-null assertion operator (!)

#### Configuración

- tsconfig.json (estructura básica)
- Compiler options principales
- strict mode (y todas sus banderas)
- Target (ES versión de output)
- Module (CommonJS, ES6, etc.)
- Paths y baseUrl (module resolution)
- Declaration files (.d.ts)
- Include y exclude
- outDir y rootDir
- lib (bibliotecas disponibles)
- esModuleInterop y allowSyntheticDefaultImports

#### Funciones

- Tipado de parámetros
- Return types (explícitos e inferidos)
- Optional parameters (?)
- Default parameters
- Rest parameters (...)
- Function overloads (multiple signatures)
- Function types
- void vs undefined
- this parameters
- Arrow functions con tipos

#### Union y Intersection Básicos

- Union types (A | B)
- Intersection types (A & B)
- Type guards básicos (typeof, instanceof)
- Type narrowing básico

---

### ⚡ Nivel 2: Intermedio

#### Interfaces y Types

- Interfaces (definición, uso)
- Type aliases (diferencias con interfaces)
- Diferencias interface vs type (cuándo usar cada uno)
- Extending interfaces (herencia)
- Implementing interfaces
- Intersection types avanzados
- Union types avanzados
- Optional properties (?)
- Readonly properties
- Index signatures ([key: string]: T)
- Call signatures
- Construct signatures

#### Objects y Clases

- Object types
- Modificadores de acceso (public, private, protected)
- Abstract classes
- Implements (implementación de interfaces)
- Readonly properties en clases
- Parameter properties (shorthand)
- Static members
- Getters y Setters con tipos
- Private fields (#) vs private keyword
- Decoradores básicos

#### Generics

- Generic functions (<T>)
- Generic classes
- Generic interfaces
- Generic constraints (extends)
- Default generic types (<T = DefaultType>)
- Multiple type parameters (<T, U>)
- Generic type aliases
- Constraining type parameters
- Using type parameters in generic constraints

#### Type Guards y Narrowing

- typeof guards
- instanceof guards
- User-defined type guards (is predicates)
- in operator narrowing
- Discriminated unions (tagged unions)
- Truthiness narrowing
- Equality narrowing
- Control flow analysis

#### Advanced Types Intermedios

- Namespaces (vs modules)
- Declaration merging
- Module augmentation
- Global augmentation
- Triple-slash directives (/// <reference />)
- Ambient declarations (declare)
- .d.ts file creation

---

### 🧠 Nivel 3: Avanzado

#### Tipos Avanzados

- Mapped types (básicos y avanzados)
- Mapped types con key remapping
- Conditional types (T extends U ? X : Y)
- Distributive conditional types
- Template literal types
- Template literal types con unions
- String manipulation types (Uppercase, Lowercase, Capitalize, Uncapitalize)
- Index signatures avanzados
- keyof operator (keyof T)
- typeof operator en types
- Lookup types (T[K])

#### Utility Types (Built-in)

- **Transformación**: Partial<T>, Required<T>, Readonly<T>
- **Selección**: Pick<T, K>, Omit<T, K>
- **Conjuntos**: Exclude<T, U>, Extract<T, U>
- **Funciones**: ReturnType<T>, Parameters<T>, ConstructorParameters<T>, InstanceType<T>
- **Strings**: Uppercase<T>, Lowercase<T>, Capitalize<T>, Uncapitalize<T>
- **Otros**: Record<K, T>, NonNullable<T>, Awaited<T>, ThisParameterType<T>, OmitThisParameter<T>

#### Type Manipulation Avanzada

- Indexed access types (T[K])
- Infer keyword (conditional type inference)
- Recursive types (types que se referencian a sí mismos)
- Type inference avanzada
- Type narrowing avanzado (assertion functions)
- Const assertions (as const)
- Satisfies operator (satisfies keyword)
- Type predicates avanzados
- Assert signatures (asserts condition)

#### Decoradores

- Class decorators
- Method decorators
- Property decorators
- Parameter decorators
- Accessor decorators
- Decorator factories
- Decorator composition
- Metadata reflection (reflect-metadata)
- Decorator metadata (TC39 proposal)

---

### 👑 Nivel 4: Experto

#### Type System Profundo

- Variance (covariance, contravariance, bivariance, invariance)
- Structural vs nominal typing
- Type compatibility rules
- Excess property checking
- Type widening (literal to primitive)
- Type narrowing profundo
- Assignability rules
- Subtype relationships
- Type inference algoritmos

#### Advanced Type Patterns

- Builder pattern con types
- Branded types (nominal typing simulation)
- Phantom types
- Opaque types
- Higher-kinded types (emulación con interfaces)
- Type-level programming (tipos que computan)
- Function composition types
- Recursive type patterns avanzados
- Type challenges (type-level exercises)
- Type gymnastics

#### Mapped Types Avanzados

- Key remapping via as
- Mapped type modifiers (+, -, readonly, ?)
- Conditional mapped types
- Template literal keys en mapped types
- Recursive mapped types
- Mapped types con union distribution

#### Conditional Types Avanzados

- Distributive conditional types profundo
- Non-distributive conditional types ([T] extends [U])
- Multiple infer en conditional types
- Recursive conditional types
- Type inference en conditional types
- Tail recursion en types

#### Performance y Optimización

- Compilation optimization
- Project references (composite projects)
- Incremental compilation
- Declaration maps
- Build mode (--build flag)
- skipLibCheck optimization
- Type checking performance
- Large codebase strategies

#### Compiler Internals

- Custom transformers
- Compiler API (ts.createProgram, ts.createSourceFile)
- TypeChecker API
- AST manipulation en TypeScript
- Plugin development
- Language Service Plugins
- tsserver protocol
- Language Server Protocol (LSP)

#### Runtime Type Checking

- Type guards avanzados
- Zod, Yup, io-ts
- Schema validation
- Runtime type generation
- Type-safe builders
- Validation decorators
- JSON schema generation desde types

#### Advanced Integrations

- TypeScript con Babel
- TypeScript con Webpack
- TypeScript con ESLint
- TypeScript con Jest
- Monorepo setup (Turborepo, Nx)
- Path mapping avanzado
- Declaration file generation
- Publishing typed libraries

---

## 🟣 C#

### 📘 Nivel 1: Fundamentos

#### Sintaxis Básica

- Variables y tipos de datos (int, string, bool, double, decimal, etc.)
- var (implicit typing) vs explicit typing
- Operadores (aritméticos, comparación, lógicos, bit a bit)
- Condicionales (if, else if, else, switch)
- Loops (for, foreach, while, do-while)
- Métodos (declaración, parámetros, return)
- Namespaces (organización de código)
- using directives

#### Tipos de Datos Avanzados

- Value types vs Reference types
- Structs básicos
- Enums (simple, flags)
- Nullable types (?, Nullable<T>)
- Null-coalescing (??, ??=)
- Const vs readonly
- Default values
- Implicit vs explicit conversion
- Boxing y unboxing

#### Strings y Manipulación

- String methods (Length, Substring, IndexOf, Contains, Replace, Split, Trim, etc.)
- String interpolation ($"")
- Verbatim strings (@"")
- String concatenation vs StringBuilder
- String.Format()
- Char type y methods

#### Fechas y Números

- DateTime (creación, propiedades, métodos)
- TimeSpan (duración, operaciones)
- DateTimeOffset
- Math class (métodos estáticos)
- Decimal vs double vs float (precisión)
- Parsing (int.Parse, TryParse)

#### Métodos Avanzados

- ref parameters (por referencia)
- out parameters (salida)
- in parameters (readonly ref)
- params keyword (variable arguments)
- Optional parameters
- Named arguments
- Method overloading
- Extension methods básicos

#### POO Básica

- Clases y objetos (instanciación)
- Constructores (default, parameterized)
- Constructor chaining (this, base)
- Propiedades (get, set)
- Auto-implemented properties
- Campos (fields)
- Métodos de instancia
- Métodos estáticos
- Encapsulación (public, private, protected, internal)
- this keyword

#### Collections

- Arrays (declaración, inicialización, acceso)
- Multidimensional arrays
- Jagged arrays
- List<T> (Add, Remove, Contains, IndexOf, Sort, etc.)
- Dictionary<TKey, TValue> (Add, ContainsKey, TryGetValue, etc.)
- HashSet<T> (Add, Remove, UnionWith, IntersectWith)
- Queue<T> y Stack<T>
- LinkedList<T>
- SortedList<T>, SortedSet<T>
- IEnumerable<T> (base de todas las colecciones)
- Collection initializers

#### Manejo de Errores

- try-catch-finally
- Exception hierarchy (Exception, SystemException, ApplicationException)
- throw vs throw ex (preservación del stack trace)
- Custom exceptions (crear propias excepciones)
- Exception filters (when clause)
- Multiple catch blocks
- Exception properties (Message, StackTrace, InnerException)

---

### ⚡ Nivel 2: Intermedio

#### POO Avanzada

- Herencia (base classes, derived classes)
- Polimorfismo (compile-time y runtime)
- Clases abstractas (abstract keyword)
- Interfaces (implementación, múltiples interfaces)
- Virtual/override (método virtual y override)
- Sealed classes y sealed methods
- new keyword (method hiding)
- base keyword (acceso a clase base)
- Object class (ToString, Equals, GetHashCode)
- Static classes y static constructors
- Partial classes y partial methods

#### Características Modernas C#

- Anonymous types
- Tuples (ValueTuple)
- Deconstruction (desestructuración)
- Local functions (funciones locales)
- Pattern matching básico (is, as)
- Expression-bodied members (=>)
- Init-only properties (init accessor)
- Records (record types, with expressions)
- Target-typed new (new() expressions)
- Null-conditional operators (?., ?[])

#### LINQ (Language Integrated Query)

- Query syntax (from...select)
- Method syntax (métodos de extensión)
- **Operadores básicos**: Where, Select, SelectMany
- **Ordering**: OrderBy, OrderByDescending, ThenBy, ThenByDescending
- **Joins**: Join, GroupJoin, LeftJoin
- **Grouping**: GroupBy, ToLookup
- **Set operations**: Distinct, Union, Intersect, Except
- **Aggregate functions**: Sum, Count, Average, Min, Max, Aggregate
- **Element operations**: First, FirstOrDefault, Single, SingleOrDefault, Last, ElementAt
- **Quantifiers**: Any, All, Contains
- **Partitioning**: Take, Skip, TakeWhile, SkipWhile
- Deferred execution vs immediate execution

#### Generics

- Generic classes (List<T>, Dictionary<TKey, TValue>)
- Generic methods
- Generic interfaces
- Generic delegates
- Constraints (where T : class, struct, new(), base class, interface)
- Multiple constraints
- Covariance (out) y contravariance (in)
- Generic collections vs non-generic
- Default(T) keyword

#### Delegates, Events y Lambda

- Delegates (declaración, instanciación, invocación)
- Multicast delegates (combinación de delegates)
- Built-in delegates (Action<T>, Func<T>, Predicate<T>)
- Events (declaración, suscripción, publicación)
- EventHandler<T> y EventArgs
- Anonymous methods (delegate { })
- Lambda expressions (=>, expression lambdas, statement lambdas)
- Expression-bodied methods
- Event patterns (add, remove)

#### IDisposable y Resource Management

- IDisposable interface
- using statement (resource cleanup)
- using declarations (C# 8)
- Dispose pattern
- Finalizers (~ClassName)
- GC.SuppressFinalize()

#### Interfaces Importantes

- IEnumerable<T> y IEnumerator<T>
- ICollection<T>
- IList<T>
- IDictionary<TKey, TValue>
- IComparable<T> y IComparer<T>
- IEquatable<T> y IEqualityComparer<T>
- ICloneable
- IFormattable

#### Async Programming

- async/await keywords
- Task<T> (tareas asíncronas con resultado)
- Task (tareas asíncronas sin resultado)
- Task.Run() (ejecución en thread pool)
- ConfigureAwait(false) (contexto de sincronización)
- CancellationToken (cancelación cooperativa)
- CancellationTokenSource
- Task.WhenAll() (espera múltiples tareas)
- Task.WhenAny() (primera tarea completada)
- Task.Delay() (espera asíncrona)
- Async void (solo para event handlers)

#### Yield y Iterators

- yield return (generación de secuencias)
- yield break (terminar iteración)
- IEnumerable<T> custom implementations
- Lazy evaluation con yield
- Iterator blocks

---

### 🧠 Nivel 3: Avanzado

#### C# Moderno (C# 9-12)

- Top-level statements (C# 9)
- Global using directives (C# 10)
- File-scoped namespaces (C# 10)
- Required members (C# 11)
- Raw string literals (C# 11, """)
- List patterns (C# 11)
- Generic attributes (C# 11)
- Collection expressions (C# 12, [])
- Primary constructors (C# 12)
- Inline arrays (C# 12)
- Lambda improvements (natural types, default parameters)

#### LINQ Avanzado

- Expression trees (Expression<Func<T>>)
- IQueryable<T> vs IEnumerable<T> (LINQ to Objects vs LINQ to SQL)
- Deferred execution profundo
- Custom LINQ operators (extension methods)
- Query optimization
- AsQueryable() y AsEnumerable()
- Expression tree manipulation
- Dynamic LINQ
- Let clause en query syntax
- Into keyword

#### Reflection y Attributes

- Type inspection (Type.GetType, typeof)
- Assembly loading (Assembly.Load, Assembly.LoadFrom)
- Creating instances dynamically (Activator.CreateInstance)
- Method invocation (MethodInfo.Invoke)
- Property y Field access (PropertyInfo, FieldInfo)
- Custom attributes (AttributeUsage, attribute classes)
- Attribute retrieval (GetCustomAttributes)
- Dynamic invocation
- Emit (IL generation en runtime)

#### Memoria y Performance

- Value types vs Reference types profundo
- Boxing/unboxing (impacto en performance)
- Struct optimization (size, alignment, padding)
- ref struct (stack-only types)
- readonly struct
- Span<T> (contiguous memory access)
- Memory<T> (owning memory representation)
- ReadOnlySpan<T> y ReadOnlyMemory<T>
- ArrayPool<T> (object pooling)
- stackalloc (stack allocation)
- Unsafe code basics

#### Pattern Matching Avanzado

- Type patterns (obj is Type t)
- Property patterns ({ Property: value })
- Positional patterns (record deconstruction)
- Relational patterns (> < >= <=)
- Logical patterns (and, or, not)
- List patterns (array/list patterns)
- var patterns
- Discard patterns (\_)
- Recursive patterns
- Switch expressions (C# 8)

#### Records y Immutability

- Record types (class records, struct records)
- with expressions (non-destructive mutation)
- init accessors (init-only properties)
- Positional records (primary constructor syntax)
- Record structs
- Equality semantics en records
- ToString() generation
- Deconstruction en records

#### Indexers y Operators

- Indexers (this[])
- Operator overloading (+, -, \*, /, ==, !=, etc.)
- Comparison operators (>, <, >=, <=)
- Conversion operators (implicit, explicit)
- true/false operators
- Index y Range operators (^, ..)
- Null-coalescing assignment (??=)

---

### 👑 Nivel 4: Experto

#### Advanced Async y Concurrency

- ValueTask<T> (allocation-free async)
- ValueTask vs Task (cuándo usar cada uno)
- IAsyncEnumerable<T> (async streams)
- await foreach
- Channels (System.Threading.Channels)
- Channel patterns (producer/consumer)
- Custom awaiters (GetAwaiter, IsCompleted, GetResult)
- SynchronizationContext (contexto de sincronización)
- TaskScheduler (custom task scheduling)
- Async local (AsyncLocal<T>)
- Parallel programming (Parallel.For, Parallel.ForEach, PLINQ)
- Task Parallel Library (TPL)
- Dataflow (TPL Dataflow)

#### Memory Management Avanzado

- GC generations (Gen 0, Gen 1, Gen 2)
- Large Object Heap (LOH)
- Finalization y finalizer queue
- IDisposable pattern avanzado
- using declarations (C# 8+)
- Memory<T> slicing
- Ref structs (stack-only types)
- ref returns y ref locals
- ref readonly
- in parameters (readonly ref)
- GC.Collect() y cuando usarlo
- Memory pressure (GC.AddMemoryPressure)
- Weak references (WeakReference<T>)

#### Unsafe Code y Low-Level

- Pointers (\* syntax)
- fixed statement (pin memory)
- stackalloc (stack allocation)
- Span<T> internals (byref-like types)
- Memory marshalling
- Platform invocation (P/Invoke)
- DllImport
- Marshal class
- Unmanaged types
- Function pointers (C# 9+)
- sizeof operator
- Interop con C/C++

#### High-Performance C#

- Aggressive inlining ([MethodImpl])
- SIMD operations (Vector<T>, System.Numerics)
- Vectorization
- ReadOnlySpan<T> optimizations
- ArrayPool<T> patterns
- Memory<T> pooling
- Custom allocators
- Zero-allocation patterns
- Benchmark.NET usage
- Performance profiling

#### Source Generators (Roslyn)

- ISourceGenerator interface
- Incremental generators (IIncrementalGenerator)
- Syntax receivers (ISyntaxReceiver)
- Roslyn APIs (SyntaxTree, SemanticModel)
- Code generation patterns
- Diagnostic reporting
- Attribute-based generation
- Generator testing

#### Compilation y IL

- IL basics (MSIL/CIL instructions)
- ILSpy y dnSpy usage
- JIT compilation (RyuJIT)
- Tiered compilation
- AOT compilation (Native AOT, ReadyToRun)
- Trimming optimization
- Single-file publishing
- Expression tree compilation
- Dynamic code generation (Expression API)
- DynamicMethod
- Optimization techniques (devirtualization, inlining)

#### Advanced Language Features

- Interceptors (C# 12)
- Discriminated unions (simulated)
- Type classes (simulated con interfaces)
- Higher-kinded types (emulation)
- Phantom types
- Builder patterns con fluent API
- Expression problem solutions

#### Roslyn Compiler Platform

- Syntax trees (SyntaxNode, SyntaxToken, SyntaxTrivia)
- Semantic model (symbol information)
- Compilation API
- Workspace API
- Analyzers (DiagnosticAnalyzer)
- Code fixes (CodeFixProvider)
- Refactorings (CodeRefactoringProvider)
- Custom compiler passes

---

## � Herramientas y Ecosistema (Transversal)

### Package Managers

- **JavaScript/TypeScript**: npm, yarn, pnpm, bun
  - package.json (dependencies, devDependencies, scripts)
  - package-lock.json, yarn.lock, pnpm-lock.yaml
  - Semantic versioning (^, ~, exact)
  - Workspaces y monorepos
- **C#**: NuGet
  - .csproj dependencies
  - packages.config vs PackageReference
  - NuGet.config
  - Private feeds

### Build Tools

- **JavaScript/TypeScript**: Webpack, Vite, Rollup, esbuild, Parcel, Turbopack
  - Configuration (webpack.config.js, vite.config.ts)
  - Loaders y plugins
  - Code splitting
  - Tree shaking
  - Hot Module Replacement (HMR)
  - Production optimization
- **C#**: MSBuild, dotnet CLI
  - .csproj configuration
  - Build targets
  - Custom tasks
  - Conditional compilation

### Linters y Formatters

- **JavaScript/TypeScript**: ESLint, Prettier, Biome
  - .eslintrc configuration
  - Custom rules
  - Plugins (airbnb, standard, etc.)
  - Pre-commit hooks (husky, lint-staged)
- **C#**: StyleCop, Roslyn Analyzers, EditorConfig
  - .editorconfig
  - Custom analyzers
  - Code style rules

### Version Control

- Git fundamentals (add, commit, push, pull, merge)
- Branching strategies (Git Flow, GitHub Flow, trunk-based)
- Merge vs Rebase
- Cherry-pick
- Interactive rebase
- Git hooks (pre-commit, pre-push)
- Submodules y subtrees
- Git LFS (Large File Storage)

### Testing Frameworks

- **JavaScript/TypeScript**: Jest, Vitest, Mocha, Jasmine, Chai
  - Unit testing
  - Integration testing
  - Mocking (jest.mock, vi.mock)
  - Spies, stubs, fakes
  - Coverage (Istanbul, c8)
  - Snapshot testing
- **E2E Testing**: Playwright, Cypress, Selenium
- **C#**: xUnit, NUnit, MSTest
  - Unit testing
  - Test fixtures
  - Theory y InlineData
  - Mocking (Moq, NSubstitute)
  - FluentAssertions

### CI/CD

- GitHub Actions (workflows, jobs, steps)
- Azure DevOps Pipelines
- GitLab CI/CD
- Jenkins
- CircleCI
- Deployment strategies (blue-green, canary, rolling)

### Debugging

- Browser DevTools (Chrome, Firefox)
- Breakpoints (line, conditional, logpoints)
- Watch expressions
- Call stack analysis
- Performance profiling
- Memory profiling
- VS Code debugging (launch.json)
- Visual Studio debugging avanzado

---

## 🏗️ Arquitectura de Software (Transversal)

### SOLID Principles

- **S**ingle Responsibility Principle
- **O**pen/Closed Principle
- **L**iskov Substitution Principle
- **I**nterface Segregation Principle
- **D**ependency Inversion Principle

### Clean Code Principles

- Meaningful names
- Functions (small, do one thing)
- Comments (when and how)
- Formatting
- Error handling
- Unit tests
- DRY (Don't Repeat Yourself)
- KISS (Keep It Simple, Stupid)
- YAGNI (You Aren't Gonna Need It)

### Design Patterns (Gang of Four)

#### Creational

- Singleton
- Factory Method
- Abstract Factory
- Builder
- Prototype

#### Structural

- Adapter
- Bridge
- Composite
- Decorator
- Facade
- Flyweight
- Proxy

#### Behavioral

- Chain of Responsibility
- Command
- Iterator
- Mediator
- Memento
- Observer
- State
- Strategy
- Template Method
- Visitor

### Architectural Patterns

- **Layered Architecture** (Presentation, Business, Data)
- **Clean Architecture** (Entities, Use Cases, Interface Adapters, Frameworks)
- **Hexagonal Architecture** (Ports and Adapters)
- **MVC** (Model-View-Controller)
- **MVP** (Model-View-Presenter)
- **MVVM** (Model-View-ViewModel)
- **Event-Driven Architecture**
- **Microservices Architecture**
- **Serverless Architecture**

### Dependency Injection

- Constructor injection
- Property injection
- Method injection
- Service lifetimes (Transient, Scoped, Singleton)
- IoC containers (JavaScript: InversifyJS; C#: Built-in DI, Autofac)

### Repository Pattern

- Generic repository
- Unit of Work
- Specification pattern
- CQRS (Command Query Responsibility Segregation)

### Domain-Driven Design (DDD)

- Entities
- Value Objects
- Aggregates
- Repositories
- Domain Services
- Application Services
- Domain Events
- Bounded Contexts

---

## 🌐 APIs y Networking (Transversal)

### HTTP Fundamentals

- HTTP methods (GET, POST, PUT, DELETE, PATCH, OPTIONS, HEAD)
- Status codes (1xx, 2xx, 3xx, 4xx, 5xx)
- Headers (Content-Type, Authorization, Cache-Control, etc.)
- Cookies
- Sessions
- CORS (Cross-Origin Resource Sharing)
- Same-Origin Policy

### REST API Design

- Resource naming
- URI design
- HTTP verbs semánticos
- Status codes apropiados
- HATEOAS
- Versioning (URL, header, query parameter)
- Pagination
- Filtering y sorting
- Error handling
- API documentation (OpenAPI/Swagger)

### GraphQL

- Schema definition (types, queries, mutations, subscriptions)
- Resolvers
- DataLoader (batch loading)
- Fragments
- Directives
- Apollo Client/Server
- Relay

### gRPC

- Protocol Buffers
- Service definition
- Unary calls
- Server streaming
- Client streaming
- Bidirectional streaming

### WebSockets

- Connection lifecycle
- Message passing
- Socket.IO
- SignalR (C#)
- Real-time communication patterns

### Authentication & Authorization

- JWT (JSON Web Tokens)
  - Structure (header, payload, signature)
  - Token storage
  - Refresh tokens
- OAuth 2.0 (authorization flows)
- OpenID Connect (OIDC)
- API Keys
- Basic Authentication
- Bearer tokens
- Session-based auth
- Cookie-based auth

### API Security

- Rate limiting
- Throttling
- API keys management
- HTTPS/TLS
- Input validation
- SQL injection prevention
- XSS prevention
- CSRF tokens

### Caching Strategies

- Client-side caching (browser cache)
- CDN caching
- Application-level caching
- Distributed caching (Redis)
- Cache invalidation strategies
- ETags
- Cache-Control headers

---

## 🗄️ Bases de Datos (Transversal)

### SQL Fundamentals

- SELECT, INSERT, UPDATE, DELETE
- WHERE, ORDER BY, GROUP BY, HAVING
- JOINs (INNER, LEFT, RIGHT, FULL, CROSS)
- Subqueries
- Aggregate functions (COUNT, SUM, AVG, MIN, MAX)
- DISTINCT, LIMIT, OFFSET
- UNION, INTERSECT, EXCEPT
- Window functions (ROW_NUMBER, RANK, PARTITION BY)

### Database Design

- Normalization (1NF, 2NF, 3NF, BCNF)
- Primary keys y Foreign keys
- Indexes (clustered, non-clustered, unique)
- Constraints (UNIQUE, NOT NULL, CHECK, DEFAULT)
- Triggers
- Views
- Stored procedures
- Functions (scalar, table-valued)

### ORMs (Object-Relational Mapping)

- **JavaScript/TypeScript**: TypeORM, Prisma, Sequelize, Drizzle
- **C#**: Entity Framework Core, Dapper
  - Code-First vs Database-First
  - Migrations
  - LINQ to Entities
  - Change tracking
  - Lazy loading vs Eager loading
  - Projection

### NoSQL

- **Document databases**: MongoDB
  - Collections, documents
  - CRUD operations
  - Aggregation pipeline
  - Indexes
- **Key-Value stores**: Redis
  - Strings, Lists, Sets, Sorted Sets, Hashes
  - Pub/Sub
  - Expiration
  - Caching patterns
- **Graph databases**: Neo4j (conceptos básicos)
- **Column-family**: Cassandra (conceptos básicos)

### Query Optimization

- Query execution plans
- Index usage analysis
- Query hints
- Denormalization (cuando es apropiado)
- Partitioning y sharding
- Read replicas
- Connection pooling

### Transactions

- ACID properties (Atomicity, Consistency, Isolation, Durability)
- Transaction isolation levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable)
- Deadlocks
- Optimistic vs Pessimistic locking

---

## �📋 Recomendaciones de Estudio

✅ Practica cada concepto con proyectos reales - La teoría sin práctica se olvida rápidamente

✅ Lee código de proyectos open source de calidad - Aprende de desarrolladores experimentados

✅ No saltes niveles - Asegura que dominas cada nivel antes de avanzar al siguiente

✅ Enseña lo que aprendes - Explicar conceptos a otros solidifica tu conocimiento

✅ Escribe código todos los días - La consistencia es clave para el dominio

✅ Participa en code reviews - Aprende de la retroalimentación y de revisar código ajeno

---

## 🎯 Cómo Usar Este Roadmap

1. Evalúa tu nivel actual - Revisa cada sección honestamente
2. Identifica gaps - Marca los temas que no dominas completamente
3. Crea un plan - Prioriza los temas más relevantes para tu trabajo
4. Estudia con profundidad - No te conformes con conocimiento superficial
5. Aplica inmediatamente - Usa lo aprendido en proyectos reales5. Aplica inmediatamente - Usa lo aprendido en proyectos reales

### ⏱️ Estimación de Tiempo por Nivel

**Nivel 1: Fundamentos** → 3-6 meses (dedicación: 2-3 horas/día)

- Construye: To-Do App, Calculator, Simple CRUD

**Nivel 2: Intermedio** → 6-9 meses (dedicación: 2-3 horas/día)

- Construye: Blog con CMS, E-commerce básico, API REST completa

**Nivel 3: Avanzado** → 9-12 meses (dedicación: 2-3 horas/día)

- Construye: Social network, Real-time chat, Microservices architecture

**Nivel 4: Experto** → 12+ meses (dedicación continua)

- Contribuye a OSS, crea bibliotecas, optimiza performance en producción

**TOTAL estimado**: 2.5 - 3 años de estudio consistente para alcanzar nivel experto

### 📚 Recursos Recomendados

#### JavaScript

- **Libros**: "You Don't Know JS" (Kyle Simpson), "Eloquent JavaScript" (Marijn Haverbeke)
- **Documentación**: MDN Web Docs (mozilla.org)
- **Cursos**: javascript.info, FreeCodeCamp
- **Práctica**: LeetCode, Codewars

#### TypeScript

- **Documentación**: typescriptlang.org
- **Libros**: "Programming TypeScript" (Boris Cherny)
- **Recursos**: Type Challenges (github.com/type-challenges/type-challenges)
- **Herramientas**: TypeScript Playground

#### C#

- **Documentación**: docs.microsoft.com/dotnet
- **Libros**: "C# in Depth" (Jon Skeet), "CLR via C#" (Jeffrey Richter)
- **Cursos**: Microsoft Learn, Pluralsight
- **Práctica**: Exercism.io

#### Arquitectura

- **Libros**: "Clean Code" (Robert Martin), "Design Patterns" (Gang of Four), "Clean Architecture" (Robert Martin)

#### Bases de Datos

- **SQL**: "SQL Performance Explained" (Markus Winand)
- **NoSQL**: MongoDB University courses

### 🎯 Proyectos Sugeridos por Nivel

#### Nivel 1 - Fundamentos

1. **Calculadora avanzada** con historial
2. **To-Do List** con localStorage
3. **Conversor de unidades** (temperatura, distancia, moneda)
4. **Quiz interactivo** con puntuación
5. **Formulario de validación** complejo

#### Nivel 2 - Intermedio

1. **Blog personal** con CMS (CRUD completo)
2. **E-commerce básico** con carrito
3. **Weather app** consumiendo API
4. **Task manager** con autenticación
5. **REST API** completa con base de datos

#### Nivel 3 - Avanzado

1. **Red social** con posts, likes, comments
2. **Chat en tiempo real** (WebSockets)
3. **Dashboard analytics** con gráficos
4. **Video streaming platform** (básico)
5. **GraphQL API** con subscriptions

#### Nivel 4 - Experto

1. **Microservices architecture** completa
2. **Biblioteca/Framework** publicado en npm/NuGet
3. **Aplicación de alto rendimiento** optimizada
4. **Contribuciones a proyectos OSS** populares
5. **Sistema distribuido** con caching y load balancing

---

## 🏆 Señales de Dominio por Nivel

### 📘 Nivel 1: Fundamentos

✅ Escribes código sin consultar sintaxis básica constantemente
✅ Entiendes errores comunes y sabes cómo debuggear
✅ Puedes explicar scope, tipos, y estructuras de control
✅ Construyes aplicaciones simples sin copiar-pegar código

### ⚡ Nivel 2: Intermedio

✅ Diseñas arquitecturas de aplicaciones medianas
✅ Implementas patrones de diseño apropiadamente
✅ Manejas asincronía con confianza
✅ Escribes código testeable y mantienes test coverage >80%

### 🧠 Nivel 3: Avanzado

✅ Optimizas rendimiento basándote en profiling
✅ Contribuyes a discusiones técnicas arquitecturales
✅ Resuelves bugs complejos en código legacy
✅ Mentorizas desarrolladores junior/mid

### 👑 Nivel 4: Experto

✅ Diseñas sistemas distribuidos escalables
✅ Contribuyes a proyectos open-source populares
✅ Entiendes internals de engines/compilers
✅ Tomas decisiones técnicas críticas en producción

---

## 💡 Consejos Finales

🔥 **No intentes aprenderlo todo a la vez** - Este roadmap es una referencia de años, no de meses.

🔥 **La profundidad vence a la amplitud** - Es mejor dominar 10 temas que conocer superficialmente 100.

🔥 **Los fundamentos nunca pasan de moda** - Invierte tiempo en entender bien los básicos.

🔥 **La práctica deliberada es clave** - Sal de tu zona de confort, resuelve problemas difíciles.

🔥 **Comunidad es importante** - Únete a comunidades, participa en eventos, haz networking.

🔥 **El aprendizaje nunca termina** - La tecnología evoluciona constantemente. Mantén curiosidad.

🔥 **Tu ritmo es único** - No te compares con otros. Enfócate en tu progreso personal.

---

## 📈 Tracking de Progreso Sugerido

Crea un documento personal con:

```markdown
# Mi Progreso - [Tu Nombre]

## JavaScript

- [ ] Nivel 1: Fundamentos (0% - Inicio: DD/MM/YYYY)
  - [x] Variables y tipos
  - [x] Operadores
  - [ ] Funciones
  - ...

## Proyectos Completados

1. ✅ Calculadora (DD/MM/YYYY) - [link repo]
2. ⏳ To-Do App (iniciado DD/MM/YYYY)

## Recursos Utilizados

- MDN Web Docs
- javascript.info
- "You Don't Know JS"

## Notas y Aprendizajes

### DD/MM/YYYY - Closures

Entendí que closures permiten...
```

---

🎯 **¡Éxito en tu viaje de aprendizaje! Recuerda: La consistencia y la práctica son más importantes que la velocidad.**
