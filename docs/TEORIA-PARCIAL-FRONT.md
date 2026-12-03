# Teoría para el Parcial de Front — Definiciones y justificaciones

> Este resumen está escrito **en prosa**, como lo pondrías en el parcial. Cada tema tiene una **definición** y después el **por qué**, que es lo que te sirve para justificar. Al final de cada sección hay una **frase modelo** lista para usar.

---

## 1. Cómo justificar en el parcial

Una buena justificación tiene tres partes: decir **qué está mal** (o por qué algo es así), dar la **definición correcta** y, si podés, un **ejemplo** corto. Por ejemplo, para "useEffect se usa para renderizar los elementos visuales":

> *Es falsa. useEffect no define lo que se muestra en pantalla; sirve para ejecutar efectos secundarios después del renderizado, como consultar una API o iniciar un temporizador. Lo que se ve en pantalla lo define el JSX que retorna el componente.*

En los ejercicios de diseño (el caso de React o de HTMX), la justificación siempre conecta **un requerimiento con un mecanismo**: "como el cliente pide X, uso Y, porque Y permite Z". Por ejemplo: *"Como el cliente pide que se navegue sin recargar la página, utilizo React Router, que cambia el componente mostrado según la URL sin solicitar un nuevo documento HTML al servidor."*

---

## 2. Formas de renderizar una aplicación web

### Renderizado del lado del servidor (SSR)

El renderizado del lado del servidor es el modelo en el que **el servidor construye el HTML completo** de la página, con los datos ya incluidos, y se lo envía al navegador listo para mostrarse. El navegador no necesita ejecutar JavaScript para armar la interfaz: simplemente pinta lo que recibió. En nuestra materia, esto lo hace **Thymeleaf** dentro de Spring Boot: el controlador carga datos en el Model, Thymeleaf los combina con la plantilla y devuelve HTML puro.

Su principal ventaja es que la **primera carga es muy rápida**, porque el navegador recibe contenido listo para mostrar, y que es **bueno para el SEO**, ya que los buscadores leen el contenido sin ejecutar JavaScript. Además, el estado y la lógica de negocio quedan centralizados en el servidor. Su desventaja, en su forma clásica, es que cada acción del usuario implica pedir y recargar una página entera.

> **Frase modelo:** *En SSR el servidor genera el HTML completo con los datos y el navegador solo lo muestra, lo que da una primera carga rápida y buen SEO.*

### Renderizado del lado del cliente (CSR)

El renderizado del lado del cliente es el modelo en el que el servidor envía un **HTML prácticamente vacío** (en React, apenas un `<div id="root">`) junto con un archivo de JavaScript, y es **el navegador** el que ejecuta ese JavaScript y construye toda la interfaz. Los datos se piden después a una API, normalmente en formato JSON. Este es el modelo de **React**.

Su ventaja es la **interactividad**: una vez cargada la aplicación, las pantallas cambian al instante sin volver a pedir páginas al servidor. Su desventaja es que la **primera carga es más lenta**, porque el navegador tiene que descargar, interpretar y ejecutar el JavaScript antes de mostrar algo, y que el estado vive en el cliente, por lo que hay que mantenerlo sincronizado con el servidor y duplicar validaciones.

> **Frase modelo:** *En CSR el navegador recibe un HTML casi vacío y es el encargado de ejecutar JavaScript para construir la interfaz a partir de los componentes.*

### Single Page Application (SPA)

Una SPA es una aplicación web que **carga un único documento HTML** y, a partir de ahí, actualiza su contenido dinámicamente según las acciones del usuario, **sin recargar la página** al navegar. Es la consecuencia natural del CSR: como el navegador ya tiene toda la aplicación, cambiar de "página" es en realidad cambiar qué componente se muestra.

Es importante entender que una SPA **puede tener varias páginas** desde el punto de vista del usuario (por ejemplo, un catálogo y un detalle, cada una con su URL), pero sigue siendo un solo documento HTML. Esa navegación interna la resuelve **React Router**.

> **Frase modelo:** *Aunque la aplicación tenga varias páginas, es una SPA porque se carga un único documento HTML y React Router cambia el componente según la URL sin recargar.*

### Hipermedia (HTMX)

El enfoque hipermedia es un punto intermedio: **el servidor sigue generando HTML**, como en SSR, pero en lugar de enviar páginas completas envía **fragmentos** que se insertan en partes específicas de la página, sin recargarla. Esto lo hace **HTMX** combinado con Thymeleaf.

