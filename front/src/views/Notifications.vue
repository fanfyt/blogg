<template>
    <div class="notifications-page">
        <div class="container">
            <el-card>
                <template #header>
                    <div class="card-header">
                        <h2>消息通知</h2>
                        <div class="actions">
                            <el-button @click="markAllAsRead" :disabled="notifications.length === 0">
                                全部已读
                            </el-button>
                            <el-button @click="clearAll" :disabled="notifications.length === 0">
                                清空全部
                            </el-button>
                        </div>
                    </div>
                </template>
                
                <div class="notification-list">
                    <div v-for="notif in notifications" :key="notif.id" 
                         :class="['notification-item', { unread: !notif.read }]">
                        <div class="notif-icon">
                            <el-icon :size="24" v-if="notif.type === 'LIKE'"><Star /></el-icon>
                            <el-icon :size="24" v-else-if="notif.type === 'COMMENT'"><ChatDotSquare /></el-icon>
                            <el-icon :size="24" v-else-if="notif.type === 'FOLLOW'"><User /></el-icon>
                            <el-icon :size="24" v-else-if="notif.type === 'SYSTEM'"><Bell /></el-icon>
                            <el-icon :size="24" v-else><Message /></el-icon>
                        </div>
                        
                        <div class="notif-content">
                            <p class="notif-text">{{ notif.content }}</p>
                            <p class="notif-time">{{ formatDate(notif.createTime) }}</p>
                        </div>
                        
                        <div class="notif-action">
                            <el-button v-if="!notif.read" type="primary" size="small" @click="markAsRead(notif.id)">
                                标记已读
                            </el-button>
                            <el-button type="danger" size="small" @click="deleteNotification(notif.id)">
                                删除
                            </el-button>
                        </div>
                    </div>
                    
                    <el-empty v-if="notifications.length === 0" description="暂无通知" />
                </div>
                
                <div v-if="total > pageSize" class="pagination">
                    <el-pagination
                        v-model:current-page="currentPage"
                        :page-size="pageSize"
                        :total="total"
                        layout="prev, pager, next"
                        @current-change="loadNotifications"
                    />
                </div>
            </el-card>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import notificationApi from '@/api/notification';

const notifications = ref([]);
const currentPage = ref(1);
const pageSize = ref(20);
const total = ref(0);

const loadNotifications = async () => {
    try {
        const res = await notificationApi.getList({
            page: currentPage.value - 1,
            size: pageSize.value
        });
        notifications.value = res.data.data?.records || [];
        total.value = res.data.data?.total || 0;
    } catch (error) {
        ElMessage.error('加载通知失败');
    }
};

const markAsRead = async (id) => {
    try {
        await notificationApi.markAsRead([id]);
        const notif = notifications.value.find(n => n.id === id);
        if (notif) notif.read = true;
        ElMessage.success('已标记为已读');
    } catch (error) {
        ElMessage.error('操作失败');
    }
};

const markAllAsRead = async () => {
    try {
        await notificationApi.markAllAsRead();
        notifications.value.forEach(n => n.read = true);
        ElMessage.success('全部标记为已读');
    } catch (error) {
        ElMessage.error('操作失败');
    }
};

const deleteNotification = async (id) => {
    try {
        await ElMessageBox.confirm('确认删除该通知吗？', '提示', { type: 'warning' });
        await notificationApi.delete(id);
        notifications.value = notifications.value.filter(n => n.id !== id);
        ElMessage.success('删除成功');
    } catch (error) {
        if (error !== 'cancel') {
            ElMessage.error('删除失败');
        }
    }
};

const clearAll = async () => {
    try {
        await ElMessageBox.confirm('确认清空所有通知吗？', '警告', { type: 'warning' });
        const ids = notifications.value.map(n => n.id);
        await Promise.all(ids.map(id => notificationApi.delete(id)));
        notifications.value = [];
        ElMessage.success('清空成功');
    } catch (error) {
        if (error !== 'cancel') {
            ElMessage.error('操作失败');
        }
    }
};

const formatDate = (date) => {
    if (!date) return '';
    const now = new Date();
    const time = new Date(date);
    const diff = now - time;
    
    if (diff < 60000) return '刚刚';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`;
    if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`;
    
    return time.toLocaleDateString('zh-CN');
};

onMounted(() => {
    loadNotifications();
});
</script>

<style scoped>
.notifications-page {
    padding: 24px;
}

.container {
    max-width: 800px;
    margin: 0 auto;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.card-header h2 {
    margin: 0;
}

.notification-list {
    display: flex;
    flex-direction: column;
}

.notification-item {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 16px;
    border-bottom: 1px solid #eee;
    transition: background 0.3s;
}

.notification-item:hover {
    background: #f5f7fa;
}

.notification-item.unread {
    background: #e6f7ff;
}

.notif-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #f0f2f5;
    color: #1890ff;
}

.notif-content {
    flex: 1;
}

.notif-text {
    margin-bottom: 4px;
    color: #333;
}

.notif-time {
    color: #999;
    font-size: 13px;
}

.notif-action {
    display: flex;
    gap: 8px;
}

.pagination {
    margin-top: 24px;
    text-align: center;
}
</style>
