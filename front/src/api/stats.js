import api from './index.js';

export const statsApi = {
    getArticleStats() {
        return api.get('/api/stats/articles');
    },
    getUserStats() {
        return api.get('/api/stats/user');
    },
    getRanking(params) {
        return api.get('/api/stats/ranking', params);
    }
};

export default statsApi;
