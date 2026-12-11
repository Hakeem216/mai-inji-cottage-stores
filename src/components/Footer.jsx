function Footer({ onNavigate }) {
  return (
    <footer className="site-footer">
      <div className="container footer-content">

        <div className="footer-brand">
          <h2>MAI-INJI</h2>
          <span>COTTAGE STORES</span>

          <p>
            Good Finds. Great Prices. Exceptional Style.
            Your shopping experience matters to us.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <button onClick={() => onNavigate('home')}>
            Home
          </button>

          <button onClick={() => onNavigate('products')}>
            Shop
          </button>

          <button onClick={() => onNavigate('categories')}>
            Categories
          </button>

          <button onClick={() => onNavigate('cart')}>
            My Cart
          </button>
        </div>

        <div className="footer-contact">
          <h3>Our Promise</h3>
          <p>Quality Products</p>
          <p>Great Prices</p>
          <p>Customer Satisfaction</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Mai-INji Cottage Stores.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;