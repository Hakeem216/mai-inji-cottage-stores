import '../styles/OrderConfirmation.css';

function OrderConfirmation({ order, onContinueShopping }) {
  if (!order) {
    return (
      <div className="confirmation-page">
        <h2>No order details available.</h2>
        <button onClick={onContinueShopping}>
          Return to Shopping
        </button>
      </div>
    );
  }

  return (
    <section className="confirmation-page">
      <div className="confirmation-card">
        <div className="success-icon">✓</div>

        <span className="confirmation-label">
          MAI-INJI COTTAGE STORES
        </span>

        <h1>Order Confirmed!</h1>

        <p className="confirmation-message">
          Thank you for shopping with us.
          Your order has been successfully placed.
        </p>

        <div className="order-number">
          <span>ORDER NUMBER</span>
          <h3>{order.orderNumber}</h3>
        </div>

        <div className="confirmation-details">
          <h2>Customer Information</h2>

          <p><strong>Name:</strong> {order.customer.fullName}</p>
          <p><strong>Email:</strong> {order.customer.email}</p>
          <p><strong>Phone:</strong> {order.customer.phone}</p>
          <p><strong>Address:</strong> {order.customer.address}</p>
          <p><strong>City:</strong> {order.customer.city}</p>
          <p><strong>State:</strong> {order.customer.state}</p>

          {order.customer.deliveryNotes && (
            <p>
              <strong>Delivery Notes:</strong>{' '}
              {order.customer.deliveryNotes}
            </p>
          )}
        </div>

        <div className="confirmed-products">
          <h2>Order Summary</h2>

          {order.items.map((item) => (
            <div className="confirmed-product" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <h4>{item.name}</h4>
                <p>Quantity: {item.quantity}</p>
                <strong>
                  ₦{(item.price * item.quantity).toLocaleString('en-NG')}
                </strong>
              </div>
            </div>
          ))}

          <div className="confirmed-total">
            <span>Total Amount</span>
            <strong>
              ₦{order.total.toLocaleString('en-NG')}
            </strong>
          </div>
        </div>

        <button
          className="continue-shopping-button"
          onClick={onContinueShopping}
        >
          Continue Shopping →
        </button>
      </div>
    </section>
  );
}

export default OrderConfirmation;