Se basa en la idea de **HATEOAS** (*Hypermedia As The Engine Of Application State*): el estado de la aplicación y las acciones posibles viajan dentro del propio HTML. Por ejemplo, si un usuario no tiene permiso para borrar, el servidor directamente no incluye el botón de borrar. Así se consigue una experiencia fluida, parecida a una SPA, pero manteniendo el estado y la lógica en el servidor y con muy poco JavaScript en el cliente.

> **Frase modelo:** *Con HTMX el servidor conserva el estado y la lógica, y en lugar de JSON devuelve fragmentos HTML que se insertan en una parte de la página sin recargarla.*

### Cómo justificar la elección de una tecnología

La cátedra plantea que la elección depende del tipo de sistema, y que **no hay que usar React por inercia** si el problema se resuelve de forma más simple.

Si el sistema es principalmente de **contenido** (un sitio institucional, un blog, una landing page) conviene **Thymeleaf puro**, porque la prioridad es que la página cargue rápido y que los buscadores la indexen, y no se necesita interactividad compleja.

Si el sistema es **transaccional o de gestión** (un backoffice, un CRUD, un sistema de socios, stock o ventas) conviene **Thymeleaf con HTMX**. La justificación es que el estado queda en un solo lugar (el servidor), por lo que no hay riesgo de desincronización; las validaciones y reglas de negocio no se duplican; el cliente carga muy poco JavaScript (unos 14 kB); no se necesitan herramientas como Node o Vite, y todo el equipo puede trabajar en el mismo ecosistema (Spring).

Si la aplicación requiere **mucha interactividad en el cliente** (arrastrar y soltar, editores, dashboards que cambian constantemente, funcionamiento sin conexión) conviene **React**, porque maneja el estado en el navegador y puede actualizar la interfaz al instante sin esperar respuesta del servidor. El costo es más complejidad: más JavaScript, herramientas de build, sincronización de estado y validaciones duplicadas.

> **Frase modelo:** *Para un sistema de gestión elegiría Thymeleaf con HTMX, porque mantiene el estado en el servidor, evita duplicar validaciones y logra actualizaciones parciales sin recargar con muy poco JavaScript. React se justifica cuando la interfaz necesita una interactividad muy rica en el cliente.*

---

## 3. Fundamentos de HTML, CSS y JavaScript

**HTML** es un lenguaje de marcado que define la **estructura y el contenido** de una página, no su apariencia. El navegador lo interpreta y construye en memoria el **DOM** (*Document Object Model*), un árbol de nodos que JavaScript puede leer y modificar.

El **HTML semántico** consiste en usar etiquetas que describen el significado del contenido, como `header`, `nav`, `main`, `section`, `article` y `footer`, en lugar de usar `div` para todo. Se justifica por tres razones: mejora la **accesibilidad**, porque los lectores de pantalla pueden recorrer la página por sus secciones; mejora el **SEO**, porque los buscadores entienden la jerarquía del contenido, y mejora la **mantenibilidad**, porque el código se entiende mejor. Por la misma lógica de accesibilidad, toda imagen debe tener el atributo `alt` y cada campo de formulario debe estar asociado a su `label`.

La **validación en el cliente** (con atributos como `required`, `min` o `pattern`) sirve para dar una respuesta inmediata al usuario, pero **no es una medida de seguridad**, porque cualquiera puede modificar el HTML desde el navegador o enviar la petición directamente al servidor. Por eso los datos **siempre deben volver a validarse en el backend**.

**CSS** define la **presentación visual** y se recomienda escribirlo en una hoja externa compartida por todas las páginas, para mantener la consistencia. **Flexbox** sirve para distribuir elementos en una dimensión (una fila o una columna), mientras que **Grid** trabaja en dos dimensiones (filas y columnas a la vez). Las **media queries** permiten adaptar el diseño al tamaño de pantalla.

**JavaScript** es el lenguaje que aporta **comportamiento** a la página, y se apoya en tres pilares: manipular el DOM, responder a eventos del usuario y comunicarse con el servidor de forma asincrónica. El atributo `defer` en un script hace que se descargue en paralelo pero se ejecute **recién cuando el HTML terminó de procesarse**, lo que evita errores por buscar elementos que todavía no existen. El método `preventDefault()` cancela el comportamiento por defecto de un evento; por ejemplo, evita que un formulario recargue la página al enviarse.

