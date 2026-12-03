# Resumen Parcial Front — Aplicaciones Interactivas

> Fuentes: `Diseño web repaso integral.pdf`, `React HTML Y HTMX.pdf`, `Frontend con React.pdf`, `Preparación React.pdf`.
> Formato del parcial modelo (120 min, se aprueba con 60%):
> 1. **V/F justificando las falsas** (React, CSR/SSR, hooks, fetch, CORS, Node, Router)
> 2. **Caso React**: wireframe + estructura + explicación de arquitectura + JSX de un componente
> 3. **Caso Thymeleaf + HTMX**: leer código, identificar método HTTP, explicar `hx-*` y `th:*`

---

## 0. Lo más importante en 1 minuto

| Tema | Frase para el parcial |
|---|---|
| **CSR** (React) | El servidor manda un HTML casi vacío (`<div id="root">`) + un bundle JS; **el navegador** ejecuta JS y arma la UI. |
| **SSR** (Thymeleaf) | **El servidor** genera el HTML completo con los datos y el navegador solo lo pinta. |
| **Hipermedia** (HTMX) | El servidor sigue generando HTML, pero manda **fragmentos** que HTMX inserta en partes del DOM sin recargar. |
| `useState` | Guarda estado del componente; al cambiarlo con el setter, React **re-renderiza**. |
| `useEffect` | Ejecuta **efectos secundarios** después del render (fetch a una API, timers, suscripciones). NO dibuja la UI. |
| Props | Datos de **padre → hijo**, **de solo lectura**, hacen al componente reutilizable. |
| Renderizado condicional | Mostrar distinto JSX según una condición (`if`, `? :`, `&&`). Ej.: "Cargando...". |
| `fetch()` | Hace requests HTTP con **cualquier método** (GET, POST, PUT, DELETE). |
| CORS | Mecanismo de seguridad **del navegador**: el **servidor** declara qué orígenes pueden pedirle datos. |
| Node.js | **Entorno de ejecución** de JS fuera del navegador (no es framework, no es solo para React). |
| React Router | Navegación entre "páginas" de una SPA **sin recargar** el documento. |
| `th:*` | Se procesan **en el servidor** (Thymeleaf) antes de enviar el HTML. |
| `hx-*` | Se procesan **en el navegador** (librería HTMX) ante eventos del usuario: piden HTML por AJAX y lo insertan. |

---

## 1. HTML, CSS y JS (repaso base)

### HTML5
- HTML define **estructura y contenido**, no apariencia. El navegador lo convierte en el **DOM** (árbol de nodos).
- Estructura base: `<!DOCTYPE html>`, `<html lang="es">`, `<head>` (meta charset UTF-8, viewport, title, link CSS), `<body>`.
- **Semántica**: `header`, `nav`, `main`, `section`, `article` (unidad independiente, ej. card), `aside`, `footer`.
  - ¿Por qué? Accesibilidad (lectores de pantalla), SEO, mantenibilidad, menos clases CSS.
- Reglas: **un solo `<h1>` por página**, no saltar niveles de encabezado, `alt` **obligatorio** en imágenes, `<label for="id">` asociado a cada input, tablas solo para datos (nunca para layout).
- `<a target="_blank" rel="noopener">` → `noopener` evita *tabnabbing*.
- Rutas: `./` carpeta actual, `../` subir un nivel, `/` raíz.
- **Scripts**:
  - sin atributo → bloquea el render
  - `async` → descarga en paralelo y ejecuta apenas llega
  - `defer` → descarga en paralelo y ejecuta **cuando terminó de parsear el DOM** (recomendado)
- **Formularios**: `action` (URL del endpoint), `method` (GET/POST), `name` (clave que recibe el backend), `id` (para label y JS), `fieldset/legend`.
- **Validación nativa**: `required`, `minlength`, `maxlength`, `min`, `max`, `step`, `pattern`, `type="email"`. Es feedback rápido pero **se puede saltear** → siempre revalidar en el backend.
- Atributos globales: `id` (único), `class`, `data-*` (datos custom para JS), `aria-*` (accesibilidad), `hidden`, `title`.

