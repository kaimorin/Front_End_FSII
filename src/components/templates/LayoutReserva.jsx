import { Outlet } from 'react-router'
import Header from '../organisms/Header'
import Footer from '../organisms/Footer'

function LayoutReserva() {
  return (
    <div>
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}

export default LayoutReserva