import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-light text-center text-muted py-4 mt-5 border-top shadow-sm">
      <div className="container">
        <p className="mb-1">
          &copy; {new Date().getFullYear()} <strong>MonAnnonce</strong>. Tous droits réservés.
        </p>
        <small>
          <a 
            href="https://github.com/Sadik-DASSAA" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted mx-2 text-decoration-none"
          >
            GitHub 1
          </a>
          <a 
            href="https://github.com/yassir-drissi" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted mx-2 text-decoration-none"
          >
            GitHub 2
          </a>

        </small>
                <div className="social-links mt-3">

          <a 
            href="https://github.com/yassir-drissi" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-muted mx-3 text-decoration-none"
            aria-label="GitHub"
          >
            <i className="fab fa-github fa-lg"></i>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;