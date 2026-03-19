<template>
    <div class="messages-page">
        <div class="container">
            <div class="message-layout">
                <div class="conversation-list">
                    <div class="list-header">
                        <h2>私信</h2>
                    </div>
                    
                    <div class="conversations">
                        <div v-for="conv in conversations" :key="conv.userId" 
                             :class="['conversation-item', { active: selectedUserId === conv.userId }]"
                             @click="selectConversation(conv)">
                            <el-avatar :size="48" :src="conv.avatar" />
                            <div class="conv-info">
                                <div class="conv-header">
                                    <h3>{{ conv.username }}</h3>
                                    <span class="conv-time">{{ formatDate(conv.lastMessageTime) }}</span>
                                </div>
                                <p class="last-message">{{ conv.lastMessage }}</p>
                            </div>
                            <el-badge v-if="conv.unreadCount > 0" :value="conv.unreadCount" />
                        </div>
                        
                        <el-empty v-if="conversations.length === 0" description="暂无会话" />
                    </div>
                </div>
                
                <div class="chat-window" v-if="selectedUser">
                    <div class="chat-header">
                        <el-avatar :size="40" :src="selectedUser.avatar" />
                        <div class="user-info">
                            <h3>{{ selectedUser.username }}</h3>
                            <span class="online-status" :class="{ online: selectedUser.online }">
                                {{ selectedUser.online ? '在线' : '离线' }}
                            </span>
                        </div>
                    </div>
                    
                    <div class="message-list" ref="messageListRef">
                        <div v-for="msg in messages" :key="msg.id" 
                             :class="['message-item', { 'message-self': msg.senderId === currentUserId }]">
                            <el-avatar v-if="!msg.senderId === currentUserId" :size="40" :src="msg.senderAvatar" />
                            <div class="message-bubble">
                                <p>{{ msg.content }}</p>
                                <span class="message-time">{{ formatMessageTime(msg.createTime) }}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="message-input">
                        <el-input
                            v-model="newMessage"
                            placeholder="输入消息..."
                            clearable
                            @keyup.enter="sendMessage"
                        >
                            <template #append>
                                <el-button :icon="Send" @click="sendMessage" />
                            </template>
                        </el-input>
                    </div>
                </div>
                
                <div class="empty-chat" v-else>
                    <el-empty description="选择一位用户开始聊天" />
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';
import { ElMessage } from 'element-plus';
import messageApi from '@/api/message';

const conversations = ref([]);
const messages = ref([]);
const selectedUser = ref(null);
const selectedUserId = ref(null);
const newMessage = ref('');
const messageListRef = ref(null);
const currentUserId = ref(null);

const selectConversation = async (conv) => {
    selectedUser.value = conv;
    selectedUserId.value = conv.userId;
    await loadMessages(conv.userId);
    await markAsRead(conv.userId);
};

const loadConversations = async () => {
    try {
        const res = await messageApi.getConversations({ page: 0, size: 50 });
        conversations.value = res.data.data?.records || [];
    } catch (error) {
        ElMessage.error('加载会话列表失败');
    }
};

const loadMessages = async (targetUserId) => {
    try {
        const res = await messageApi.getMessages(targetUserId, { page: 0, size: 50 });
        messages.value = res.data.data?.records || [];
        await nextTick();
        scrollToBottom();
    } catch (error) {
        ElMessage.error('加载消息失败');
    }
};

const sendMessage = async () => {
    if (!newMessage.value.trim() || !selectedUserId.value) return;
    
    try {
        await messageApi.send({
            targetUserId: selectedUserId.value,
            content: newMessage.value
        });
        
        messages.value.push({
            senderId: currentUserId.value,
            content: newMessage.value,
            createTime: new Date()
        });
        
        newMessage.value = '';
        await nextTick();
        scrollToBottom();
    } catch (error) {
        ElMessage.error('发送失败');
    }
};

const markAsRead = async (targetUserId) => {
    try {
        await messageApi.markAsRead(targetUserId);
        const conv = conversations.value.find(c => c.userId === targetUserId);
        if (conv) conv.unreadCount = 0;
    } catch (error) {
        console.error('标记已读失败:', error);
    }
};

const scrollToBottom = () => {
    if (messageListRef.value) {
        messageListRef.value.scrollTop = messageListRef.value.scrollHeight;
    }
};

const formatDate = (date) => {
    if (!date) return '';
    const now = new Date();
    const time = new Date(date);
    const diff = now - time;
    
    if (diff < 86400000) return time.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`;
    return time.toLocaleDateString('zh-CN');
};

const formatMessageTime = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
};

onMounted(async () => {
    await loadConversations();
});
</script>

<style scoped>
.messages-page {
    padding: 24px;
    height: calc(100vh - 84px);
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    height: 100%;
}

.message-layout {
    display: flex;
    height: 100%;
    background: #fff;
    border-radius: 8px;
    overflow: hidden;
}

.conversation-list {
    width: 360px;
    border-right: 1px solid #eee;
    display: flex;
    flex-direction: column;
}

.list-header {
    padding: 20px;
    border-bottom: 1px solid #eee;
}

.list-header h2 {
    margin: 0;
}

.conversations {
    flex: 1;
    overflow-y: auto;
}

.conversation-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    cursor: pointer;
    transition: background 0.3s;
}

.conversation-item:hover {
    background: #f5f7fa;
}

.conversation-item.active {
    background: #e6f7ff;
}

.conv-info {
    flex: 1;
    overflow: hidden;
}

.conv-header {
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
}

.conv-header h3 {
    margin: 0;
    font-size: 15px;
}

.conv-time {
    color: #999;
    font-size: 12px;
}

.last-message {
    color: #999;
    font-size: 13px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    margin: 0;
}

.chat-window {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.chat-header {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    border-bottom: 1px solid #eee;
}

.user-info h3 {
    margin: 0;
    font-size: 16px;
}

.online-status {
    font-size: 12px;
    color: #999;
}

.online-status.online {
    color: #52c41a;
}

.message-list {
    flex: 1;
    padding: 20px;
    overflow-y: auto;
    background: #f5f7fa;
}

.message-item {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    margin-bottom: 16px;
}

.message-item.message-self {
    flex-direction: row-reverse;
}

.message-bubble {
    background: #fff;
    padding: 12px 16px;
    border-radius: 8px;
    max-width: 60%;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.message-self .message-bubble {
    background: #1890ff;
    color: #fff;
}

.message-bubble p {
    margin: 0 0 4px;
}

.message-time {
    font-size: 12px;
    opacity: 0.7;
}

.message-input {
    padding: 16px 20px;
    border-top: 1px solid #eee;
}

.empty-chat {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
}
</style>
