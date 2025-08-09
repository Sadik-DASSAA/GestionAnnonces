import React, { createContext, useState, useEffect, useContext } from 'react';
import authService from '../services/authService';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const fetchUserProfile = async () => {
        try {
            const profile = await authService.getProfile();
            
            // ✅ CORRECTION CRITIQUE: Convertir toutes les valeurs en strings pour éviter null/undefined
            const userData = {
                id: profile.id,
                username: profile.username ? String(profile.username) : '',
                email: profile.email ? String(profile.email) : '',
                first_name: profile.first_name ? String(profile.first_name) : '',
                last_name: profile.last_name ? String(profile.last_name) : ''
            };
            
            setUser(userData);
            localStorage.setItem('user', JSON.stringify(userData));
        } catch (error) {
            console.error("Erreur récupération profil :", error);
            logout();
        }
    };

    useEffect(() => {
        const initAuth = async () => {
            try {
                const storedUser = localStorage.getItem('user');
                if (storedUser) {
                    try {
                        const parsedUser = JSON.parse(storedUser);
                        
                        if (parsedUser && parsedUser.id) {
                            // ✅ NETTOYAGE: S'assurer que toutes les propriétés sont des strings
                            const cleanUser = {
                                id: parsedUser.id,
                                username: parsedUser.username ? String(parsedUser.username) : '',
                                email: parsedUser.email ? String(parsedUser.email) : '',
                                first_name: parsedUser.first_name ? String(parsedUser.first_name) : '',
                                last_name: parsedUser.last_name ? String(parsedUser.last_name) : ''
                            };
                            setUser(cleanUser);
                        } else {
                            localStorage.removeItem('user');
                        }
                    } catch (e) {
                        localStorage.removeItem('user');
                    }
                } else if (authService.hasAccessToken()) {
                    await fetchUserProfile();
                }
            } catch (error) {
                console.error('Erreur initialisation auth :', error);
            } finally {
                setLoading(false);
            }
        };

        initAuth();
    }, []);

    const login = async (username, password) => {
        try {
            const tokens = await authService.login(username, password);
            authService.saveTokens(tokens);
            await fetchUserProfile();
            navigate('/');
            return tokens;
        } catch (error) {
            throw error;
        }
    };

    const register = async (username, email, password, password2) => {
        try {
            const response = await authService.register(username, email, password, password2);
            navigate('/login');
            return response;
        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        authService.logout();
        setUser(null);
        localStorage.removeItem('user');
        navigate('/');
    };

    const authContextValue = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!(user && user.id),
    };

    return (
        <AuthContext.Provider value={authContextValue}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth doit être utilisé à l\'intérieur d\'un AuthProvider');
    }
    return context;
};