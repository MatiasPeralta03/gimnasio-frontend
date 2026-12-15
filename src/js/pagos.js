/*
 * Validaciones y formatos de los datos de pago (tarjeta y comprobante de transferencia).
 *
 * Seguridad: estos datos se validan en el navegador pero NUNCA se envian al back.
 * Los inputs no tienen "name", asi que api.js no los incluye en el JSON: el back solo
 * se entera del medio de pago (TARJETA / TRANSFERENCIA).
 */

export const soloDigitos = (texto) => texto.replace(/\D/g, "");

/** "4111111111111111" -> "4111 1111 1111 1111" (hasta 19 numeros). */
export function formatoNumeroTarjeta(texto) {
  return soloDigitos(texto).slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 ");
}

/**
 * Algoritmo de Luhn: el digito verificador que usan todas las tarjetas.
 * Detecta errores de tipeo (un numero cambiado o dos numeros invertidos).
 */
export function numeroTarjetaValido(texto) {
  const digitos = soloDigitos(texto);
  if (digitos.length < 13 || digitos.length > 19) return false;
  let suma = 0;
  for (let i = 0; i < digitos.length; i++) {
    let d = Number(digitos[digitos.length - 1 - i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    suma += d;
  }
  return suma % 10 === 0;
}

/** "1228" -> "12/28". */
export function formatoVencimiento(texto) {
  const digitos = soloDigitos(texto).slice(0, 4);
  return digitos.length > 2 ? digitos.slice(0, 2) + "/" + digitos.slice(2) : digitos;
}

/** "MM/AA" con mes valido y que no este vencida (vale hasta el ultimo dia de ese mes). */
export function vencimientoValido(texto, hoy = new Date()) {
  const partes = /^(\d{2})\/(\d{2})$/.exec(texto);
  if (!partes) return false;
  const mes = Number(partes[1]);
  const anio = 2000 + Number(partes[2]);
  if (mes < 1 || mes > 12) return false;
  return new Date(anio, mes, 1) > hoy; // primer dia del mes siguiente
}

/** Ultimos 4 numeros, para mostrar en el comprobante sin exponer la tarjeta. */
export const ultimosCuatro = (texto) => soloDigitos(texto).slice(-4);

// ---------- Comprobante de transferencia ----------
export const TIPOS_COMPROBANTE = ["image/jpeg", "image/png", "application/pdf"];
export const TAMANIO_MAXIMO_MB = 5;

/** Mensaje de error del archivo adjunto, o "" si esta bien. */
export function errorDeComprobante(archivo) {
  if (!archivo) return "";
  if (!TIPOS_COMPROBANTE.includes(archivo.type)) return "El comprobante tiene que ser una imagen JPG o PNG, o un PDF.";
  if (archivo.size > TAMANIO_MAXIMO_MB * 1024 * 1024) return "El comprobante no puede pesar más de " + TAMANIO_MAXIMO_MB + " MB.";
  return "";
}

/**
 * Detalle del pago para el comprobante de la venta: "Terminada en 1111" (tarjeta)
 * o "Comprobante: foto.jpg" (transferencia). Lee los campos que dibuja <DatosDelPago>.
 */
export function resumenDelPago(form, medio) {
  if (medio === "TARJETA") return "Terminada en " + ultimosCuatro(form.querySelector("[data-tarjeta-numero]").value);
  if (medio === "TRANSFERENCIA") return "Comprobante: " + form.querySelector("[data-comprobante]").files[0].name;
  return "";
}
