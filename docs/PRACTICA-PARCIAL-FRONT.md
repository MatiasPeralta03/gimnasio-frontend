# Práctica Parcial Front — Variantes

> Mismo formato que el parcial modelo, con casos distintos. Hacelo sin mirar y corregí con las **respuestas al final**.
> Teoría de apoyo: [RESUMEN-PARCIAL-FRONT.md](RESUMEN-PARCIAL-FRONT.md).

---

## Ejercicio 1 — Verdadero o Falso (justificá las falsas)

1. En una SPA, el servidor envía un nuevo documento HTML cada vez que el usuario cambia de sección. ___
2. El Virtual DOM permite que React actualice en el DOM real solo las partes de la interfaz que cambiaron. ___
3. Un componente hijo puede modificar las props que recibe para actualizar el estado del padre. ___
4. Un `useEffect` con array de dependencias vacío (`[]`) se ejecuta una sola vez, al montar el componente. ___
5. Los hooks pueden llamarse dentro de un `if` siempre que la condición sea verdadera en el primer render. ___
6. React es un framework que impone una estructura estricta, igual que Angular. ___
7. Thymeleaf se ejecuta en el navegador y modifica el DOM cuando el usuario hace click. ___
8. `th:text` escapa los caracteres especiales de HTML, lo que ayuda a prevenir ataques XSS. ___
9. HTMX necesita que el servidor devuelva JSON para poder actualizar la página. ___
10. Si no se indica `hx-target`, HTMX coloca la respuesta en el mismo elemento que hizo la petición. ___
11. Una petición hecha desde Postman a una API sin CORS configurado es bloqueada por CORS. ___
12. Una app en `localhost:5173` y una API en `localhost:8080` tienen el mismo origen porque las dos están en `localhost`. ___
13. Con el atributo `defer`, el script se ejecuta cuando el navegador terminó de parsear el HTML. ___
14. Usar `required` en los inputs alcanza para garantizar que los datos que llegan al backend son válidos. ___
15. En React, para asignar un manejador de evento se escribe `onClick={handleClick()}`. ___
16. El atributo `key` en un `map()` ayuda a React a identificar cada elemento de una lista entre renders. ___

---

## Ejercicio 2 — Caso React: Turnos de una veterinaria

Una veterinaria quiere una aplicación web para que sus clientes saquen turnos online.

**Requerimientos del cliente:**
- a) Debe haber una página con el **listado de servicios** (consulta, vacunación, baño, etc.) y otra página con un **formulario para reservar un turno** del servicio elegido.
- b) El usuario debe poder navegar entre las secciones **sin que se recargue** el sitio.
- c) Cada servicio debe mostrar **nombre, duración y precio**. La estructura debe ser reutilizable.
- d) Al ingresar al listado, la aplicación debe **consultar una API** que devuelve los servicios.
- e) Mientras se obtienen los datos se debe mostrar un mensaje de **carga**, y si la API falla, un mensaje de **error**.
- f) El formulario de reserva debe **enviar los datos al servidor** y mostrar una **confirmación** o un error según la respuesta.
- g) La API está alojada en un **servidor distinto** al de la aplicación.

**Se solicita:**
- a) Wireframe de las páginas, identificando componentes.
- b) Estructura React mínima del proyecto.
- c) Explicar cómo organizarías la app: responsabilidades, comunicación entre componentes y qué mecanismo resuelve **cada** requerimiento.
- d) Escribir el JSX del componente **`FormularioTurno`**, que debe:
  - recibir por props el `servicioId`;
  - tener inputs controlados para **nombre de la mascota** y **fecha**;
  - validar que no estén vacíos antes de enviar;
  - enviar los datos con `fetch` (POST);
  - mostrar "Enviando...", "Turno reservado" o un mensaje de error según el estado.

---

## Ejercicio 3 — Thymeleaf + HTMX: Tienda de ropa

Una tienda quiere un panel para administrar sus productos: buscar mientras se escribe, agregar productos y eliminarlos, todo sin recargar la página.

