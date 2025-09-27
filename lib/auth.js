// lib/auth.js
import api from './api'

export const authApi = {
    login: (credentials) => api.post('/login', credentials),
    logout: () => api.post('/logout'),
    register: (userData) => api.post('/register', userData),
    getProfile: () => api.get('/profile'),
    refreshToken: () => api.post('/refresh-token'),
}