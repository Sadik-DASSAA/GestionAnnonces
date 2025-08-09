// frontend/src/services/notificationService.js

import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/'; // Assurez-vous que c'est la bonne URL de votre backend Django

// Récupérer toutes les notifications de l'utilisateur authentifié
const getNotifications = async () => {
    try {
        const response = await axios.get(API_URL + 'notifications/');
        return response.data;
    } catch (error) {
        console.error('Erreur lors de la récupération des notifications :', error.response ? error.response.data : error.message);
        throw error;
    }
};

// Marquer une notification spécifique comme lue
const markNotificationAsRead = async (id) => {
    try {
        // Utilisez l'action personnalisée 'mark_as_read' définie dans votre ViewSet Django
        const response = await axios.post(API_URL + `notifications/${id}/mark_as_read/`);
        return response.data;
    } catch (error) {
        console.error(`Erreur lors du marquage de la notification ${id} comme lue :`, error.response ? error.response.data : error.message);
        throw error;
    }
};

// Marquer toutes les notifications comme lues pour l'utilisateur authentifié
const markAllNotificationsAsRead = async () => {
    try {
        // Utilisez l'action personnalisée 'mark_all_as_read' définie dans votre ViewSet Django
        const response = await axios.post(API_URL + 'notifications/mark_all_as_read/');
        return response.data;
    } catch (error) {
        console.error('Erreur lors du marquage de toutes les notifications comme lues :', error.response ? error.response.data : error.message);
        throw error;
    }
};

// Supprimer une notification
const deleteNotification = async (id) => {
    try {
        const response = await axios.delete(API_URL + `notifications/${id}/`);
        return response.status;
    } catch (error) {
        console.error(`Erreur lors de la suppression de la notification ${id} :`, error.response ? error.response.data : error.message);
        throw error;
    }
};

const notificationService = {
    getNotifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    deleteNotification,
};

export default notificationService;