```html
1.  <!DOCTYPE html>
2.  <html lang="es" xmlns:th="http://www.thymeleaf.org">
3.  <head>
4.      <title th:text="${titulo}">Tienda</title>
5.      <script src="https://unpkg.com/htmx.org@1.9.10"></script>
6.  </head>
7.  <body>
8.      <h1 th:text="${nombreTienda}">Mi Tienda</h1>
9.      <input type="text" name="q" placeholder="Buscar..."
10.            hx-get="/productos/buscar"
11.            hx-trigger="keyup changed delay:500ms"
12.            hx-target="#tabla-productos"
13.            hx-indicator="#buscando">
14.     <span id="buscando" class="htmx-indicator">Buscando...</span>
15.
16.     <form hx-post="/productos" hx-target="#tabla-productos" hx-swap="beforeend">
17.         <input type="text" name="nombre" required>
18.         <input type="number" name="precio" min="0" required>
19.         <button type="submit">Agregar</button>
20.     </form>
21.
22.     <table>
23.         <tbody id="tabla-productos">
24.             <tr th:each="p : ${productos}">
25.                 <td th:text="${p.nombre}">Remera</td>
26.                 <td th:text="${p.precio}">5000</td>
27.                 <td th:if="${p.stock == 0}">Sin stock</td>
28.                 <td>
29.                     <button th:attr="hx-delete=@{/productos/{id}(id=${p.id})}"
30.                             hx-target="closest tr"
31.                             hx-swap="outerHTML"
32.                             hx-confirm="¿Eliminar producto?">Eliminar</button>
33.                 </td>
34.             </tr>
35.         </tbody>
36.     </table>
37. </body>
38. </html>
```

- a) Identificá los **métodos HTTP** que se usan y explicá por qué se usa cada uno.
- b) Explicá cada parte del `hx-trigger` de la línea 11. ¿Qué pasaría si se quitara `delay:500ms`?
- c) ¿Qué tipo de contenido debe devolver el servidor en cada una de las tres peticiones (búsqueda, alta y borrado)?
- d) ¿Para qué sirve `hx-indicator` (línea 13) y cómo se muestra u oculta el texto "Buscando..."?
- e) Si en la línea 31 se usara `innerHTML` en vez de `outerHTML`, ¿qué pasaría al eliminar?
- f) La búsqueda (línea 9) no tiene `hx-swap`. ¿Qué estrategia usa y qué efecto tiene sobre la tabla?
- g) Identificá los atributos `th:*` y explicá qué hace cada uno. ¿Qué pasa con la celda de la línea 27 si un producto tiene `stock = 5`?
- h) ¿Por qué el botón de la línea 29 usa `th:attr` en lugar de escribir directamente `hx-delete="/productos/..."`?

---

## Ejercicio 4 — Elegí trigger, target y swap

Para cada situación, indicá el **verbo** (`hx-get`, `hx-post`, etc.), el **`hx-trigger`** (si no es el default) y el **`hx-swap`** que usarías.

1. Un chat: los mensajes nuevos se agregan **al final** de la lista `#mensajes`.
2. Un panel de notificaciones: la notificación más nueva aparece **arriba de todo** en `#notificaciones`.
3. Un botón "Cargar más" que debe **reemplazarse a sí mismo** por los siguientes 10 productos (y un nuevo botón "Cargar más").
4. Un `<select>` de categorías que, al cambiar, **reemplaza los resultados** que hay dentro de `#resultados`.
5. Un indicador de cupos disponibles de una clase que se **actualiza solo cada 10 segundos**.
6. Un `<div>` que, **apenas carga la página**, trae las novedades del gimnasio y reemplaza el texto "Cargando..." que tiene adentro.
7. Un botón dentro de un `<li>` que **cancela una inscripción** y quita ese `<li>` de la lista.

---

## Ejercicio 5 — Encontrá los errores (React)

El siguiente componente tiene **al menos 7 errores**. Marcalos y explicá cómo se corrige cada uno.

