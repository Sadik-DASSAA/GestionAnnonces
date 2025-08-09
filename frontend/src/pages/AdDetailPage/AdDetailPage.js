import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import annonceService from '../../services/annonceService';

const AdDetailPage = () => {
  const { id } = useParams(); // Récupère l'ID depuis l'URL
  const [annonce, setAnnonce] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnonce = async () => {
      try {
        const data = await annonceService.getAnnonceById(id);
        setAnnonce(data);
      } catch (error) {
        console.error("Erreur lors de la récupération de l'annonce :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnonce();
  }, [id]);

  if (loading) {
    return <div className="text-center mt-5">Chargement...</div>;
  }

  if (!annonce) {
    return <div className="alert alert-danger text-center mt-5">Annonce introuvable.</div>;
  }

  return (
    <div className="container mt-5 pt-4">
      <div className="card shadow-sm p-4">
        <h2 className="card-title mb-3">{annonce.titre}</h2>

        <p><strong>Description :</strong> {annonce.description}</p>
        <p><strong>Prix :</strong> {annonce.prix} MAD</p>
        <p><strong>Catégorie :</strong> {annonce.categorie?.nom || 'Non précisée'}</p>
        <p><strong>Vendeur :</strong> {annonce.vendeur?.username || 'Inconnu'}</p>

        {/* Section des images */}
        <div className="row g-3 my-4">
          {annonce.images && annonce.images.length > 0 ? (
            annonce.images.map((img, index) => (
              <div className="col-sm-6 col-md-4" key={index}>
                <img
                  src={img.image_url}
                  alt={`image-${index}`}
                  className="img-fluid rounded border shadow-sm"
                  style={{ height: '220px', objectFit: 'cover' }}
                />
              </div>
            ))
          ) : (
            <div className="alert alert-secondary">Aucune image disponible pour cette annonce.</div>
          )}
        </div>

        {/* Bouton contacter */}
        {annonce.vendeur?.email && (
          <div className="mt-3">
            <a
              href={`mailto:${annonce.vendeur.email}?subject=Intéressé par votre annonce: ${annonce.titre}`}
              className="btn btn-success"
            >
              📧 Contacter par email
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdDetailPage;
