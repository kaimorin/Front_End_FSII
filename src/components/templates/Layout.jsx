import { Outlet } from 'react-router'
import Footer from '../organisms/Footer';
import Header from '../organisms/Header';

function Layout(){
    return (
        <div>
            <Header />
            <Outlet />
            <Footer />
        </div>
    )
}

export default Layout;