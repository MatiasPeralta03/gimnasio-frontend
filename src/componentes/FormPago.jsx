import { useState } from "react";
import Campo from "./Campo.jsx";
import DatosDelPago from "./DatosDelPago.jsx";
import { formatoPrecio } from "../js/formatos.js";
import { MEDIOS_PAGO } from "../js/membresias.js";
import { validarFormulario } from "../js/validaciones.js";

/**
 * Formulario para pagar la deuda de un socio: POST /api/pagos con concepto DEUDA.
 * Segun el medio elegido, <DatosDelPago> pide los datos de la tarjeta o el comprobante
 * de la transferencia. Esos campos no tienen "name": se validan pero no se envian al back.
 */
export default function FormPago({ socio, onEnviar, onCancelar }) {
  const [medio, setMedio] = useState("EFECTIVO");

  const alEnviar = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (validarFormulario(form)) onEnviar(form);
  };

  return (
    <form method="post" action="/api/pagos" onSubmit={alEnviar} noValidate>
      <input type="hidden" name="socioId" value={socio.id} />
      <input type="hidden" name="concepto" value="DEUDA" />

      <Campo
        id="pago-monto"
        etiqueta="Monto a pagar ($)"
        name="monto"
        type="number"
        min="0.01"
        max={socio.deuda}
        step="0.01"
        required
        defaultValue={socio.deuda}
        data-mensaje-error={"Escribí un monto mayor a 0 y que no supere la deuda (" + formatoPrecio(socio.deuda) + ")."}
      />
      <Campo
        id="pago-medio"
        etiqueta="Medio de pago"
        as="select"
        name="medioPago"
        required
        value={medio}
        onChange={(e) => setMedio(e.target.value)}
      >
        {MEDIOS_PAGO.map((m) => (
          <option key={m.valor} value={m.valor}>
            {m.nombre}
          </option>
        ))}
      </Campo>

      <DatosDelPago medio={medio} prefijo="pago" />

      <div className="botonera">
        <button type="submit">Registrar pago</button>
        <button type="button" className="secundario" onClick={onCancelar}>
          Cancelar
        </button>
      </div>
    </form>
  );
}
