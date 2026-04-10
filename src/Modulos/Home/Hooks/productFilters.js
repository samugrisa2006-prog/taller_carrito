// 🔎 Buscar productos
export const searchProducts = (products, searchTerm) => {
  if (!searchTerm) return products;

  const term = searchTerm.toLowerCase();

  return products.filter(product =>
    product.name.toLowerCase().includes(term) ||
    product.description.toLowerCase().includes(term) ||
    (product.category && product.category.toLowerCase().includes(term))
  );
};

// 🛒 Filtrar por categoría
export const filterByCategory = (products, selectedCategory) => {
  if (selectedCategory === "all") return products;

  return products.filter(product => product.category === selectedCategory);
};

// ↕️ Ordenar productos
export const sortProducts = (products, sortOption) => {
  const sorted = [...products];

  switch (sortOption) {
    case "name":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;

    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;

    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;

    case "stock":
      sorted.sort((a, b) => b.stock - a.stock);
      break;

    default:
      break;
  }

  return sorted;
};

//paginar 10 productos por pagina
export const paginateProducts = (products, currentPage, productsPerPage) => {
    const startIndex = (currentPage - 1) * productsPerPage;     
    const endIndex = startIndex + productsPerPage;
    return products.slice(startIndex, endIndex);
}

