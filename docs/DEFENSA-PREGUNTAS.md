# Defensa del Front — Preguntas integradoras

> Complementa a [DEFENSA.md](DEFENSA.md) (qué hace cada archivo y guion de la demo).
> Este archivo prepara las **3 preguntas generales que unen conceptos**.
> Las líneas citadas son de la rama `nachoFront` (con los cambios que pidió el profe). Los archivos de `src/hooks/`, `Productos.jsx` y `Dialogo.jsx` son iguales en todas las ramas. `FormPago`, `DatosDelPago` y `Recuperar` existen solo en `nachoFront` hasta que se mergee.

---

## 0. Cómo van a ser las preguntas

El profe habló de una pirámide: es la **Taxonomía de Bloom**. Ordena las preguntas según cuánto hay que pensar para responderlas. Abajo está **recordar** (definir) y **comprender** (explicar); en el medio, **aplicar** (usarlo en un caso); y arriba, **analizar** (relacionar partes), **evaluar** (justificar decisiones) y **crear** (proponer cambios). Las preguntas de la defensa apuntan arriba: no alcanza con la definición, hay que mostrar **dónde está en nuestro código y por qué lo hicimos así**.

Fórmula para cualquier pregunta: **concepto → dónde lo usamos (mostrar el archivo) → por qué ahí**.

> Ejemplo: *"Un hook es una función de React que le da estado o ciclo de vida a un componente. En `useDatos.js` usamos `useEffect` para pedir los datos al back cuando se abre la página. Va ahí porque pedir datos es un efecto secundario: no es dibujar la interfaz, es algo que tiene que pasar después del render, y una sola vez."*

---

## 1. Las preguntas que ya hizo el profe

### "¿Qué hook usan en el front? Mostrá dónde, qué hace y por qué se usa ahí"

Tener abiertos estos tres ejemplos. Con uno bien contado alcanza, pero conviene tener los otros a mano por si pide más.

**`useState` en el formulario de pago** — [FormPago.jsx:14](../src/componentes/FormPago.jsx)
```jsx
const [medio, setMedio] = useState("EFECTIVO");
...
<DatosDelPago medio={medio} prefijo="pago" />   // línea 55
```
*Qué hace:* guarda el medio de pago elegido en el select. *Por qué ahí:* cuando el usuario cambia de "Efectivo" a "Tarjeta", `setMedio` actualiza el estado, React **vuelve a renderizar** el formulario y `DatosDelPago` muestra los campos de la tarjeta (o el comprobante si es transferencia). Sin estado, la pantalla no se enteraría del cambio. Esto además es **renderizado condicional**: según `medio` se muestra una cosa u otra.

**`useEffect` dentro de nuestro hook `useDatos`** — [useDatos.js:24](../src/hooks/useDatos.js), usado en [Productos.jsx:62](../src/paginas/Productos.jsx)
```jsx
// useDatos.js
const [datos, setDatos] = useState(inicial);
const [cargando, setCargando] = useState(true);
const [error, setError] = useState("");
...
useEffect(() => { recargar(); }, [recargar]);

// Productos.jsx
const { datos: productos, cargando, error, recargar } = useDatos(listarProductos);
```
*Qué hace:* al abrir la página pide los datos al back (`listarProductos` → `api.js` → `fetch`) y expone tres estados: cargando, error o datos listos. *Por qué ahí:* pedir datos al servidor es un **efecto secundario**, tiene que pasar **después del render** y no en cada render. *Por qué un hook propio:* las 5 páginas necesitan lo mismo (cargar, mostrar "Cargando...", mostrar el error con "Reintentar"). En vez de repetir `useState` + `useEffect` en cada una, está escrito una vez en `useDatos`. Los tres estados los muestra el componente [Estado.jsx](../src/componentes/Estado.jsx) con renderizado condicional.

**`useRef` para evitar el doble envío** — [useMensaje.js:7](../src/hooks/useMensaje.js)
```jsx
const enCurso = useRef(false);
...
if (enCurso.current) return;   // si ya hay un pedido en curso, no manda otro
```
*Qué hace:* marca si hay un pedido al back en curso, para que un doble clic no registre dos veces el mismo pago. *Por qué `useRef` y no `useState`:* este dato **no se muestra en pantalla**. `useRef` guarda un valor entre renders **sin provocar un re-render**, mientras que `useState` re-renderizaría para nada. Esta es la pregunta que muestra que entendés la diferencia.

