import React from 'react';

export default function BookDetail({ book, categoryName, onBack }) {
  return (
    <div className="detail-container">
      <img src={book.cover} alt={book.title} className="detail-cover" />
      <div className="detail-info">
        <h2>{book.title}</h2>
        <p className="detail-author">Por: <strong>{book.author}</strong></p>
        <div className="category-badge">{categoryName}</div>
        <button className="ir-a-pdf">Ver PDF</button>
        <p className="book-description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <button onClick={onBack} className="back-button">
          ← Volver a {categoryName}
        </button>
      </div>
    </div>
  );
}