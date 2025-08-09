import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

const NotificationsPage = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { user, isAuthenticated } = useAuth();

    const API_URL = 'http://127.0.0.1:8000/api/';

    useEffect(() => {
        if (isAuthenticated) {
            fetchNotifications();
        }
    }, [isAuthenticated]);

    const fetchNotifications = async () => {
        try {
            console.log('🔔 Récupération des notifications...');
            const response = await axios.get(`${API_URL}notifications/`);
            console.log('✅ Notifications reçues:', response.data);
            setNotifications(Array.isArray(response.data) ? response.data : []);
            setError(null);
        } catch (err) {
            console.error('❌ Erreur notifications:', err);
            setError(err.response?.data?.detail || 'Erreur de chargement des notifications');
            
            // Données de test si erreur
            setNotifications([
                {
                    id: 1,
                    titre: "Notification de test",
                    message: "Ceci est une notification de démonstration",
                    lu: false,
                    date: new Date().toISOString(),
                    type: "info"
                },
                {
                    id: 2,
                    titre: "Bienvenue !",
                    message: "Votre compte a été créé avec succès",
                    lu: true,
                    date: new Date(Date.now() - 86400000).toISOString(), // Hier
                    type: "success"
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async (notificationId) => {
        try {
            await axios.post(`${API_URL}notifications/${notificationId}/mark_as_read/`);
            
            // Mettre à jour l'état local
            setNotifications(notifications.map(notif => 
                notif.id === notificationId 
                    ? { ...notif, lu: true }
                    : notif
            ));
            
            console.log(`✅ Notification ${notificationId} marquée comme lue`);
        } catch (err) {
            console.error('❌ Erreur marquage lu:', err);
        }
    };

    const markAllAsRead = async () => {
        try {
            await axios.post(`${API_URL}notifications/mark_all_as_read/`);
            
            // Marquer toutes comme lues dans l'état local
            setNotifications(notifications.map(notif => ({ ...notif, lu: true })));
            
            console.log('✅ Toutes les notifications marquées comme lues');
        } catch (err) {
            console.error('❌ Erreur marquage toutes lues:', err);
        }
    };

    const deleteNotification = async (notificationId) => {
        try {
            await axios.delete(`${API_URL}notifications/${notificationId}/`);
            
            // Supprimer de l'état local
            setNotifications(notifications.filter(notif => notif.id !== notificationId));
            
            console.log(`✅ Notification ${notificationId} supprimée`);
        } catch (err) {
            console.error('❌ Erreur suppression:', err);
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
        
        if (diffInHours < 1) return 'À l\'instant';
        if (diffInHours < 24) return `Il y a ${diffInHours}h`;
        if (diffInHours < 48) return 'Hier';
        return date.toLocaleDateString('fr-FR');
    };

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'success': return 'bi-check-circle-fill text-success';
            case 'warning': return 'bi-exclamation-triangle-fill text-warning';
            case 'error': return 'bi-x-circle-fill text-danger';
            default: return 'bi-info-circle-fill text-primary';
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="container py-5">
                <div className="text-center">
                    <i className="bi bi-lock display-1 text-muted mb-3"></i>
                    <h3>Accès restreint</h3>
                    <p className="text-muted">Vous devez être connecté pour voir vos notifications.</p>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center vh-100">
                <div className="text-center">
                    <div className="spinner-border text-primary mb-3">
                        <span className="visually-hidden">Chargement...</span>
                    </div>
                    <h5>Chargement des notifications...</h5>
                </div>
            </div>
        );
    }

    const unreadCount = notifications.filter(n => !n.lu).length;

    return (
        <div className="container py-5">
            {/* Header */}
            <div className="row mb-4">
                <div className="col-md-8">
                    <h2 className="display-6 fw-bold mb-2">
                        <i className="bi bi-bell-fill text-primary me-3"></i>
                        Mes Notifications
                    </h2>
                    <p className="text-muted">
                        {notifications.length} notification(s) • 
                        <span className="fw-semibold text-primary ms-1">
                            {unreadCount} non lue(s)
                        </span>
                    </p>
                </div>
                <div className="col-md-4 text-end">
                    {unreadCount > 0 && (
                        <button 
                            className="btn btn-outline-primary"
                            onClick={markAllAsRead}
                        >
                            <i className="bi bi-check-all me-2"></i>
                            Tout marquer comme lu
                        </button>
                    )}
                </div>
            </div>

            {/* Message d'erreur */}
            {error && (
                <div className="alert alert-warning mb-4">
                    <i className="bi bi-exclamation-triangle-fill me-2"></i>
                    <strong>Problème de connexion :</strong> {error}
                    <br />
                    <small>Affichage des données de démonstration</small>
                </div>
            )}

            {/* Liste des notifications */}
            <div className="row">
                <div className="col-12">
                    {notifications.length === 0 ? (
                        <div className="text-center py-5">
                            <i className="bi bi-bell-slash display-1 text-muted mb-3"></i>
                            <h4 className="text-muted mb-3">Aucune notification</h4>
                            <p className="text-muted">
                                Vous n'avez pas encore de notifications.
                            </p>
                        </div>
                    ) : (
                        <div className="list-group">
                            {notifications.map((notification) => (
                                <div 
                                    key={notification.id}
                                    className={`list-group-item list-group-item-action border-0 mb-3 rounded-3 shadow-sm ${
                                        !notification.lu ? 'bg-light border-start border-primary border-4' : ''
                                    }`}
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => !notification.lu && markAsRead(notification.id)}
                                >
                                    <div className="d-flex w-100 justify-content-between align-items-start">
                                        <div className="flex-grow-1">
                                            <div className="d-flex align-items-center mb-2">
                                                <i className={`bi ${getNotificationIcon(notification.type)} me-2`}></i>
                                                <h6 className="mb-0 fw-bold">
                                                    {notification.titre || 'Notification'}
                                                </h6>
                                                {!notification.lu && (
                                                    <span className="badge bg-primary ms-2">Nouveau</span>
                                                )}
                                            </div>
                                            
                                            <p className="mb-2 text-muted">
                                                {notification.message || 'Aucun message'}
                                            </p>
                                            
                                            <small className="text-muted">
                                                <i className="bi bi-clock me-1"></i>
                                                {formatDate(notification.date)}
                                            </small>
                                        </div>
                                        
                                        <div className="ms-3">
                                            <div className="dropdown">
                                                <button 
                                                    className="btn btn-sm btn-outline-secondary dropdown-toggle"
                                                    type="button"
                                                    data-bs-toggle="dropdown"
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <i className="bi bi-three-dots"></i>
                                                </button>
                                                <ul className="dropdown-menu">
                                                    {!notification.lu && (
                                                        <li>
                                                            <button 
                                                                className="dropdown-item"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    markAsRead(notification.id);
                                                                }}
                                                            >
                                                                <i className="bi bi-check me-2"></i>
                                                                Marquer comme lu
                                                            </button>
                                                        </li>
                                                    )}
                                                    <li>
                                                        <button 
                                                            className="dropdown-item text-danger"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                deleteNotification(notification.id);
                                                            }}
                                                        >
                                                            <i className="bi bi-trash me-2"></i>
                                                            Supprimer
                                                        </button>
                                                    </li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Stats en bas */}
            {notifications.length > 0 && (
                <div className="mt-5 p-4 bg-light rounded">
                    <div className="row text-center">
                        <div className="col-md-4">
                            <i className="bi bi-bell display-6 text-primary mb-2"></i>
                            <h5 className="mb-1">{notifications.length}</h5>
                            <small className="text-muted">Total</small>
                        </div>
                        <div className="col-md-4">
                            <i className="bi bi-circle-fill display-6 text-warning mb-2"></i>
                            <h5 className="mb-1">{unreadCount}</h5>
                            <small className="text-muted">Non lues</small>
                        </div>
                        <div className="col-md-4">
                            <i className="bi bi-check-circle-fill display-6 text-success mb-2"></i>
                            <h5 className="mb-1">{notifications.length - unreadCount}</h5>
                            <small className="text-muted">Lues</small>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationsPage;