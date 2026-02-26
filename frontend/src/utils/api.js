import axios from 'axios';

const api = axios.create({
    baseURL: '/api',
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 10000,
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const message =
            error.response?.data?.message ||
            error.message ||
            'An unexpected error occurred';
        return Promise.reject(new Error(message));
    }
);

export const sendMessage = (data) => api.post('/messages', data);
export const sendContactForm = (data) => api.post('/contact', data);
export const submitFeedback = (data) => api.post('/feedback', data);
export const getAbout = () => api.get('/about');
export const submitAbout = (data) => api.post('/about', data);

export default api;
