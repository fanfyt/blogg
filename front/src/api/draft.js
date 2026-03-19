import api from './index.js';

export const draftApi = {
    getList(params) {
        return api.get('/api/drafts', params);
    },
    getById(id) {
        return api.get(`/api/drafts/${id}`);
    },
    create(data) {
        return api.post('/api/drafts', data);
    },
    update(id, data) {
        return api.put(`/api/drafts/${id}`, data);
    },
    delete(id) {
        return api.delete(`/api/drafts/${id}`);
    },
    autoSave(data) {
        return api.post('/api/drafts/auto-save', data);
    }
};

export default draftApi;
