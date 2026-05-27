import React from 'react';

export default function CategoryList({ categories, onSelectCategory }) {
  return (
    <div>
      <h2 className="section-title">Explora nuestras categorías</h2>
      <div className="categories-grid">
        {categories.map(category => (
          <div key={category.id} className="category-card" onClick={() => onSelectCategory(category)}>
            {/* <img src={category.icon} alt={`Icono de ${category.name}`} className="category-icon-img" /> */}
            <span className="category-icon">{category.icon}</span>
            <h3>{category.name}</h3>
            <p className="card-footer">Ver libros →</p>
          </div>
        ))}
      </div>
    </div>
  );
}