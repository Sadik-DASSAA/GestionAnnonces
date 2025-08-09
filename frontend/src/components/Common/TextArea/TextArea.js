// frontend/src/components/Common/TextArea/TextArea.js
import React from 'react';
import './TextArea.css'; // Importez le fichier CSS spécifique

function TextArea({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows = 5,    // Nombre de lignes par défaut pour le textarea
  required = false,
  error,
  className,
  ...props
}) {
  return (
    <div className="textarea-group">
      {label && <label htmlFor={name} className="textarea-label">{label}</label>}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className={`textarea-field ${error ? 'textarea-error-border' : ''} ${className}`}
        {...props}
      ></textarea>
      {error && <p className="textarea-error-message">{error}</p>}
    </div>
  );
}

export default TextArea;