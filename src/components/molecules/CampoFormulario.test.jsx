import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import CampoFormulario from './CampoFormulario.jsx'

describe('CampoFormulario', () => {
  it('asocia la etiqueta con el input', () => {
    render(<CampoFormulario id="correo" etiqueta="Correo" />)
    expect(screen.getByLabelText('Correo')).toBeInTheDocument()
  })

  it('muestra el error y marca el campo como inválido', () => {
    render(<CampoFormulario id="correo" etiqueta="Correo" error="Falta el correo" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Falta el correo')
    expect(screen.getByLabelText('Correo')).toHaveAttribute('aria-invalid', 'true')
  })
})
