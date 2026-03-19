<template>
    <div class="search-page">
        <div class="container">
            <div class="search-header">
                <el-input
                    v-model="keyword"
                    placeholder="搜索文章、用户、标签"
                    size="large"
                    clearable
                    @keyup.enter="handleSearch"
                >
                    <template #prefix>
                        <el-icon><Search /></el-icon>
                    </template>
                    <template #append>
                        <el-button :icon="Search" @click="handleSearch">搜索</el-button>
                    </template>
                </el-input>
                
                <div class="filter-tabs">
                    <el-radio-group v-model="searchType" size="large" @change="handleSearch">
                        <el-radio-button label="article">文章</el-radio-button>
                        <el-radio-button label="user">用户</el-radio-button>
                        <el-radio-button label="tag">标签</el-radio-button>
                    </el-radio-group>
                </div>
            </div>
            
            <div class="search-results">
                <div v-loading="loading">
                    <div v-if="results.length > 0" class="result-list">
                        <div v-for="item in results" :key="item.id" class="result-item">
                            <template v-if="searchType === 'article'">
                                <h3 @click="$router.push(`/article/${item.id}`)">{{ item.title }}</h3>
                                <p class="summary">{{ item.summary || item.content?.substring(0, 150) }}...</p>
                                <div class="meta">
                                    <el-avatar :size="20" :src="item.author?.avatar" />
                                    <span>{{ item.author?.username }}</span>
                                    <span><el-icon><View /></el-icon> {{ item.viewCount || 0 }}</span>
                                    <span><el-icon><Star /></el-icon> {{ item.likeCount || 0 }}</span>
                                    <span>{{ formatDate(item.createTime) }}</span>
                                </div>
                            </template>
                            
                            <template v-if="searchType === 'user'">
                                <el-avatar :size="50" :src="item.avatar" />
                                <div class="user-info">
                                    <h3>{{ item.username }}</h3>
                                    <p>{{ item.bio || '暂无签名' }}</p>
                                    <div class="stats">
                                        <span>文章 {{ item.articleCount || 0 }}</span>
                                        <span>粉丝 {{ item.followerCount || 0 }}</span>
                                    </div>
                                </div>
                                <el-button 
                                    v-if="item.id !== currentUserId" 
                                    type="primary" 
                                    size="small"
                                    @click="toggleFollow(item)"
                                >
                                    {{ item.isFollowed ? '已关注' : '关注' }}
                                </el-button>
                            </template>
                            
                            <template v-if="searchType === 'tag'">
                                <el-tag size="large" effect="plain">{{ item.name }}</el-tag>
                                <div class="tag-info">
                                    <span>{{ item.articleCount || 0 }} 篇文章</span>
                                </div>
                            </template>
                        </div>
                    </div>
                    
                    <el-empty v-else-if="!loading && searched" description="未找到相关内容" />
                </div>
            </div>
            
            <div v-if="total > pageSize && results.length > 0" class="pagination">
                <el-pagination
                    v-model:current-page="currentPage"
                    :page-size="pageSize"
                    :total="total"
                    layout="prev, pager, next"
                    @current-change="handleSearch"
                />
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useStore } from 'vuex';
import { ElMessage } from 'element-plus';
import searchApi from '@/api/search';
import followApi from '@/api/follow';

const route = useRoute();
const store = useStore();

const keyword = ref(route.query.q || '');
const searchType = ref('article');
const results = ref([]);
const loading = ref(false);
const searched = ref(false);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);
const currentUserId = ref(store.state.user.currentUser?.id);

const handleSearch = async () => {
    if (!keyword.value.trim()) {
        ElMessage.warning('请输入搜索关键词');
        return;
    }
    
    loading.value = true;
    searched.value = true;
    
    try {
        const res = await searchApi.search({
            q: keyword.value,
            type: searchType.value,
            page: currentPage.value - 1,
            size: pageSize.value
        });
        results.value = res.data.data?.records || [];
        total.value = res.data.data?.total || 0;
    } catch (error) {
        ElMessage.error('搜索失败');
    } finally {
        loading.value = false;
    }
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

const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('zh-CN');
};

onMounted(() => {
    if (route.query.q) {
        handleSearch();
    }
});
</script>

<style scoped>
.search-page {
    padding: 24px;
}

.container {
    max-width: 900px;
    margin: 0 auto;
}

.search-header {
    margin-bottom: 24px;
}

.search-header :deep(.el-input__wrapper) {
    border-radius: 24px;
}

.filter-tabs {
    margin-top: 16px;
    text-align: center;
}

.result-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.result-item {
    padding: 20px;
    background: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.result-item h3 {
    color: #1890ff;
    margin-bottom: 8px;
    cursor: pointer;
}

.result-item h3:hover {
    text-decoration: underline;
}

.summary {
    color: #666;
    font-size: 14px;
    margin-bottom: 12px;
    line-height: 1.6;
}

.meta {
    display: flex;
    align-items: center;
    gap: 12px;
    color: #999;
    font-size: 13px;
}

.user-info {
    display: inline-flex;
    flex-direction: column;
    gap: 4px;
    padding: 0 12px;
    flex: 1;
}

.stats {
    color: #999;
    font-size: 13px;
}

.tag-info {
    display: inline-block;
    padding: 0 12px;
    color: #666;
}

.pagination {
    margin-top: 24px;
    text-align: center;
}
</style>
