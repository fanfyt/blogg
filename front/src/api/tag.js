import api from './index.js';

export const tagApi = {
    getAll() {
        return api.get('/api/tags');
    },
    getById(id) {
        return api.get(`/api/tags/${id}`);
    },
    getArticles(id, params) {
        return api.get(`/api/tags/${id}/articles`, params);
    },
    search(params) {
        return api.get('/api/tags/search', params);
    },
    getHot(params) {
        return api.get('/api/tags/hot', params);
    }
};

export default tagApi;