### CSS3
- 3 formas: inline (evitar), interno (`<style>`), **externo** (`<link>`, recomendado y compartido entre páginas).
- **Especificidad**: inline (1000) > `#id` (100) > `.clase` / `:hover` (10) > etiqueta (1). A igual peso, gana la última regla.
- **Box model**: content → padding → border → margin. `* { box-sizing: border-box; }` hace que padding y border entren dentro del `width`.
- **Flexbox** (1D): `display:flex`, `gap`, `justify-content` (eje principal), `align-items` (eje cruzado), `flex-wrap`.
- **Grid** (2D): `grid-template-columns: repeat(auto-fill, minmax(220px, 1fr))` → grilla responsive sin media queries.
- Variables: `:root { --color: #003366 }` y `var(--color)`. Responsive: `@media (max-width: 768px) { ... }`.

### JavaScript
- 3 pilares: **manipular el DOM**, **manejar eventos**, **pedir datos async (fetch)**.
- `const` (no reasignable) / `let` (reasignable). Arrow functions: `(a, b) => a * b`.
- DOM: `document.querySelector`, `querySelectorAll`, `textContent`, `classList.add`.
- Eventos: `addEventListener("submit", e => { e.preventDefault(); ... })` → `preventDefault` evita que el form recargue la página.
- Fetch con async/await:
```js
async function cargarProductos() {
  try {
    const res = await fetch("/api/productos");
    if (!res.ok) throw new Error("Error HTTP " + res.status);
    const datos = await res.json();
    renderProductos(datos);
  } catch (err) {
    console.error(err);
  }
}
```

---

## 2. Arquitecturas web: SSR vs Hipermedia vs SPA

Evolución: Web clásica SSR (recarga todo) → AJAX/jQuery → SPAs (React/Angular/Vue) → **renacimiento hipermedia** (HTMX + SSR).

| Criterio | Thymeleaf (SSR puro) | Thymeleaf + HTMX | React (SPA / CSR) |
|---|---|---|---|
| Paradigma | Multi-page, render en servidor | Server-Driven UI + hipermedia | Single Page App por componentes |
| Dónde vive el estado | Servidor (sesión/DB) | Servidor (sesión/DB) | Cliente (memoria: useState, Context, Redux) |
| Qué viaja por la red | Páginas HTML completas | Fragmentos HTML (~1–3 kB) | JSON (después de un bundle inicial pesado) |
| JS en el cliente | 0 kB | ~14 kB (HTMX) | 100 kB a 1+ MB |
| Tooling | Maven/Gradle | Un `<script>` (CDN o static) | Node, npm, Vite/Webpack, Babel |
| Caso ideal | Contenido, SEO, landing, reportes | CRUDs, backoffice, ERP, intranets | Apps muy interactivas (Figma, Trello, dashboards) |

- **Primera carga (FCP)**: SSR/HTMX casi instantáneo; React tarda (HTML vacío → baja bundle → parsea JS → arma DOM).
- **Estado**: en HTMX hay una sola fuente de verdad (el servidor), sin desincronización. En React hay que **duplicar validaciones** (front y API) y puede quedar inconsistente si falla la red.
- **Principio de la cátedra**: no usar React por inercia si se resuelve con Thymeleaf + HTMX.

---

## 3. React

### Qué es
- **Librería** de JS (Meta) para la **capa de vista**. No es framework (Angular sí: te impone la estructura).
  - Librería: vos tenés el control y la llamás. Framework: él tiene el control.
- Problemas que resuelve vs HTML/JS puro: mantenimiento complejo, sincronizar estado con el DOM a mano, rendimiento al tocar el DOM, código no reutilizable.
- Pilares: **Componentes**, **JSX**, **Props**, **Estado**.
- **Declarativo**: describís *qué* se ve (Vista = f(Estado)); imperativo es decir *cómo* paso a paso tocando el DOM.
- **Virtual DOM**: al cambiar el estado, React genera un nuevo VDOM en memoria, lo compara con el anterior (*diffing*) y aplica al DOM real **solo los cambios mínimos** (*reconciliación*).
- Flujo de datos **unidireccional** (padre → hijo).

