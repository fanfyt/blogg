import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import Register from '@/views/Register.vue';
import Login from '@/views/Login.vue';
import EditArticle from '@/views/EditArticle.vue';
import Profile from '@/views/Profile.vue';
import Drafts from '@/views/Drafts.vue';
import Search from '@/views/Search.vue';
import Notifications from '@/views/Notifications.vue';
import Favorites from '@/views/Favorites.vue';
import Following from '@/views/Following.vue';
import Followers from '@/views/Followers.vue';
import Messages from '@/views/Messages.vue';
import Tags from '@/views/Tags.vue';
import TagDetail from '@/views/TagDetail.vue';

const routes = [
    { path: '/', name: 'Home', component: Home },
    { path: '/register', name: 'Register', component: Register },
    { path: '/login', name: 'Login', component: Login },
    { path: '/edit-article', name: 'EditArticle', component: EditArticle },
    { path: '/profile', name: 'Profile', component: Profile, meta: { requiresAuth: true } },
    { path: '/profile/:userId', name: 'UserProfile', component: Profile },
    { path: '/drafts', name: 'Drafts', component: Drafts, meta: { requiresAuth: true } },
    { path: '/search', name: 'Search', component: Search },
    { path: '/notifications', name: 'Notifications', component: Notifications, meta: { requiresAuth: true } },
    { path: '/favorites', name: 'Favorites', component: Favorites, meta: { requiresAuth: true } },
    { path: '/following', name: 'Following', component: Following, meta: { requiresAuth: true } },
    { path: '/followers', name: 'Followers', component: Followers, meta: { requiresAuth: true } },
    { path: '/messages', name: 'Messages', component: Messages, meta: { requiresAuth: true } },
    { path: '/tags', name: 'Tags', component: Tags },
    { path: '/tags/:id', name: 'TagDetail', component: TagDetail },
];

const router = createRouter({
    history: createWebHistory(),
    routes,
});

router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token');
    
    if (to.meta.requiresAuth && !token) {
        next({ name: 'Login', query: { redirect: to.fullPath } });
    } else {
        next();
    }
});

export default router;
