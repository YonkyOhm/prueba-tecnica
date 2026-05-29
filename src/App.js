import "./styles/App.css";
import Plan from "./components/Plan";
import Datos from "./components/Datos";
import Opciones from "./components/Opciones";
import Portabilidad from "./components/Portabilidad";
import Terminos from "./components/Terminos";
import PasoFinal from "./components/PasoFinal";
import { useState } from "react";

export default function App() {
  // Estado para controlar la pantalla actual (Paso 1 a 6)
  const [paso, setPaso] = useState(1);

  // Estado para consolidar toda la información del formulario
  const [formData, setFormData] = useState({
    planAsignado: "28506-Plan Conect Star EMP 35GB FIN", 
    nombre: "",
    tipoDocumento: "",
    numeroDocumento: "",
    correoCorporativo: "",
    fechaNacimiento: "",
    direccion: "",
    departamento: "",
    ciudad: "",
    barrio: "",
    celular: "",
    tipoLinea: "", 
    operadorActual: "",
    celularActual: "",
    entidadPerteneciente: "",
    autorizaDatos: false,
  });

  // Funciones para navegar entre pestañas
  const siguientePaso = () => setPaso((prev) => prev + 1);
  const regresarPaso = () => setPaso((prev) => prev - 1);
  const volverInicio = () => {
    setFormData({ ...formData, nombre: "", numeroDocumento: "", celular: "" }); // Reset parcial o total
    setPaso(1);
  };

  // Función para actualizar los datos desde los subcomponentes
  const actualizarDatos = (nuevosDatos) => {
    setFormData((prev) => ({ ...prev, ...nuevosDatos }));
  };

  return (
    <div className="principal">
      <header className="headerprincipal">
        <h2 className="tituloprincipal">
          Tecnología para tu Empresa
        </h2>
        <p>
          Contrary to popular belief, Lorem Ipsum is not simply random text. It
          has roots in a piece of classical Latin literature from 45 BC, making
          it over 2000 years old.
        </p>
      </header>

      {/* Renderizado condicional según el paso actual */}
      {paso === 1 && <Plan formData={formData} onNext={siguientePaso} />}
      {paso === 2 && (
        <Datos
          formData={formData}
          onChange={actualizarDatos}
          onNext={siguientePaso}
          onBack={regresarPaso}
        />
      )}
      {paso === 3 && (
        <Opciones
          formData={formData}
          onChange={actualizarDatos}
          onNext={siguientePaso}
          onBack={regresarPaso}
        />
      )}
      {paso === 4 && (
        <Portabilidad
          formData={formData}
          onChange={actualizarDatos}
          onNext={siguientePaso}
          onBack={regresarPaso}
        />
      )}
      {paso === 5 && (
        <Terminos
          formData={formData}
          onChange={actualizarDatos}
          onNext={siguientePaso}
          onBack={regresarPaso}
        />
      )}
      {paso === 6 && <PasoFinal onReset={volverInicio} />}
    </div>
  );
}