### Tooling
- **Node.js**: entorno para ejecutar JS fuera del navegador. React **no lo necesita en el navegador**, se usa en desarrollo para Vite, npm, build.
- **npm**: gestor de paquetes. `npm install` lee `package.json` → descarga → crea `node_modules` → registra versiones exactas en `package-lock.json`.
- **Vite**: herramienta de build/dev server rápida (reemplaza Create React App).
  - `npm create vite@latest mi-app -- --template react` → `npm install` → `npm run dev` → `http://localhost:5173`
  - **HMR**: actualiza módulos sin recargar la página y sin perder el estado.
- Flujo de ejecución: `index.html` → `main.jsx` → `App.jsx`.
- `package.json`: `dependencies` (producción: react, react-dom) vs `devDependencies` (vite, eslint).
- Estructura típica: `src/components/`, `src/pages/`, `App.jsx`, `main.jsx`, `index.html`.
- Naming: **PascalCase** para componentes (`ProductCard`) para no confundir con etiquetas HTML; camelCase funciones; snake_case DB; kebab-case CSS/URLs.

### JSX
- Sintaxis tipo HTML dentro de JS; se transpila a `React.createElement`.
- `{ }` → ejecuta/interpola JavaScript.
- Componente = función que devuelve JSX.
- Usa `className` (no `class`) y eventos en camelCase.

### Props
- Datos que el **padre le pasa al hijo**. **Inmutables** (el hijo no las modifica). Pueden ser texto, objetos o **funciones**.
- `children`: contenido puesto entre las etiquetas del componente.
- **Comunicación hijo → padre**: el padre pasa una **función callback** por props (`onEliminar={eliminarProducto}`), el hijo la llama, el padre actualiza su estado (*lifting state up*).

### Estado y Hooks
- **Hooks** = funciones especiales (desde React 16.8) que dan estado y ciclo de vida a componentes funcionales. Reemplazaron a los componentes de clase (`this.state`, `setState`, `componentDidMount`...).
- **`useState`**: `const [count, setCount] = useState(0)` → devuelve `[valorActual, setter]`. Llamar al setter agenda un **re-render**. El estado persiste entre renders y es propio de cada componente.
- **`useEffect`**: ejecuta código **como consecuencia del renderizado** (ej. al montar: pedir datos a la API).
  - `useEffect(() => {...}, [])` → solo al montar
  - `useEffect(() => {...}, [id])` → al montar y cada vez que cambia `id`
  - el `return () => {...}` es la limpieza (ej. `clearTimeout`)
- **`useContext`**: estado global sin *prop drilling*. **`useRef`**: referencia mutable a un nodo del DOM.
- **Reglas de oro**:
  1. Llamar hooks **solo en el nivel superior** (nunca dentro de if, for, funciones anidadas): React los identifica por el orden de llamada.
  2. Llamarlos **solo desde componentes funcionales o custom hooks** (`useAlgo`).

### Eventos
- Eventos sintéticos en camelCase: `onClick`, `onChange`, `onSubmit`.
- Pasar referencia `onClick={handleClick}`, no llamarla `onClick={handleClick()}`.
- `e.preventDefault()` en el submit del form para que no recargue.

### Renderizado condicional y listas
```jsx
if (cargando) return <p>Cargando...</p>;          // if
{error ? <p>Error</p> : <Lista />}                 // ternario
{tareas.length === 0 && <p>No hay tareas</p>}      // &&
{productos.map(p => <ProductoCard key={p.id} producto={p} />)}  // lista con key
```

### React Router (SPA)
- **SPA**: carga **un único HTML** y actualiza el contenido dinámicamente sin recargar al navegar.
- `npm install react-router-dom`
```jsx
<BrowserRouter>
  <nav>
    <Link to="/">Catálogo</Link>
  </nav>
  <Routes>
    <Route path="/" element={<Catalogo />} />
    <Route path="/producto/:id" element={<DetalleProducto />} />
  </Routes>
</BrowserRouter>
```
- `useParams()` lee el `:id` de la URL. Se usa `<Link>` en vez de `<a>` (el `<a>` recarga la página).

### Fetch desde React
```jsx
// GET al montar
useEffect(() => {
  fetch("http://localhost:8080/tareas")
    .then(res => res.json())
    .then(data => setTareas(data));
}, []);

// POST (fetch también envía datos)
const agregarTarea = async (e) => {
  e.preventDefault();                       // 1. evita recarga
  if (!titulo.trim()) return;               // 2. valida
  const res = await fetch(url, {            // 4. envía al backend
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo })        // 3. prepara los datos
  });
  if (!res.ok) return;                      // 6. comprueba la respuesta
  const tareaGuardada = await res.json();
  setTareas([...tareas, tareaGuardada]);    // 7. actualiza la UI
  setTitulo("");                            //    y limpia el form
};
```