Otros que hay, por si los nombra:
- `useEffect` en [useTitulo.js:5](../src/hooks/useTitulo.js): cambia el título de la pestaña (accesibilidad).
- `useEffect` + `useRef` en [Dialogo.jsx:8-15](../src/componentes/Dialogo.jsx): abre y cierra el `<dialog>` nativo cuando cambia `abierto`.
- `useNavigate` en [Login.jsx:33](../src/paginas/Login.jsx): después del login redirige sin recargar (React Router).
- `useState("usuario")` en [Recuperar.jsx:18](../src/paginas/Recuperar.jsx): guarda en qué paso está la recuperación (usuario → respuesta → listo) y cambia lo que se muestra **sin cambiar de URL**.

Si pregunta las reglas: los hooks se llaman **siempre arriba del componente**, nunca dentro de un `if` ni de un bucle, porque React los reconoce por el **orden** en que se llaman. Y solo dentro de componentes o de hooks propios (por eso los nuestros se llaman `useAlgo`).

### "¿Qué es una API?"

Una API (*Application Programming Interface*) es un **contrato que define cómo un programa le pide cosas a otro**: qué pedidos se pueden hacer, con qué datos y qué devuelve cada uno. El que la usa no necesita saber cómo está hecho el otro lado, solo respetar el contrato.

En nuestro proyecto, el **back en Spring expone una API REST**: cada recurso tiene una URL (`/api/socios`, `/api/pagos`, `/api/auth/login`), se opera con los **métodos HTTP** (GET consulta, POST crea, PUT modifica, DELETE da de baja), los datos viajan en **JSON** y el resultado se indica con **códigos de estado** (200 OK, 201 creado, 401 credenciales inválidas, 404 no existe, 409 regla de negocio rota). El front la consume desde [api.js](../src/js/api.js), que es el único archivo que hace `fetch`. Todos los endpoints están documentados en `docs/API.md` del back.

> Lo que suma: *"Gracias a la API, el front y el back están desacoplados: podríamos cambiar React por otra tecnología, o hacer una app móvil, y el back no cambia, porque el contrato es el mismo."*

### "¿Qué diferencia hay entre POST y PATCH?"

**POST** se usa para **crear un recurso nuevo** (o registrar un evento). No es idempotente: si mandás el mismo POST dos veces, se crean dos recursos. Por ejemplo, `POST /api/pagos` registra un pago, y si se manda dos veces quedan dos pagos (justo por eso tenemos el `useRef` anti doble clic).

**PATCH** se usa para **modificar parcialmente** un recurso que ya existe: mandás solo los campos que cambian.

Conviene nombrar también a **PUT**, que **reemplaza el recurso completo** y es idempotente: mandarlo dos veces deja el mismo resultado.

**Cómo lo conectás con el proyecto (esto es lo que sube en la pirámide):** nosotros **no usamos PATCH**; para modificar usamos PUT. Pero hay dos endpoints que en rigor son modificaciones parciales: `PUT /api/empleados/{id}/password` (cambia solo la contraseña) y `PUT /api/socios/{id}/pin` (regenera solo el PIN). Semánticamente serían PATCH. Y si los cambiáramos, habría que **agregar PATCH al `CorsConfig`** del back, que hoy solo permite GET, POST, PUT y DELETE: lo probamos y un preflight con PATCH desde el front devuelve **403**.

---

## 2. Cómo hablan el front y el back: un pedido de punta a punta

En una frase: **el front y el back se comunican por HTTP. El front manda un pedido con un método (GET, POST, PUT, DELETE) a una URL de la API, los datos viajan en JSON, y el back responde con un código de estado que dice cómo salió más el resultado en JSON.**

Ejemplo: el empleado registra el **pago de una deuda con tarjeta**. Las líneas son de `nachoFront` y `nachoBack`.

