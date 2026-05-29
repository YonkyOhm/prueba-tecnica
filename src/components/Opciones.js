import React from "react";

export default function Opciones({ formData, onChange, onNext, onBack }) {
  const seleccionarOpcion = (tipo) => {
    onChange({ tipoLine: tipo });
    onNext();
  };

  return (
    <div>
      <h3>Paso 3: ¡Activa a tu familia con Bolívar y Claro!</h3>
      <p>
        Dependiendo del tipo de línea de tu familiar, elige una de las opciones:
      </p>

      <div className="opciones">
        <div className="opcion" onClick={() => seleccionarOpcion("Nueva")}>
          <strong>☑ Línea Nueva</strong>
          <p>
            Si deseas un nuevo número y recibir una nueva Sim Card, elige esta
            opción.
          </p>
        </div>

        <div className="opcion" onClick={() => seleccionarOpcion("Inclusion")}>
          <strong>💡 Inclusión Claro</strong>
          <p>
            Si eres usuario actual de Claro (Postpago y Prepago) y quieres
            cambiar tu plan, elige esta opción.
          </p>
        </div>

        <div
          className="opcion"
          onClick={() => seleccionarOpcion("Portabilidad")}
        >
          <strong>🔄 Portabilidad</strong>
          <p>
            Si eres usuario de otro operador y deseas conservar tu número, elige
            esta opción.
          </p>
        </div>
      </div>

      <button className="back-button" type="button" onClick={onBack}>
        Regresar
      </button>
    </div>
  );
}
