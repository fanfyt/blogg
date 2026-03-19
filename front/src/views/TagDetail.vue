<template>
    <div class="tag-detail-page">
        <div class="container">
            <el-card>
                <template #header>
                    <div class="card-header">
                        <el-page-header @back="$router.back()">
                            <template #content>
                                <div class="header-content">
                                    <el-tag size="large">{{ tagName }}</el-tag>
                                    <span class="article-count">{{ total }} 篇文章</span>
                                </div>
                            </template>
                        </el-page-header>
                    </div>
                </template>
                
                <div class="article-list" v-loading="loading">
                    <div v-for="article in articles" :key="article.id" class="article-item">
                        <h3 @click="$router.push(`/article/${article.id}`)">{{ article.title }}</h3>
                        <p class="summary">{{ article.summary || article.content?.substring(0, 150) }}...</p>
                        <div class="meta">
                            <el-avatar :size="20" :src="article.author?.avatar" />
                            <span>{{ article.author?.username }}</span>
                            <span><el-icon><View /></el-icon> {{ article.viewCount || 0 }}</span>
                            <span><el-icon><Star /></el-icon> {{ article.likeCount || 0 }}</span>
                            <span>{{ formatDate(article.createTime) }}</span>
                        </div>
                    </div>
                    
                    <el-empty v-if="articles.length === 0 && !loading" description="该标签下暂无文章" />
                </div>
                
                <div v-if="total > pageSize" class="pagination">
                    <el-pagination
                        v-model:current-page="currentPage"
                        :page-size="pageSize"
                        :total="total"
                        layout="prev, pager, next"
                        @current-change="loadArticles"
                    />
                </div>
            </el-card>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import tagApi from '@/api/tag';

const route = useRoute();
const tagName = ref('');
const articles = ref([]);
const loading = ref(false);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);

const loadArticles = async () => {
    loading.value = true;
    try {
        const res = await tagApi.getArticles(route.params.id, {
            page: currentPage.value - 1,
            size: pageSize.value
        });
        articles.value = res.data.data?.records || [];
        total.value = res.data.data?.total || 0;
        if (res.data.data?.tagName) {
            tagName.value = res.data.data.tagName;
        }
    } catch (error) {
        ElMessage.error('加载文章失败');
    } finally {
        loading.value = false;
    }
};

const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('zh-CN');
};

onMounted(() => {
    loadArticles();
});
</script>

<style scoped>
.tag-detail-page {
    padding: 24px;
}

.container {
    max-width: 900px;
    margin: 0 auto;
}

.card-header {
    padding: 12px 0;
}

.header-content {
    display: flex;
    align-items: center;
    gap: 12px;
}

.article-count {
    color: #999;
    font-size: 14px;
}

.article-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
    min-height: 300px;
}

.article-item {
    padding: 20px 0;
    border-bottom: 1px solid #eee;
}

.article-item h3 {
    color: #1890ff;
    margin-bottom: 8px;
    cursor: pointer;
    font-size: 18px;
}

.article-item h3:hover {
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

.pagination {
    margin-top: 24px;
    text-align: center;
}
</style>
