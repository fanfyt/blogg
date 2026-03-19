import api from './index.js';

export const notificationApi = {
    getList(params) {
        return api.get('/api/notifications', params);
    },
    markAsRead(ids) {
        return api.put('/api/notifications/read', { ids });
    },
    markAllAsRead() {
        return api.put('/api/notifications/read-all');
    },
    delete(id) {
        return api.delete(`/api/notifications/${id}`);
    },
    getUnreadCount() {
        return api.get('/api/notifications/unread-count');
    }
};

export default notificationApi;
