import './atoms.css'

function Boton({ type = 'button', className = '', children, ...props }) {
  return (
    <button type={type} className={`atom-boton ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Boton