### CORS (Cross-Origin Resource Sharing)
- Mecanismo de seguridad **del navegador** que controla qué sitios (orígenes) pueden hacer peticiones a un servidor.
- Origen = protocolo + dominio + **puerto**. Vite (`localhost:5173`) y Spring (`localhost:8080`) son **orígenes distintos**.
- Se soluciona **en el servidor**: registrar los orígenes permitidos (en Spring: `@CrossOrigin` o un `WebMvcConfigurer` con `addCorsMappings`). Esto agrega el header `Access-Control-Allow-Origin`.
- Postman, curl o llamadas servidor a servidor **no aplican CORS** (no son navegadores).

### Ejemplo de la cátedra (TodoList)
- `App.jsx` → configura React Router (rutas + menú: Tareas y Acerca de).
- `pages/Tareas.jsx` → maneja el estado de las tareas y se comunica con la API REST.
- `pages/AcercaDe.jsx` → página informativa.
- `components/ListaTareas.jsx` → recibe tareas por props, usa `map()` para hacer una card por tarea, muestra el total y "No hay tareas" si está vacía.
- `components/TareaItem.jsx` → una tarea; botones completar/reabrir/eliminar con funciones recibidas por props.

---

## 4. Thymeleaf (SSR)

- **Motor de plantillas Java del lado del servidor** (recomendado por Spring Boot, reemplazo de JSP).
- **NO** es un framework cliente, no maneja el DOM en runtime, no maneja eventos, no necesita Node.
- **Plantillas naturales**: los `.html` son HTML válido; si los abrís sin servidor se ve el texto de prototipo (el navegador ignora `th:*`). En el servidor, Thymeleaf reemplaza ese texto con los datos del Model.
- Ciclo Spring MVC: request → `@Controller` (`@GetMapping`) → `model.addAttribute("productos", lista)` → devuelve nombre de vista `"productos/lista"` → Thymeleaf fusiona plantilla + modelo → HTML puro al navegador.
- Necesita `xmlns:th="http://www.thymeleaf.org"` en `<html>` y la dependencia `spring-boot-starter-thymeleaf`.
- Carpetas: `templates/` (vistas privadas, solo vía controller), `templates/fragmentos/`, `static/` (CSS, JS, imágenes, `htmx.min.js`, públicos).

### Expresiones
| Expresión | Para qué | Ejemplo |
|---|---|---|
| `${...}` | Variable del Model | `th:text="${producto.nombre}"` |
| `*{...}` | Selección sobre `th:object` | `th:field="*{precio}"` |
| `#{...}` | Mensajes i18n (`messages.properties`) | `th:text="#{app.titulo}"` |
| `@{...}` | URLs (resuelve contexto y parámetros) | `th:href="@{/productos/{id}(id=${p.id})}"` |
| `~{...}` | Fragmentos | `th:replace="~{fragmentos/nav :: navbar}"` |

### Atributos principales
- `th:text` → reemplaza el texto **escapando HTML** (previene **XSS**). `th:utext` → NO escapa (peligroso con datos de usuarios).
- `th:if` / `th:unless` → renderiza o **omite del HTML** el elemento. `th:switch` / `th:case` (`th:case="*"` = default).
- `th:each="p, stat : ${productos}"` → repite la etiqueta por cada elemento. `stat`: `index` (desde 0), `count` (desde 1), `size`, `even`/`odd`.
- Formularios: `th:action="@{/productos}"`, `th:object="${producto}"`, `th:field="*{nombre}"` (genera `id`, `name` y `value`).
- `th:href`, `th:src`, `th:attr`.
- Fragmentos: `th:fragment="lista"` define; `th:replace` reemplaza la etiqueta; `th:insert` lo mete como hijo.
  - **Clave para HTMX**: el controller puede devolver solo un fragmento → `return "fragmentos/lista-productos :: lista";`
- Cache: `spring.thymeleaf.cache=false` en desarrollo, `true` en producción.

---

## 5. HTMX

