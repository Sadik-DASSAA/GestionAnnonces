// frontend/src/services/authService.js

import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/';

// 🔐 Inscription d'un utilisateur
const register = async (username, email, password, password2) => {
    try {
        console.log('🔄 Inscription avec :', { username, email });
        const response = await axios.post(API_URL + 'register/', {
            username,
            email,
            password,
            password2,
        });
        console.log('✅ Réponse inscription :', response.data);
        return response.data;
    } catch (error) {
        console.error('❌ Erreur inscription :', error.response?.data || error.message);
        throw error;
    }
};

// 🔐 Connexion utilisateur
const login = async (username, password) => {
    try {
        console.log('🔄 Connexion avec :', { username });
        const response = await axios.post(API_URL + 'token/', {
            username,
            password,
        });
        console.log('✅ Réponse connexion :', response.data);
        return response.data;
    } catch (error) {
        console.error('❌ Erreur connexion :', error.response?.data || error.message);
        throw error;
    }
};

// ✅ Récupération du profil utilisateur
const getProfile = async () => {
    try {
        const token = getAccessToken();
        console.log('🔄 Récupération profil avec token :', token ? 'Présent' : 'Absent');
        
        if (!token) {
            throw new Error('Pas de token d\'accès');
        }

        const response = await axios.get(API_URL + 'users/me/', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
        console.log('✅ Profil récupéré :', response.data);
        return response.data;
    } catch (error) {
        console.error('❌ Erreur profil :', error.response?.data || error.message);
        throw error;
    }
};

// 🔄 Rafraîchissement du token
const refreshToken = async () => {
    try {
        const refresh = getRefreshToken();
        if (!refresh) throw new Error('Pas de refresh token');

        console.log('🔄 Rafraîchissement du token...');
        const response = await axios.post(API_URL + 'token/refresh/', {
            refresh,
        });

        const user = JSON.parse(localStorage.getItem('user') || '{}');
        if (user && typeof user === 'object') {
            user.access = response.data.access;
            localStorage.setItem('user', JSON.stringify(user));
        }

        // ✅ Mettre à jour le token d'accès
        localStorage.setItem('access', response.data.access);
        console.log('✅ Token rafraîchi');
        return response.data.access;
    } catch (error) {
        console.error('❌ Erreur refresh token :', error.response?.data || error.message);
        throw error;
    }
};

// 💾 Sauvegarde des tokens
const saveTokens = ({ access, refresh }) => {
    console.log('💾 Sauvegarde des tokens...');
    localStorage.setItem('access', access);
    localStorage.setItem('refresh', refresh);
};

// 🚪 Déconnexion : nettoyage complet
const logout = () => {
    console.log('🚪 Nettoyage des données de connexion...');
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('user');
};

// 🔍 Getters tokens
const getAccessToken = () => {
    return localStorage.getItem('access');
};

const getRefreshToken = () => {
    return localStorage.getItem('refresh');
};

// ✅ Vérifie si access token est dispo
const hasAccessToken = () => {
    const token = localStorage.getItem('access');
    console.log('🔍 Vérification token :', token ? 'Présent' : 'Absent');
    return !!token;
};

// 🧠 Intercepteur Axios : ajoute automatiquement le token dans les requêtes
axios.interceptors.request.use(
    async (config) => {
        const token = getAccessToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// 🔁 Intercepteur : gère le refresh automatique en cas de 401
axios.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            try {
                console.log('🔄 Token expiré, tentative de refresh...');
                const newToken = await refreshToken();
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return axios(originalRequest);
            } catch (err) {
                console.log('❌ Refresh échoué, déconnexion forcée');
                logout();
                return Promise.reject(err);
            }
        }
        return Promise.reject(error);
    }
);

// ✅ Export de toutes les fonctions
const authService = {
    register,
    login,
    logout,
    getProfile,
    saveTokens,
    hasAccessToken,
    getAccessToken,
    getRefreshToken,
    refreshToken,
};

export default authService;