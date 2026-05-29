import React from "react";

export default function Datos({ formData, onChange, onNext, onBack }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ [name]: value });
  };

  return (
    <div>
      <h3>Paso 2: Datos Personales</h3>
      <p>
        Contrary to popular belief, Lorem Ipsum is not simply random text. It
        has roots in a piece of classical Latin literature from 45 BC, making it
        over 2000 years old.
      </p>
      <form
        className="formulario"
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
      >
        <div>
          <div>
            <label class="label">Nombre*</label>
            <input
              placeholder="Lorem Ipsum is simply"
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              required
            />

            <label>Número de Celular*</label>
            <input
              placeholder="Lorem Ipsum is simply"
              type="tel"
              name="celular"
              value={formData.celular}
              onChange={handleChange}
              required
            />

            <label>Tipo de Documento *</label>
            <select
              placeholder="Lorem Ipsum is simply"
              name="tipoDocumento"
              value={formData.tipoDocumento}
              onChange={handleChange}
              required
            >
              <option value="">Seleccione...</option>
              <option value="CC">Acta de Nacimiento</option>
              <option value="CE">Cédula profesional</option>
            </select>

            <label>Número de Documento *</label>
            <input
              placeholder="Lorem Ipsum is simply"
              type="text"
              name="numeroDocumento"
              value={formData.numeroDocumento}
              onChange={handleChange}
              required
            />

            <label>Correo Electrónico Corporativo *</label>
            <input
              placeholder="Lorem Ipsum is simply"
              type="email"
              name="correoCorporativo"
              value={formData.correoCorporativo}
              onChange={handleChange}
              required
            />

            <label>Fecha de Nacimiento *</label>
            <input
              placeholder="00/00/0000"
              type="date"
              name="fechaNacimiento"
              value={formData.fechaNacimiento}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div>
          <div>
            <h4>Domicilio</h4>

            <label>Dirección de Residencia *</label>
            <input
              placeholder="Lorem Ipsum is simply"
              type="text"
              name="direccion"
              value={formData.direccion}
              onChange={handleChange}
              required
            />

            <label>Ciudad / Municipio </label>
            <input
              type="text"
              name="ciudad"
              placeholder="Lorem Ipsum is simply"
              value={formData.ciudad}
              onChange={handleChange}
              required
            />

            <label>Departamento</label>
            <input
              type="text"
              name="departamento"
             placeholder="Lorem Ipsum is simply"
              value={formData.departamento}
              onChange={handleChange}
              required
            />

            <label>Barrio</label>
            <input
              type="text"
              name="barrio"
              placeholder="Lorem Ipsum is simply"
              value={formData.barrio}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="botones">
          <button type="button" onClick={onBack} className="btn-anterior">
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
