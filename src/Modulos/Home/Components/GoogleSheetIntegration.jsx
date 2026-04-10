import React, { useState, useEffect } from 'react';
import { fetchSheetData } from '../utils/googleSheetsService';
import {
  searchProducts,
  filterByCategory,
  sortProducts
} from "../Hooks/productFilters";
import { useCart } from '../../../context/useCart';

const GoogleSheetIntegration = () => {
  const { addToCart, getItemQuantity } = useCart();

  // ==============================
  // 📦 ESTADOS PRINCIPALES
  // ==============================
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ==============================
  // 🔎 FILTROS Y BÚSQUEDA
  // ==============================
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOption, setSortOption] = useState("name");

  // ==============================
  // 📄 PAGINACIÓN
  // ==============================
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;
  const [totalPages, setTotalPages] = useState(1);

  // ==============================
  // 🚀 CARGA INICIAL
  // ==============================
  useEffect(() => {
    loadProducts();
  }, []);

  // ==============================
  // 🔄 APLICAR FILTROS AUTOMÁTICAMENTE
  // ==============================
  useEffect(() => {
    filterAndSortProducts();
  }, [products, searchTerm, selectedCategory, sortOption]);

  // ==============================
  // 📥 OBTENER PRODUCTOS
  // ==============================
  const loadProducts = async () => {
    try {

      setLoading(true);
      setError(null);

      const data = await fetchSheetData();
      setProducts(data);

    } catch (err) {

      setError('Error al cargar productos');
      console.error('Error:', err);

    } finally {

      setLoading(false);

    }
  };

  // ==============================
  // 🔍 FILTRAR Y ORDENAR PRODUCTOS
  // ==============================
  const filterAndSortProducts = () => {

    let result = [...products];

    result = searchProducts(result, searchTerm);
    result = filterByCategory(result, selectedCategory);
    result = sortProducts(result, sortOption);

    setFilteredProducts(result);

    // actualizar paginación
    setCurrentPage(1);
    setTotalPages(Math.max(1, Math.ceil(result.length / productsPerPage)));

  };

  // ==============================
  // 📄 PRODUCTOS PAGINADOS
  // ==============================
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  // ==============================
  // ⏳ LOADING
  // ==============================
  if (loading) {
    return (
      <div className="products-section">
        <h2>🛒 Nuestros Productos</h2>
        <div className="loading">
          <p>Cargando productos orgánicos...</p>
        </div>
      </div>
    );
  }

  // ==============================
  // ❌ ERROR
  // ==============================
  if (error) {
    return (
      <div className="products-section">
        <h2>🛒 Nuestros Productos</h2>
        <div className="error">
          <p>{error}</p>
          <button onClick={loadProducts} className="retry-btn">
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  // ==============================
  // 🎨 RENDER PRINCIPAL
  // ==============================
  return (

    <div className="products-section">

      <h2>🛒 Nuestros Productos</h2>

      {/* ==============================
        🔎 BUSQUEDA Y FILTROS
================================ */}

<div className="filters">

  <input
    className="filter-input"
    type="text"
    placeholder="Buscar productos..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    className="filter-select"
    value={selectedCategory}
    onChange={(e) => setSelectedCategory(e.target.value)}
  >
    <option value="all">Todas las categorías</option>

    {[...new Set(products.map(p => p.category))].map((cat) => (
      <option key={cat} value={cat}>
        {cat}
      </option>
    ))}

  </select>

  <select
    className="filter-select"
    value={sortOption}
    onChange={(e) => setSortOption(e.target.value)}
  >
    <option value="name">Ordenar por nombre</option>
    <option value="price-asc">Menor precio</option>
    <option value="price-desc">Mayor precio</option>
    <option value="stock">Más stock</option>
  </select>

</div>

      {/* ==============================
          🧺 GRID DE PRODUCTOS
      ============================== */}
      <div className="products-grid">

        {currentProducts.map((product) => {

          const isOutOfStock = product.stock <= 0;
          const isLowStock = product.stock <= 5 && product.stock > 0;

          return (

            <div key={product.id} className={`product-card ${isOutOfStock ? 'out-of-stock' : ''}`}>

              <div className="product-image">

                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/300x200?text=Producto+Orgánico';
                  }}
                />

                {isOutOfStock && <div className="stock-overlay">Agotado</div>}
                {isLowStock && <div className="low-stock-badge">¡Últimas unidades!</div>}

              </div>

              <div className="product-info">

                <h3 className="product-name">{product.name}</h3>

                <p className="product-description">
                  {product.description}
                </p>

                <div className="product-details">

                  <span className="product-price">
                    ${product.price.toLocaleString()}
                  </span>

                  <span className={`product-stock ${isLowStock ? 'low' : ''}`}>
                    Stock: {product.stock}
                  </span>

                </div>

                <div className="product-actions">

                  <button
                    type="button"
                    disabled={isOutOfStock}
                    className={`add-to-cart-btn ${isOutOfStock ? 'disabled' : ''}`}
                    onClick={() => addToCart(product, 1)}
                  >
                    {isOutOfStock ? 'Agotado' : 'Agregar al Carrito'}
                  </button>
                  {getItemQuantity(product.id) > 0 && (
                    <p className="cart-quantity">
                      En el carrito: {getItemQuantity(product.id)}
                    </p>
                  )}

                </div>

              </div>

            </div>

          );

        })}

      </div>

      {/* ==============================
        📄 PAGINACIÓN
        ================================ */}

{totalPages > 1 && (
  <div className="pagination">

    <button
      onClick={() => setCurrentPage(currentPage - 1)}
      disabled={currentPage === 1}
      className="pagination-btn"
    >
      Anterior
    </button>

    <span className="pagination-info">
      Página {currentPage} de {totalPages}
    </span>

    <button
      onClick={() => setCurrentPage(currentPage + 1)}
      disabled={currentPage === totalPages}
      className="pagination-btn"
    >
      Siguiente
    </button>

  </div>
)}

      {/* ==============================
          🚫 SIN RESULTADOS
      ============================== */}
      {filteredProducts.length === 0 && (

        <div className="no-products">
          <p>No se encontraron productos.</p>
        </div>

      )}

    </div>

  );

};

export default GoogleSheetIntegration;