```jsx
1.  import { useState, useEffect } from "react";
2.
3.  function listaSocios(props) {
4.    if (props.mostrar) {
5.      const [socios, setSocios] = useState([]);
6.    }
7.    const [cargando, setCargando] = useState(true);
8.
9.    useEffect(() => {
10.     fetch("http://localhost:8080/socios")
11.       .then(res => res.json())
12.       .then(data => {
13.         socios = data;
14.         setCargando(false);
15.       });
16.   });
17.
18.   const recargar = () => setCargando(true);
19.
20.   props.titulo = "Socios activos";
21.
22.   return (
23.     <section>
24.       <h2 class="titulo">{props.titulo}</h2>
25.       {cargando && <p>Cargando...</p>}
26.       <ul>
27.         {socios.map(s => <li>{s.nombre}</li>)}
28.       </ul>
29.       <button onClick={recargar()}>Recargar</button>
30.     </section>
31.   );
32. }
33.
34. export default listaSocios;
```

---

## Ejercicio 6 — Preguntas a desarrollar

1. Explicá la diferencia entre CSR y SSR. ¿Qué recibe el navegador en cada caso y quién arma el HTML?
2. Un gimnasio necesita un **backoffice** para que el personal administre socios y pagos (tablas, búsquedas, altas y bajas). ¿Usarías React o Thymeleaf + HTMX? Justificá.
3. Describí paso a paso qué pasa desde que el usuario hace click en un botón que ejecuta `setCount(count + 1)` hasta que se ve el cambio en pantalla.
4. ¿Qué es CORS, por qué aparece cuando un front en Vite consume una API en Spring y dónde se soluciona?
5. ¿Qué diferencia hay entre `th:replace` y `th:insert`? ¿Por qué los fragmentos de Thymeleaf son clave para trabajar con HTMX?
6. ¿Cómo se comunica un componente hijo con su padre en React si las props son de solo lectura? Dá un ejemplo.

---
---

# RESPUESTAS

## Ejercicio 1

| # | Resp. | Justificación |
|---|---|---|
| 1 | **F** | En una SPA se carga **un único HTML** y el contenido se actualiza dinámicamente con JS (React Router), sin pedir otro documento. |
| 2 | **V** | |
| 3 | **F** | Las props son de **solo lectura**. Para avisarle algo al padre, el hijo llama a una **función callback** que recibió por props, y el padre actualiza su estado. |
| 4 | **V** | |
| 5 | **F** | Los hooks se llaman **siempre en el nivel superior** del componente. React los identifica por el orden de llamada; si están en un `if`, el orden puede cambiar entre renders y se rompe. |
| 6 | **F** | React es una **librería** enfocada en la vista: vos tenés el control. Angular sí es un framework que impone la estructura. |
| 7 | **F** | Thymeleaf se ejecuta **en el servidor**: genera el HTML antes de enviarlo. No maneja eventos ni el DOM en el navegador. |
| 8 | **V** | |
| 9 | **F** | HTMX espera **HTML** (fragmentos) del servidor y lo inserta directo en el DOM. No usa JSON. |
| 10 | **V** | |
| 11 | **F** | CORS lo aplica **solo el navegador**. Postman, curl o llamadas servidor a servidor lo ignoran. |
| 12 | **F** | El origen es protocolo + dominio + **puerto**. Con puertos distintos (5173 y 8080) son **orígenes distintos**. |
| 13 | **V** | |
| 14 | **F** | La validación del cliente se puede saltear (modificando el DOM o pegándole directo a la API). Hay que **revalidar siempre en el backend**. |
| 15 | **F** | Hay que pasar la **referencia**: `onClick={handleClick}`. Con paréntesis la función se ejecuta en cada render, no al hacer click. |
| 16 | **V** | |

## Ejercicio 2

**a) Wireframe**

