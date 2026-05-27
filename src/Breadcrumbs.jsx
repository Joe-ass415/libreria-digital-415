import React from 'react';

export default function Breadcrumbs({ currentCategory, selectedBook, onGoHome, onGoToCategory }) {
  return (
    <nav className="breadcrumbs-nav">
      <span onClick={onGoHome} className="bread-link">Inicio</span>
      
      {currentCategory && (
        <>
          <span className="bread-separator"> {">"} </span>
          <span onClick={() => onGoToCategory(currentCategory)} className={selectedBook ? "bread-link" : "bread-active"}>
            {currentCategory.name}
          </span>
        </>
      )}
      
      {selectedBook && (
        <>
          <span className="bread-separator"> {">"} </span>
          <span className="bread-active">{selectedBook.title}</span>
        </>
      )}
    </nav>
  );
}