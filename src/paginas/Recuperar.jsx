import { useState } from "react";
import { Link } from "react-router-dom";
import { obtenerPregunta, recuperarPassword } from "../js/sesion.js";
import { validarFormulario } from "../js/validaciones.js";
import useTitulo from "../hooks/useTitulo.js";
import Campo from "../componentes/Campo.jsx";
import Mensaje from "../componentes/Mensaje.jsx";

/**
 * Recuperar contraseña con pregunta de seguridad. Tiene tres pasos:
 *   1. "usuario":   se escribe el usuario y el back devuelve su pregunta (GET /api/auth/pregunta).
 *   2. "respuesta": se responde la pregunta y se elige la contraseña nueva (POST /api/auth/recuperar).
 *   3. "listo":     aviso de exito con enlace al login.
 * El paso actual se guarda en el estado "paso": cambia lo que se muestra sin cambiar de URL.
 */
export default function Recuperar() {
  useTitulo("Recuperar contraseña");
  const [paso, setPaso] = useState("usuario");
  const [usuario, setUsuario] = useState("");
  const [pregunta, setPregunta] = useState("");
  const [mensaje, setMensaje] = useState({ texto: "", error: false });
  const [enviando, setEnviando] = useState(false);

  async function buscarPregunta(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (enviando || !validarFormulario(form)) return;
    setEnviando(true);
    try {
      const nombre = form.elements.usuario.value;
      setPregunta(await obtenerPregunta(nombre));
      setUsuario(nombre.trim());
      setMensaje({ texto: "", error: false });
      setPaso("respuesta");
    } catch (err) {
      setMensaje({ texto: err.message, error: true });
    } finally {
      setEnviando(false);
    }
  }

  async function cambiarPassword(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const { respuesta, password, confirmacion } = form.elements;
    // La confirmacion tiene que coincidir: se marca como error propio del campo (setCustomValidity).
    confirmacion.setCustomValidity(password.value === confirmacion.value ? "" : "Las contraseñas no coinciden.");
    if (enviando || !validarFormulario(form)) return;
    setEnviando(true);
    try {
      await recuperarPassword(usuario, respuesta.value, password.value);
      setMensaje({ texto: "", error: false });
      setPaso("listo");
    } catch (err) {
      setMensaje({ texto: err.message, error: true });
      respuesta.focus();
    } finally {
      setEnviando(false);
    }
  }

  function volver() {
    setPaso("usuario");
    setMensaje({ texto: "", error: false });
  }

  return (
    <section className="panel login" aria-labelledby="titulo-recuperar">
      <h1 id="titulo-recuperar">Recuperar contraseña</h1>
      <Mensaje mensaje={mensaje} />

      {paso === "usuario" && (
        <form onSubmit={buscarPregunta} noValidate>
          <p>Escribí tu usuario y te mostramos tu pregunta de seguridad.</p>
          <Campo
            id="recuperar-usuario"
            etiqueta="Usuario"
            name="usuario"
            required
            defaultValue={usuario}
            autoComplete="username"
            data-mensaje-error="Escribí tu usuario."
          />
          <div className="botonera">
            <button type="submit" disabled={enviando}>
              Continuar
            </button>
            <Link className="boton secundario" to="/login">
              Volver al login
            </Link>
          </div>
        </form>
      )}

      {paso === "respuesta" && (
        <form onSubmit={cambiarPassword} noValidate>
          <p>
            Usuario: <strong>{usuario}</strong>
          </p>
          <Campo
            id="recuperar-respuesta"
            etiqueta={pregunta}
            name="respuesta"
            required
            autoComplete="off"
            ayuda="No importan las mayúsculas ni los espacios de más."
            data-mensaje-error="Escribí la respuesta a tu pregunta de seguridad."
          />
          <Campo
            id="recuperar-password"
            etiqueta="Contraseña nueva"
            name="password"
            type="password"
            required
            minLength={6}
            autoComplete="new-password"
            ayuda="Al menos 6 caracteres."
            data-mensaje-error="La contraseña debe tener al menos 6 caracteres."
          />
          <Campo
            id="recuperar-confirmacion"
            etiqueta="Repetí la contraseña nueva"
            name="confirmacion"
            type="password"
            required
            autoComplete="new-password"
            onInput={(e) => e.currentTarget.setCustomValidity("")}
            data-mensaje-error="Repetí la contraseña nueva."
          />
          <div className="botonera">
            <button type="submit" disabled={enviando}>
              Cambiar contraseña
            </button>
            <button type="button" className="secundario" onClick={volver}>
              Usar otro usuario
            </button>
          </div>
        </form>
      )}

      {paso === "listo" && (
        <>
          <p className="mensaje" role="status">
            Listo, cambiaste tu contraseña.
          </p>
          <p>
            <Link className="boton" to="/login">
              Ir a iniciar sesión
            </Link>
          </p>
        </>
      )}
    </section>
  );
}
