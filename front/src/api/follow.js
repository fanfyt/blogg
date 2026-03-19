import api from './index.js';

export const followApi = {
    follow(targetUserId) {
        return api.post('/api/follows', { targetUserId });
    },
    unfollow(targetUserId) {
        return api.delete(`/api/follows/${targetUserId}`);
    },
    getFollowing(userId, params) {
        return api.get(`/api/follows/${userId}/following`, params);
    },
    getFollowers(userId, params) {
        return api.get(`/api/follows/${userId}/followers`, params);
    },
    isFollowing(targetUserId) {
        return api.get(`/api/follows/check/${targetUserId}`);
    },
    getFollowersCount(userId) {
        return api.get(`/api/follows/${userId}/followers/count`);
    },
    getFollowingCount(userId) {
        return api.get(`/api/follows/${userId}/following/count`);
    }
};

export default followApi;
