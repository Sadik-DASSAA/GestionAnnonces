import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import annonceService from '../../services/annonceService';

const HomePage = () => {
  const [annonces, setAnnonces] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCatId, setSelectedCatId] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [annonceData, catData] = await Promise.all([
          annonceService.getAnnonces(),
          annonceService.getCategories()
        ]);
        
        setAnnonces(Array.isArray(annonceData) ? annonceData : []);
        setCategories(Array.isArray(catData) ? catData : []);
        setError(null);
        
      } catch (err) {
        console.error('Erreur de chargement :', err);
        setError('Problème de connexion au serveur');
        
        // Données de test en cas d'erreur
        setAnnonces([]);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
  }, []);

  // Filtrage et tri
  const filteredAnnonces = annonces
    .filter(a => {
      const matchesCategory = !selectedCatId || (a.categorie?.id === parseInt(selectedCatId));
      const matchesSearch = !searchTerm || 
        (a.titre && a.titre.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (a.description && a.description.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOrder === 'asc') return (a.prix || 0) - (b.prix || 0);
      if (sortOrder === 'desc') return (b.prix || 0) - (a.prix || 0);
      return 0;
    });

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" style={{width: '3rem', height: '3rem'}}>
            <span className="visually-hidden">Chargement...</span>
          </div>
          <h5 className="text-muted">Chargement des annonces...</h5>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5" id="annonces">
      {/* Affichage d'erreur si problème */}
      {error && (
        <div className="alert alert-warning d-flex align-items-center mb-4">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          <div>
            <strong>Problème de connexion :</strong> {error}
          </div>
        </div>
      )}

      {/* Section titre */}
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold text-dark mb-3">
          <i className="bi bi-grid-3x3-gap-fill text-primary me-3"></i>
          Découvrez nos Annonces
        </h2>
        <p className="lead text-muted">
          {annonces.length} annonce(s) disponible(s)
        </p>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="row g-4 mb-5">
        <div className="col-lg-4">
          <div className="position-relative">
            <i className="bi bi-search position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
            <input
              type="text"
              placeholder="Rechercher une annonce..."
              className="form-control ps-5"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-lg-4">
          <div className="position-relative">
            <i className="bi bi-funnel position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
            <select
              className="form-select ps-5"
              value={selectedCatId}
              onChange={(e) => setSelectedCatId(e.target.value)}
            >
              <option value="">Toutes les catégories</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>
                  {cat.nom || 'Catégorie'}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="position-relative">
            <i className="bi bi-sort-down position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"></i>
            <select
              className="form-select ps-5"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="">Trier par prix</option>
              <option value="asc">Prix croissant</option>
              <option value="desc">Prix décroissant</option>
            </select>
          </div>
        </div>
      </div>

      {/* Statistiques de recherche */}
      {(searchTerm || selectedCatId) && (
        <div className="alert alert-info d-flex align-items-center mb-4">
          <i className="bi bi-info-circle-fill me-2"></i>
          <span>
            {filteredAnnonces.length} annonce(s) trouvée(s) 
            {searchTerm && ` pour "${searchTerm}"`}
            {selectedCatId && ` dans la catégorie sélectionnée`}
          </span>
        </div>
      )}

      {/* Résultats */}
      <div className="row g-4">
        {filteredAnnonces.length === 0 ? (
          <div className="col-12">
            <div className="text-center py-5">
              <i className="bi bi-search display-1 text-muted mb-3"></i>
              <h4 className="text-muted mb-3">Aucune annonce trouvée</h4>
              <p className="text-muted mb-4">
                {error ? 'Problème de connexion au serveur' : 'Aucune annonce correspondant à vos critères'}
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/create-ad')}
              >
                <i className="bi bi-plus-circle me-2"></i>
                Créer une annonce
              </button>
            </div>
          </div>
        ) : (
          filteredAnnonces.map((annonce) => (
            <div className="col-lg-4 col-md-6 mb-4" key={annonce.id}>
              <div className="card h-100 shadow-sm border-0">
                {/* Image */}
                <div className="position-relative">
                  {annonce.images && annonce.images.length > 0 ? (
                    <img
                      src={annonce.images[0].image_url}
                      className="card-img-top"
                      alt={annonce.titre || 'Annonce'}
                      style={{ height: '220px', objectFit: 'cover' }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  
                  {/* Placeholder si pas d'image */}
                  <div 
                    className="card-img-top d-flex align-items-center justify-content-center bg-light"
                    style={{ 
                      height: '220px',
                      display: (annonce.images && annonce.images.length > 0) ? 'none' : 'flex'
                    }}
                  >
                    <i className="bi bi-image display-4 text-muted"></i>
                  </div>
                  
                  {/* Badge catégorie */}
                  {annonce.categorie && annonce.categorie.nom && (
                    <span className="position-absolute top-0 start-0 badge bg-primary m-2">
                      {String(annonce.categorie.nom)}
                    </span>
                  )}
                  
                  {/* Badge prix */}
                  <span className="position-absolute top-0 end-0 badge bg-warning text-dark m-2 fw-bold">
                    {(annonce.prix || 0).toLocaleString()} MAD
                  </span>
                </div>

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold mb-3">
                    {String(annonce.titre || 'Titre non disponible')}
                  </h5>
                  
                  <p className="card-text text-muted mb-3 flex-grow-1">
                    {String(annonce.description || 'Description non disponible')}
                  </p>

                  <div className="d-flex align-items-center mb-3 text-muted small">
                    <i className="bi bi-person-circle me-2"></i>
                    <span>Par {String(annonce.vendeur || 'Vendeur')}</span>
                  </div>

                  <button
                    className="btn btn-outline-primary fw-semibold"
                    onClick={() => navigate(`/annonce/${annonce.id}`)}
                  >
                    <i className="bi bi-eye me-2"></i>
                    Voir les détails
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Call-to-Action */}
      {filteredAnnonces.length > 0 && !error && (
        <div className="text-center mt-5 py-5">
          <div className="bg-light rounded p-5">
            <h3 className="fw-bold mb-3">Vous ne trouvez pas ce que vous cherchez ?</h3>
            <p className="text-muted mb-4">
              Publiez votre propre annonce et touchez des milliers d'acheteurs potentiels
            </p>
            <button 
              className="btn btn-primary btn-lg px-5"
              onClick={() => navigate('/create-ad')}
            >
              <i className="bi bi-plus-circle me-2"></i>
              Créer une annonce
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;