Página 1 — Servicios, ruta `/`
```
┌─────────────────────────────────────┐
│ Navbar  [Logo]  Servicios           │  ← Navbar
├─────────────────────────────────────┤
│  ┌──────────┐ ┌──────────┐          │
│  │Consulta  │ │Vacunación│          │  ← ListaServicios
│  │30 min    │ │15 min    │          │     → ServicioCard x N
│  │$15.000   │ │$20.000   │          │
│  │[Reservar]│ │[Reservar]│          │  ← Link a /reservar/:id
│  └──────────┘ └──────────┘          │
│  "Cargando servicios..." / "Error"  │  ← Cargando / MensajeError
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

Página 2 — Reservar turno, ruta `/reservar/:id`
```
┌─────────────────────────────────────┐
│ Navbar  [Logo]  Servicios           │
├─────────────────────────────────────┤
│  Reservar: Consulta                 │
│  Nombre mascota: [__________]       │  ← FormularioTurno
│  Fecha:          [__/__/____]       │
│  [Reservar]                         │
│  "Turno reservado" / "Error"        │
│  [← Volver]                         │
├─────────────────────────────────────┤
│ Footer                              │
└─────────────────────────────────────┘
```

**b) Estructura**
```
veterinaria-turnos/
├── index.html
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx                 ← BrowserRouter + Routes
    ├── pages/
    │   ├── Servicios.jsx
    │   └── ReservarTurno.jsx   ← lee el id con useParams()
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ListaServicios.jsx
    │   ├── ServicioCard.jsx
    │   ├── FormularioTurno.jsx
    │   ├── Cargando.jsx
    │   └── MensajeError.jsx
    └── services/
        └── turnosApi.js        ← fetch GET servicios y POST turnos
```

**c) Organización**
- **a y b**: SPA con **React Router**. `App.jsx` define `<Route path="/">` (Servicios) y `<Route path="/reservar/:id">` (ReservarTurno). Se navega con `<Link>`, sin recargar el documento. `ReservarTurno` obtiene el id con `useParams()` y se lo pasa a `FormularioTurno` por props.
- **c**: `ServicioCard` recibe el servicio por **props** (nombre, duración, precio) y es reutilizable. `ListaServicios` hace `servicios.map(s => <ServicioCard key={s.id} servicio={s} />)`.
- **d**: en `Servicios`, **`useEffect`** con `[]` llama a la API con **`fetch`** al montar, y guarda el resultado con **`useState`**.
- **e**: estados `cargando` y `error` con `useState`, y **renderizado condicional**: si carga muestra `<Cargando />`, si hay error `<MensajeError />`, si no la lista.
- **f**: `FormularioTurno` maneja **inputs controlados** con `useState`, en el `onSubmit` hace `e.preventDefault()`, valida y envía con **`fetch` POST** (`method`, `headers`, `body: JSON.stringify(...)`). Según `res.ok` muestra confirmación o error (renderizado condicional).
- **g**: es una petición **cross-origin**, así que aplica **CORS**: el servidor de la API debe permitir el origen de la app (`Access-Control-Allow-Origin`; en Spring con `@CrossOrigin` o `addCorsMappings`).
- **Comunicación**: el estado vive en las páginas y baja por **props** a los componentes. Las llamadas a la API están separadas en `services/`.

**d) FormularioTurno**
```jsx
import { useState } from "react";

function FormularioTurno({ servicioId }) {
  // Inputs controlados
  const [nombreMascota, setNombreMascota] = useState("");
  const [fecha, setFecha] = useState("");
  // Estado del envío: "inicial" | "enviando" | "ok" | "error"
  const [estado, setEstado] = useState("inicial");
  const [errorValidacion, setErrorValidacion] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // evita que el form recargue la página

    // Validación del lado del cliente
    if (!nombreMascota.trim() || !fecha) {
      setErrorValidacion("Completá el nombre de la mascota y la fecha");
      return;
    }
    setErrorValidacion("");
    setEstado("enviando");

    try {
      const res = await fetch("https://api-veterinaria.com/turnos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ servicioId, nombreMascota, fecha }),
      });
      if (!res.ok) throw new Error("Error " + res.status);
      setEstado("ok");
      setNombreMascota("");
      setFecha("");
    } catch {
      setEstado("error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="nombreMascota">Nombre de la mascota</label>
      <input
        id="nombreMascota"
        value={nombreMascota}
        onChange={(e) => setNombreMascota(e.target.value)}
      />

      <label htmlFor="fecha">Fecha</label>
      <input
        id="fecha"
        type="date"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
      />

      {errorValidacion && <p>{errorValidacion}</p>}

      <button type="submit" disabled={estado === "enviando"}>
        {estado === "enviando" ? "Enviando..." : "Reservar"}
      </button>

      {estado === "ok" && <p>Turno reservado</p>}
      {estado === "error" && <p>No se pudo reservar el turno, intentá de nuevo</p>}
    </form>
  );
}

