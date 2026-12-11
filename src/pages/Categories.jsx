import CategoryCard from '../components/CategoryCard';
import products from '../data/products';

import '../styles/Categories.css';

function Categories({ onSelectCategory }) {
  const categoryImages = {
  Electronics:
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600',

  Clothing:
    'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600',

  'Home & Living':
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=600',

  Beauty:
    'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600',

  Accessories:
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600'
};

  const categories = [
    ...new Set(products.map((product) => product.category))
  ].map((name, index) => ({
    id: index + 1,
    name,
    image: categoryImages[name],
    count: products.filter(
      (product) => product.category === name
    ).length
  }));

  return (
    <section className="categories-page">
      <div className="categories-page-header">
        <span className="section-label">
          EXPLORE MAI-INJI
        </span>

        <h1>Shop by Category</h1>

        <p>
          Explore our collections and discover something
          special for every part of your lifestyle.
        </p>
      </div>

      <div className="container categories-page-grid">
        {categories.map((category) => (
          <div className="category-page-item" key={category.id}>
            <CategoryCard
              category={category}
              onClick={() => onSelectCategory(category.name)}
            />

            <p>
              {category.count}{' '}
              {category.count === 1 ? 'Product' : 'Products'}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Categories;