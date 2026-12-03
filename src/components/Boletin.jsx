import { useState } from "react";
import "../styles/boletin.css";

// La dirección del formulario (por ejemplo, un formulario de Formspree) se
// pasa al compilar con VITE_BOLETIN_URL. Sin ella la sección no se muestra,
// para no prometer un aviso que nadie va a recibir.
const ENDPOINT = import.meta.env.VITE_BOLETIN_URL;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Boletin() {
  const [correo, setCorreo] = useState("");
  const [estado, setEstado] = useState("reposo");
  const [mensaje, setMensaje] = useState("");

  if (!ENDPOINT) return null;

  const enviar = async (e) => {
    e.preventDefault();
    const limpio = correo.trim();

    if (!EMAIL.test(limpio)) {
      setEstado("error");
      setMensaje("El correo parece incompleto. Revisa que tenga @ y un dominio.");
      return;
    }

    setEstado("enviando");
    try {
      const resp = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ email: limpio }),
      });
      if (!resp.ok) throw new Error(String(resp.status));
      setEstado("hecho");
      setMensaje("Listo. Te escribiré cuando haya novedades.");
    } catch {
      setEstado("error");
      setMensaje("No se ha podido enviar. Inténtalo de nuevo en unos minutos.");
    }
  };

  return (
    <section className="boletin">
      <div className="boletin__interior contenedor">
        <h2 className="boletin__titulo">Novedades de Terra Oblita</h2>
        <div className="boletin__cuerpo">
          <p>
            Deja tu correo y te aviso cuando haya noticias del libro y de lo que
            venga después. Solo escribo cuando hay algo que contar.
          </p>
          {estado === "hecho" ? (
            <p className="boletin__mensaje" role="status">
              {mensaje}
            </p>
          ) : (
            <form className="boletin__form" onSubmit={enviar} noValidate>
              <label htmlFor="boletin-correo">Correo electrónico</label>
              <div className="boletin__campos">
                <input
                  id="boletin-correo"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={correo}
                  onChange={(e) => setCorreo(e.target.value)}
                  aria-invalid={estado === "error"}
                  aria-describedby="boletin-mensaje"
                />
                <button
                  className="btn btn--principal"
                  type="submit"
                  disabled={estado === "enviando"}
                >
                  {estado === "enviando" ? "Enviando" : "Avisarme"}
                </button>
              </div>
              <p
                id="boletin-mensaje"
                className="boletin__mensaje boletin__mensaje--error"
                role="status"
              >
                {estado === "error" ? mensaje : ""}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export default Boletin;
