import { useState, useEffect } from 'react';
import './styles/Footer.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import Categories from './pages/Categories';
import ShoppingCart from './pages/ShoppingCartTemp.jsx';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import AdminOrders from './pages/AdminOrders';
import ProductDetails from './pages/ProductDetails';

import './styles/ShoppingCart.css';
import './styles/Navbar.css';
import './styles/Home.css';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [completedOrder, setCompletedOrder] = useState(null);

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('maiInjiCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem('maiInjiOrders');
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  useEffect(() => {
    localStorage.setItem('maiInjiCart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('maiInjiOrders', JSON.stringify(orders));
  }, [orders]);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleNavigate = (page) => {
    if (page === 'products') {
      setSelectedCategory('All');
    }

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category);
    setCurrentPage('products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });

    alert(`${product.name} added to your cart!`);
  };

  const handleSelectProduct = (product) => {
    setSelectedProduct(product);
    setCurrentPage('productDetails');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (id, quantity) => {
    if (quantity < 1) return;

    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  const handlePlaceOrder = (customerDetails) => {
    const newOrder = {
      orderNumber: `MICS-${Date.now().toString().slice(-8)}`,
      customer: customerDetails,
      items: [...cart],
      total: cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      ),
      status: 'Pending',
      orderDate: new Date().toISOString()
    };

    setOrders((previousOrders) => [
      ...previousOrders,
      newOrder
    ]);

    setCompletedOrder(newOrder);
    setCart([]);
    setCurrentPage('confirmation');
  };

  const handleUpdateOrderStatus = (orderNumber, newStatus) => {
    setOrders((previousOrders) =>
      previousOrders.map((order) =>
        order.orderNumber === orderNumber
          ? { ...order, status: newStatus }
          : order
      )
    );
  };

  return (
    <>
      <Navbar
        cartCount={cartCount}
        currentPage={currentPage}
        onNavigate={handleNavigate}
      />

      <main>
        {currentPage === 'home' && (
          <Home
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onSelectCategory={handleSelectCategory}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'products' && (
          <Products
            onSelectProduct={handleSelectProduct}
            onAddToCart={handleAddToCart}
            initialCategory={selectedCategory}
          />
        )}

        {currentPage === 'categories' && (
          <Categories
            onSelectCategory={handleSelectCategory}
          />
        )}

        {currentPage === 'productDetails' && (
          <ProductDetails
            product={selectedProduct}
            onBack={() => setCurrentPage('products')}
            onAddToCart={handleAddToCart}
          />
        )}

        {currentPage === 'cart' && (
          <ShoppingCart
            cart={cart}
            onContinueShopping={() => handleNavigate('products')}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={() => handleNavigate('checkout')}
          />
        )}

        {currentPage === 'checkout' && (
          <Checkout
            cart={cart}
            onBackToCart={() => handleNavigate('cart')}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        {currentPage === 'confirmation' && (
          <OrderConfirmation
            order={completedOrder}
            onContinueShopping={() => handleNavigate('home')}
          />
        )}

        {currentPage === 'admin' && (
          <AdminOrders
            orders={orders}
            onUpdateStatus={handleUpdateOrderStatus}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </>
  );
}

export default App;