**`fetch`** es la función de JavaScript para hacer **peticiones HTTP**. Permite usar **cualquier método** (GET, POST, PUT, DELETE), indicando el método, los headers y el cuerpo de la petición. Es asincrónica: devuelve una promesa, y con `async/await` se puede esperar la respuesta sin bloquear la página.

> **Frase modelo (fetch):** *Es falsa: fetch permite realizar cualquier tipo de solicitud HTTP. Además de obtener datos con GET, puede enviarlos con POST o PUT indicando el método y el cuerpo de la petición.*

---

## 4. React

### Qué es React

React es una **biblioteca de JavaScript**, creada por Meta, para construir **interfaces de usuario**. Se enfoca exclusivamente en la capa de vista y organiza la interfaz en **componentes reutilizables**.

La diferencia entre una **biblioteca** y un **framework** es quién tiene el control: con una biblioteca, como React, el desarrollador decide cómo organizar la aplicación y la usa cuando la necesita; un framework, como Angular, impone su propia estructura y metodología. Por eso React da más libertad, pero también deja más decisiones en manos del equipo.

React surge para resolver los problemas del desarrollo con JavaScript puro en aplicaciones grandes: sincronizar los datos con el DOM a mano es propenso a errores, actualizar el DOM directamente es costoso, el código se vuelve difícil de mantener y cuesta reutilizar piezas de interfaz.

> **Frase modelo:** *React es una biblioteca, no un framework: se ocupa solo de la vista y deja al desarrollador la decisión de cómo estructurar la aplicación.*

### React es declarativo

React es **declarativo**: el desarrollador describe **qué** se tiene que ver en pantalla según el estado, y React se encarga de **cómo** actualizar el DOM. El enfoque **imperativo**, en cambio, indica paso a paso qué modificar en el DOM. Esto se resume en la idea de que la **vista es una función del estado**: cuando cambian los datos, React vuelve a calcular la interfaz y aplica los cambios.

### Componentes

Un componente es una **función de JavaScript que devuelve JSX**, es decir, una porción de la interfaz. Es la unidad básica de React: encapsula su estructura, su lógica y su comportamiento, y se puede **reutilizar** en distintos lugares con distintos datos. Los componentes se combinan en una jerarquía de padres e hijos. Se nombran en **PascalCase** (por ejemplo `ProductoCard`) para que React los distinga de las etiquetas HTML comunes.

> **Frase modelo:** *Defino un componente ProductoCard que recibe los datos del producto por props; así la misma estructura se reutiliza para mostrar cualquier producto.*

### JSX

JSX es una **extensión de la sintaxis de JavaScript** que permite escribir algo parecido a HTML dentro del código. No lo entiende el navegador directamente: se **transpila** a llamadas de JavaScript (`React.createElement`). Dentro de las llaves `{ }` se puede escribir cualquier expresión de JavaScript, lo que permite mostrar variables, recorrer listas o mostrar elementos según una condición.

### Props

Las props (*properties*) son los **datos que un componente recibe de su componente padre**. Son el mecanismo de comunicación entre componentes y lo que los hace **reutilizables**, porque el mismo componente puede mostrar distinta información según las props que reciba. Pueden ser textos, números, objetos o incluso funciones.

Las props son **de solo lectura**: el hijo no puede modificarlas. Esto hace que el **flujo de datos sea unidireccional**, de padre a hijo, lo que facilita saber siempre de dónde viene cada dato.

Cuando un hijo necesita avisarle algo al padre, la solución es que el padre le pase una **función callback por props**. El hijo ejecuta esa función (por ejemplo al hacer click), y la función actualiza el estado en el padre, que es donde vive el dato. Esto se conoce como **elevar el estado** (*lifting state up*).

> **Frase modelo:** *Es falsa: las props son de solo lectura. Para que el hijo modifique un dato del padre, el padre le pasa una función por props y el hijo la invoca.*

### Estado y useState

El estado es la **información propia de un componente que puede cambiar** con el tiempo, por ejemplo por una acción del usuario o por una respuesta del servidor. Cada componente tiene su propio estado, independiente del de los demás.

El hook **`useState`** permite agregar estado a un componente funcional. Recibe un valor inicial y devuelve dos cosas: el **valor actual** y una **función para actualizarlo** (`const [count, setCount] = useState(0)`). Cuando se llama a esa función, React **vuelve a renderizar** el componente para que la interfaz refleje el nuevo valor. Por eso el estado no se modifica asignándolo directamente: si se cambiara la variable sin usar el setter, React no se enteraría y la pantalla no se actualizaría.

