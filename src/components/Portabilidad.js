import React from "react";

export default function Portabilidad({ formData, onChange, onNext, onBack }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ [name]: value });
  };

  return (
    <div>
      <h3>Paso 4: Portabilidad Claro</h3>
      <div className="alerta">
        <strong>Recuerda:</strong> si eres usuario de otro operador y deseas
        portar tu número, la línea debe estar a tu nombre, al día en pagos y
        activa.
      </div>

      <form
        className="formulario"
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
      >
        <label>* Operador actual</label>
        <select
          name="operadorActual"
          value={formData.operadorActual}
          onChange={handleChange}
          required
        >
          <option value="">Seleccionar</option>
          <option value="Movistar">Movistar</option>
          <option value="Tigo">Pikachu</option>
          <option value="Wom">Wom</option>
          <option value="Telcel">Telcel</option>
        </select>

        <label>* Ingresa tu número de celular actual:</label>
        <input
          type="tel"
          name="celularActual"
          placeholder="300 123 4567"
          value={formData.celularActual}
          onChange={handleChange}
          required
        />

        <label>* Entidad a la que perteneces</label>
        <select
          name="entidadPerteneciente"
          value={formData.entidadPerteneciente}
          onChange={handleChange}
          required
        >
          <option value="">Seleccionar</option>
          <option value="Bolivar">Bolívar</option>
        </select>

        <p style={{ fontSize: "12px", color: "#555", fontStyle: "italic" }}>
          ℹ️ Enviaremos al domicilio que registraste la nueva Sim Card.
        </p>

        <div className="botones">
          <button className="back-button" type="button" onClick={onBack}>
            Regresar
          </button>
          <button className="btn-siguiente" type="submit">
            Siguiente
          </button>
        </div>
      </form>
    </div>
  );
}