### Antes de empezar: qué hace Vite y qué no
Vite es el **servidor de desarrollo**: corre en `localhost:5173` y le entrega al navegador los archivos del front (HTML, JS, CSS). **`api.js` no corre en Vite: corre en el navegador del usuario**, como todo el código de React. Lo único que aporta Vite es la variable `VITE_API_URL` ([api.js:15](../src/js/api.js)), que dice dónde está el back. Por eso, cuando el navegador le pide algo a `localhost:8080`, está hablando con **otro origen**.

### Paso 1 — El formulario valida en el navegador
[FormPago.jsx:16-19](../src/componentes/FormPago.jsx)
```jsx
const alEnviar = (e) => {
  e.preventDefault();                          // el form no recarga la página
  const form = e.currentTarget;
  if (validarFormulario(form)) onEnviar(form); // si algo está mal, no sale ningún pedido
};
```
`validarFormulario` ([validaciones.js:26](../src/js/validaciones.js)) usa `checkValidity()` del navegador: revisa los `required`, `pattern`, `min`/`max` y los errores que pusimos a mano (Luhn de la tarjeta, comprobante). Si falla, pone el foco en el campo con error y **el pedido no sale**. Esta validación es **para el usuario**: le avisa al instante, sin ir al servidor.

### Paso 2 — `api.js` arma el pedido HTTP
`useMensaje.ejecutar` (el que evita el doble clic) llama a `enviar(form)` de `api.js`:
```js
// api.js:39-46
const metodo = metodoDe(form);                     // "POST", sale del method del <form>
const opciones = { method: metodo, headers: { Accept: "application/json" } };
if (metodo === "POST" || metodo === "PUT") {
  opciones.headers["Content-Type"] = "application/json";
  opciones.body = JSON.stringify(datos);           // los datos del form → texto JSON
}
return pedir(form.getAttribute("action"), opciones); // "/api/pagos"
```
- **El método y la URL los declara el formulario:** `<form method="post" action="/api/pagos">`. `api.js` solo los ejecuta.
- **`datosDe(form)`** (línea 23) junta los campos que tienen `name` y los convierte en un objeto: `{ socioId: 1, concepto: "DEUDA", monto: 1000, medioPago: "TARJETA" }`. Los datos de la tarjeta **no tienen `name`**, por eso no viajan.
- **`JSON.stringify`** convierte ese objeto en texto JSON para poder mandarlo por la red. **`Content-Type: application/json`** le avisa al back en qué formato viene el body. **`Accept`** le dice que esperamos JSON de vuelta.

### Paso 3 — `fetch` manda el pedido
```js
// api.js:69
respuesta = await fetch(API_URL + url, opciones); // POST http://localhost:8080/api/pagos
```
`fetch` es la función del navegador que hace pedidos HTTP. Es **asincrónica**: devuelve una *promesa*, y `await` espera la respuesta **sin congelar la pantalla**. Si el back está apagado, `fetch` falla y `api.js` muestra *"No se pudo conectar con el servidor"* (líneas 70-71).

### Paso 4 — CORS: el navegador pide permiso antes
El front está en `localhost:5173` y el back en `localhost:8080`. Como el **puerto es distinto, son orígenes distintos**. Por seguridad, el navegador aplica la **política del mismo origen**: no deja que una página lea respuestas de otro origen, salvo que **ese servidor lo autorice**. CORS es el mecanismo con el que el servidor da esa autorización.

Como es un POST con JSON, antes de mandarlo **el navegador hace un pedido de prueba** (*preflight*) con el método `OPTIONS`: "¿el origen `localhost:5173` puede hacer un POST con `Content-Type`?". El back responde según su `CorsConfig`:
```java
registry.addMapping("/api/**")
        .allowedOrigins("http://localhost:5173")
        .allowedMethods("GET", "POST", "PUT", "DELETE")
        .allowedHeaders("*");
```
- Si autoriza, responde con `Access-Control-Allow-Origin: http://localhost:5173` y **recién ahí el navegador manda el POST real**.
- Si no autoriza (otro origen, o un método como PATCH que no está en la lista), devuelve **403** y el navegador **bloquea** el pedido. En la consola aparece "blocked by CORS policy".

**Qué evita CORS:** que cualquier página web que el usuario tenga abierta use su navegador para hacerle pedidos a nuestra API y leer los datos. Solo el origen autorizado, nuestro front, puede hacerlo. **Lo aplica el navegador** (Postman no lo aplica), pero **lo decide el servidor**. Por eso se configura en Spring y no en Vite.

