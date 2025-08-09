// frontend/src/components/Common/Input/Input.js
import React from 'react';
import './Input.css'; // Importez le fichier CSS spécifique

function Input({
  label,      // Libellé du champ de saisie
  type = 'text', // Type d'input (text, email, password, number, etc.)
  name,       // Nom de l'input (pour la gestion de l'état du formulaire)
  value,      // Valeur actuelle de l'input
  onChange,   // Fonction de rappel lors du changement de valeur
  placeholder, // Texte d'espace réservé
  required = false, // Indique si le champ est obligatoire
  error,      // Message d'erreur à afficher sous l'input
  className,  // Classes CSS supplémentaires
  ...props    // Autres props HTML standard à passer à l'input (ex: disabled, maxLength)
}) {
  return (
    <div className="input-group">
      {label && <label htmlFor={name} className="input-label">{label}</label>}
      <input
        id={name}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={`input-field ${error ? 'input-error-border' : ''} ${className}`}
        {...props} // Passe toutes les autres props à l'élément input natif
      />
      {error && <p className="input-error-message">{error}</p>}
    </div>
  );
}

export default Input;