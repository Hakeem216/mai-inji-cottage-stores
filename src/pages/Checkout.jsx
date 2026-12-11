
import { useState } from 'react';
import '../styles/Checkout.css';

function Checkout({ cart, onBackToCart, onPlaceOrder }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    deliveryNotes: '',
    paymentMethod: 'Pay on Delivery'
  });

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert('Your cart is empty.');
      return;
    }

    onPlaceOrder(formData);
  };

  return (
    <section className="checkout-page">

      <div className="checkout-header">
        <span>MAI-INJI COTTAGE STORES</span>
        <h1>Checkout</h1>
        <p>Complete your details to place your order.</p>
      </div>

      <div className="checkout-container">

        <form className="checkout-form" onSubmit={handleSubmit}>

          <h2>Customer Information</h2>

          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
          />

          <h2>Delivery Information</h2>

          <label>Delivery Address</label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your complete delivery address"
            required
          />

          <label>City</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            placeholder="Enter your city"
            required
          />

          <label>State</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            placeholder="Enter your state"
            required
          />

          <label>Additional Delivery Notes (Optional)</label>
          <textarea
            name="deliveryNotes"
            value={formData.deliveryNotes}
            onChange={handleChange}
            placeholder="Any additional delivery instructions?"
          />

          <h2>Payment Method</h2>

          <div className="payment-options">

            <label className="payment-option">
              <input
                type="radio"
                name="paymentMethod"
                value="Pay on Delivery"
                checked={formData.paymentMethod === 'Pay on Delivery'}
                onChange={handleChange}
              />

              <div>
                <strong>Pay on Delivery</strong>
                <p>Pay when your order arrives.</p>
              </div>
            </label>

            <label className="payment-option">
              <input
                type="radio"
                name="paymentMethod"
                value="Bank Transfer"
                checked={formData.paymentMethod === 'Bank Transfer'}
                onChange={handleChange}
              />

              <div>
                <strong>Bank Transfer</strong>
                <p>Pay through a bank transfer.</p>
              </div>
            </label>

          </div>

          <button type="submit" className="place-order-button">
            Place Order
          </button>

        </form>

        <div className="checkout-summary">

          <h2>Your Order</h2>

          {cart.map((item) => (
            <div className="checkout-item" key={item.id}>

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

          <div className="checkout-total">
            <span>Total</span>

            <strong>
              ₦{total.toLocaleString('en-NG')}
            </strong>
          </div>

          <button
            type="button"
            className="back-to-cart-button"
            onClick={onBackToCart}
          >
            ← Back to Cart
          </button>

        </div>

      </div>

    </section>
  );
}

export default Checkout;
