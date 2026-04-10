import Header from './Header';
import Footer from './Footer';
import Cart from '../Modulos/Cart/components/Cart';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div>
            <Header />
            <main>
                <Outlet />
            </main>
            <Footer />
            <Cart />
        </div>
    );
};

export default Layout;