### Paso 5 — Spring recibe el pedido: controller → service → repository
```java
// PagoController.java:26-28
@PostMapping
@ResponseStatus(HttpStatus.CREATED)                    // si sale bien → 201
public PagoResponse registrar(@RequestBody PagoRequest request)
```
`@RequestBody` hace que Spring (con Jackson) **convierta el JSON en un objeto Java** (`PagoRequest`). El controller no tiene lógica: se lo pasa al service.

### Paso 6 — El back valida (la validación que importa)
```java
// PagoService.java (registrar)
Socio socio = socioRepository.findById(req.getSocioId())
        .orElseThrow(() -> new RecursoNoEncontradoException("No existe el socio..."));   // → 404
if (monto <= 0)
    throw new ReglaDeNegocioException("El monto tiene que ser mayor a 0");             // → 409
if (concepto == DEUDA && monto > socio.getDeuda())
    throw new ReglaDeNegocioException("El monto supera la deuda del socio");          // → 409
socio.setDeuda(socio.getDeuda() - monto);   // descuenta la deuda
pagoRepository.save(pago);                  // JPA/Hibernate hace el INSERT en MySQL
```
Si algo no cumple, el service **lanza una excepción**, y `ManejadorGlobalDeErrores` (`@RestControllerAdvice`) la traduce a un código HTTP con un JSON que explica el error:

| Excepción | Código | Cuándo |
|---|---|---|
| `RecursoNoEncontradoException` | **404** Not Found | el socio, producto o clase no existe |
| `CredencialesInvalidasException` | **401** Unauthorized | login o respuesta de seguridad incorrectos |
| `ReglaDeNegocioException` | **409** Conflict | rompe una regla: DNI repetido, monto ≤ 0, stock insuficiente |

```json
{ "status": 409, "title": "Conflict", "detail": "El monto tiene que ser mayor a 0" }
```

**Por qué esta validación es la que vale:** la del paso 1 se puede saltear (Postman, o tocando el HTML con F12). Esta no, porque corre en el servidor. Es la **fuente única de verdad**. Hay una tercera capa en la base: las restricciones de MySQL (`NOT NULL`, `UNIQUE`). *(Limitación conocida: falta la validación de formato con Bean Validation; ver sección 3.)*

### Paso 7 — La respuesta vuelve
Si salió bien, el back responde **201 Created** con el pago en JSON:
```json
{ "id": 5, "socioId": 1, "socioNombre": "Juan Perez", "monto": 1000.0,
  "medioPago": "TARJETA", "concepto": "DEUDA", "deudaRestante": 2000.0 }
```
Los códigos de éxito que usa la API: **200** OK (consultas y modificaciones), **201** Created (algo nuevo), **204** No Content (bajas: salió bien y no hay nada que devolver).

### Paso 8 — `api.js` interpreta la respuesta
```js
// api.js:73-84
if (respuesta.status === 204) return null;             // salió bien, sin body
const texto = await respuesta.text();
json = texto ? JSON.parse(texto) : null;               // texto JSON → objeto JS
if (!respuesta.ok) {                                   // ok = código entre 200 y 299
  throw new Error(json?.detail || ...);                // usa el mensaje que mandó el back
}
return json;
```
`respuesta.ok` es `true` si el código está entre 200 y 299. Si no, `api.js` **lanza un error con el `detail` que escribió el back**. Así el usuario ve *"El monto supera la deuda del socio"* y no un "Error 409".

### Paso 9 — React actualiza la pantalla
`useMensaje.ejecutar` recibe el resultado:
- **Si salió bien:** `setMensaje("Pago de deuda registrado.")`, se cierra el diálogo y `useDatos.recargar()` vuelve a pedir la lista de socios (otro GET). Con el nuevo estado, React **re-renderiza** y la deuda aparece actualizada.
- **Si hubo error:** `setMensaje({ texto: e.message, error: true })` muestra el mensaje del back en rojo.

En los dos casos, el componente `Mensaje` tiene `aria-live`, así que un lector de pantalla también lo anuncia.

