// frontend/src/components/Layout/Header.js

import React from 'react';

const Header = () => {
  return (
    <header className="hero-section position-relative overflow-hidden">
      {/* Background avec gradient animé */}
      <div className="hero-bg"></div>
      
      {/* Contenu principal */}
      <div className="container position-relative z-2">
        <div className="row align-items-center min-vh-50">
          <div className="col-lg-6 text-white">
            <h1 className="display-4 fw-bold mb-4 text-shadow">
              Bienvenue sur <span className="text-warning">MonAnnonce</span>
            </h1>
            <p className="lead mb-4 text-light">
              Découvrez des milliers d'annonces ou publiez la vôtre en quelques clics. 
              La plateforme de référence pour vos achats et ventes au Maroc.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <a href="#annonces" className="btn btn-warning btn-lg px-4 fw-bold text-dark">
                <i className="bi bi-search me-2"></i>
                Parcourir les Annonces
              </a>
              <a href="/create-ad" className=" btn btn-light btn-lg px-4 fw-bold text-dark">
                <i className="bi bi-plus-circle me-2"></i>
                Publier une Annonce
              </a>
            </div>
          </div>
          
          <div className="col-lg-6 text-center">
            <div className="hero-illustration">
              <i className="bi bi-megaphone display-1 text-warning opacity-75"></i>
              <div className="floating-elements">
                <div className="floating-card">
                  <i className="bi bi-house-fill text-primary"></i>
                </div>
                <div className="floating-card">
                  <i className="bi bi-car-front-fill text-success"></i>
                </div>
                <div className="floating-card">
                  <i className="bi bi-phone-fill text-info"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Vagues décoratives */}
      <div className="waves">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25" fill="currentColor"></path>
          <path d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5" fill="currentColor"></path>
          <path d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z" fill="currentColor"></path>
        </svg>
      </div>
    </header>
  );
};

export default Header;