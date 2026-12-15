import { useState } from "react";
import Campo from "./Campo.jsx";
import {
  TAMANIO_MAXIMO_MB,
  errorDeComprobante,
  formatoNumeroTarjeta,
  formatoVencimiento,
  numeroTarjetaValido,
  vencimientoValido,
} from "../js/pagos.js";

/** Datos de la cuenta del gimnasio para transferir. Son DE EJEMPLO para la demo: reemplazar por los reales. */
const CUENTA_GIMNASIO = { titular: "Gimnasio de Barrio", alias: "GIMNASIO.BARRIO.PAGOS", cbu: "0000003100012345678901" };

/**
 * Campos extra segun el medio de pago elegido. Va dentro del <form> de pago.
 * - TARJETA:       titular, numero, vencimiento y codigo de seguridad.
 * - TRANSFERENCIA: datos de la cuenta del gimnasio y comprobante adjunto (obligatorio).
 * - Otro medio:    no muestra nada.
 *
 * Ningun input tiene "name": se validan con el formulario, pero api.js no los envia al back.
 * Las reglas que HTML no tiene (Luhn, vencimiento, tipo de archivo) se marcan con setCustomValidity
 * mientras se escribe, y Campo muestra ese mensaje cuando la pagina valida el formulario.
 */
export default function DatosDelPago({ medio, prefijo }) {
  const [archivo, setArchivo] = useState("");

  if (medio === "TARJETA") {
    return (
      <fieldset>
        <legend>Datos de la tarjeta</legend>
        <p className="ayuda">Los datos de la tarjeta solo se validan: no se envían ni se guardan.</p>
        <div className="campos">
          <Campo
            id={prefijo + "-titular"}
            etiqueta="Titular (como figura en la tarjeta)"
            required
            pattern=" *[A-Za-zÁÉÍÓÚÜÑáéíóúüñ][A-Za-zÁÉÍÓÚÜÑáéíóúüñ' \-]{2,}"
            autoComplete="cc-name"
            data-mensaje-error="Escribí el nombre del titular, sin números."
          />
          <Campo
            id={prefijo + "-numero"}
            etiqueta="Número de tarjeta"
            required
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="0000 0000 0000 0000"
            maxLength={23}
            data-tarjeta-numero
            data-mensaje-error="Escribí el número de la tarjeta."
            onInput={(e) => {
              const campo = e.currentTarget;
              campo.value = formatoNumeroTarjeta(campo.value);
              campo.setCustomValidity(
                campo.value === "" || numeroTarjetaValido(campo.value) ? "" : "El número de tarjeta no es válido. Revisalo."
              );
            }}
          />
          <Campo
            id={prefijo + "-vencimiento"}
            etiqueta="Vencimiento (MM/AA)"
            required
            inputMode="numeric"
            autoComplete="cc-exp"
            placeholder="MM/AA"
            maxLength={5}
            data-mensaje-error="Escribí el vencimiento como MM/AA."
            onInput={(e) => {
              const campo = e.currentTarget;
              campo.value = formatoVencimiento(campo.value);
              campo.setCustomValidity(
                campo.value === "" || vencimientoValido(campo.value) ? "" : "La fecha no es válida o la tarjeta está vencida."
              );
            }}
          />
          <Campo
            id={prefijo + "-codigo"}
            etiqueta="Código de seguridad"
            type="password"
            required
            inputMode="numeric"
            autoComplete="cc-csc"
            pattern="[0-9]{3,4}"
            maxLength={4}
            ayuda="3 o 4 números, al dorso de la tarjeta."
            data-mensaje-error="El código de seguridad tiene 3 o 4 números."
          />
        </div>
      </fieldset>
    );
  }

  if (medio === "TRANSFERENCIA") {
    return (
      <fieldset>
        <legend>Transferencia</legend>
        <p>
          Transferir a <strong>{CUENTA_GIMNASIO.titular}</strong>
          <br />
          Alias: <strong>{CUENTA_GIMNASIO.alias}</strong>
          <br />
          CBU: <strong>{CUENTA_GIMNASIO.cbu}</strong>
        </p>
        <Campo
          id={prefijo + "-comprobante"}
          etiqueta="Comprobante de la transferencia"
          type="file"
          required
          accept="image/jpeg,image/png,application/pdf"
          data-comprobante
          ayuda={"Imagen JPG o PNG, o PDF. Hasta " + TAMANIO_MAXIMO_MB + " MB. Se verifica, pero no se sube al servidor."}
          data-mensaje-error="Adjuntá el comprobante de la transferencia."
          onChange={(e) => {
            const campo = e.currentTarget;
            const elegido = campo.files[0];
            campo.setCustomValidity(errorDeComprobante(elegido));
            setArchivo(elegido && !errorDeComprobante(elegido) ? elegido.name : "");
          }}
        />
        {archivo && <p className="ayuda">Adjuntado: {archivo}</p>}
      </fieldset>
    );
  }

  return null;
}
