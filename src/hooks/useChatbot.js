import { useState } from 'react';
import axios from 'axios';

import { CHATBOT_API_BASE, buildUrl } from '../utils/apiUtils';

const getTicketApiUrl = () => {
    const base = (CHATBOT_API_BASE || '').trim();
    if (!base) {
        return '/api/ticket';
    }
    return base.endsWith('/api/ticket') ? base : buildUrl(base, '/api/ticket');
};

const useChatbot = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [clarification, setClarification] = useState(null); // { question, options }
    const [analysisResult, setAnalysisResult] = useState(null); // { category, priority, etc. }

    const API_URL = getTicketApiUrl();

    const handleChatbotResponse = (data, clearClarificationOnResolve = false) => {
        if (!data || typeof data !== 'object') {
            setError("Unexpected response from SDesk Assistant.");
            return;
        }

        if (data.status === 'clarify' || data.status === 'troubleshoot') {
            setClarification({
                question: data.question,
                options: data.options || [],
                status: data.status, // 'clarify' or 'troubleshoot'
                flow_id: data.flow_id // for troubleshooting
            });
        } else if (data.status === 'success' && data.ticket) {
            if (clearClarificationOnResolve) {
                setClarification(null); // Clear modal
            }
            setAnalysisResult({
                category: data.ticket.category,
                priority: data.ticket.priority,
                technician: data.ticket.technician,
                description: data.ticket.description // Might be updated by troubleshooting
            });
        } else if (data.status === 'open_pdf' && data.pdf_url) {
            if (clearClarificationOnResolve) {
                setClarification(null);
            }
            // Handle PDF opening logic here or pass it up
            window.open(data.pdf_url, '_blank', 'noopener,noreferrer');
        }
    };

    const analyzeDescription = async (description) => {
        if (!description || description.trim().length < 5) return;

        setLoading(true);
        setError(null);
        setClarification(null);
        setAnalysisResult(null);

        try {
            const response = await axios.post(API_URL, {
                action: 'create',
                description: description
            });

            handleChatbotResponse(response.data, false);
        } catch (err) {
            console.error("Chatbot API Error:", err);
            setError("Failed to analyze description. Please select category manually.");
        } finally {
            setLoading(false);
        }
    };

    const respondToClarification = async (selection, currentDescription) => {
        setLoading(true);
        setError(null);

        // Construct payload based on what we have
        const payload = {
            action: 'clarify', // Default, but server handles 'troubleshoot' contextually via ID prefix
            description: currentDescription,
            selected_category: typeof selection === 'string' ? selection : selection.value,
            selected_label: typeof selection === 'string' ? selection : selection.label
        };

        try {
            const response = await axios.post(API_URL, payload);
            handleChatbotResponse(response.data, true);
        } catch (err) {
            console.error("Chatbot Clarification Error:", err);
            setError("Failed to process selection.");
        } finally {
            setLoading(false);
        }
    };

    const resetChatbot = () => {
        setClarification(null);
        setAnalysisResult(null);
        setError(null);
    };

    return {
        loading,
        error,
        clarification,
        analysisResult,
        analyzeDescription,
        respondToClarification,
        resetChatbot
    };
};

export default useChatbot;
