// frontend/src/components/Common/Card/Card.js
import React from 'react';
import './Card.css'; // Importez le fichier CSS spécifique

function Card({ children, className = '', ...props }) {
  return (
    <div className={`card ${className}`} {...props}>
      {children}
    </div>
  );
}

export default Card;