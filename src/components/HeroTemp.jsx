import heroImage from '../assets/hero.png';

function Hero({ onNavigate }) {
  return (
    <section className="hero-section">
      <div className="container hero-content">

        <div className="hero-text">

          <span className="hero-label">
            ✦ YOUR ONE-STOP SHOPPING DESTINATION
          </span>

          <h1>
            Everything You Love.
            <br />
            <span>All In One Place.</span>
          </h1>

          <p>
            Discover quality products across fashion, electronics,
            beauty and lifestyle. Experience convenient shopping
            with Mai-INji Cottage Stores.
          </p>

          <div className="hero-buttons">

            <button
              className="primary-button"
              onClick={() => onNavigate('products')}
            >
              Explore Collection →
            </button>

            <button
              className="secondary-button"
              onClick={() => onNavigate('products')}
            >
              Discover More
            </button>

          </div>

          <div className="hero-trust">

            <div>
              <strong>500+</strong>
              <span>Products</span>
            </div>

            <div>
              <strong>5+</strong>
              <span>Categories</span>
            </div>

            <div>
              <strong>100%</strong>
              <span>Shopping Convenience</span>
            </div>

          </div>

        </div>

        <div className="hero-image">
          <img
  src={heroImage}
  alt="Mai-INji Cottage Stores shopping collection"
/>

          <div className="hero-floating-card">
            <span>✦</span>
            <div>
              <strong>Shop Your Style</strong>
              <p>Quality meets convenience.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;