<template>
    <div class="tags-page">
        <div class="container">
            <el-card>
                <template #header>
                    <div class="card-header">
                        <h2>标签广场</h2>
                        <el-input
                            v-model="searchText"
                            placeholder="搜索标签"
                            clearable
                            style="width: 250px"
                            @input="searchTags"
                        >
                            <template #prefix>
                                <el-icon><Search /></el-icon>
                            </template>
                        </el-input>
                    </div>
                </template>
                
                <div class="tag-cloud">
                    <div v-for="tag in tags" :key="tag.id" class="tag-item">
                        <el-tag 
                            :size="getTagSize(tag.articleCount)" 
                            effect="plain"
                            @click="viewTagDetail(tag.id)"
                        >
                            {{ tag.name }}
                        </el-tag>
                        <span class="article-count">{{ tag.articleCount }} 篇文章</span>
                    </div>
                </div>
                
                <div v-if="total > pageSize" class="pagination">
                    <el-pagination
                        v-model:current-page="currentPage"
                        :page-size="pageSize"
                        :total="total"
                        layout="prev, pager, next"
                        @current-change="loadTags"
                    />
                </div>
            </el-card>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import tagApi from '@/api/tag';

const router = useRouter();

const tags = ref([]);
const searchText = ref('');
const currentPage = ref(1);
const pageSize = ref(50);
const total = ref(0);

const loadTags = async () => {
    try {
        const res = await tagApi.getAll();
        tags.value = res.data.data || [];
        total.value = tags.value.length;
    } catch (error) {
        ElMessage.error('加载标签失败');
    }
};

const searchTags = async () => {
    if (!searchText.value.trim()) {
        loadTags();
        return;
    }
    
    try {
        const res = await tagApi.search({ q: searchText.value });
        tags.value = res.data.data || [];
    } catch (error) {
        ElMessage.error('搜索标签失败');
    }
};

const viewTagDetail = (tagId) => {
    router.push(`/tags/${tagId}`);
};

const getTagSize = (count) => {
    if (count >= 100) return 'large';
    if (count >= 50) return 'medium';
    return 'default';
};

onMounted(() => {
    loadTags();
});
</script>

<style scoped>
.tags-page {
    padding: 24px;
}

.container {
    max-width: 1000px;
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

.tag-cloud {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    padding: 20px 0;
}

.tag-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    transition: transform 0.3s;
}

.tag-item:hover {
    transform: scale(1.1);
}

.article-count {
    color: #999;
    font-size: 12px;
}

.pagination {
    margin-top: 24px;
    text-align: center;
}
</style>
