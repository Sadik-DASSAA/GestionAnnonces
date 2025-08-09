import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AIAssistant from './AIAssistant/AIAssistant';
import 'bootstrap/dist/css/bootstrap.min.css';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isAIOpen, setIsAIOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-gradient-primary shadow-lg sticky-top">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3 text-white" to="/">
          <i className="bi bi-megaphone-fill me-2"></i>
          MonAnnonce
        </Link>

        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link text-white fw-semibold px-3" to="/">
                <i className="bi bi-house-fill me-1"></i>
                Accueil
              </Link>
            </li>

            {isAuthenticated && (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-white fw-semibold px-3" to="/create-ad">
                    <i className="bi bi-plus-circle-fill me-1"></i>
                    Créer une Annonce
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white fw-semibold px-3" to="/profile">
                    <i className="bi bi-person-fill me-1"></i>
                    Profil
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link text-white fw-semibold px-3" to="/notifications">
                    <i className="bi bi-bell-fill me-1"></i>
                    Notifications
                  </Link>
                </li>
                <li className="nav-item">
                  <button 
                    className="nav-link text-white fw-semibold px-3 btn btn-link border-0"
                    onClick={() => setIsAIOpen(true)}
                    style={{ textDecoration: 'none' }}
                  >
                    <i className="bi bi-robot me-1"></i>
                    Assistant IA
                  </button>
                </li>
              </>
            )}
          </ul>

          <ul className="navbar-nav">
            {isAuthenticated ? (
              <>
                <li className="nav-item dropdown">
                  <a 
                    className="nav-link dropdown-toggle text-white fw-semibold" 
                    href="#" 
                    role="button" 
                    data-bs-toggle="dropdown"
                  >
                    <i className="bi bi-person-circle me-1"></i>
                    {/* ✅ CORRECTION: Affichage sécurisé du nom d'utilisateur */}
                    {user?.username || user?.email || 'Utilisateur'}
                  </a>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <Link className="dropdown-item" to="/profile">
                        <i className="bi bi-person me-2"></i>Mon Profil
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/notifications">
                        <i className="bi bi-bell me-2"></i>Mes Notifications
                      </Link>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button 
                        onClick={handleLogout} 
                        className="dropdown-item text-danger"
                      >
                        <i className="bi bi-box-arrow-right me-2"></i>Déconnexion
                      </button>
                    </li>
                  </ul>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item me-2">
                  <Link 
                    className="btn btn-outline-light btn-sm px-3" 
                    to="/login"
                  >
                    <i className="bi bi-box-arrow-in-right me-1"></i>
                    Connexion
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className="btn btn-warning btn-sm px-3 text-dark fw-bold" 
                    to="/register"
                  >
                    <i className="bi bi-person-plus me-1"></i>
                    Inscription
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
      
      {/* ✅ Composant Assistant IA */}
      <AIAssistant 
        isOpen={isAIOpen} 
        onClose={() => setIsAIOpen(false)} 
      />
    </nav>
  );
};

export default Navbar;