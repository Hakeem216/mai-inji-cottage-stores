function Navbar({ cartCount, currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = React.useState(false);

  const handleNavigation = (page) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  const isActive = (page) =>
    currentPage === page ? 'nav-link active' : 'nav-link';

  return (
    <>
      <div className="announcement-bar">
        <p>
          Welcome to Mai-INji Cottage Stores!
          <span> Enjoy shopping with us.</span>
        </p>
      </div>

      <header className="navbar">
        <div className="container nav-container">

          <div
            className="brand"
            onClick={() => handleNavigation('home')}
          >
            <div className="brand-icon">M</div>

            <div className="brand-text">
              <h2>MAI-INJI</h2>
              <span>COTTAGE STORES</span>
            </div>
          </div>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>

          <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
            <button
              className={isActive('home')}
              onClick={() => handleNavigation('home')}
            >
              Home
            </button>

            <button
              className={isActive('products')}
              onClick={() => handleNavigation('products')}
            >
              Shop
            </button>

            <button
              className={isActive('categories')}
              onClick={() => handleNavigation('categories')}
            >
              Categories
            </button>

            <button
              className={isActive('cart')}
              onClick={() => handleNavigation('cart')}
            >
              My Cart
              <span className="cart-count">{cartCount}</span>
            </button>

            <button
              className={isActive('admin')}
              onClick={() => handleNavigation('admin')}
            >
              Admin Dashboard
            </button>
          </nav>

          <button
            className="nav-shop-button"
            onClick={() => handleNavigation('products')}
          >
            Shop Now <span>→</span>
          </button>

        </div>
      </header>
    </>
  );
}

import React from 'react';

export default Navbar;