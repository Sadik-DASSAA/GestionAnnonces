// frontend/src/components/AIAssistant/AIAssistant.js

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';
import './AIAssistant.css';

const AIAssistant = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const messagesEndRef = useRef(null);
    const { user, isAuthenticated } = useAuth();

    const AI_SERVICE_URL = 'http://localhost:3001/api';

    
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            // Message de bienvenue
            const welcomeMessage = {
                id: 1,
                role: 'ai',
                content: isAuthenticated 
                    ? `Bonjour ${user?.username} ! Je suis votre assistant commercial pour MonAnnonce. Comment puis-je vous aider à optimiser vos ventes aujourd'hui ?`
                    : "Bonjour ! Je suis l'assistant IA de MonAnnonce. Je peux vous aider avec vos annonces, stratégies de vente, et conseils commerciaux. Comment puis-je vous assister ?",
                timestamp: new Date().toISOString()
            };
            setMessages([welcomeMessage]);
        }
    }, [isOpen, isAuthenticated, user?.username, messages.length]);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const sendMessage = async () => {
        if (!inputMessage.trim() || isLoading) return;

        const userMessage = {
            id: Date.now(),
            role: 'user',
            content: inputMessage.trim(),
            timestamp: new Date().toISOString()
        };

        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsLoading(true);
        setError(null);

        try {
            // Préparer l'historique pour l'API
            const chatHistory = messages
                .filter(msg => msg.role !== 'system')
                .map(msg => ({
                    role: msg.role,
                    content: msg.content
                }));

            const response = await fetch(`${AI_SERVICE_URL}/chat`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: inputMessage.trim(),
                    chatHistory: chatHistory,
                    userContext: isAuthenticated ? {
                        username: user?.username,
                        isAuthenticated: true
                    } : { isAuthenticated: false }
                })
            });

            if (!response.ok) {
                throw new Error(`Erreur ${response.status}: ${response.statusText}`);
            }

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error);
            }

            const aiMessage = {
                id: Date.now() + 1,
                role: 'ai',
                content: data.response,
                timestamp: data.timestamp || new Date().toISOString()
            };

            setMessages(prev => [...prev, aiMessage]);

        } catch (err) {
            console.error('Erreur chat IA:', err);
            setError(err.message);
            
            const errorMessage = {
                id: Date.now() + 1,
                role: 'ai',
                content: "Désolé, je rencontre un problème technique. Veuillez réessayer dans quelques instants.",
                timestamp: new Date().toISOString(),
                isError: true
            };

            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const formatTime = (timestamp) => {
        return new Date(timestamp).toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const clearChat = () => {
        setMessages([]);
        setError(null);
    };

    if (!isOpen) return null;

    return (
        <div className="ai-assistant-overlay">
            <div className="ai-assistant-container">
                {/* Header */}
                <div className="ai-chat-header">
                    <div className="ai-header-info">
                        <div className="ai-avatar">
                            <i className="bi bi-robot"></i>
                        </div>
                        <div>
                            <h3>Assistant IA MonAnnonce</h3>
                            <p>Spécialiste en commerce et vente en ligne</p>
                        </div>
                    </div>
                    <div className="ai-header-actions">
                        <button 
                            className="btn btn-sm btn-outline-light me-2"
                            onClick={clearChat}
                            title="Nouveau chat"
                        >
                            <i className="bi bi-arrow-clockwise"></i>
                        </button>
                        <button 
                            className="btn btn-sm btn-outline-light"
                            onClick={onClose}
                            title="Fermer"
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>
                    </div>
                </div>

                {/* Messages */}
                <div className="ai-chat-messages">
                    {messages.map((message) => (
                        <div 
                            key={message.id} 
                            className={`ai-message ${message.role} ${message.isError ? 'error' : ''}`}
                        >
                            <div className="ai-message-content">
                                {message.content}
                                <div className="ai-message-time">
                                    {formatTime(message.timestamp)}
                                </div>
                            </div>
                        </div>
                    ))}

                    {isLoading && (
                        <div className="ai-message ai">
                            <div className="ai-message-content">
                                <div className="ai-typing-indicator">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                            </div>
                        </div>
                    )}

                    <div ref={messagesEndRef} />
                </div>

                {/* Error Display */}
                {error && (
                    <div className="ai-error-banner">
                        <i className="bi bi-exclamation-triangle me-2"></i>
                        {error}
                    </div>
                )}

                {/* Input */}
                <div className="ai-chat-input">
                    <div className="ai-input-container">
                        <textarea
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Posez votre question sur la vente, les annonces, les prix..."
                            rows="1"
                            disabled={isLoading}
                        />
                        <button 
                            onClick={sendMessage}
                            disabled={!inputMessage.trim() || isLoading}
                            className="ai-send-button"
                        >
                            <i className="bi bi-send-fill"></i>
                        </button>
                    </div>
                    <div className="ai-suggestions">
                        <button 
                            className="ai-suggestion-btn"
                            onClick={() => setInputMessage("Comment optimiser le titre de mon annonce ?")}
                        >
                            Optimiser mes titres
                        </button>
                        <button 
                            className="ai-suggestion-btn"
                            onClick={() => setInputMessage("Quel prix fixer pour vendre rapidement ?")}
                        >
                            Conseils de prix
                        </button>
                        <button 
                            className="ai-suggestion-btn"
                            onClick={() => setInputMessage("Comment négocier avec les acheteurs ?")}
                        >
                            Techniques de négociation
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIAssistant;