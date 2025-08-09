import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import annonceService from '../../services/annonceService';

const AdFormPage = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [categories, setCategories] = useState([]);

  const [selectedFiles, setSelectedFiles] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
    }

    const fetchCategories = async () => {
      try {
        const data = await annonceService.getCategories();
        setCategories(data);
      } catch (err) {
        console.error("Erreur lors du chargement des catégories :", err);
        setError("Erreur de chargement des catégories.");
      }
    };

    fetchCategories();

    if (id) {
      setIsEditMode(true);
      const fetchAnnonce = async () => {
        try {
          const annonce = await annonceService.getAnnonceById(id);
          setTitle(annonce.titre);
          setDescription(annonce.description);
          setPrice(annonce.prix);
          setCategoryId(annonce.categorie);
        } catch (err) {
          setError("Erreur lors du chargement de l'annonce.");
          console.error(err);
        }
      };
      fetchAnnonce();
    }
  }, [authLoading, isAuthenticated, id, navigate]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(files);
    const previews = files.map(file => URL.createObjectURL(file));
    setPreviewUrls(previews);
  };

  const removeFile = (index) => {
    const newFiles = [...selectedFiles];
    const newPreviews = [...previewUrls];
    newFiles.splice(index, 1);
    newPreviews.splice(index, 1);
    setSelectedFiles(newFiles);
    setPreviewUrls(newPreviews);
  };

  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!title || !description || !price || !categoryId) {
      setError("Tous les champs sont obligatoires.");
      setLoading(false);
      return;
    }

    const annonceData = {
      titre: title,
      description,
      prix: parseFloat(price),
      categorie_id: parseInt(categoryId),
      est_active: true,
    };

    try {
      let annonceId;
      if (isEditMode) {
        await annonceService.updateAnnonce(id, annonceData);
        annonceId = id;
      } else {
        const newAnnonce = await annonceService.createAnnonce(annonceData);
        annonceId = newAnnonce.id;
      }

      for (const file of selectedFiles) {
        try {
          const base64 = await convertToBase64(file);
          await annonceService.addAnnonceImage(annonceId, base64);
        } catch (err) {
          console.error("Erreur upload image :", err);
        }
      }

      alert(isEditMode ? "Annonce mise à jour." : "Annonce créée !");
      navigate('/');
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la soumission.");
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return <div className="text-center my-5">Chargement...</div>;
  if (!isAuthenticated) return <div className="text-center my-5 text-danger">Veuillez vous connecter.</div>;

  return (
    <div className="container mt-5 pt-4">
      <div className="col-md-8 offset-md-2">
        <div className="card p-4 shadow-sm">
          <h2 className="mb-4 text-center">{isEditMode ? "Modifier l'annonce" : "Créer une annonce"}</h2>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Titre</label>
              <input type="text" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea className="form-control" rows="4" value={description} onChange={(e) => setDescription(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label className="form-label">Prix</label>
              <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>

            <div className="mb-3">
              <label className="form-label">Catégorie</label>
              <select className="form-select" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
                <option value="">Choisir une catégorie</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.nom}</option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Images</label>
              <input type="file" className="form-control" multiple accept="image/*" onChange={handleFileChange} />
            </div>

            {previewUrls.length > 0 && (
              <div className="row g-2 mb-3">
                {previewUrls.map((url, index) => (
                  <div className="col-6 col-md-4" key={index}>
                    <div className="position-relative">
                      <img src={url} alt={`preview-${index}`} className="img-fluid rounded" style={{ height: '140px', objectFit: 'cover' }} />
                      <button
                        type="button"
                        className="btn btn-sm btn-danger position-absolute top-0 end-0 m-1"
                        onClick={() => removeFile(index)}
                      >✕</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button type="submit" className="btn btn-primary w-100" disabled={loading}>
              {loading ? 'Envoi...' : isEditMode ? 'Modifier' : 'Créer'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdFormPage;
