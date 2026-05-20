import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://movievault-yt.onrender.com/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor to add Session ID
apiClient.interceptors.request.use(config => {
    const sessionId = localStorage.getItem('mv_session_id');
    if (sessionId) {
        config.headers['X-Session-ID'] = sessionId;
    }
    return config;
});

export const initSession = async () => {
    if (!localStorage.getItem('mv_session_id')) {
        try {
            const response = await apiClient.post('/session/init');
            localStorage.setItem('mv_session_id', response.data.session_id);
        } catch (error) {
            console.error("Failed to init session", error);
        }
    }
};

export const moviesApi = {
    getTrending: () => apiClient.get('/trending'),
    getPopular: () => apiClient.get('/popular'),
    getTopRated: () => apiClient.get('/top-rated'),
    getUpcoming: () => apiClient.get('/upcoming'),
    getTVPopular: () => apiClient.get('/tv/popular'),
    getDetails: (id) => apiClient.get(`/movie/${id}`),
    search: (query) => apiClient.get(`/search`, { params: { query } }),
    getSuggestions: () => apiClient.get('/user/session/suggestions'),
    recordInteraction: (movieId) => apiClient.post('/user/session/interactions', { movie_id: movieId }),
};

export default apiClient;