> **Frase modelo:** *useState permite almacenar información dentro de un componente; al actualizarla mediante su función setter, React vuelve a renderizar el componente y la interfaz se actualiza.*

### Hooks y sus reglas

Los hooks son **funciones especiales de React** que permiten a los componentes funcionales usar estado y reaccionar al ciclo de vida, cosas que antes solo podían hacer los componentes de clase. Aparecieron en React 16.8 y simplificaron mucho el código. Los más usados son `useState` (estado), `useEffect` (efectos secundarios), `useContext` (datos globales sin pasarlos por props en cada nivel) y `useRef` (referencias a elementos del DOM).

Tienen dos reglas. La primera es que se llaman **solo en el nivel superior del componente**, nunca dentro de condicionales, bucles o funciones anidadas. La justificación es que React identifica cada hook por el **orden en que se llama**; si un hook está dentro de un `if`, en un render puede ejecutarse y en otro no, el orden cambia y React asocia mal los estados. La segunda es que solo se pueden usar **dentro de componentes de React o de hooks personalizados**, no en funciones comunes de JavaScript.

> **Frase modelo:** *Es falsa: los hooks deben llamarse siempre en el nivel superior del componente, porque React los identifica por su orden de ejecución, y dentro de un condicional ese orden podría cambiar entre renders.*

### useEffect

El hook **`useEffect`** permite ejecutar código **como consecuencia del renderizado** de un componente. Se usa para los llamados **efectos secundarios**: tareas que no consisten en dibujar la interfaz, como **consultar una API**, iniciar un temporizador o sincronizarse con un servicio externo.

Recibe una función y un **array de dependencias** que indica cuándo debe volver a ejecutarse. Si el array está vacío, el efecto se ejecuta **una sola vez, al montar el componente**, que es el caso típico para cargar datos al entrar a una página. Si tiene variables, se vuelve a ejecutar cada vez que alguna cambia. Si no se pasa el array, se ejecuta después de cada render.

> **Frase modelo:** *Para consultar el servicio externo al ingresar al catálogo, utilizo useEffect con un array de dependencias vacío, de modo que la consulta se ejecute una sola vez al montar el componente.*

### Virtual DOM

El Virtual DOM es una **representación del DOM en memoria** que React usa para optimizar las actualizaciones. Cuando cambia el estado, React genera un nuevo Virtual DOM, lo **compara con el anterior** (proceso llamado *diffing*) y aplica en el DOM real **solo los cambios mínimos necesarios** (*reconciliación*). Se justifica porque modificar el DOM real es costoso para el navegador; en lugar de redibujar toda la página, React actualiza solo lo que cambió.

> **Frase modelo:** *Gracias al Virtual DOM, React no actualiza toda la página sino solamente los elementos que cambiaron, lo que mejora el rendimiento.*

### Renderizado condicional y listas

El **renderizado condicional** consiste en **mostrar distintos elementos de la interfaz según se cumpla o no una condición**. Se puede hacer con un `if`, con el operador ternario o con el operador `&&`. El caso más típico es mostrar un mensaje de carga mientras se espera la respuesta de una API: se guarda un estado `cargando`, y mientras sea verdadero se muestra "Cargando..."; cuando llegan los datos, se muestran los datos. Lo mismo se usa para mostrar mensajes de error o de lista vacía.

Para mostrar listas se recorre el array con **`map()`**, generando un componente por cada elemento. Cada elemento debe tener una **`key`** única, que permite a React identificar qué elemento cambió, se agregó o se eliminó entre renders.

> **Frase modelo:** *Mientras se obtienen los datos, mantengo un estado de carga y uso renderizado condicional: si los datos todavía no llegaron muestro un mensaje de carga, y cuando llegan muestro el catálogo.*

### Eventos

React maneja los eventos con nombres en **camelCase** (`onClick`, `onChange`, `onSubmit`) y los envuelve en **eventos sintéticos**, que funcionan igual en todos los navegadores. Al manejador se le pasa **una referencia a la función** (`onClick={handleClick}`), no su ejecución (`onClick={handleClick()}`), porque con paréntesis la función se ejecutaría en cada render en lugar de al hacer click.

### React Router

