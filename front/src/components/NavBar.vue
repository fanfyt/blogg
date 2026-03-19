<template>
    <el-header class="header">
        <div class="header-content">
            <div class="logo" @click="$router.push('/')">
                <el-icon><Reading /></el-icon>
                <span>我的博客</span>
            </div>
            
            <div class="search-box">
                <el-input
                    v-model="searchKeyword"
                    placeholder="搜索文章、用户、标签..."
                    clearable
                    @keyup.enter="handleSearch"
                >
                    <template #prefix>
                        <el-icon><Search /></el-icon>
                    </template>
                </el-input>
            </div>
            
            <div class="nav-links">
                <el-menu mode="horizontal" :ellipsis="false" router>
                    <el-menu-item index="/">
                        <el-icon><HomeFilled /></el-icon>
                        <span>首页</span>
                    </el-menu-item>
                    
                    <template v-if="isLoggedIn">
                        <el-menu-item index="/edit-article">
                            <el-icon><Edit /></el-icon>
                            <span>写文章</span>
                        </el-menu-item>
                        
                        <el-menu-item index="/notifications">
                            <el-badge :value="notificationCount" :hidden="notificationCount === 0">
                                <el-icon><Bell /></el-icon>
                                <span>通知</span>
                            </el-badge>
                        </el-menu-item>
                        
                        <el-menu-item index="/messages">
                            <el-badge :value="messageCount" :hidden="messageCount === 0">
                                <el-icon><ChatDotRound /></el-icon>
                                <span>私信</span>
                            </el-badge>
                        </el-menu-item>
                        
                        <el-dropdown @command="handleCommand">
                            <div class="user-menu">
                                <el-avatar :size="32" :src="currentUser.avatar" />
                                <span class="username">{{ currentUser.username }}</span>
                            </div>
                            <template #dropdown>
                                <el-dropdown-menu>
                                    <el-dropdown-item command="profile">
                                        <el-icon><User /></el-icon>
                                        个人中心
                                    </el-dropdown-item>
                                    <el-dropdown-item command="drafts">
                                        <el-icon><Document /></el-icon>
                                        草稿箱
                                    </el-dropdown-item>
                                    <el-dropdown-item command="favorites">
                                        <el-icon><Star /></el-icon>
                                        收藏夹
                                    </el-dropdown-item>
                                    <el-dropdown-item command="following">
                                        <el-icon><UserFilled /></el-icon>
                                        关注列表
                                    </el-dropdown-item>
                                    <el-dropdown-item divided command="logout">
                                        <el-icon><SwitchButton /></el-icon>
                                        退出登录
                                    </el-dropdown-item>
                                </el-dropdown-menu>
                            </template>
                        </el-dropdown>
                    </template>
                    
                    <template v-else>
                        <el-menu-item index="/login">
                            <el-icon><User /></el-icon>
                            <span>登录</span>
                        </el-menu-item>
                        <el-menu-item index="/register">
                            <el-icon><UserPlus /></el-icon>
                            <span>注册</span>
                        </el-menu-item>
                    </template>
                </el-menu>
            </div>
        </div>
    </el-header>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import authApi from '@/api/auth';
import notificationApi from '@/api/notification';
import messageApi from '@/api/message';

const router = useRouter();
const store = useStore();

const searchKeyword = ref('');

const isLoggedIn = computed(() => !!store.state.user.token);
const currentUser = computed(() => store.state.user.currentUser || {});
const notificationCount = ref(0);
const messageCount = ref(0);

const handleSearch = () => {
    if (searchKeyword.value.trim()) {
        router.push({ path: '/search', query: { q: searchKeyword.value } });
    }
};

const handleCommand = async (command) => {
    switch (command) {
        case 'profile':
            router.push('/profile');
            break;
        case 'drafts':
            router.push('/drafts');
            break;
        case 'favorites':
            router.push('/favorites');
            break;
        case 'following':
            router.push('/following');
            break;
        case 'logout':
            await authApi.logout();
            store.commit('user/SET_TOKEN', null);
            store.commit('user/SET_CURRENT_USER', null);
            localStorage.removeItem('token');
            router.push('/');
            break;
    }
};

const loadUnreadCounts = async () => {
    if (!isLoggedIn.value) return;
    
    try {
        const [notifRes, msgRes] = await Promise.all([
            notificationApi.getUnreadCount(),
            messageApi.getUnreadCount()
        ]);
        notificationCount.value = notifRes.data.data || 0;
        messageCount.value = msgRes.data.data || 0;
    } catch (error) {
        console.error('加载未读消息失败:', error);
    }
};

onMounted(() => {
    loadUnreadCounts();
});
</script>

<style scoped>
.header {
    background: #fff;
    border-bottom: 1px solid #e6e6e6;
    padding: 0;
}

.header-content {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    height: 100%;
    gap: 24px;
}

.logo {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 20px;
    font-weight: bold;
    color: #1890ff;
    cursor: pointer;
}

.search-box {
    flex: 1;
    max-width: 400px;
}

.nav-links {
    flex: 1;
}

.nav-links :deep(.el-menu) {
    border: none;
    justify-content: flex-end;
}

.user-menu {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
}

.username {
    font-size: 14px;
}
</style>
