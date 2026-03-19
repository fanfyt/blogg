import api from './index.js';

export const likeApi = {
    likeArticle(articleId) {
        return api.post(`/api/likes/article/${articleId}`);
    },
    unlikeArticle(articleId) {
        return api.delete(`/api/likes/article/${articleId}`);
    },
    likeComment(commentId) {
        return api.post(`/api/likes/comment/${commentId}`);
    },
    unlikeComment(commentId) {
        return api.delete(`/api/likes/comment/${commentId}`);
    },
    getLikeCount(targetId, type) {
        return api.get(`/api/likes/count/${targetId}/${type}`);
    },
    isLiked(targetId, type) {
        return api.get(`/api/likes/check/${targetId}/${type}`);
    }
};

export default likeApi;
