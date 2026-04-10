import React from 'react';
import { useCart } from '../context/useCart';

const Header = () => {
    const { toggleCart, getTotalItems } = useCart();
    const count = getTotalItems();

    return (
        <header className="app-header">
            <div className="header-content">
                <h1 className="header-title">JORDAN</h1>
                <button
                    type="button"
                    className="header-cart-btn"
                    onClick={toggleCart}
                    aria-label={`Abrir carrito${count ? `, ${count} artículos` : ''}`}
                >
                    <span className="header-cart-icon" aria-hidden>🛒</span>
                    {count > 0 && <span className="header-cart-badge">{count > 99 ? '99+' : count}</span>}
                </button>
            </div>
        </header>
    );
};

export default Header;