- Librería JS de **~14 kB** que extiende HTML: cualquier elemento puede hacer peticiones AJAX con cualquier verbo y **reemplazar solo una parte del DOM**, sin escribir `fetch` ni listeners.
- Se incluye con un `<script src="https://unpkg.com/htmx.org@1.9.10"></script>` (o local en `static/js`).
- **HATEOAS**: el servidor manda HTML (no JSON); el estado y las acciones posibles viajan en el propio HTML.
- Ciclo: incluir script → decorar con `hx-*` → ocurre el evento y HTMX manda la request → el servidor responde un **fragmento HTML** → HTMX lo inserta en el target.

### Verbos
| Atributo | Método | Uso |
|---|---|---|
| `hx-get` | GET | Obtener datos/fragmentos sin modificar estado |
| `hx-post` | POST | Crear recursos |
| `hx-put` | PUT | Reemplazo completo |
| `hx-patch` | PATCH | Modificación parcial |
| `hx-delete` | DELETE | Eliminar |

### `hx-trigger` (qué evento dispara)
- Por defecto: `input/textarea/select` → `change`; `form` → `submit`; el resto (button, div) → `click`.
- `load` (al cargar el elemento), `mouseenter`, `every 2s` (polling), `keyup changed delay:500ms` (búsqueda con debounce), `throttle:1s`, `from:#otro`.

### `hx-target` (dónde se pone la respuesta)
- Por defecto: el propio elemento que hizo la request.
- Selector CSS: `#id`, `.clase`, `main`. Relativos: `this`, `closest tr`, `find .x`, `next`, `previous`.

### `hx-swap` (cómo se pone la respuesta)
| Valor | Efecto | Uso típico |
|---|---|---|
| `innerHTML` (default) | Reemplaza el **contenido** del target | Actualizar una lista o panel |
| `outerHTML` | Reemplaza **el target entero** | Reemplazar/eliminar una fila |
| `afterbegin` | Inserta **al principio, dentro** del target | Lo nuevo arriba (feed, ofertas, notificaciones) |
| `beforeend` | Inserta **al final, dentro** del target | Agregar ítem a lista/tabla |
| `beforebegin` | Inserta **antes** del target (afuera) | Separadores, paginación |
| `afterend` | Inserta **después** del target (afuera) | |
| `delete` | Borra el target | Borrado sin devolver HTML |

### Otros
- `hx-select="#tabla"` → de una respuesta con página completa, toma solo ese pedazo.
- `hx-include`, `hx-vals='{"cat":"x"}'`, `hx-headers` → mandar datos extra / headers (CSRF).
- `hx-confirm="¿Seguro?"` → diálogo de confirmación; si cancela, no sale la request.
- `hx-indicator="#spinner"` → agrega la clase `htmx-request` mientras carga (spinner sin JS).
- `hx-push-url="true"` → actualiza la URL y el historial (botón atrás funciona).
- `hx-swap-oob="true"` → actualizar otro elemento fuera del target (*out of band*).
- `hx-on::after-request="this.reset()"` → limpia el form al terminar.

### Patrones de la cátedra
```html
<!-- Cargar bajo demanda -->
<button hx-get="/api/productos" hx-target="#lista" hx-swap="innerHTML">Cargar</button>

<!-- Alta: agrega la fila al final -->
<form hx-post="/api/productos" hx-target="#cuerpo-tabla" hx-swap="beforeend">...</form>

<!-- Baja con confirmación -->
<button hx-delete="/api/productos/101" hx-target="closest tr" hx-swap="outerHTML"
        hx-confirm="¿Eliminar?">Eliminar</button>

<!-- Búsqueda en vivo -->
<input name="q" hx-get="/api/productos/buscar" hx-trigger="keyup changed delay:500ms"
       hx-target="#resultados" hx-indicator="#spinner">
```
Controller que devuelve fragmento:
```java
@GetMapping
public String listar(Model model) {
    model.addAttribute("productos", service.listarTodos());
    return "fragmentos/lista-productos :: lista";
}
```

