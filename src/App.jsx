import React, { useState } from 'react';
import './App.css';
import Breadcrumbs from './Breadcrumbs';
import CategoryList from './CategoryList';
import BookList from './BookList';
import BookDetail from './BookDetail';

const CATEGORIES = [
  /* { id: 'ficcion', name: 'Ficción', icon: 'https://i.pinimg.com/236x/35/cb/a6/35cba61e0a96cdfd67fcd640c68a4473.jpg' }, */
  { id: 'ficcion', name: 'Ficción', icon: '📚' },
  { id: 'ciencia', name: 'Ciencia y Tecnología', icon: '💻' },
  { id: 'historia', name: 'Historia', icon: '🏛️' },
  { id: 'biografias', name: 'Biografías', icon: '👤' }
];

const BOOKS = [
  { id: 1, title: 'El rastro del código', author: 'Elena Torres', category: 'ciencia', cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400' },
  { id: 2, title: 'Cien años de código', author: 'G.M.F.', category: 'ficcion', cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400' },
  { id: 3, title: 'Breve historia del ayer', author: 'Carlos Vega', category: 'historia', cover: 'https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?w=400' },
  { id: 4, title: 'Vidas Binarias', author: 'Alan Turing', category: 'biografias', cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400' },
  { id: 5, title: 'React para Maestros', author: 'Dan Abramov', category: 'ciencia', cover: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400' },
];

export default function App() {
  const [currentCategory, setCurrentCategory] = useState(null);
  const [selectedBook, setSelectedBook] = useState(null);

  const filteredBooks = currentCategory 
    ? BOOKS.filter(book => book.category === currentCategory.id)
    : [];

  const handleGoHome = () => {
    setCurrentCategory(null);
    setSelectedBook(null);
  };

  const handleGoToCategory = (category) => {
    setCurrentCategory(category);
    setSelectedBook(null);
  };

  return (
    <div className="library-container">
      <header className="library-header">
        <h1 onClick={handleGoHome} className="library-logo"> <img src="public\libro_m.webp" alt="icono libro" className="libro-pe" /> Libreria Digital </h1>
      </header>

      <Breadcrumbs 
        currentCategory={currentCategory}
        selectedBook={selectedBook}
        onGoHome={handleGoHome}
        onGoToCategory={handleGoToCategory}
      />

      <main className="library-main">
        {!currentCategory && !selectedBook && (
          <>
            <div className="hero-banner-overlay">
              <img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200" alt="Biblioteca Digital Fondo" className="hero-bg-img"/>
              <div className="hero-dark-shadow"></div>
              <div className="hero-text-card">
                <h2>Descubre tu próxima lectura</h2>
                <p>
                  Bienvenido a nuestro espacio digital. Explora cientos de títulos académicos, novelas de ficción y recursos técnicos actualizados para potenciar tus habilidades.
                </p>
              </div>
            </div>

            <CategoryList 
              categories={CATEGORIES} 
              onSelectCategory={handleGoToCategory} 
            />
          </>
        )}

        {currentCategory && !selectedBook && (
          <BookList 
            currentCategory={currentCategory}
            books={filteredBooks}
            onSelectBook={setSelectedBook}
            onBack={handleGoHome}
          />
        )}

        {selectedBook && (
          <BookDetail 
            book={selectedBook}
            categoryName={currentCategory?.name}
            onBack={() => handleGoToCategory(currentCategory)}
          />
        )}
      </main>

        <footer className="library-footer">
          <div className="footer-content">
            <div className="footer-section about">
              <div className="footer-logo">
                <img src="/libro_m.webp" alt="icono libro" className="libro-pe" />
                <span>Librería Digital</span>
              </div>
              <p className="footer-description">
                Tu portal al conocimiento. Explora, descubre y gestiona tus lecturas favoritas en un espacio agradable y diseñado para amantes de los libros.
              </p>
            </div>
            <div className="footer-section contact">
              <h3>Contacto</h3>
              <p>soporte@libreriadigital.com</p>
              <p>San Luis Río Colorado, Sonora</p>
              <div className="footer-socials">
                <span className="social-icon">Facebook</span>
                <span className="social-icon">Instagram</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p> © 2026 Librería Digital. Todos los derechos reservados.</p>
          </div>
        </footer>
      </div> 
  );
}