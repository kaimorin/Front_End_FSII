const FORMAS = {
  correo: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></>,
  candado: <><rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></>,
}

function Icono({ nombre }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#777" strokeWidth="1.8" aria-hidden="true">
      {FORMAS[nombre]}
    </svg>
  )
}

export default Icono
