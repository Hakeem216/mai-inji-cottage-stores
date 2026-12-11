function ShoppingCart({
  cart,
  onContinueShopping,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-NG", {
      style: "currency",
      currency: "NGN",
      maximumFractionDigits: 0,
    }).format(price);

  if (cart.length === 0) {
    return (
      <section className="cart-page">
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>

          <h2>Your cart is empty</h2>

          <p>
            Looks like you haven't added anything to your
            shopping cart yet.
          </p>

          <button onClick={onContinueShopping}>
            Start Shopping
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-container">
        <div className="cart-header">
          <div>
            <span className="cart-label">YOUR SELECTION</span>
            <h1>Shopping Cart</h1>
            <p>
              You have {cart.reduce((total, item) => total + item.quantity, 0)}
              {" "}items in your cart.
            </p>
          </div>

          <button
            className="continue-shopping"
            onClick={onContinueShopping}
          >
            ← Continue Shopping
          </button>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>

                <div className="cart-item-details">
                  <span className="cart-item-category">
                    {item.category}
                  </span>

                  <h3>{item.name}</h3>

                  <p className="cart-item-price">
                    {formatPrice(item.price)}
                  </p>

                  <button
                    className="remove-item"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    Remove
                  </button>
                </div>

                <div className="cart-quantity">
                  <button
                    onClick={() =>
                      onUpdateQuantity(item.id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      onUpdateQuantity(item.id, item.quantity + 1)
                    }
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <div className="cart-item-total">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-divider"></div>

            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>

            <button
              className="checkout-button"
              onClick={onCheckout}
            >
              Proceed to Checkout →
            </button>

            <p className="cart-note">
              Delivery charges will be confirmed during checkout.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default ShoppingCart;