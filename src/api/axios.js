import axios from 'axios';

const api = axios.create({
    baseURL: 'https://digital-recipe-book-backend.onrender.com'
});

// THIS IS THE BRIDGE: It attaches your login token to every request
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token'); 
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;