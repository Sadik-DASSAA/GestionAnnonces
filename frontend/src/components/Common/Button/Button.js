// frontend/src/components/Common/Button/Button.js
import React from 'react';
import './Button.css'; // Importez le fichier CSS spécifique au bouton

function Button({ children, onClick, variant = 'primary', type = 'button', className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`button ${variant} ${className}`} // Appliquez les classes CSS
    >
      {children}
    </button>
  );
}
export default Button;