React Router es una **biblioteca que permite definir rutas** en una aplicación React y **mostrar distintos componentes según la URL**, sin recargar el documento. Es lo que permite construir una SPA con varias páginas: se define una ruta por página y se navega con `<Link>` en lugar de `<a>`, porque un `<a>` común le pediría al servidor un nuevo documento y recargaría la página. Para páginas que dependen de un dato de la URL, como el detalle de un producto, se usa un parámetro (`/producto/:id`) que se lee con `useParams()`.

> **Frase modelo:** *Es falsa: React Router permite navegar entre páginas sin recargar el documento HTML; cambia el componente mostrado según la URL, que es justamente lo que caracteriza a una SPA.*

### Node.js, npm y Vite

**Node.js** es un **entorno de ejecución** que permite ejecutar JavaScript **fuera del navegador**, por ejemplo en la consola o en un servidor. No es un framework ni es exclusivo de React. React **no necesita Node para funcionar en el navegador**; lo usamos durante el **desarrollo** para instalar dependencias y ejecutar herramientas.

**npm** es el **gestor de paquetes** de JavaScript: lee el archivo `package.json`, descarga las dependencias en `node_modules` y registra las versiones exactas en `package-lock.json` para que todo el equipo trabaje igual.

**Vite** es una **herramienta de desarrollo y compilación** que crea el proyecto, levanta un servidor de desarrollo y actualiza la página al guardar cambios sin perder el estado (*Hot Module Replacement*).

> **Frase modelo:** *Es falsa: Node.js es un entorno de ejecución de JavaScript fuera del navegador, no un framework ni algo exclusivo de React. En un proyecto React se usa durante el desarrollo para ejecutar herramientas como npm y Vite.*

### CORS

CORS (*Cross-Origin Resource Sharing*) es un **mecanismo de seguridad del navegador** que controla qué sitios pueden hacerle peticiones a un servidor que está en **otro origen**. El origen está formado por el protocolo, el dominio y el **puerto**, así que una aplicación en `localhost:5173` (Vite) y una API en `localhost:8080` (Spring) son orígenes distintos, aunque las dos estén en `localhost`.

Por defecto el navegador bloquea las respuestas de otro origen, salvo que **el servidor indique explícitamente que acepta** el origen de la aplicación, mediante el header `Access-Control-Allow-Origin`. Por eso CORS **se resuelve en el servidor**, no en el front: en Spring se configura con `@CrossOrigin` o con una configuración global. Las herramientas que no son navegadores, como Postman o curl, no aplican CORS.

> **Frase modelo:** *Como el servicio externo está en un servidor diferente, la petición es de distinto origen y el navegador aplica CORS. Para que funcione, el servidor externo debe permitir el origen de nuestra aplicación; no es algo que se resuelva desde React.*

---

## 5. Thymeleaf

### Qué es

Thymeleaf es un **motor de plantillas de Java que se ejecuta en el servidor**. Toma una plantilla HTML y la combina con los datos que el controlador puso en el Model, generando un **HTML final** que se envía al navegador. Es el motor recomendado por Spring Boot y reemplaza a la tecnología JSP.

Es importante entender lo que **no es**: no es un framework del lado del cliente como React, no maneja el DOM ni los eventos del navegador y no necesita Node. Cuando el HTML llega al navegador, Thymeleaf ya terminó su trabajo.

> **Frase modelo:** *Es falsa: Thymeleaf se ejecuta en el servidor. Procesa la plantilla con los datos del modelo antes de enviarla, y el navegador recibe HTML ya generado.*

### Plantillas naturales

Thymeleaf trabaja con **plantillas naturales**: sus archivos son HTML válido que se puede abrir directamente en el navegador, sin servidor, y se ve con textos de ejemplo. Esto pasa porque el navegador **ignora los atributos `th:*`**, que no conoce. Cuando la plantilla pasa por el servidor, Thymeleaf procesa esos atributos y **reemplaza el texto de ejemplo** por los datos reales. Esto facilita el trabajo entre diseñadores y desarrolladores.

### Ciclo de una petición

Cuando llega una petición, Spring la dirige al **controlador** correspondiente. El controlador obtiene los datos (normalmente desde un servicio), los agrega al **Model** y devuelve el **nombre de la vista**. Thymeleaf busca esa plantilla, la combina con los datos del modelo y genera el HTML que se envía como respuesta.

### Atributos principales