export default FormularioTurno;
```
> Detalles que suman: `htmlFor` (no `for`) en JSX, `disabled` mientras envía para evitar doble envío, `e.preventDefault()`.

## Ejercicio 3

**a)**
- `hx-get` (línea 10) → **GET**: buscar es solo consultar, no modifica nada.
- `hx-post` (línea 16) → **POST**: crea un recurso nuevo (un producto).
- `hx-delete` (línea 29) → **DELETE**: elimina un producto del servidor.

**b)** `keyup` → dispara cuando el usuario suelta una tecla. `changed` → solo si el valor del input realmente cambió (las flechas o Shift no disparan). `delay:500ms` → *debounce*: espera medio segundo sin tipear antes de enviar; cada tecla reinicia el contador. Sin `delay` se mandaría **una petición por cada tecla** (escribir "remera" generaría 6 requests) y se saturaría el servidor.

**c)** Siempre **fragmentos HTML**, no JSON ni la página completa:
- Búsqueda → las filas `<tr>` de los productos que coinciden (reemplazan el contenido del tbody).
- Alta → **una sola fila `<tr>`** con el producto nuevo (se agrega al final por `beforeend`).
- Borrado → **respuesta vacía** (200 sin cuerpo): como el swap es `outerHTML` sobre la fila, la fila desaparece.

**d)** Mientras dura la petición, HTMX le agrega la clase `htmx-request` al elemento `#buscando`. Con CSS (`.htmx-indicator { display:none }` y `.htmx-request.htmx-indicator { display:inline }`) el texto se muestra solo mientras busca. Es feedback de carga sin escribir JS.

**e)** `innerHTML` reemplazaría solo el **contenido** del `<tr>`: con una respuesta vacía quedaría una **fila vacía** en la tabla, en vez de desaparecer la fila entera.

**f)** Usa el default, **`innerHTML`**: reemplaza todo el contenido de `#tabla-productos` (el tbody) con las filas que devuelve el servidor. La tabla muestra solo los resultados de la búsqueda.

**g)**
- `xmlns:th` → declara el namespace de Thymeleaf.
- `th:text="${titulo}"` y `th:text="${nombreTienda}"` → título y nombre de la tienda desde el Model.
- `th:each="p : ${productos}"` → repite el `<tr>` por cada producto.
- `th:text="${p.nombre}"` / `th:text="${p.precio}"` → datos de cada producto (reemplazan "Remera" y "5000").
- `th:if="${p.stock == 0}"` → la celda solo se genera si no hay stock. Con `stock = 5` la condición es falsa y **la celda no aparece en el HTML** que se envía (se omite, no se oculta).
- `th:attr` → arma el atributo `hx-delete` con la URL.

**h)** Porque la URL depende del **id de cada producto**. `th:attr` + `@{/productos/{id}(id=${p.id})}` hace que Thymeleaf, en el servidor, genere el atributo final, por ejemplo `hx-delete="/productos/12"`. HTMX después lo lee en el navegador. Es un ejemplo claro de los dos trabajando juntos: `th:*` arma el HTML y `hx-*` lo hace interactivo.

## Ejercicio 4

| # | Verbo | Trigger | Swap (+ target) |
|---|---|---|---|
| 1 | `hx-post` (enviar mensaje) | default (submit del form) | `beforeend`, target `#mensajes` |
| 2 | `hx-get` | `every Ns` o `load` | `afterbegin`, target `#notificaciones` |
| 3 | `hx-get` | default (click) | `outerHTML` (target: el propio botón, el default) |
| 4 | `hx-get` | default (`change` en select) | `innerHTML` (default), target `#resultados` |
| 5 | `hx-get` | `every 10s` | `innerHTML` sobre el indicador |
| 6 | `hx-get` | `load` | `innerHTML` (default, sobre el propio div) |
| 7 | `hx-delete` (+ `hx-confirm`) | default (click) | `outerHTML`, target `closest li` |

