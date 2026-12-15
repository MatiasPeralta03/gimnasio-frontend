import Campo from "./Campo.jsx";
import { formatoTelefono } from "../js/formatos.js";
import { PATRON_TELEFONO } from "../js/validaciones.js";

/**
 * Campo de telefono con pre-formato: mientras se escribe, los numeros se ordenan como
 * "11 1234-5678" (area 11) o "351 123-4567" (area de 3 numeros). Lo usan socios y empleados.
 * Es opcional: vacio pasa la validacion; si se completa, tiene que quedar con 10 numeros.
 */
export default function CampoTelefono({ id, valor }) {
  return (
    <Campo
      id={id}
      etiqueta="Teléfono"
      name="telefono"
      type="tel"
      inputMode="numeric"
      pattern={PATRON_TELEFONO}
      maxLength={13}
      defaultValue={formatoTelefono(valor)}
      autoComplete="tel-national"
      placeholder="11 1234-5678"
      ayuda="Opcional. Código de área sin 0 y número sin 15 (10 números)."
      data-mensaje-error="Completá los 10 números: código de área sin 0 y número sin 15. Ej: 11 1234-5678."
      onInput={(e) => {
        e.currentTarget.value = formatoTelefono(e.currentTarget.value);
      }}
    />
  );
}
