import React from 'react';

export default function BookList({ currentCategory, books, onSelectBook, onBack }) {
  return (
    <div>
      <div className="session-header">
        <h2 className="section-title">Libros en {currentCategory.name}</h2>
        <button onClick={onBack} className="back-button">← Volver al inicio</button>
      </div>
      
      {books.length === 0 ? (
        <p className="empty-message">No hay libros registrados en esta categoría aún.</p>
      ) : (
        <div className="books-grid">
          {books.map(book => (
            <div 
              key={book.id} 
              className="book-card"
              onClick={() => onSelectBook(book)}
            >
              <img src={book.cover} alt={book.title} className="book-cover" />
              <div className="book-info">
                <h4 className="book-title">{book.title}</h4>
                <p className="book-author">{book.author}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}