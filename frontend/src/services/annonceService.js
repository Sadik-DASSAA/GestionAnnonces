// frontend/src/services/annonceService.js

import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/';

// Récupérer toutes les annonces avec debug maximal
const getAnnonces = async () => {
    console.log('🚀 === DÉBUT getAnnonces ===');
    console.log('🌐 URL complète :', API_URL + 'annonces/');
    
    try {
        // Test de connectivité d'abord
        console.log('🔍 Test de connectivité au serveur...');
        await axios.get(API_URL);
        console.log('✅ Serveur accessible');

        console.log('🔄 Appel API annonces...');
        const response = await axios.get(API_URL + 'annonces/', {
            timeout: 10000, // 10 secondes timeout
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            }
        });
        
        console.log('📊 === RÉPONSE COMPLÈTE ===');
        console.log('Status:', response.status);
        console.log('StatusText:', response.statusText);
        console.log('Headers:', response.headers);
        console.log('Data type:', typeof response.data);
        console.log('Data length:', Array.isArray(response.data) ? response.data.length : 'Non-array');
        console.log('Data content:', response.data);
        
        // Vérification de la structure des données
        if (Array.isArray(response.data)) {
            console.log(`✅ ${response.data.length} annonce(s) trouvée(s)`);
            
            // Analyser la première annonce si elle existe
            if (response.data.length > 0) {
                console.log('🔍 Structure de la première annonce:');
                console.log('Keys:', Object.keys(response.data[0]));
                console.log('Première annonce:', response.data[0]);
            }
        } else {
            console.warn('⚠️ Les données ne sont pas un tableau:', response.data);
        }
        
        console.log('🎉 === FIN getAnnonces SUCCÈS ===');
        return response.data;
        
    } catch (error) {
        console.error('❌ === ERREUR getAnnonces ===');
        console.error('Type d\'erreur:', error.constructor.name);
        console.error('Message:', error.message);
        
        if (error.response) {
            console.error('📱 Réponse serveur:');
            console.error('  Status:', error.response.status);
            console.error('  StatusText:', error.response.statusText);
            console.error('  Data:', error.response.data);
            console.error('  Headers:', error.response.headers);
        } else if (error.request) {
            console.error('📡 Problème de requête:');
            console.error('  Request:', error.request);
            console.error('  ReadyState:', error.request.readyState);
            console.error('  Status:', error.request.status);
        } else {
            console.error('⚙️ Erreur de configuration:', error.message);
        }
        
        console.error('🔧 Config de la requête:', error.config);
        console.error('❌ === FIN ERREUR ===');
        throw error;
    }
};

// Récupérer toutes les catégories avec debug
const getCategories = async () => {
    console.log('🏷️ === DÉBUT getCategories ===');
    
    try {
        console.log('🔄 Appel API catégories...');
        const response = await axios.get(API_URL + 'categories/', {
            timeout: 10000,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            }
        });
        
        console.log('📊 Catégories - Status:', response.status);
        console.log('📊 Catégories - Data:', response.data);
        console.log('📊 Catégories - Count:', Array.isArray(response.data) ? response.data.length : 'Non-array');
        
        console.log('✅ === FIN getCategories SUCCÈS ===');
        return response.data;
        
    } catch (error) {
        console.error('❌ === ERREUR getCategories ===');
        console.error('Erreur catégories:', error.response ? error.response.data : error.message);
        console.error('❌ === FIN ERREUR CATÉGORIES ===');
        throw error;
    }
};

// Test de connectivité générale
const testConnection = async () => {
    console.log('🧪 === TEST DE CONNECTIVITÉ ===');
    
    try {
        const response = await axios.get(API_URL, { timeout: 5000 });
        console.log('✅ API accessible:', response.status);
        return true;
    } catch (error) {
        console.error('❌ API inaccessible:', error.message);
        return false;
    }
};

// Autres fonctions (simplifiées pour le debug)
const getAnnonceById = async (id) => {
    try {
        const response = await axios.get(API_URL + `annonces/${id}/`);
        return response.data;
    } catch (error) {
        console.error(`❌ Erreur annonce ${id}:`, error.response?.data || error.message);
        throw error;
    }
};

const createAnnonce = async (annonceData) => {
    try {
        const response = await axios.post(API_URL + 'annonces/', annonceData);
        return response.data;
    } catch (error) {
        console.error('❌ Erreur création:', error.response?.data || error.message);
        throw error;
    }
};

const updateAnnonce = async (id, annonceData) => {
    try {
        const response = await axios.put(API_URL + `annonces/${id}/`, annonceData);
        return response.data;
    } catch (error) {
        console.error(`❌ Erreur mise à jour ${id}:`, error.response?.data || error.message);
        throw error;
    }
};

const deleteAnnonce = async (id) => {
    try {
        const response = await axios.delete(API_URL + `annonces/${id}/`);
        return response.status;
    } catch (error) {
        console.error(`❌ Erreur suppression ${id}:`, error.response?.data || error.message);
        throw error;
    }
};

const getAnnonceImages = async (annonceId) => {
    try {
        const response = await axios.get(API_URL + `images/?annonce=${annonceId}`);
        return response.data;
    } catch (error) {
        console.error(`❌ Erreur images ${annonceId}:`, error.response?.data || error.message);
        throw error;
    }
};

const addAnnonceImage = async (annonceId, base64DataUrl) => {
    try {
        const response = await axios.post(`${API_URL}images/`, {
            annonce: annonceId,
            image_url: base64DataUrl
        });
        return response;        
    } catch (error) {
        console.error(`❌ Erreur ajout image ${annonceId}:`, error.response?.data || error.message);
        throw error;
    }
};

const annonceService = {
    getAnnonces,
    getAnnonceById,
    createAnnonce,
    updateAnnonce,
    deleteAnnonce,
    getCategories,
    getAnnonceImages,
    addAnnonceImage,
    testConnection, // ✅ Fonction de test ajoutée
};

export default annonceService;