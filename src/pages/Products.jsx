import { useState, useEffect } from 'react';

import ProductCard from '../components/ProductCard';
import products from '../data/products';

import '../styles/Products.css';

function Products({
  onSelectProduct,
  onAddToCart,
  initialCategory = 'All'
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortOrder, setSortOrder] = useState('default');

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const categories = [
    'All',
    ...new Set(products.map((product) => product.category))
  ];

  let filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'All' ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (sortOrder === 'low-to-high') {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  } else if (sortOrder === 'high-to-low') {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  return (
    <section className="products-page">
      <div className="products-header">
        <span className="section-label">
          THE MAI-INJI COLLECTION
        </span>

        <h1>Explore Our Products</h1>

        <p>
          Discover quality products across different categories.
          Find something special at Mai-INji Cottage Stores.
        </p>
      </div>

      <div className="products-controls">
        <input
          type="text"
          placeholder="Search for products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="default">Sort By</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
        </select>
      </div>

      <div className="products-result">
        <p>
          Showing <strong>{filteredProducts.length}</strong> products
        </p>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onSelectProduct}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="no-products">
          <h2>No products found</h2>

          <p>
            We couldn't find products matching your search.
            Try another search or category.
          </p>

          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('All');
              setSortOrder('default');
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </section>
  );
}

export default Products;