### `th:*` vs `hx-*` (pregunta segura)
| | `th:*` (Thymeleaf) | `hx-*` (HTMX) |
|---|---|---|
| Dónde se ejecuta | **Servidor** (JVM) | **Navegador** |
| Cuándo | Al generar el HTML, **antes** de enviarlo | **Después**, en runtime, cuando ocurre un evento |
| Qué hace | Inserta datos del Model, condiciona, itera, arma URLs | Hace requests AJAX y reemplaza partes del DOM |
| ¿Llega al navegador? | No, se resuelve y desaparece | Sí, HTMX los lee en el cliente |

Se complementan: **Thymeleaf genera** la página y los fragmentos; **HTMX los pide y los inserta**.

---

## 6. Resolución del parcial modelo

### Ejercicio 1 — V/F
| | Resp. | Justificación |
|---|---|---|
| a) En CSR el navegador ejecuta JS y construye la UI con componentes React | **V** | |
| b) En SSR el navegador recibe HTML vacío y construye todo con JS | **F** | Eso es CSR. En SSR el **servidor** genera el HTML completo con los datos y el navegador lo muestra directamente. |
| c) useState almacena info y al actualizarla React re-renderiza | **V** | |
| d) useEffect define y renderiza los elementos visuales | **F** | useEffect ejecuta **efectos secundarios después del render** (consultar una API, timers, sincronizar con servicios externos). Lo visual lo define el **JSX que retorna** el componente. |
| e) Renderizado condicional muestra distintos elementos según una condición (ej. loading) | **V** | |
| f) fetch solo sirve para obtener info, no para enviarla | **F** | fetch permite **cualquier método HTTP**: con `method: "POST"/"PUT"/"DELETE"` y `body` envía datos. |
| g) CORS es un mecanismo de seguridad del navegador que controla solicitudes a servidores de distinto origen | **V** | (El servidor declara qué orígenes acepta; el navegador lo hace cumplir.) |
| h) Node.js es un framework de JS exclusivo para interfaces con React | **F** | Node.js es un **entorno de ejecución** de JS fuera del navegador (consola, servidores). En React se usa solo en desarrollo para Vite/npm; no es exclusivo de React ni es framework. |
| i) Las props permiten recibir info de otro componente, facilitando reutilización | **V** | |
| j) React Router navega entre páginas recargando el HTML completo | **F** | React Router permite navegar **sin recargar** el documento (SPA): cambia el componente según la URL. |

### Ejercicio 2 — Catálogo de cosméticos (React)

**a) Wireframe / componentes y páginas**

Son **dos páginas** (dos pantallas, cada una con su ruta). Navbar y Footer se repiten en las dos.

**Página 1 — Catálogo (página principal), ruta `/`**
```
┌─────────────────────────────────────┐
│ Navbar  [Logo]  Catálogo            │  ← Navbar (Link)
├─────────────────────────────────────┤
│  ┌───────┐ ┌───────┐ ┌───────┐      │
│  │ img   │ │ img   │ │ img   │      │  ← ListaProductos
│  │nombre │ │nombre │ │nombre │      │     → ProductoCard x N
│  │$precio│ │$precio│ │$precio│      │
│  │desc.  │ │desc.  │ │desc.  │      │
│  │[Ver]  │ │[Ver]  │ │[Ver]  │      │  ← Link a /producto/:id
│  └───────┘ └───────┘ └───────┘      │
│  (mientras carga: "Cargando...")    │  ← Cargando
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

**Página 2 — Detalle del producto, ruta `/producto/:id`**
```
┌─────────────────────────────────────┐
│ Navbar  [Logo]  Catálogo            │  ← Navbar (Link)
├─────────────────────────────────────┤
│  ┌──────────┐  Nombre               │
│  │  imagen  │  $precio              │  ← Producto
│  │  grande  │  Descripción completa │
│  └──────────┘                       │
│  [← Volver al catálogo]             │  ← Link a /
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```
- **Páginas**: `Catalogo` y `DetalleProducto`.
- **Componentes**: `Navbar`, `ListaProductos`, `ProductoCard`, `Producto`, `Cargando`, `Footer`.

> **Dos páginas, pero una SPA.** Hay dos páginas para el usuario (dos pantallas con distinta URL), pero un solo documento HTML (`index.html`). React Router cambia el componente que se muestra según la URL **sin recargar el documento**, y así se cumple el requerimiento b). Si piden "justificar por qué es SPA si tiene dos páginas", la respuesta es esa.

**b) Estructura mínima**
```
catalogo-cosmeticos/
├── index.html
├── package.json
└── src/
    ├── main.jsx            ← monta <App /> en #root
    ├── App.jsx             ← BrowserRouter + Routes
    ├── pages/
    │   ├── Catalogo.jsx
    │   └── DetalleProducto.jsx
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ListaProductos.jsx
    │   ├── ProductoCard.jsx
    │   └── Cargando.jsx
    └── services/
        └── productosApi.js ← funciones fetch al servicio externo
