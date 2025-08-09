import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import annonceService from '../../services/annonceService';

const UserProfilePage = () => {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [userAnnonces, setUserAnnonces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserAnnonces = async () => {
      try {
        const allAnnonces = await annonceService.getAnnonces();
        const filtered = allAnnonces.filter(a => a.vendeur?.id === user?.id);
        setUserAnnonces(filtered);
      } catch (err) {
        console.error("Erreur chargement annonces utilisateur :", err);
      } finally {
        setLoading(false);
      }
    };

    if (isAuthenticated && user?.id) {
      fetchUserAnnonces();
    }
  }, [isAuthenticated, user]);

  if (authLoading) return <div className="text-center mt-5">Chargement...</div>;
  if (!isAuthenticated) return <div className="text-center mt-5 text-danger">Veuillez vous connecter.</div>;

  return (
    <div className="container mt-5 pt-4">
      <h1 className="mb-4">Profil de {user?.username}</h1>
      <p><strong>Email :</strong> {user?.email}</p>
      <hr className="my-4" />

      <h2 className="mb-3">Mes Annonces</h2>

      {loading ? (
        <p>Chargement des annonces...</p>
      ) : userAnnonces.length === 0 ? (
        <div className="alert alert-info">Vous n'avez publié aucune annonce pour le moment.</div>
      ) : (
        <div className="row">
          {userAnnonces.map(annonce => (
            <div className="col-md-6 mb-4" key={annonce.id}>
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">{annonce.titre}</h5>
                  <p className="card-text">{annonce.description}</p>
                  <p className="text-primary"><strong>Prix :</strong> {annonce.prix} dh</p>

                  {annonce.images?.length > 0 && (
                    <div className="row g-2 mb-2">
                      {annonce.images.map((img, idx) => (
                        <div className="col-4" key={idx}>
                          <img
                            src={img.image_url}
                            alt={`annonce-${annonce.id}-${idx}`}
                            className="img-fluid rounded border"
                            style={{ height: '100px', objectFit: 'cover' }}
                          />
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="d-flex justify-content-between">
                    <button
                      onClick={() => navigate(`/edit-ad/${annonce.id}`)}
                      className="btn btn-sm btn-outline-primary"
                    >
                      Modifier
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={async () => {
                        const confirmDelete = window.confirm("Voulez-vous vraiment supprimer cette annonce ?");
                        if (confirmDelete) {
                          try {
                            await annonceService.deleteAnnonce(annonce.id);
                            setUserAnnonces(prev => prev.filter(a => a.id !== annonce.id));
                          } catch (err) {
                            console.error("Erreur suppression :", err);
                            alert("Échec de la suppression.");
                          }
                        }
                      }}
                    >
                      Supprimer
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserProfilePage;
