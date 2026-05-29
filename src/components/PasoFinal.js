import React from "react";

export default function PasoFinal({ onReset }) {
  return (
    <div className="paso-final">
      <div className="icono-exito">✓</div>
      <h3>¡Has finalizado tu proceso exitosamente!</h3>
      <p className="form-text">Bienvenido a tu nuevo Servicio de Claro.</p>
      <p className="form-text">
        Enviaremos a tu correo electrónico una copia del contrato que acabas de
        diligenciar y los pasos a seguir para la activación de tu plan.
      </p>
      <button className="reset-button" onClick={onReset}>
        Volver a Inicio
      </button>
    </div>
  );
}
