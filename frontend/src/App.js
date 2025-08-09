import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar'; // ✅ Chemin corrigé
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';

// Importe vos pages
import HomePage from './pages/HomePage/HomePage';
import AuthPage from './pages/AuthPage/AuthPage';
import AdFormPage from './pages/AdFormPage/AdFormPage';
import UserProfilePage from './pages/UserProfilePage/UserProfilePage';
import AdDetailPage from './pages/AdDetailPage/AdDetailPage';
import NotificationsPage from './pages/NotificationsPage/NotificationsPage';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import './App.css'; // ✅ Fichier CSS personnalisé à créer

// Composant pour protéger certaines routes si l'utilisateur n'est pas connecté
const PrivateRoute = ({ children }) => {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Chargement...</span>
                </div>
            </div>
        );
    }

    return isAuthenticated ? children : <Navigate to="/login" replace />;
};

function App() {
    return (
        <Router>
            <AuthProvider>
                <div className="App">
                    {/* ✅ Navigation unifiée et moderne */}
                    <Navbar />

                    {/* ✅ Header avec background attractif */}
                    <Header />

                    {/* ✅ Contenu principal avec background moderne */}
                    <main className="main-content">
                        <Routes>
                            {/* Page d'accueil */}
                            <Route path="/" element={<HomePage />} />

                            {/* Pages login/register */}
                            <Route path="/login" element={<AuthPage />} />
                            <Route path="/register" element={<AuthPage />} />

                            {/* Page de création d'annonce (protégée) */}
                            <Route
                                path="/create-ad"
                                element={
                                    <PrivateRoute>
                                        <AdFormPage />
                                    </PrivateRoute>
                                }
                            />

                            {/* Page de modification d'une annonce (protégée) */}
                            <Route
                                path="/edit-ad/:id"
                                element={
                                    <PrivateRoute>
                                        <AdFormPage />
                                    </PrivateRoute>
                                }
                            />

                            {/* Page profil utilisateur (protégée) */}
                            <Route
                                path="/profile"
                                element={
                                    <PrivateRoute>
                                        <UserProfilePage />
                                    </PrivateRoute>
                                }
                            />

                            <Route path="/notifications" element={<NotificationsPage />} />

                            {/* Nouvelle route : page de détails d'une annonce */}
                            <Route path="/annonce/:id" element={<AdDetailPage />} />
                        </Routes>
                    </main>

                    {/* ✅ Footer moderne */}
                    <Footer />
                </div>
            </AuthProvider>
        </Router>
    );
}

export default App;