### Resumen para decirlo de corrido
> *"El formulario valida en el navegador para avisarle rápido al usuario. Si está bien, `api.js` arma el pedido con el método y la URL que declara el form, convierte los datos a JSON y lo manda con `fetch`. Como el back está en otro origen, el navegador primero hace el preflight de CORS, y nuestro `CorsConfig` autoriza a `localhost:5173`. En Spring, el controller convierte el JSON en objeto, el service valida las reglas de negocio y el repositorio guarda en MySQL. Si algo falla, el manejador global devuelve 404, 401 o 409 con un mensaje; si sale bien, 201 con el pago en JSON. `api.js` revisa el código: si es error, muestra el mensaje del back; si no, React actualiza el estado y re-renderiza la pantalla."*

---

## 3. Los cambios que pidió el profe (qué, dónde y por qué)

### CORS manejado en el back, no en Vite
**Qué cambió:** antes Vite tenía un **proxy** que redirigía `/api` al back, y así el navegador nunca veía otro origen. Ahora [api.js](../src/js/api.js) le pide directo a `http://localhost:8080` (variable `VITE_API_URL`) y el back autoriza el origen con `CorsConfig` (`allowedOrigins("http://localhost:5173")`), como en la clase.
**Por qué:** CORS es una protección **del navegador**, pero el que decide qué orígenes acepta es **el servidor**. El proxy de Vite solo existe en desarrollo y escondía el problema: en producción no hay Vite. Configurarlo en el back es la solución real.
**Probado:** el preflight desde `localhost:5173` devuelve `Access-Control-Allow-Origin: http://localhost:5173`; desde otro origen devuelve **403**.

### Recuperar contraseña con pregunta de seguridad
**Qué cambió:** pantalla nueva [Recuperar.jsx](../src/paginas/Recuperar.jsx) con 3 pasos. Primero pide el usuario y trae su pregunta (`GET /api/auth/pregunta`), después la respuesta y la contraseña nueva (`POST /api/auth/recuperar`), y por último confirma. El alta de empleados ahora pide pregunta y respuesta.
**Detalles para nombrar:** la respuesta se compara sin mayúsculas ni espacios de más ("  FIRULAIS " = "firulais"). Ante un usuario inexistente o una contraseña mala, el login responde siempre lo mismo, para **no revelar qué usuarios existen**. La contraseña nueva necesita al menos 6 caracteres (lo valida el back).
**Limitación (decirla si preguntan):** es simple a propósito, como pidió el profe. En un sistema real se mandaría un **link o código por mail con vencimiento**, y las contraseñas y respuestas se guardarían **hasheadas** (BCrypt), no en texto plano como ahora.

### Pago con tarjeta
**Qué cambió:** [DatosDelPago.jsx](../src/componentes/DatosDelPago.jsx) pide titular, número, vencimiento y código. El número se valida con el **algoritmo de Luhn** (el dígito verificador de las tarjetas) y se formatea de a 4; el vencimiento se formatea como MM/AA y no puede estar vencido. El código tiene 3 o 4 números.
**Por qué no se envían al back:** los campos de la tarjeta **no tienen `name`**, así que no viajan. Al back solo llega el medio `TARJETA` y en el ticket se muestran los últimos 4 números. Guardar datos de tarjetas exige cumplir normas de seguridad (PCI). En un sistema real, la tarjeta la procesa una **pasarela de pago** (por ejemplo Mercado Pago), que devuelve un token, y nosotros nunca tocamos el número.

### Transferencia con comprobante obligatorio
**Qué cambió:** si el medio es transferencia, se muestran los datos de la cuenta y un `<input type="file">` **obligatorio** que acepta JPG, PNG o PDF de hasta 5 MB ([pagos.js](../src/js/pagos.js), `errorDeComprobante`).
**Si preguntan "¿y cómo lo subirían?":** un archivo no se manda en JSON. Se usa `FormData` y se envía como **multipart/form-data**, y en Spring se recibe como `MultipartFile`. Hoy se verifica pero no se sube.

### Teléfono con preformato
**Qué cambió:** [CampoTelefono.jsx](../src/componentes/CampoTelefono.jsx) formatea mientras se escribe con `formatoTelefono` ([formatos.js](../src/js/formatos.js)): `11 1234-5678` para CABA y `351 123-4567` para el interior. Saca el `0`, el `54` y el `9` si los escriben.
**Por qué:** es **UX**: el usuario ve el número legible y no tiene que adivinar el formato. Que el dato sea válido lo tiene que decidir el back.

