<template>
    <div class="favorites-page">
        <div class="container">
            <el-card>
                <template #header>
                    <div class="card-header">
                        <h2>我的收藏</h2>
                    </div>
                </template>
                
                <el-tabs v-model="activeTab">
                    <el-tab-pane label="全部收藏" name="all">
                        <div class="favorite-list">
                            <div v-for="item in favorites" :key="item.id" class="favorite-item">
                                <div class="article-info">
                                    <h3 @click="$router.push(`/article/${item.articleId}`)">
                                        {{ item.articleTitle }}
                                    </h3>
                                    <p class="excerpt">{{ item.articleSummary?.substring(0, 100) || '无摘要' }}...</p>
                                    <div class="meta">
                                        <span>收藏于 {{ formatDate(item.createTime) }}</span>
                                        <span v-if="item.folderName">
                                            <el-icon><Folder /></el-icon>
                                            {{ item.folderName }}
                                        </span>
                                    </div>
                                </div>
                                <div class="actions">
                                    <el-button type="danger" @click="removeFavorite(item.id)">
                                        <el-icon><Delete /></el-icon>
                                        取消收藏
                                    </el-button>
                                </div>
                            </div>
                            <el-empty v-if="favorites.length === 0" description="暂无收藏" />
                        </div>
                    </el-tab-pane>
                    
                    <el-tab-pane :label="`收藏夹 (${folders.length})`" name="folders">
                        <div class="folder-list">
                            <div v-for="folder in folders" :key="folder.id" class="folder-item">
                                <el-icon :size="40"><Folder /></el-icon>
                                <h3>{{ folder.name }}</h3>
                                <p>{{ folder.count || 0 }} 篇文章</p>
                                <div class="folder-actions">
                                    <el-button size="small" @click="viewFolder(folder)">查看</el-button>
                                    <el-button size="small" type="danger" @click="deleteFolder(folder.id)">删除</el-button>
                                </div>
                            </div>
                            
                            <div class="folder-item add-folder" @click="showCreateFolder = true">
                                <el-icon :size="40"><Plus /></el-icon>
                                <h3>创建新收藏夹</h3>
                            </div>
                        </div>
                    </el-tab-pane>
                </el-tabs>
                
                <div v-if="total > pageSize && activeTab === 'all'" class="pagination">
                    <el-pagination
                        v-model:current-page="currentPage"
                        :page-size="pageSize"
                        :total="total"
                        layout="prev, pager, next"
                        @current-change="loadFavorites"
                    />
                </div>
            </el-card>
        </div>
        
        <el-dialog v-model="showCreateFolder" title="创建收藏夹" width="400px">
            <el-form :model="newFolder" label-width="80px">
                <el-form-item label="名称">
                    <el-input v-model="newFolder.name" placeholder="请输入收藏夹名称" />
                </el-form-item>
                <el-form-item label="描述">
                    <el-input v-model="newFolder.description" type="textarea" placeholder="描述一下这个收藏夹" />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="showCreateFolder = false">取消</el-button>
                <el-button type="primary" @click="createFolder">创建</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import favoriteApi from '@/api/favorite';

const activeTab = ref('all');
const favorites = ref([]);
const folders = ref([]);
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);
const showCreateFolder = ref(false);
const newFolder = reactive({
    name: '',
    description: ''
});

const loadFavorites = async () => {
    try {
        const res = await favoriteApi.getMyFavorites({
            page: currentPage.value - 1,
            size: pageSize.value
        });
        favorites.value = res.data.data?.records || [];
        total.value = res.data.data?.total || 0;
    } catch (error) {
        ElMessage.error('加载收藏失败');
    }
};

const loadFolders = async () => {
    try {
        const res = await favoriteApi.getFolders();
        folders.value = res.data.data || [];
    } catch (error) {
        console.error('加载收藏夹失败:', error);
    }
};

const removeFavorite = async (id) => {
    try {
        await ElMessageBox.confirm('确认取消收藏吗？', '提示', { type: 'warning' });
        await favoriteApi.removeFromFavorite(id);
        favorites.value = favorites.value.filter(f => f.id !== id);
        ElMessage.success('已取消收藏');
    } catch (error) {
        if (error !== 'cancel') {
            ElMessage.error('操作失败');
        }
    }
};

const createFolder = async () => {
    if (!newFolder.name.trim()) {
        ElMessage.warning('请输入收藏夹名称');
        return;
    }
    
    try {
        await favoriteApi.createFolder(newFolder);
        ElMessage.success('创建成功');
        showCreateFolder.value = false;
        newFolder.name = '';
        newFolder.description = '';
        loadFolders();
    } catch (error) {
        ElMessage.error('创建失败');
    }
};

const deleteFolder = async (id) => {
    try {
        await ElMessageBox.confirm('确认删除该收藏夹吗？', '警告', { type: 'warning' });
        await favoriteApi.delete(id);
        folders.value = folders.value.filter(f => f.id !== id);
        ElMessage.success('删除成功');
    } catch (error) {
        if (error !== 'cancel') {
            ElMessage.error('删除失败');
        }
    }
};

const viewFolder = (folder) => {
    ElMessage.info('文件夹功能开发中...');
};

const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('zh-CN');
};

onMounted(() => {
    loadFavorites();
    loadFolders();
});
</script>

<style scoped>
.favorites-page {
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

.favorite-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.favorite-item {
    display: flex;
    justify-content: space-between;
    padding: 16px;
    border: 1px solid #eee;
    border-radius: 8px;
}

.article-info h3 {
    color: #1890ff;
    margin-bottom: 8px;
    cursor: pointer;
}

.article-info h3:hover {
    text-decoration: underline;
}

.excerpt {
    color: #666;
    font-size: 14px;
    margin-bottom: 8px;
}

.meta {
    display: flex;
    gap: 16px;
    color: #999;
    font-size: 13px;
}

.folder-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 24px;
}

.folder-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 24px;
    border: 1px solid #eee;
    border-radius: 8px;
    text-align: center;
    cursor: pointer;
    transition: box-shadow 0.3s;
}

.folder-item:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.folder-item h3 {
    margin: 12px 0 4px;
}

.folder-item p {
    color: #999;
    font-size: 13px;
}

.folder-actions {
    margin-top: 12px;
    display: flex;
    gap: 8px;
}

.add-folder {
    color: #1890ff;
    border: 2px dashed #d9d9d9;
}

.add-folder:hover {
    border-color: #1890ff;
}

.pagination {
    margin-top: 24px;
    text-align: center;
}
</style>
