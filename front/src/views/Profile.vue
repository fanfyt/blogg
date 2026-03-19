<template>
    <div class="profile-page">
        <div class="container">
            <el-card class="profile-card">
                <div class="profile-header">
                    <div class="avatar-section">
                        <el-avatar :size="100" :src="userForm.avatar" />
                        <el-upload
                            class="avatar-uploader"
                            :show-file-list="false"
                            :before-upload="handleAvatarUpload"
                        >
                            <el-button type="primary" size="small" icon="Upload">
                                更换头像
                            </el-button>
                        </el-upload>
                    </div>
                    
                    <div class="info-section">
                        <h2>{{ userForm.username }}</h2>
                        <p class="bio">{{ userForm.bio || '这个人很懒，什么都没写~' }}</p>
                    </div>
                </div>
                
                <el-divider />
                
                <el-tabs v-model="activeTab">
                    <el-tab-pane label="个人资料" name="profile">
                        <el-form :model="userForm" label-width="100px" size="large">
                            <el-form-item label="用户名">
                                <el-input v-model="userForm.username" disabled />
                            </el-form-item>
                            <el-form-item label="昵称">
                                <el-input v-model="userForm.nickname" placeholder="请输入昵称" />
                            </el-form-item>
                            <el-form-item label="个性签名">
                                <el-input
                                    v-model="userForm.bio"
                                    type="textarea"
                                    :rows="3"
                                    placeholder="介绍一下自己吧"
                                    maxlength="100"
                                    show-word-limit
                                />
                            </el-form-item>
                            <el-form-item label="性别">
                                <el-radio-group v-model="userForm.gender">
                                    <el-radio :label="0">保密</el-radio>
                                    <el-radio :label="1">男</el-radio>
                                    <el-radio :label="2">女</el-radio>
                                </el-radio-group>
                            </el-form-item>
                            <el-form-item label="生日">
                                <el-date-picker
                                    v-model="userForm.birthday"
                                    type="date"
                                    placeholder="选择生日"
                                    style="width: 100%"
                                />
                            </el-form-item>
                            <el-form-item label="地区">
                                <el-input v-model="userForm.location" placeholder="所在城市" />
                            </el-form-item>
                            <el-form-item>
                                <el-button type="primary" @click="handleUpdateProfile" :loading="loading">
                                    保存修改
                                </el-button>
                            </el-form-item>
                        </el-form>
                    </el-tab-pane>
                    
                    <el-tab-pane label="我的文章" name="articles">
                        <div class="article-list">
                            <div v-for="article in articles" :key="article.id" class="article-item">
                                <h3 @click="$router.push(`/article/${article.id}`)">{{ article.title }}</h3>
                                <p class="meta">
                                    <span>发布于 {{ formatDate(article.createTime) }}</span>
                                    <span><el-icon><View /></el-icon> {{ article.viewCount || 0 }}</span>
                                    <span><el-icon><Star /></el-icon> {{ article.likeCount || 0 }}</span>
                                </p>
                            </div>
                            <el-empty v-if="articles.length === 0" description="还没有发表文章" />
                        </div>
                    </el-tab-pane>
                    
                    <el-tab-pane :label="`关注 ${followCount.following}`" name="following">
                        <div class="user-list">
                            <div v-for="user in followingList" :key="user.id" class="user-item">
                                <el-avatar :src="user.avatar" />
                                <div class="user-info">
                                    <h4>{{ user.username }}</h4>
                                    <p>{{ user.bio || '暂无签名' }}</p>
                                </div>
                                <el-button size="small" @click="unfollow(user.id)">取消关注</el-button>
                            </div>
                        </div>
                    </el-tab-pane>
                    
                    <el-tab-pane :label="`粉丝 ${followCount.followers}`" name="followers">
                        <div class="user-list">
                            <div v-for="user in followersList" :key="user.id" class="user-item">
                                <el-avatar :src="user.avatar" />
                                <div class="user-info">
                                    <h4>{{ user.username }}</h4>
                                    <p>{{ user.bio || '暂无签名' }}</p>
                                </div>
                                <el-button size="small" type="primary" @click="followBack(user.id)">
                                    {{ user.isFollowed ? '已互关' : '回关' }}
                                </el-button>
                            </div>
                        </div>
                    </el-tab-pane>
                </el-tabs>
            </el-card>
        </div>
    </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { useStore } from 'vuex';
