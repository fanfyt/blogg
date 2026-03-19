import api from './index.js';

export const favoriteApi = {
    getMyFavorites(params) {
        return api.get('/api/favorites/my', params);
    },
    getFolders() {
        return api.get('/api/favorites/folders');
    },
    createFolder(data) {
        return api.post('/api/favorites/folders', data);
    },
    addToFavorite(data) {
        return api.post('/api/favorites', data);
    },
    removeFromFavorite(id) {
        return api.delete(`/api/favorites/${id}`);
    },
    toggleFavorite(articleId) {
        return api.post('/api/favorites/toggle', { articleId });
    }
};

export default favoriteApi;
