/*
 * Login, recuperacion de contraseña y roles.
 *
 * El back valida usuario y contraseña contra la tabla de empleados (POST /api/auth/login)
 * y devuelve el empleado sin la contraseña. El front guarda solo lo necesario para mostrar
 * quien esta conectado y que pantallas puede ver.
 *
 * Roles (los mismos del enum RolEmpleado del back):
 *   - ADMIN:    ve todas las pantallas, incluida Empleados.
 *   - EMPLEADO: ve todo menos Empleados.
 */
import { enviarJson, obtener } from "./api.js";

const CLAVE = "sesion";

/**
 * Pide el login al back. Si los datos son correctos devuelve la sesion
 * ({ id, usuario, nombre, rol }) y la guarda; si no, lanza un Error con el mensaje del back.
 */
export async function iniciarSesion(usuario, password) {
  const empleado = await enviarJson("/api/auth/login", { usuario: usuario.trim(), password });
  const sesion = {
    id: empleado.id,
    usuario: empleado.usuario,
    nombre: empleado.nombre + " " + empleado.apellido,
    rol: empleado.rol,
  };
  // sessionStorage: la sesion sobrevive a recargar la pagina, pero se borra al cerrar la pestaña.
  try {
    sessionStorage.setItem(CLAVE, JSON.stringify(sesion));
  } catch {
    // si el navegador no deja guardar, la sesion dura hasta recargar
  }
  return sesion;
}

/** Recuperacion, paso 1: la pregunta de seguridad del usuario. */
export async function obtenerPregunta(usuario) {
  const respuesta = await obtener("/api/auth/pregunta?usuario=" + encodeURIComponent(usuario.trim()));
  return respuesta.pregunta;
}

/** Recuperacion, paso 2: si la respuesta es correcta, el back guarda la contraseña nueva. */
export function recuperarPassword(usuario, respuesta, nuevaPassword) {
  return enviarJson("/api/auth/recuperar", { usuario: usuario.trim(), respuesta, nuevaPassword });
}

/** Sesion guardada, o null si nadie inicio sesion. */
export function obtenerSesion() {
  try {
    return JSON.parse(sessionStorage.getItem(CLAVE));
  } catch {
    return null;
  }
}

export function cerrarSesion() {
  try {
    sessionStorage.removeItem(CLAVE);
  } catch {
    // nada que borrar
  }
}

/** true si la sesion tiene alguno de los roles pedidos (sin lista de roles, alcanza con estar logueado). */
export function tienePermiso(sesion, roles) {
  if (!sesion) return false;
  return !roles || roles.includes(sesion.rol);
}
