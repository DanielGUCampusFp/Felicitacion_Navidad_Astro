import { useState } from "react";

const NOTAS_INICIALES = [
  {
    id: 1,
    autor: "Clase",
    texto: "Que en enero salga todo a la primera y sin dramas con las entregas."
  },
  {
    id: 2,
    autor: "Daniel",
    texto: "Descansar bien estos días y volver en forma para el siguiente trimestre."
  }
];

export default function MuroDeseos() {
  const [autor, setAutor] = useState("");
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");
  const [notas, setNotas] = useState(NOTAS_INICIALES);

  function handleSubmit(e) {
    e.preventDefault();

    if (!autor.trim() || !texto.trim()) {
      setError("Rellena tu nombre y el mensaje antes de añadirlo.");
      return;
    }

    const nuevaNota = {
      id: Date.now(),
      autor: autor.trim(),
      texto: texto.trim()
    };

    setNotas((prev) => [nuevaNota, ...prev]);
    setAutor("");
    setTexto("");
    setError("");
  }

  function quitarNota(id) {
    setNotas((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <section id="muro" className="bloque-react">
      <span className="etiqueta-seccion">Muro de notas · React</span>
      <h2>Deja un mensaje o propósito</h2>
      <p className="sub-react">
        Se guarda solo en memoria mientras la pestaña siga abierta.
      </p>

      <form className="form-muro" onSubmit={handleSubmit}>
        <div className="campo">
          <label htmlFor="autor">Nombre</label>
          <input
            id="autor"
            type="text"
            value={autor}
            onChange={(e) => setAutor(e.target.value)}
            placeholder="Tu nombre"
          />
        </div>

        <div className="campo">
          <label htmlFor="texto">Mensaje</label>
          <textarea
            id="texto"
            rows="2"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribe un deseo o propósito para 2027"
          />
        </div>

        {error && <p className="error-texto">{error}</p>}

        <div>
          <button type="submit" className="btn-muro">
            Añadir al muro
          </button>
        </div>
      </form>

      <ul className="lista-muro">
        {notas.map((nota) => (
          <li key={nota.id} className="nota-item">
            <div>
              <p className="nota-texto">{nota.texto}</p>
              <span className="nota-autor">— {nota.autor}</span>
            </div>
            <button
              type="button"
              className="btn-quitar"
              onClick={() => quitarNota(nota.id)}
            >
              borrar
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}