### "La validación se hace desde el back, no desde Vite"
**Qué significa:** la validación del front (HTML5, `pattern`, Luhn) es para **dar respuesta rápida al usuario**, pero se puede saltear con Postman o tocando el HTML. La que vale es la del back. Hoy el back valida las **reglas de negocio** en los services y responde **409** con el motivo: DNI o usuario repetido, monto mayor a 0, pago que supera la deuda, stock insuficiente, socio ya inscripto, pregunta de seguridad obligatoria. El front muestra ese mensaje tal cual.
**Ojo, limitación encontrada en las pruebas:** el back **todavía no valida el formato de los campos**. Si se le pega directo (sin el front), acepta un socio con nombre vacío o email `noesmail`, y un producto con precio negativo. Falta **Bean Validation** (`spring-boot-starter-validation` + `@NotBlank`, `@Email`, `@Positive` en los DTOs + `@Valid` en el controller). Si lo preguntan, decirlo con la solución. Mejor todavía, agregarlo antes de la defensa.

---

## 4. Preguntas integradoras probables (con respuesta corta)

**"Contame qué pasa desde que tocás 'Registrar pago' hasta que ves el resultado."**
El formulario valida en el cliente (si la tarjeta no pasa Luhn, no sigue). `onSubmit` hace `preventDefault()` y `useMensaje.ejecutar` llama a `enviar()` de `api.js`, que arma un `fetch` POST a `/api/pagos` con JSON. Como el back está en otro origen, el navegador hace el **preflight de CORS** y el `CorsConfig` lo autoriza. En Spring, el controller recibe el pedido, el service **valida las reglas** (monto mayor a 0, que no supere la deuda), descuenta la deuda y el repositorio guarda en MySQL. Vuelve un 201 con JSON. El front muestra "Pago de deuda registrado", `useDatos.recargar()` vuelve a pedir la lista y React re-renderiza con la deuda actualizada. Si el back responde 409, se muestra su mensaje.

**"¿Por qué validan en los dos lados?"**
El front valida para la **experiencia del usuario** (aviso inmediato, sin ir al servidor). El back valida por **seguridad y consistencia**, porque es el único que no se puede saltear y la fuente única de verdad.

**"Si mañana agregan pago con QR, ¿qué tocan?"**
En el front, una opción más en `MEDIOS_PAGO` y su bloque en `DatosDelPago` (renderizado condicional). En el back, el valor `QR` en el enum `MedioPago`. Como el enum se guarda como texto, en una base existente hay que correr una migración, igual que se hizo con `TARJETA` (`sql/migracion-tarjeta.sql`).

**"¿Por qué React y no Thymeleaf + HTMX?"**
Elegimos React por la interactividad del cliente: formularios con validación inmediata, campos que cambian según el medio de pago, diálogos, estados de carga y error, y navegación sin recargar (SPA). Reconocemos que para un sistema de gestión, Thymeleaf + HTMX sería más simple, porque deja el estado en el servidor y evita duplicar validaciones. React nos obligó a manejar CORS y a separar front y back con una API.

---

## 5. Pruebas hechas (16/12)

Se probó `nachoBack` + `nachoFront` juntos, sobre una base MySQL vacía:
- **API (curl):** login correcto e incorrecto, pregunta, recuperar (respuesta mala, contraseña corta, respuesta con mayúsculas y espacios), CORS (origen permitido, otro origen y PATCH), alta de socios, empleados, productos, clases, inscripciones, ventas, pagos con TARJETA y TRANSFERENCIA, ingreso con PIN y todos los GET. **Todo responde como dice `docs/API.md`.**
- **Funciones del front (Node):** Luhn, vencimiento, formato de tarjeta, comprobante y formato de teléfono. **22/22 OK.**
- **End-to-end en Chromium:** recuperar contraseña, login, alta de socio con teléfono formateado, pago con tarjeta (rechaza número inválido), pago con transferencia (exige comprobante) y recorrido de todas las pantallas. **24/24 OK, sin errores de CORS.**
- **Único problema:** falta validación de formato en el back (ver sección 3).
