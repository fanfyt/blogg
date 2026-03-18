---
name: "vue-blog-frontend"
description: "Vue博客前端开发技能。Invoke when user needs to develop blog frontend with Vue 3, implement UI components, or integrate with backend APIs."
---

# Vue 博客前端开发技能

本技能提供全面的 Vue 3 博客前端开发指导，包括认证、文章管理和社交功能。

## 项目结构

```
blog-front/front-cli/
├── src/
│   ├── api/           # API 请求模块
│   ├── components/    # 可复用 Vue 组件
│   ├── composables/   # Vue 组合式函数
│   ├── router/        # Vue Router 配置
│   ├── stores/        # Pinia 状态管理
│   ├── views/         # 页面组件
│   ├── utils/         # 工具函数
│   ├── App.vue        # 根组件
│   └── main.js        # 入口文件
├── public/            # 静态资源
└── package.json       # 依赖配置
```

## 技术栈

| 组件 | 版本 | 用途 |
|------|------|------|
| Vue | 3.4.0 | 核心框架 |
| Vite | 5.0.8 | 构建工具 |
| Vue Router | 4.2.5 | 路由管理 |
| Pinia | 2.1.7 | 状态管理 |
| Element Plus | 2.4.4 | UI 组件库 |
| Axios | 1.6.2 | HTTP 客户端 |
| TinyMCE | 4.0.0 | 富文本编辑器 |
| SCSS | 1.69.5 | CSS 预处理器 |

## 核心功能

### 1. 认证功能
- 登录/注册表单
- JWT 令牌管理
- 用户会话持久化
- 修改密码

### 2. 文章管理
- 分页文章列表
- 文章详情页
- 富文本编辑器 (TinyMCE)
- 草稿自动保存
- 文章预览

### 3. 社交功能
- 带嵌套回复的评论区域
- 点赞/收藏按钮
- 关注/取消关注按钮
- 用户资料页

### 4. 通知中心
- 带未读数的通知铃铛
- 实时通知更新
- 消息中心

### 5. 搜索功能
- 文章搜索
- 搜索历史

## 组件架构

### 布局组件
- `Header.vue` - 带用户菜单的导航头
- `Home.vue` - 带文章列表的首页
- `ArticleDetail.vue` - 完整文章视图

### 文章组件
- `ArticleCard.vue` - 文章预览卡片
- `ArticleList.vue` - 分页文章列表
- `ArticleEditor.vue` - 富文本编辑器
- `ArticlePreview.vue` - 草稿预览

### 社交组件
- `CommentSection.vue` - 带回复的评论
- `LikeButton.vue` - 点赞切换按钮
- `FavoriteButton.vue` - 收藏切换按钮
- `FollowButton.vue` - 关注切换按钮

### 用户组件
- `LoginForm.vue` - 登录表单
- `RegisterForm.vue` - 注册表单
- `Profile.vue` - 用户资料
- `UserProfile.vue` - 公开用户资料

## API 集成

### 请求拦截器
- 在 Authorization 头中添加 JWT 令牌
- 处理令牌刷新
- 处理全局错误

### 响应拦截器
- 处理 401 未授权
- 转换响应数据

## 状态管理 (Pinia)

### 认证存储
```javascript
// stores/auth.js
- user: 当前用户信息
- token: JWT 令牌
- isLoggedIn: 登录状态
- login(), logout(), refreshUser()
```

## 路由配置

### 公开路由
- `/` - 首页
- `/article/:id` - 文章详情
- `/login` - 登录
- `/register` - 注册
- `/user/:id` - 公开资料

### 受保护路由（需要登录）
- `/article/edit/:id?` - 文章编辑器
- `/drafts` - 草稿列表
- `/favorites` - 收藏列表
- `/messages` - 消息
- `/notifications` - 通知
- `/profile` - 我的资料

## 开发指南

1. 使用 `<script setup>` 的组合式 API
2. 将可复用逻辑提取到 composables
3. 使用 Element Plus 组件实现 UI
4. 实现适当的表单验证
5. 处理加载和错误状态
6. 使用 SCSS 实现作用域样式

## 最佳实践

- 懒加载路由以提高性能
- 使用计算属性处理派生状态
- 实现适当的错误处理
- 为异步操作添加加载指示器
- 使用 v-model 实现双向绑定
- 保持组件小而专注
