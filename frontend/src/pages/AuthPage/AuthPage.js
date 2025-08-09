import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AuthPage = () => {
  const location = useLocation();
  const isRegisterMode = location.pathname === '/register';

  const { login, register, loading } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegisterMode) {
        await register(username, email, password, password2);
        alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
      } else {
        await login(username, password);
        alert('Connexion réussie !');
      }
    } catch (err) {
      if (err.response && err.response.data) {
        const errorMessages = Object.entries(err.response.data)
          .map(([key, value]) => `${key}: ${value}`)
          .join('\n');
        setError(errorMessages);
      } else {
        setError('Une erreur inattendue est survenue.');
      }
    }
  };

  return (
    <div className="container mt-5 pt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h3 className="card-title text-center mb-4">
                {isRegisterMode ? 'Inscription' : 'Connexion'}
              </h3>

              {error && (
                <div className="alert alert-danger">
                  <strong>Erreur :</strong> <br />
                  <pre className="mb-0">{error}</pre>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label>Nom d'utilisateur</label>
                  <input
                    type="text"
                    className="form-control"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>

                {isRegisterMode && (
                  <div className="mb-3">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                )}

                <div className="mb-3">
                  <label>Mot de passe</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {isRegisterMode && (
                  <div className="mb-4">
                    <label>Confirmer le mot de passe</label>
                    <input
                      type="password"
                      className="form-control"
                      value={password2}
                      onChange={(e) => setPassword2(e.target.value)}
                      required
                    />
                  </div>
                )}

                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                  {loading ? 'Chargement...' : isRegisterMode ? "S'inscrire" : 'Se connecter'}
                </button>
              </form>

              <div className="mt-4 text-center">
                {isRegisterMode ? (
                  <>
                    Déjà inscrit ? <a href="/login">Connectez-vous ici.</a>
                  </>
                ) : (
                  <>
                    Pas encore de compte ? <a href="/register">Inscrivez-vous ici.</a>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
