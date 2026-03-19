<template>
    <div class="drafts-page">
        <div class="container">
            <el-card>
                <template #header>
                    <div class="card-header">
                        <h2>草稿箱</h2>
                        <el-button type="primary" @click="$router.push('/edit-article')">
                            <el-icon><Edit /></el-icon>
                            写文章
                        </el-button>
                    </div>
                </template>
                
                <div class="draft-list">
                    <div v-for="draft in drafts" :key="draft.id" class="draft-item">
                        <div class="draft-content">
                            <h3>{{ draft.title || '无标题' }}</h3>
                            <p class="excerpt">{{ draft.content?.substring(0, 100) || '无内容' }}...</p>
                            <div class="meta">
                                <span>最后保存于 {{ formatDate(draft.updateTime) }}</span>
                            </div>
                        </div>
                        <div class="draft-actions">
                            <el-button type="primary" @click="editDraft(draft)">
                                <el-icon><Edit /></el-icon>
                                编辑
                            </el-button>
                            <el-button @click="publishDraft(draft)">
                                <el-icon><Upload /></el-icon>
                                发布
                            </el-button>
                            <el-button type="danger" @click="deleteDraft(draft.id)">
                                <el-icon><Delete /></el-icon>
                                删除
                            </el-button>
                        </div>
                    </div>
                    
                    <el-empty v-if="drafts.length === 0" description="暂无草稿">
                        <el-button type="primary" @click="$router.push('/edit-article')">
                            开始写作
                        </el-button>
                    </el-empty>
                </div>
                
                <div v-if="total > pageSize" class="pagination">
                    <el-pagination
                        v-model:current-page="currentPage"
                        :page-size="pageSize"
                        :total="total"
                        layout="prev, pager, next"
                        @current-change="loadDrafts"
                    />
                </div>
            </el-card>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import draftApi from '@/api/draft';
import articleApi from '@/api/article';

const router = useRouter();

const drafts = ref([]);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);

const loadDrafts = async () => {
    try {
        const res = await draftApi.getList({
            page: currentPage.value - 1,
            size: pageSize.value
        });
        drafts.value = res.data.data?.records || [];
        total.value = res.data.data?.total || 0;
    } catch (error) {
        ElMessage.error('加载草稿失败');
    }
};

const editDraft = (draft) => {
    router.push({
        path: '/edit-article',
        query: { draftId: draft.id }
    });
};

const publishDraft = async (draft) => {
    try {
        await ElMessageBox.confirm('确认发布该文章吗？', '提示', {
            type: 'warning'
        });
        
        await articleApi.create({
            title: draft.title,
            content: draft.content,
            summary: draft.content?.substring(0, 200)
        });
        
        await draftApi.delete(draft.id);
        ElMessage.success('发布成功');
        loadDrafts();
    } catch (error) {
        if (error !== 'cancel') {
            ElMessage.error('发布失败');
        }
    }
};

const deleteDraft = async (id) => {
    try {
        await ElMessageBox.confirm('确认删除该草稿吗？', '警告', {
            type: 'warning'
        });
        
        await draftApi.delete(id);
        ElMessage.success('删除成功');
        loadDrafts();
    } catch (error) {
        if (error !== 'cancel') {
            ElMessage.error('删除失败');
        }
    }
};

const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleString('zh-CN');
};

onMounted(() => {
    loadDrafts();
});
</script>

<style scoped>
.drafts-page {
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

.draft-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.draft-item {
    display: flex;
    justify-content: space-between;
    padding: 20px;
    border: 1px solid #eee;
    border-radius: 8px;
    transition: box-shadow 0.3s;
}

.draft-item:hover {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.draft-content {
    flex: 1;
}

.draft-content h3 {
    margin-bottom: 8px;
    color: #333;
}

.excerpt {
    color: #666;
    font-size: 14px;
    margin-bottom: 8px;
}

.meta {
    color: #999;
    font-size: 13px;
}

.draft-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-left: 16px;
}

.pagination {
    margin-top: 24px;
    text-align: center;
}
</style>
