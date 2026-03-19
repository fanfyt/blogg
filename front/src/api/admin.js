import api from './index.js';

export const adminApi = {
    getDashboard() {
        return api.get('/api/admin/dashboard');
    },
    getUsers(params) {
        return api.get('/api/admin/users', params);
    },
    updateUserStatus(userId, data) {
        return api.put(`/api/admin/users/${userId}/status`, data);
    },
    getArticles(params) {
        return api.get('/api/admin/articles', params);
    },
    deleteArticle(id) {
        return api.delete(`/api/admin/articles/${id}`);
    },
    getComments(params) {
        return api.get('/api/admin/comments', params);
    },
    deleteComment(id) {
        return api.delete(`/api/admin/comments/${id}`);
    }
};

export default adminApi;
