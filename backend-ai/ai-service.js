// backend-ai/ai-service.js
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
const PORT = 3001;

// Configuration CORS pour permettre les requêtes depuis React
app.use(cors({
    origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
    credentials: true
}));

app.use(express.json());

// Configuration OpenRouter API
const API_KEY = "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";
const API_URL = "https://openrouter.ai/api/v1/chat/completions";

const SYSTEM_MESSAGE = `Vous êtes un assistant commercial spécialisé dans les plateformes d'annonces en ligne comme MonAnnonce. 
Vous aidez les utilisateurs avec :
- La création et optimisation d'annonces
- Les stratégies de vente en ligne
- Les conseils de prix et négociation
- Les bonnes pratiques pour vendre rapidement
- La gestion des interactions avec les acheteurs
- Les conseils de sécurité pour les transactions
- Chaque idée doit être dans une ligne pour ordonner la réponse
ne réponds jamais à des concepts ou bien des sujets loin du commerce, des vents et du marketing
Répondez de manière professionnelle, pratique et avec des conseils actionables. 
Si vous n'êtes pas certain, conseillez de contacter le support de la plateforme.`;

// Endpoint pour traiter les messages du chat
app.post('/api/chat', async (req, res) => {
    try {
        const { message, chatHistory = [] } = req.body;

        if (!message) {
            return res.status(400).json({ error: 'Aucun message fourni' });
        }

        // Préparer les messages pour l'API
        const messages = [
            { role: "system", content: SYSTEM_MESSAGE },
            ...chatHistory.slice(-10), // Garder seulement les 10 derniers messages
            { role: "user", content: message }
        ];

        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${API_KEY}`,
            'HTTP-Referer': 'http://localhost:3000',
            'X-Title': 'MonAnnonce AI Assistant'
        };

        const payload = {
            model: "deepseek/deepseek-r1-distill-llama-70b:free",
            messages: messages,
            temperature: 0.7,
            max_tokens: 1000
        };

        console.log('🤖 Envoi requête à OpenRouter...');
        const response = await axios.post(API_URL, payload, { headers });

        if (response.data?.choices?.[0]?.message?.content) {
            const aiResponse = response.data.choices[0].message.content;
            
            console.log('✅ Réponse IA reçue');
            res.json({ 
                response: aiResponse,
                timestamp: new Date().toISOString()
            });
        } else {
            console.error('❌ Format de réponse API invalide');
            res.status(500).json({ error: 'Format de réponse API invalide' });
        }

    } catch (error) {
        console.error('❌ Erreur API:', error.message);
        res.status(500).json({ 
            error: 'Erreur de communication avec l\'IA',
            details: error.message 
        });
    }
});

// Endpoint de test
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Service IA MonAnnonce actif',
        timestamp: new Date().toISOString()
    });
});

app.listen(PORT, () => {
    console.log(`🤖 Service IA MonAnnonce démarré sur http://localhost:${PORT}`);
    console.log(`✅ CORS configuré pour React (localhost:3000)`);
});

module.exports = app;