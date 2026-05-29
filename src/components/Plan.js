import React, { useState } from "react";

export default function Plan({ formData, onNext }) {
  const [selectedPlan, setSelectedPlan] = useState(
    formData?.planAsignado || "",
  );

  return (
    <div>
      <h3>Paso 1: Plan Asignado</h3>
      <p>
        Contrary to popular belief, Lorem Ipsum is not simply random text. It
        has roots in a piece of classical Latin literature from 45 BC, making it
        over 2000 years old.
      </p>

      <div className="planes">
        <div className="plan">
          <input
            type="radio"
            id="plan1"
            name="plan"
            value="28506-Plan Conect Star EMP 35GB FIN"
            checked={selectedPlan === "28506-Plan Conect Star EMP 35GB FIN"}
            onChange={() =>
              setSelectedPlan("28506-Plan Conect Star EMP 35GB FIN")
            }
          />
          <label htmlFor="plan1">
            <strong>28506-Plan Conect Star EMP 35GB FIN</strong>
            <p>
              <strong>Incluye: </strong>
              Plan con 35GB de datos, llamadas ilimitadas y SMS ilimitados.
              Ideal para empresas que necesitan conectividad constante.It is a
              long established fact that a reader will be distracted by the
              readable content of a page when looking at its layout. The point
              of using Lorem Ipsum is that it has a more-orless normal
              distribution of letters, as opposed to using 'Content here,
              content here', making it look like readable English
            </p>
          </label>
        </div>

        <div className="plan">
          <input
            type="radio"
            id="plan2"
            name="plan"
            value="28507-Plan Conect Star EMP 50GB FIN"
            checked={selectedPlan === "28507-Plan Conect Star EMP 50GB FIN"}
            onChange={() =>
              setSelectedPlan("28507-Plan Conect Star EMP 50GB FIN")
            }
          />
          <label htmlFor="plan2">
            <strong>28507-Plan Conect Star EMP 50GB FIN</strong>
            <p>
              <strong>Incluye: </strong>
              Plan con 50GB de datos, llamadas ilimitadas y SMS ilimitados.
              Perfecto para empresas con alta demanda de datos. It is a long
              established fact that a reader will be distracted by the readable
              content of a page when looking at its layout. The point of using
              Lorem Ipsum is that it has a more-orless normal distribution of
              letters, as opposed to using 'Content here, content here', making
              it look like readable English
            </p>
          </label>
        </div>

        <div className="plan">
          <input
            type="radio"
            id="plan3"
            name="plan"
            value="28508-Plan Conect Star EMP 100GB FIN"
            checked={selectedPlan === "28508-Plan Conect Star EMP 100GB FIN"}
            onChange={() =>
              setSelectedPlan("28508-Plan Conect Star EMP 100GB FIN")
            }
          />
          <label htmlFor="plan3">
            <strong>28508-Plan Conect Star EMP 100GB FIN</strong>
            <p>
              <strong>Incluye: </strong>
              Plan con 100GB de datos, llamadas ilimitadas y SMS ilimitados. La
              mejor opción para empresas que requieren máxima conectividad.It is
              a long established fact that a reader will be distracted by the
              readable content of a page when looking at its layout. The point
              of using Lorem Ipsum is that it has a more-orless normal
              distribution of letters, as opposed to using 'Content here,
              content here', making it look like readable English
            </p>
          </label>
        </div>
      </div>

      <button className="next-button" onClick={() => onNext(selectedPlan)}>
        Siguiente
      </button>
    </div>
  );
}