## Ejercicio 5

| Línea | Error | Corrección |
|---|---|---|
| 3 y 34 | `listaSocios` en minúscula: React lo toma como etiqueta HTML | **PascalCase**: `ListaSocios` |
| 4–6 | Hook dentro de un `if` (rompe la regla de oro) y además `socios` queda fuera de scope | Declarar `useState` en el nivel superior: `const [socios, setSocios] = useState([])` |
| 13 | Asigna el estado directo (`socios = data`): no re-renderiza (y es `const`) | Usar el setter: `setSocios(data)` |
| 16 | `useEffect` sin array de dependencias: se ejecuta **después de cada render** | Agregar `[]` para que corra solo al montar |
| 20 | Modifica las props (son de solo lectura) | No tocarlas. Si hace falta un valor por defecto: `const titulo = props.titulo ?? "Socios activos"` |
| 24 | `class` en JSX | `className` |
| 27 | Falta `key` en el `map` | `<li key={s.id}>` |
| 29 | `onClick={recargar()}` ejecuta la función en cada render | `onClick={recargar}` |

> Extra: no hay manejo de error del fetch (falta `.catch`) ni `res.ok`. Y `recargar` cambia `cargando` pero no vuelve a pedir los datos: habría que poner `cargando` (o un contador) como dependencia del efecto.

## Ejercicio 6

1. **CSR**: el navegador recibe un HTML casi vacío (`<div id="root">`) + un bundle JS. El **navegador** ejecuta JS y arma la UI (React). **SSR**: el **servidor** genera el HTML completo con los datos (Thymeleaf) y el navegador solo lo pinta. SSR tiene primera carga más rápida y mejor SEO; CSR, más interactividad en el cliente.
2. **Thymeleaf + HTMX**. Es un sistema transaccional/CRUD (tablas, búsquedas, altas y bajas), justo el caso ideal de la cátedra: el estado queda en el servidor (una sola fuente de verdad, sin desincronización), las validaciones no se duplican, casi no hay JS en el cliente (~14 kB), no se necesita Node/Vite, y el equipo trabaja todo en Spring. React se justifica para interfaces muy interactivas (drag & drop, offline, editores).
3. Click → se ejecuta el `onClick` → `setCount(count + 1)` agenda un re-render → React **vuelve a ejecutar** la función del componente y `useState` devuelve el nuevo valor → se genera un **nuevo Virtual DOM** → React lo compara con el anterior (**diffing**) → aplica al DOM real **solo el cambio** (el nodo de texto) → se ve en pantalla.
4. CORS es un mecanismo de seguridad **del navegador** que controla qué orígenes pueden hacerle peticiones a un servidor. Aparece porque Vite (`localhost:5173`) y Spring (`localhost:8080`) tienen **distinto puerto, es decir, distinto origen**. Se soluciona **en el servidor**, registrando los orígenes permitidos (`@CrossOrigin` o `WebMvcConfigurer.addCorsMappings`).
5. `th:replace` **reemplaza** la etiqueta contenedora por el fragmento; `th:insert` lo mete **adentro** como hijo. Los fragmentos son clave para HTMX porque permiten que el controller devuelva **solo un pedazo de HTML** (`return "fragmentos/lista :: lista"`), que es exactamente lo que HTMX inserta en el target.
6. Con **callbacks**: el padre (donde vive el estado) le pasa una función por props, el hijo la llama y el padre actualiza su estado, que vuelve a bajar a los hijos (*lifting state up*). Ejemplo: `<TareaItem tarea={t} onEliminar={eliminarTarea} />` y en el hijo `<button onClick={() => onEliminar(tarea.id)}>Eliminar</button>`.