Los atributos `th:*` sirven para que Thymeleaf **inserte datos dinámicos en la plantilla** del lado del servidor.

`th:text` reemplaza el contenido de una etiqueta por un valor del modelo, por ejemplo `th:text="${nombreGimnasio}"`. Además, **escapa** los caracteres especiales de HTML, por lo que si un usuario carga un `<script>`, se muestra como texto en lugar de ejecutarse; esto **previene ataques XSS**. `th:utext` no escapa el contenido y por eso no debe usarse con datos que vengan de usuarios.

`th:each` **repite una etiqueta** por cada elemento de una colección, por ejemplo para generar un `<li>` por cada actividad. `th:if` y `th:unless` **incluyen u omiten** un elemento según una condición; si la condición no se cumple, el elemento directamente no aparece en el HTML enviado. `th:href` y `th:src` arman enlaces y rutas con la expresión `@{...}`, que resuelve correctamente la URL y sus parámetros. En formularios, `th:object` vincula el formulario con un objeto y `th:field` vincula cada campo con una propiedad.

Las expresiones más usadas son `${...}`, que accede a variables del modelo; `*{...}`, que accede a propiedades del objeto del formulario; `@{...}`, para URLs; `#{...}`, para textos traducibles, y `~{...}`, para fragmentos.

### Fragmentos

Un fragmento es una **porción reutilizable de una plantilla**, definida con `th:fragment`. Puede incluirse en otras páginas con `th:replace` (que reemplaza la etiqueta por el fragmento) o con `th:insert` (que lo agrega adentro). Los fragmentos son clave para trabajar con HTMX, porque permiten que el controlador devuelva **solo una parte de la página** en lugar de la página completa (`return "fragmentos/ofertas :: ofertas"`).

---

## 6. HTMX

### Qué es

HTMX es una **biblioteca de JavaScript muy liviana** (unos 14 kB) que **extiende las capacidades del HTML** mediante atributos. Permite que **cualquier elemento** haga peticiones HTTP con **cualquier método**, ante **cualquier evento**, y que la respuesta se inserte en **una parte de la página**, sin recargarla y **sin escribir JavaScript**. Se incluye con una sola etiqueta `<script>`.

La idea detrás de HTMX es que el HTML tradicional tiene limitaciones artificiales: solo los enlaces y formularios pueden hacer peticiones, solo con click o submit, solo con GET y POST, y siempre recargando la página entera. HTMX elimina esas limitaciones.

Su particularidad es que el servidor **responde con HTML, no con JSON**. El navegador recibe un fragmento ya armado y HTMX lo inserta directamente. Así no hace falta convertir datos en interfaz del lado del cliente: el servidor conserva el estado y la lógica, y el navegador se limita a mostrar el HTML que recibe.

> **Frase modelo:** *Es falsa: HTMX no necesita JSON; el servidor responde con fragmentos HTML que HTMX inserta directamente en el elemento indicado.*

### Los atributos principales

Los atributos **`hx-get`, `hx-post`, `hx-put`, `hx-patch` y `hx-delete`** indican **qué método HTTP** se usa y **a qué URL** se hace la petición. La elección del método sigue la lógica REST: **GET** para obtener o consultar información sin modificar nada (por ejemplo, ver ofertas o buscar productos); **POST** para crear un recurso; **PUT** o **PATCH** para modificarlo, y **DELETE** para eliminarlo.

**`hx-trigger`** indica **qué evento dispara** la petición. Si no se especifica, HTMX usa un evento por defecto según el elemento: click para botones y la mayoría de los elementos, submit para formularios y change para inputs y selects. Se puede usar `load` para que la petición se haga apenas se carga el elemento, `every 10s` para repetirla periódicamente, o `keyup changed delay:500ms` para buscar mientras el usuario escribe, esperando medio segundo sin tipear para no enviar una petición por cada tecla.

**`hx-target`** indica **en qué elemento se coloca la respuesta** del servidor, usando un selector CSS (por ejemplo `#contenido-principal`) o selectores relativos como `closest tr` (la fila más cercana). Si no se indica, la respuesta se coloca en el mismo elemento que hizo la petición.

**`hx-swap`** indica **cómo se inserta la respuesta** en el target. Con `innerHTML`, que es el valor por defecto, se reemplaza el contenido del target. Con `outerHTML` se reemplaza el target completo. Con `afterbegin` el contenido nuevo se inserta **al principio, dentro del target**, por encima de lo que ya había, desplazando el resto hacia abajo. Con `beforeend` se inserta **al final**, como cuando se agrega un elemento a una lista. Con `beforebegin` y `afterend` se inserta antes o después del target, por fuera de él.

