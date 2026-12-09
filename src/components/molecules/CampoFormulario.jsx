import Icono from '../atoms/Icono.jsx'
import '../atoms/atoms.css'

function CampoFormulario({ id, etiqueta, icono, error, ...props }) {
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      <div className="input-con-icono">
        <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} {...props} />
        {icono && <span className="icono-campo"><Icono nombre={icono} /></span>}
      </div>
      {error && <span id={`${id}-error`} className="error-texto" role="alert">{error}</span>}
    </div>
  )
}

export default CampoFormulario
