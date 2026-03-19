import api from './index.js';

export const commentApi = {
    getByArticle(articleId, params) {
        return api.get(`/api/comments/article/${articleId}`, params);
    },
    create(data) {
        return api.post('/api/comments', data);
    },
    reply(commentId, data) {
        return api.post(`/api/comments/${commentId}/reply`, data);
    },
    like(commentId) {
        return api.post(`/api/comments/${commentId}/like`);
    },
    unlike(commentId) {
        return api.delete(`/api/comments/${commentId}/like`);
    },
    delete(id) {
        return api.delete(`/api/comments/${id}`);
    }
};

export default commentApi;