import userApi from '@/api/user';
import followApi from '@/api/follow';
import articleApi from '@/api/article';

const store = useStore();
const activeTab = ref('profile');
const loading = ref(false);

const userForm = reactive({
    username: '',
    nickname: '',
    avatar: '',
    bio: '',
    gender: 0,
    birthday: '',
    location: ''
});

const articles = ref([]);
const followingList = ref([]);
const followersList = ref([]);
const followCount = reactive({
    following: 0,
    followers: 0
});

const handleAvatarUpload = async (file) => {
    try {
        const res = await userApi.uploadAvatar(file);
        userForm.avatar = res.data.data;
        ElMessage.success('头像上传成功');
    } catch (error) {
        ElMessage.error('头像上传失败');
    }
};

const handleUpdateProfile = async () => {
    loading.value = true;
    try {
        await userApi.updateProfile(userForm);
        ElMessage.success('资料更新成功');
        store.commit('user/SET_CURRENT_USER', { ...userForm });
    } catch (error) {
        ElMessage.error('资料更新失败');
    } finally {
        loading.value = false;
    }
};

const loadUserProfile = async () => {
    try {
        const res = await userApi.getCurrentUser();
        const data = res.data.data;
        Object.assign(userForm, data);
    } catch (error) {
        ElMessage.error('加载用户信息失败');
    }
};

const loadMyArticles = async () => {
    try {
        const res = await articleApi.getMyArticles({ page: 0, size: 10 });
        articles.value = res.data.data?.records || [];
    } catch (error) {
        console.error('加载文章失败:', error);
    }
};

const loadFollowList = async () => {
    try {
        const [followingRes, followersRes] = await Promise.all([
            followApi.getFollowing('me', { page: 0, size: 20 }),
            followApi.getFollowers('me', { page: 0, size: 20 })
        ]);
        followingList.value = followingRes.data.data?.records || [];
        followersList.value = followersRes.data.data?.records || [];
        followCount.following = followingRes.data.data?.total || 0;
        followCount.followers = followersRes.data.data?.total || 0;
    } catch (error) {
        console.error('加载关注列表失败:', error);
    }
};

const unfollow = async (userId) => {
    try {
        await followApi.unfollow(userId);
        ElMessage.success('已取消关注');
        loadFollowList();
    } catch (error) {
        ElMessage.error('操作失败');
    }
};

const followBack = async (userId) => {
    try {
        await followApi.follow(userId);
        ElMessage.success('已关注');
        loadFollowList();
    } catch (error) {
        ElMessage.error('操作失败');
    }
};

const formatDate = (date) => {
    if (!date) return '';
    return new Date(date).toLocaleDateString('zh-CN');
};

onMounted(() => {
    loadUserProfile();
    loadMyArticles();
    loadFollowList();
});
</script>

<style scoped>
.profile-page {
    padding: 24px;
}

.container {
    max-width: 900px;
    margin: 0 auto;
}

.profile-card {
    margin-bottom: 24px;
}

.profile-header {
    display: flex;
    gap: 32px;
    padding: 24px 0;
}

.avatar-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
}

.info-section h2 {
    margin-bottom: 8px;
    color: #333;
}

.bio {
    color: #666;
    font-size: 14px;
}

.article-item {
    padding: 16px 0;
    border-bottom: 1px solid #eee;
    cursor: pointer;
}

.article-item h3 {
    color: #333;
    margin-bottom: 8px;
}

.article-item h3:hover {
    color: #1890ff;
}

.meta {
    display: flex;
    gap: 16px;
    color: #999;
    font-size: 13px;
}

.user-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.user-item {
    display: flex;
    align-items: center;
    gap: 16px;
    padding: 12px;
    border: 1px solid #eee;
    border-radius: 8px;
}

.user-info {
    flex: 1;
}

.user-info h4 {
    margin-bottom: 4px;
}

.user-info p {
    color: #999;
    font-size: 13px;
}
</style>