```

**c) Organización y cómo se resuelve cada requerimiento**
- **Req a y b (dos páginas sin recargar)** → SPA con **React Router**: `App.jsx` define `<Route path="/">` (Catalogo) y `<Route path="/producto/:id">` (Detalle). Se navega con `<Link>`, que cambia el componente sin pedir otro HTML. El detalle lee el id con `useParams()`.
- **Req c (estructura reutilizable)** → componente **`ProductoCard`** que recibe el producto por **props** (nombre, imagen, precio, descripción). `ListaProductos` recorre el array con **`map()`** y genera una card por producto con `key={p.id}`.
- **Req d (consultar servicio externo al entrar)** → en `Catalogo` uso **`useEffect`** con array de dependencias vacío `[]` para que se ejecute al montar, y adentro **`fetch`** al servicio. El resultado se guarda con **`useState`** (`productos`).
- **Req e (mensaje de carga)** → estado `cargando` con `useState(true)`; cuando llega la respuesta paso a `false`. **Renderizado condicional**: si `cargando` muestro `<Cargando />`, si no, el catálogo. También un estado `error` para mostrar un mensaje si falla.
- **Req f (servidor distinto)** → es una petición **cross-origin**, así que aplica **CORS**: el **servidor externo** tiene que habilitar el origen de nuestra app (header `Access-Control-Allow-Origin`; en Spring con `@CrossOrigin` o configuración CORS global). No se resuelve desde React.
- **Comunicación**: datos de padre a hijo por **props** (Catalogo → ListaProductos → ProductoCard); el estado vive en la página que hace el fetch; la API está separada en `services/`.

**d) Componente Producto**
```jsx
import { useState, useEffect } from "react";

function Producto({ id }) {
  // Estado de la consulta: datos, carga y error
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // Se ejecuta al montar el componente (y si cambia el id)
  useEffect(() => {
    setCargando(true);
    fetch(`https://api-cosmeticos.com/productos/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Error " + res.status);
        return res.json();
      })
      .then((data) => setProducto(data))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, [id]);

  // Renderizado condicional según el estado de la consulta
  if (cargando) return <p>Cargando producto...</p>;
  if (error) return <p>No se pudo cargar el producto: {error}</p>;

  return (
    <article className="card">
      <img src={producto.imagen} alt={producto.nombre} />
      <h3>{producto.nombre}</h3>
      <p>${producto.precio}</p>
      <p>{producto.descripcion}</p>
    </article>
  );
}

export default Producto;
```
> Si piden que el componente **reciba** el producto completo (sin fetch), es solo `function Producto({ producto })` con el `return` del final.

### Ejercicio 3 — Gimnasio (Thymeleaf + HTMX)

Las líneas 12–38 del código no se ven en la foto; lo esperable es algo así:
```html
<main id="contenido-principal">
  <button hx-get="/ofertas"
          hx-trigger="click"
          hx-target="#contenido-principal"
          hx-swap="afterbegin">
    Ver ofertas
  </button>
  <section>
    <h2>Actividades del día</h2>
    <ul>
      <li th:each="actividad : ${actividades}">
        <strong th:text="${actividad.nombre}">Spinning</strong>
        <span th:text="${actividad.horario}">10:00 hs</span>
      </li>
    </ul>
  </section>
</main>
```

**a) Método HTTP** → **GET** (`hx-get`). Porque solo se **obtienen/consultan** las ofertas, sin crear, modificar ni borrar nada en el servidor. GET es seguro e idempotente.

**b) Atributos**
- `hx-get="/ofertas"` → al dispararse, HTMX hace una petición **AJAX GET** a esa URL (asincrónica, sin recargar la página).
- `hx-trigger="click"` → define **qué evento dispara** la petición: el click en "Ver ofertas". (En un botón click ya es el default.)
- `hx-target="#contenido-principal"` → indica **en qué elemento** se coloca la respuesta (el contenido principal).
- `hx-swap="afterbegin"` → define **cómo** se inserta: **al principio, dentro del target**, así las ofertas quedan arriba y **desplazan hacia abajo** lo demás sin borrarlo. (Con `innerHTML`, el default, se borraría el contenido.)

**c) Tipo de contenido** → el servidor debe devolver un **fragmento HTML** (por ejemplo el bloque `<section>` de las ofertas), **no una página completa ni JSON**. HTMX inserta tal cual el HTML que recibe en el target; si devolviera la página completa se duplicarían `<html>`, `<header>`, etc. dentro del main. En Spring + Thymeleaf: el controller devuelve `"fragmentos/ofertas :: ofertas"` (plantilla `:: th:fragment`). (Alternativa: `hx-select` para recortar una página completa.)

**d) Atributos th:\*** → sirven para que **Thymeleaf, en el servidor**, inserte datos dinámicos del Model en la plantilla antes de enviar el HTML. Si se abre sin servidor, se ve el texto de prototipo.
- `xmlns:th="http://www.thymeleaf.org"` → declara el namespace para poder usar `th:*`.
- `th:text="${titulo}"` (en `<title>`) → reemplaza "Gimnasio Activo" por el título del modelo.
- `th:text="${nombreGimnasio}"` (en `<h1>`) → muestra el nombre del gimnasio del modelo.
- `th:each="actividad : ${actividades}"` (en `<li>`) → repite el `<li>` por cada actividad del día.
- `th:text="${actividad.nombre}"` → nombre de la actividad (reemplaza "Spinning").
- `th:text="${actividad.horario}"` → horario (reemplaza "10:00 hs").

