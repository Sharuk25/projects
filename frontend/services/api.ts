// This file now connects to your REAL local backend API.

import { Property, User, ChatMessage, Feedback } from '../types';

const API_BASE_URL = 'http://localhost:4000';

// --- Helper for making API calls ---

const handleResponse = async (response: Response) => {
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: `HTTP error! Status: ${response.status}` }));
        throw new Error(errorData.message || 'An unknown error occurred.');
    }
    // Handle cases where the response might be empty (e.g., DELETE)
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
        return response.json();
    }
    return {};
};

const apiFetch = (endpoint: string, options?: RequestInit) => {
    return fetch(`${API_BASE_URL}${endpoint}`, options).then(handleResponse);
};

// --- AUTH API ---

export const login = (username: string, password?: string): Promise<User> => {
    // A special case for the demo Google login.
    if (username === 'google') {
       return apiFetch('/api/auth/login-google', { method: 'POST' });
    }
    
    return apiFetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
    });
};

export const register = (name: string, username: string, password: string): Promise<User> => {
    return apiFetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, username, password })
    });
};

// --- USER MANAGEMENT API ---
export const getUsers = (): Promise<User[]> => {
    return apiFetch('/api/users'); // Assumes this endpoint is protected for admins on the backend
};

export const updateUser = (id: number, updates: Partial<Omit<User, 'id'>>): Promise<User> => {
    return apiFetch(`/api/users/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    });
};

export const deleteUser = (id: number): Promise<{ success: true }> => {
    return apiFetch(`/api/users/${id}`, {
        method: 'DELETE'
    });
};

// --- PROPERTIES API ---

export const getProperties = (status?: 'approved' | 'pending' | 'booked'): Promise<Property[]> => {
    const url = status ? `/api/properties?status=${status}` : '/api/properties';
    return apiFetch(url);
};

export const getPropertiesByUserId = (userId: number): Promise<Property[]> => {
    return apiFetch(`/api/users/${userId}/properties`);
};

export const addProperty = (propertyData: Omit<Property, 'id'>): Promise<Property> => {
    return apiFetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(propertyData)
    });
};

export const updateProperty = (id: number, updates: Partial<Omit<Property, 'id'>>): Promise<Property> => {
    return apiFetch(`/api/properties/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    });
};

export const deleteProperty = (id: number): Promise<{ success: true }> => {
    return apiFetch(`/api/properties/${id}`, {
        method: 'DELETE'
    });
};

// --- STATS API ---
export const getAdminStats = (): Promise<{ totalValue: number; approvedCount: number; pendingCount: number; userCount: number; }> => {
    return apiFetch('/api/stats/admin');
};


// --- GEMINI API (now proxied through your backend) ---
// This is crucial for security, as your API key should NEVER be on the frontend.

export const translateText = (text: string, targetLanguageCode: string): Promise<string> => {
    if (!text || !targetLanguageCode || targetLanguageCode === 'en') return Promise.resolve(text);
    
    return apiFetch('/api/ai/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, targetLanguage: targetLanguageCode })
    }).then(data => data.translation); // Assuming the backend returns { translation: "..." }
};

export const startChat = (): Promise<{ sessionId: string, initialMessage: ChatMessage }> => {
    return apiFetch('/api/ai/chat/start', { method: 'POST' });
};

export const sendMessageStream = async (sessionId: string, message: string, onChunk: (chunk: string) => void): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/api/ai/chat/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, message })
    });

    if (!response.ok || !response.body) {
        const errorData = await response.json().catch(() => ({ message: `HTTP error! Status: ${response.status}` }));
        throw new Error(errorData.message || 'An unknown error occurred during chat.');
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    
    while (true) {
        const { done, value } = await reader.read();
        if (done) {
            break;
        }
        const chunk = decoder.decode(value, { stream: true });
        onChunk(chunk);
    }
};

// --- FEEDBACK API ---
export const getFeedback = (): Promise<Feedback[]> => {
    return apiFetch('/api/feedback');
};

export const submitFeedback = (message: string, user: User | null): Promise<Feedback> => {
    return apiFetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, user })
    });
};

export const deleteFeedback = (id: string): Promise<{ success: true }> => {
    return apiFetch(`/api/feedback/${id}`, {
        method: 'DELETE'
    });
};
