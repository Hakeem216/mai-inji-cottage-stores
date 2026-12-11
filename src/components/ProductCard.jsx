function ProductCard({ product, onViewDetails, onAddToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        <span className="product-badge">
          {product.badge}
        </span>
      </div>

      <div className="product-information">
        <span className="product-category">
          {product.category}
        </span>

        <h3>{product.name}</h3>

        <div className="product-rating">
          ⭐ {product.rating}
        </div>

        <div className="product-price">
          <strong>
            ₦{product.price.toLocaleString('en-NG')}
          </strong>

          {product.oldPrice && (
            <del>
              ₦{product.oldPrice.toLocaleString('en-NG')}
            </del>
          )}
        </div>

        <button
          className="product-button"
          onClick={() => onViewDetails(product)}
        >
          View Product →
        </button>

        <button
          className="add-to-cart-button"
          onClick={() => onAddToCart(product)}
        >
          <span>＋</span> Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;