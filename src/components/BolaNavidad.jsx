import { useState } from "react";

export default function BolaNavidad({ titulo, mensaje, cuerda = "28px", children }) {
  const [encendida, setEncendida] = useState(false);

  function alternar() {
    setEncendida((prev) => !prev);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      alternar();
    }
  }

  return (
    <div className={`bola-colgante ${encendida ? "activa" : ""}`}>
      <div className="bola-conjunto">
        <span className="bola-cuerda" style={{ height: cuerda }} aria-hidden="true" />
        <span className="bola-anilla" aria-hidden="true" />
        <span className="bola-casquillo" aria-hidden="true" />

        <div
          className="bola-esfera"
          role="button"
          tabIndex={0}
          aria-pressed={encendida}
          aria-label={encendida ? `Apagar bola de ${titulo}` : `Encender bola de ${titulo}`}
          onClick={alternar}
          onKeyDown={handleKeyDown}
        >
          {children}
        </div>
      </div>

      <span className="bola-titulo">{titulo}</span>
      {encendida && <p className="bola-mensaje">{mensaje}</p>}
    </div>
  );
}