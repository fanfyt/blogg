import api from './index.js';

export const articleApi = {
    getList(params) {
        return api.get('/api/articles', params);
    },
    getById(id) {
        return api.get(`/api/articles/${id}`);
    },
    create(data) {
        return api.post('/api/articles', data);
    },
    update(id, data) {
        return api.put(`/api/articles/${id}`, data);
    },
    delete(id) {
        return api.delete(`/api/articles/${id}`);
    },
    getMyArticles(params) {
        return api.get('/api/articles/my', params);
    }
};

export default articleApi;
