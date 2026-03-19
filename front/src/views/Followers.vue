<template>
    <div class="followers-page">
        <div class="container">
            <el-card>
                <template #header>
                    <div class="card-header">
                        <h2>我的粉丝</h2>
                        <el-input
                            v-model="searchText"
                            placeholder="搜索粉丝"
                            clearable
                            style="width: 200px"
                            @input="filterUsers"
                        />
                    </div>
                </template>
                
                <div class="user-list">
                    <div v-for="user in filteredUsers" :key="user.id" class="user-item">
                        <el-avatar :size="60" :src="user.avatar" />
                        <div class="user-info">
                            <h3>{{ user.username }}</h3>
                            <p class="bio">{{ user.bio || '暂无签名' }}</p>
                            <div class="stats">
                                <span>文章 {{ user.articleCount || 0 }}</span>
                                <span>粉丝 {{ user.followerCount || 0 }}</span>
                            </div>
                        </div>
                        <div class="actions">
                            <el-button @click="$router.push(`/profile/${user.id}`)">
                                查看主页
                            </el-button>
                            <el-button 
                                :type="user.isFollowed ? 'success' : 'primary'" 
                                @click="toggleFollow(user)"
                            >
                                {{ user.isFollowed ? '已互关' : '回关' }}
                            </el-button>
                        </div>
                    </div>
                    
                    <el-empty v-if="filteredUsers.length === 0" :description="searchText ? '未找到匹配的粉丝' : '还没有粉丝'" />
                </div>
                
                <div v-if="total > pageSize" class="pagination">
                    <el-pagination
                        v-model:current-page="currentPage"
                        :page-size="pageSize"
                        :total="total"
                        layout="prev, pager, next"
                        @current-change="loadFollowers"
                    />
                </div>
            </el-card>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import followApi from '@/api/follow';

const users = ref([]);
const searchText = ref('');
const currentPage = ref(1);
const pageSize = ref(20);
const total = ref(0);

const filteredUsers = computed(() => {
    if (!searchText.value.trim()) return users.value;
    return users.value.filter(u => 
        u.username.toLowerCase().includes(searchText.value.toLowerCase())
    );
});

const loadFollowers = async () => {
    try {
        const res = await followApi.getFollowers('me', {
            page: currentPage.value - 1,
            size: pageSize.value
        });
        users.value = res.data.data?.records || [];
        total.value = res.data.data?.total || 0;
    } catch (error) {
        ElMessage.error('加载粉丝列表失败');
    }
};

const filterUsers = () => {
    searchText.value = searchText.value.trim();
};

const toggleFollow = async (user) => {
    try {
        if (user.isFollowed) {
            await followApi.unfollow(user.id);
            user.isFollowed = false;
            ElMessage.success('已取消关注');
        } else {
            await followApi.follow(user.id);
            user.isFollowed = true;
            ElMessage.success('已关注');
        }
    } catch (error) {
        ElMessage.error('操作失败');
    }
};

onMounted(() => {
    loadFollowers();
});
</script>

<style scoped>
.followers-page {
    padding: 24px;
}

.container {
    max-width: 900px;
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

.user-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.user-item {
    display: flex;
    align-items: center;
    gap: 20px;
    padding: 16px;
    border: 1px solid #eee;
    border-radius: 8px;
    transition: box-shadow 0.3s;
}

.user-item:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.user-info {
    flex: 1;
}

.user-info h3 {
    margin-bottom: 4px;
    color: #333;
}

.bio {
    color: #999;
    font-size: 14px;
    margin-bottom: 8px;
}

.stats {
    display: flex;
    gap: 16px;
    color: #999;
    font-size: 13px;
}

.actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.pagination {
    margin-top: 24px;
    text-align: center;
}
</style>
