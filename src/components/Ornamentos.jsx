import "../styles/ornamentos.css";

// Raya con un rombo en el centro, para separar bloques.
export function Divisor({ className = "" }) {
  return (
    <div className={`divisor ${className}`} aria-hidden="true">
      <span className="divisor__linea" />
      <span className="divisor__rombo" />
      <span className="divisor__linea divisor__linea--der" />
    </div>
  );
}

function Esquina({ clase }) {
  return (
    <svg
      className={`marco__esquina ${clase}`}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2 36V8Q2 2 8 2H36M8 36V14Q8 8 14 8H36"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M2 2 L8 8" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="13.5" cy="13.5" r="2" fill="currentColor" />
    </svg>
  );
}

// Marco con esquinas de filigrana. Envuelve cualquier contenido.
export function Marco({ children, className = "" }) {
  return (
    <div className={`marco ${className}`}>
      <Esquina clase="marco__esquina--ai" />
      <Esquina clase="marco__esquina--ad" />
      <Esquina clase="marco__esquina--bi" />
      <Esquina clase="marco__esquina--bd" />
      {children}
    </div>
  );
}
