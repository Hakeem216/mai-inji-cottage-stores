import HeroTemp from '../components/HeroTemp.jsx';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';
import products from '../data/products';

function Home({
  onNavigate,
  onSelectProduct,
  onSelectCategory,
  onAddToCart
}) {
  const categories = [
  {
    id: 1,
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500'
  },
  {
    id: 2,
    name: 'Clothing',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=500'
  },
  {
    id: 3,
    name: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=500'
  },
  {
    id: 4,
    name: 'Beauty',
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=500'
  },
  {
    id: 5,
    name: 'Accessories',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500'
  }
];

  const featuredProducts = products.slice(0, 8);

  return (
    <>
      <HeroTemp onNavigate={onNavigate} />

      <section className="categories-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">
                EXPLORE OUR COLLECTION
              </span>

              <h2>Shop By Category</h2>

              <p>
                Discover something special in every collection.
              </p>
            </div>

            <button
              className="text-link"
              onClick={() => onNavigate('categories')}
            >
              View All Categories →
            </button>
          </div>

          <div className="categories-grid">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                onClick={() => onSelectCategory(category.name)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">
                HANDPICKED FOR YOU
              </span>

              <h2>Featured Products</h2>

              <p>
                Explore some of our favourite picks.
              </p>
            </div>

            <button
              className="text-link"
              onClick={() => onNavigate('products')}
            >
              Shop All Products →
            </button>
          </div>

          <div className="products-grid">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={onSelectProduct}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="promo-section">
        <div className="container promo-content">
          <div>
            <span>THE MAI-INJI EXPERIENCE</span>

            <h2>
              Good Finds.<br />
              Great Prices.<br />
              Exceptional Style.
            </h2>

            <p>
              Your favourite products are just a click away.
              Discover a shopping experience designed around you.
            </p>

            <button onClick={() => onNavigate('products')}>
              Start Shopping →
            </button>
          </div>

          <div className="promo-decoration">✦</div>
        </div>
      </section>
    </>
  );
}

export default Home;