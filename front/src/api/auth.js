import api from './index.js';

export const authApi = {
    login(data) {
        return api.post('/api/auth/login', data);
    },
    register(data) {
        return api.post('/api/auth/register', data);
    },
    logout() {
        return api.post('/api/auth/logout');
    },
    getCurrentUser() {
        return api.get('/api/auth/me');
    }
};

export default authApi;
