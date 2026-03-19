import api from './index.js';

export const userApi = {
    getProfile(userId) {
        return api.get(`/api/user/profile/${userId}`);
    },
    getCurrentUser() {
        return api.get('/api/user/profile');
    },
    updateProfile(data) {
        return api.put('/api/user/profile', data);
    },
    uploadAvatar(file) {
        const formData = new FormData();
        formData.append('file', file);
        return api.post('/api/user/avatar', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });
    },
    getFollowing(userId, params) {
        return api.get(`/api/user/${userId}/following`, params);
    },
    getFollowers(userId, params) {
        return api.get(`/api/user/${userId}/followers`, params);
    }
};

export default userApi;
