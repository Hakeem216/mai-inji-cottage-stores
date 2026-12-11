function CategoryCard({ category, onClick }) {
  return (
    <button
      type="button"
      className="category-card"
      onClick={onClick}
    >
      <div className="category-image">
        <img
          src={category.image}
          alt={category.name}
          loading="lazy"
        />
      </div>

      <div className="category-card-content">
        <h3>{category.name}</h3>
        <span>Explore Collection →</span>
      </div>
    </button>
  );
}

export default CategoryCard;