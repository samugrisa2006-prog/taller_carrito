import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="app-footer">
            <div className="footer-content">
                <div className="footer-section">
                    <h3>JORDAN</h3>
                    <p>Productos de la mejor calidad, viste con estilo </p>
                    <div className="social-links">
                        <span>Síguenos en:</span>
                        <div className="social-icons">
                            <span>📘</span>
                            <span>📷</span>
                            <span>🐦</span>
                        </div>
                    </div>
                </div>

                <div className="footer-section">
                    <h4>✨ Nuestras Características</h4>
                    <ul>
                        <li>🔥100% Original</li>
                        <li>🚚 Contraentrega</li>
                        <li>💳 Pago Seguro</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h4>📞 Contacto Rápido</h4>
                    <div className="contact-quick">
                        <p>📱 WhatsApp: {import.meta.env.VITE_WHATSAPP_NUMERO}</p>
                        <p>📧 Email: {import.meta.env.VITE_EMAIL}</p>
                        <p>📍 {import.meta.env.VITE_ADDRESS}</p>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="footer-bottom-content">
                    <p>© {currentYear} JORDAN. Todos los derechos reservados.</p>
                    <div className="footer-badges">
                        <span>✅ Calidad Garantizada</span>
                        <span>🚀 Envío Rápido</span>
                        <span>💬 Soporte 24/7</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