**e) Diferencia th:\* vs hx-\*** → los `th:*` se procesan **en el servidor**, una sola vez, **al generar** el HTML (y no llegan al navegador); sirven para mostrar datos del modelo. Los `hx-*` se ejecutan **en el navegador** con la librería HTMX, **después** de cargada la página, ante eventos del usuario: hacen peticiones AJAX y actualizan **una parte del DOM** sin recargar. Se complementan: Thymeleaf arma la página y los fragmentos; HTMX los pide y los inserta.

---

## 7. Variantes que pueden tomar

- **Otro swap**: "las ofertas reemplazan el contenido" → `innerHTML`; "se agregan al final" → `beforeend`; "reemplazar el botón por las ofertas" → `outerHTML` con target `this`; "borrar una fila" → `hx-delete` + `closest tr` + `outerHTML`.
- **Otro trigger**: "al cargar la página" → `hx-trigger="load"`; "cada 10 s" → `every 10s`; "mientras escribe" → `keyup changed delay:500ms`.
- **Otro verbo**: inscribirse a una clase → `hx-post`; editar → `hx-put`/`hx-patch`; cancelar → `hx-delete`.
- **Loading en HTMX**: `hx-indicator="#spinner"` + CSS `.htmx-indicator{display:none} .htmx-request .htmx-indicator{display:inline}`.
- **Seguridad**: `th:text` escapa (anti-XSS) vs `th:utext` no escapa.
- **V/F probables extra**:
  - "Thymeleaf se ejecuta en el navegador" → F (servidor).
  - "HTMX necesita escribir fetch en JS" → F (es declarativo con atributos).
  - "HTMX recibe JSON del servidor" → F (recibe HTML).
  - "Las props se pueden modificar desde el hijo" → F (son de solo lectura; se usa un callback).
  - "Los hooks se pueden usar dentro de un if" → F (solo en el nivel superior).
  - "El Virtual DOM actualiza todo el HTML" → F (solo lo que cambió).
  - "React es un framework" → F (es una librería).
  - "Postman respeta CORS" → F (CORS lo aplica solo el navegador).
  - "`defer` ejecuta el script apenas se descarga" → F (eso es `async`; `defer` espera a parsear el DOM).
  - "La validación HTML5 alcanza para la seguridad" → F (siempre revalidar en backend).
- **Caso React distinto** (turnos, tienda, gimnasio): misma receta → páginas + componentes, Router para navegar sin recargar, props + map para reutilizar, useEffect + fetch para traer datos, useState + renderizado condicional para loading/error, CORS si el servicio está en otro origen.
