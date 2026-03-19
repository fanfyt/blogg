import api from './index.js';

export const searchApi = {
    search(params) {
        return api.get('/api/search', params);
    },
    getHistory() {
        return api.get('/api/search/history');
    },
    getHot() {
        return api.get('/api/search/hot');
    },
    getSuggest(params) {
        return api.get('/api/search/suggest', { params });
    },
    deleteHistory(id) {
        return api.delete(`/api/search/history/${id}`);
    },
    clearHistory() {
        return api.delete('/api/search/history');
    }
};

export default searchApi;
