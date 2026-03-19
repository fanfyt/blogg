import api from './index.js';

export const messageApi = {
    getConversations(params) {
        return api.get('/api/messages/conversations', params);
    },
    getMessages(targetUserId, params) {
        return api.get(`/api/messages/conversations/${targetUserId}`, params);
    },
    send(data) {
        return api.post('/api/messages', data);
    },
    recall(id) {
        return api.post(`/api/messages/${id}/recall`);
    },
    delete(id) {
        return api.delete(`/api/messages/${id}`);
    },
    markAsRead(targetUserId) {
        return api.put('/api/messages/read', { targetUserId });
    },
    getUnreadCount() {
        return api.get('/api/messages/unread-count');
    }
};

export default messageApi;