Otros atributos útiles son `hx-confirm`, que pide confirmación antes de enviar la petición; `hx-indicator`, que muestra un indicador de carga mientras la petición está en curso, y `hx-push-url`, que actualiza la URL del navegador para que funcione el botón de volver atrás.

> **Frase modelo (swap):** *Utilizo hx-swap="afterbegin" porque inserta el contenido recibido al comienzo del contenido principal, de modo que las ofertas aparecen arriba y desplazan hacia abajo al resto de los elementos, sin reemplazarlos.*

### Qué debe devolver el servidor

Para que HTMX funcione correctamente, el servidor debe devolver **un fragmento de HTML**, es decir, solo la porción que se va a insertar, y **no una página completa** ni datos en JSON. Si devolviera la página completa, HTMX la insertaría tal cual dentro del target y se duplicarían el encabezado, el menú y el resto de la estructura. En Spring con Thymeleaf, esto se logra haciendo que el controlador devuelva un fragmento de una plantilla.

> **Frase modelo:** *El servidor debe devolver solamente un fragmento HTML con las ofertas, ya que HTMX inserta la respuesta tal como la recibe en el elemento destino; una página completa duplicaría la estructura dentro del contenido principal.*

---

## 7. Diferencia entre th:\* y hx-\*

Los atributos `th:*` y `hx-*` se escriben en el mismo HTML, pero actúan en **momentos y lugares distintos**.

Los atributos **`th:*`** los procesa **Thymeleaf en el servidor**, una sola vez, **mientras genera el HTML** y antes de enviarlo. Sirven para insertar los datos del modelo, repetir elementos, mostrar u ocultar partes según condiciones y armar URLs. Cuando el HTML llega al navegador, esos atributos ya fueron resueltos y no quedan.

Los atributos **`hx-*`** los procesa **HTMX en el navegador**, **después de que la página se cargó**, cada vez que ocurre un evento. Sirven para hacer peticiones asincrónicas al servidor y actualizar una parte de la página sin recargarla.

Las dos tecnologías **se complementan**: Thymeleaf genera la página inicial y los fragmentos que el servidor devuelve, y HTMX es el que pide esos fragmentos y los inserta en la página.

> **Frase modelo:** *Los atributos th:\* se procesan en el servidor al generar el HTML, para mostrar los datos del modelo; los hx-\* se ejecutan en el navegador ante acciones del usuario, para hacer peticiones asincrónicas y actualizar partes de la página. Thymeleaf genera el contenido y HTMX lo hace interactivo.*

---

## 8. Cómo encarar el caso de diseño en React

En el ejercicio de diseño conviene escribir un párrafo por requerimiento, siempre conectándolo con el mecanismo que lo resuelve. Por ejemplo, para un catálogo con una página principal y otra de detalle:

*La aplicación se organiza como una SPA. El componente App define las rutas con React Router: una ruta para el catálogo y otra para el detalle de un producto, que recibe el identificador en la URL. Se navega entre ellas con Link, por lo que el documento no se recarga, cumpliendo el requerimiento de navegar sin recargar el sitio.*

*Para que la estructura sea reutilizable, cada producto se muestra con un componente ProductoCard que recibe por props el nombre, la imagen, el precio y la descripción. El componente de la lista recorre el array de productos con map y genera una tarjeta por cada uno.*

*Al ingresar al catálogo, la página utiliza useEffect con un array de dependencias vacío para consultar el servicio externo con fetch una sola vez al montarse. Los productos obtenidos se guardan en un estado con useState.*

*Para indicar que los productos están cargando, uso un estado de carga y renderizado condicional: mientras ese estado sea verdadero se muestra un mensaje de carga, y cuando llegan los datos se muestra el catálogo. También uso un estado de error para informar si la consulta falla.*

*Como el servicio externo está en un servidor diferente, las peticiones son de distinto origen y el navegador aplica CORS. Para que la aplicación pueda consumirlo, el servidor externo debe permitir explícitamente el origen de nuestra aplicación.*

*En cuanto a la comunicación, los datos fluyen de padre a hijo mediante props: la página que obtiene los datos los guarda en su estado y los pasa a la lista, que a su vez los pasa a cada tarjeta.*
