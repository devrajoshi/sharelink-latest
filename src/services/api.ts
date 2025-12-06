// src/services/api.ts
import axios, { AxiosInstance } from 'axios';

// ✅ Safe way to access process.env
const API_BASE_URL =
    (typeof process !== 'undefined' && process.env?.REACT_APP_API_URL) ||
    'http://localhost:5000/api';

const api: AxiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;