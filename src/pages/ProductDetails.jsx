import '../styles/ProductDetails.css';

function ProductDetails({ product, onBack, onAddToCart }) {
  if (!product) {
    return (
      <section className="product-details-page">
        <h2>Product not found</h2>
        <button onClick={onBack}>Back to Products</button>
      </section>
    );
  }

  return (
    <section className="product-details-page">
      <button className="back-button" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="product-details-container">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-information">
          <span className="details-category">{product.category}</span>

          <h1>{product.name}</h1>

          <div className="details-rating">
            ⭐ {product.rating}
          </div>

          <div className="details-price">
            <strong>
              ₦{product.price.toLocaleString('en-NG')}
            </strong>

            {product.oldPrice && (
              <del>
                ₦{product.oldPrice.toLocaleString('en-NG')}
              </del>
            )}
          </div>

          <p className="details-description">
            Discover quality and value with this product from
            Mai-INji Cottage Stores.
          </p>

          <div className="details-features">
            <p>✓ Quality product</p>
            <p>✓ Excellent value</p>
            <p>✓ Customer satisfaction</p>
          </div>

          <button
            className="details-add-button"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;