# 博客项目AI分阶段开发指南

## 一、项目开发总体策略

### 1.1 分阶段原则
- **每个阶段代码量**：控制在 800-1500 行代码
- **每个阶段耗时**：3-5 个会话（每个会话约 2 小时）
- **依赖关系**：后阶段依赖前阶段的核心功能
- **测试策略**：每个阶段完成后必须进行功能验证

### 1.2 AI开发提示词模板
```
【角色】你是一位经验丰富的全栈开发工程师，精通Spring Boot 3.x和Vue 3
【任务】完成博客系统的[阶段名称]开发
【要求】
1. 代码要完整可用，包含必要的注释
2. 遵循RESTful API设计规范
3. 考虑异常处理和边界情况
4. 提供必要的测试用例
5. 给出关键实现思路说明

【当前阶段输入】
[粘贴当前阶段的详细需求]
```

## 二、项目开发阶段划分

### 第一阶段：项目骨架搭建（约1000行代码）✅已完成
**目标**：建立基础项目结构，实现数据库配置和用户认证

#### 1.1 阶段任务清单
- [x] 创建Spring Boot项目基础结构
- [x] 配置多数据源（SQLite/MySQL切换）
- [x] 集成MyBatis-Plus和代码生成器
- [x] 创建Vue 3项目基础结构
- [x] 配置Vite、Element Plus、Pinia
- [x] 实现基础的注册登录功能（JWT）
- [x] 实现管理员账号配置（IP限制）

#### 1.2 具体需求文档

##### 1.2.1 后端任务

**任务1：项目初始化**
```java
// 需要创建的包结构
com.blog
├── BlogApplication.java
├── config
│   ├── DatabaseConfig.java        // 多数据源配置
│   ├── SecurityConfig.java        // Spring Security配置
│   ├── MybatisPlusConfig.java     // MyBatis-Plus配置
│   └── CorsConfig.java            // 跨域配置
├── controller
│   └── AuthController.java        // 认证接口
├── service
│   ├── UserService.java
│   └── impl/UserServiceImpl.java
├── mapper
│   └── UserMapper.java
├── entity
│   └── User.java
├── dto
│   ├── request/LoginRequest.java
│   ├── request/RegisterRequest.java
│   └── response/LoginResponse.java
├── security
│   ├── JwtTokenProvider.java
│   ├── JwtAuthenticationFilter.java
│   └── UserDetailsServiceImpl.java
└── common
    ├── exception/GlobalExceptionHandler.java
    └── util/JwtUtil.java
```

**任务2：数据库配置（支持切换）**
```yaml
# application.yml 配置要求
spring:
  profiles:
    active: dev  # 默认开发环境

---
# application-dev.yml
spring:
  datasource:
    driver-class-name: org.sqlite.JDBC
    url: jdbc:sqlite:blog.db
---
# application-prod.yml  
spring:
  datasource:
    driver-class-name: com.mysql.cj.jdbc.Driver
    url: jdbc:mysql://localhost:3306/blog
```

**任务3：用户认证接口**
```java
// 需要实现的接口
POST /api/auth/register
- 参数：{email, nickname, password}
- 验证：邮箱格式、密码强度、昵称唯一性
- 返回：JWT token

POST /api/auth/login
- 参数：{email, password}
- 验证：密码正确性、账号状态
- 返回：JWT token + 用户信息

GET /api/auth/verify
- 验证JWT有效性
- 返回当前用户信息
```

**任务4：管理员账号配置**
```java
@Component
public class AdminInitializer implements CommandLineRunner {
    // 从配置文件读取管理员账号
    // 启动时自动创建管理员用户
    // IP限制过滤器实现
}
```

##### 1.2.2 前端任务

**任务1：项目初始化**
```javascript
// 需要创建的文件结构
src/
├── api/
│   ├── auth.js           // 认证相关API
│   └── request.js        // Axios封装
├── stores/
│   └── auth.js           // Pinia状态管理
├── router/
│   └── index.js          // 路由配置
├── views/
│   ├── auth/
│   │   ├── Login.vue
│   │   └── Register.vue
│   └── home/
│       └── Home.vue
├── layouts/
│   ├── DefaultLayout.vue
│   └── AuthLayout.vue
├── components/
│   └── common/
│       ├── Header.vue
│       └── Footer.vue
└── App.vue
```

**任务2：登录注册页面**
```vue
<!-- Login.vue 需要实现 -->
- 表单验证
- 记住密码功能
- 错误提示
- 登录成功跳转

<!-- Register.vue 需要实现 -->
- 邮箱注册表单
- 密码强度显示
- 注册成功自动登录
```

**任务3：路由守卫**
```javascript
// 路由配置要求
- 公开路由：/login, /register, /
- 需要认证：/profile, /articles/create
- 管理员路由：/admin
- 自动重定向逻辑
```

#### 1.3 第一阶段交付物
- 可运行的后端服务（含SQLite数据库）
- 可运行的前端页面
- 注册登录功能演示
- API文档（Swagger/Knife4j）

#### 1.4 验证测试用例
```
1. 使用SQLite启动项目，检查数据库自动创建
2. 注册新用户：test@test.com / password123
3. 使用注册账号登录
4. 检查JWT token是否正确返回
5. 访问需要认证的接口验证token
6. 验证管理员账号只能在localhost登录
```

---

### 第二阶段：文章核心功能（约1200行代码）✅已完成
**目标**：实现文章的增删改查，图文编辑器和权限设置

#### 2.1 阶段任务清单
- [x] 文章表结构设计和Mapper实现
- [x] 图文块表设计和实现
- [x] 文章发布接口（支持图文块）
- [x] 文章编辑接口（支持拖拽排序）
- [x] 文章查询接口（分页、标签筛选）
- [x] 文章权限控制
- [x] 前端文章编辑器组件
- [x] 文章预览组件
- [x] 前端文章列表页

#### 2.2 具体需求文档

##### 2.2.1 后端任务

**任务1：文章相关实体和Mapper**
```java
// 需要创建的类
com.blog.entity
├── Article.java           // 文章主表
├── ArticleBlock.java      // 图文块表
└── Tag.java              // 标签表

// Mapper接口
com.blog.mapper
├── ArticleMapper.java
├── ArticleBlockMapper.java
└── TagMapper.java
```

**任务2：文章发布接口**
```java
// 接口定义
POST /api/articles
请求体：
{
    "title": "文章标题",
    "blocks": [
        {"type": "text", "content": "文本内容", "sortOrder": 1},
        {"type": "image", "content": "图片URL", "sortOrder": 2}
    ],
    "tags": ["Java", "Spring"],
    "permission": 0  // 0公开 1好友 2私密
}

// 业务逻辑
- 校验标题和内容
- 保存文章基本信息
- 批量保存图文块
- 处理标签（新建或关联）
- 设置默认封面（第一张图片）
```

**任务3：文章查询接口**
```java
// 分页查询
GET /api/articles?page=1&size=10&tag=Java&keyword=spring

// 文章详情
GET /api/articles/{id}
- 需要校验权限（公开/好友/私密）
- 增加浏览量
- 返回完整图文块

// 用户个人文章
GET /api/users/{userId}/articles
- 只返回公开和自己可见的文章
```

**任务4：文章权限校验**
```java
@Component
public class ArticlePermissionValidator {
    // 检查当前用户是否有权限访问文章
    // 规则：
    // - 公开：所有人可看
    // - 好友：只有互关好友可看
    // - 私密：只有作者可看
    // - 管理员可看所有
}
```

##### 2.2.2 前端任务

**任务1：文章编辑器组件**
```vue
<!-- ArticleEditor.vue 核心功能 -->
<template>
  <div class="article-editor">
    <!-- 标题输入 -->
    <el-input v-model="title" placeholder="请输入标题" />
    
    <!-- 可拖拽的图文块列表 -->
    <draggable v-model="blocks" handle=".drag-handle">
      <div v-for="(block, index) in blocks" :key="index">
        <!-- 文本块 -->
        <div v-if="block.type === 'text'">
          <el-input type="textarea" v-model="block.content" />
        </div>
        <!-- 图片块 -->
        <div v-if="block.type === 'image'">
          <el-upload action="/api/upload" v-model="block.content">
            <img v-if="block.content" :src="block.content" />
            <el-icon v-else><Plus /></el-icon>
          </el-upload>
        </div>
        <el-icon class="drag-handle"><Grid /></el-icon>
      </div>
    </draggable>
    
    <!-- 添加块按钮 -->
    <el-button @click="addTextBlock">添加文本</el-button>
    <el-button @click="addImageBlock">添加图片</el-button>
    
    <!-- 标签选择 -->
    <el-select v-model="tags" multiple filterable allow-create>
      <el-option v-for="tag in tagOptions" :key="tag" :label="tag" :value="tag" />
    </el-select>
    
    <!-- 权限选择 -->
    <el-radio-group v-model="permission">
      <el-radio :label="0">公开</el-radio>
      <el-radio :label="1">好友可见</el-radio>
      <el-radio :label="2">私密</el-radio>
    </el-radio-group>
    
    <!-- 预览按钮 -->
    <el-button @click="preview">预览</el-button>
    <el-button type="primary" @click="publish">发布</el-button>
  </div>
</template>
```

**任务2：文章预览组件**
```vue
<!-- ArticlePreview.vue -->
<template>
  <div class="article-preview">
    <h1>{{ article.title }}</h1>
    <div class="blocks">
      <div v-for="block in article.blocks" :key="block.id">
        <div v-if="block.type === 'text'" class="text-block">
          {{ block.content }}
        </div>
        <div v-if="block.type === 'image'" class="image-block">
          <img :src="block.content" style="width: 100%" />
        </div>
      </div>
    </div>
  </div>
</template>
```

**任务3：文章列表页**
```vue
<!-- ArticleList.vue -->
<template>
  <div class="article-list">
    <!-- 搜索和筛选 -->
    <el-input v-model="keyword" placeholder="搜索文章" />
    <el-select v-model="selectedTag" placeholder="选择标签">
      <el-option v-for="tag in hotTags" :key="tag" :label="tag" :value="tag" />
    </el-select>
    
    <!-- 文章卡片列表 -->
    <div v-infinite-scroll="loadMore">
      <article-card 
        v-for="article in articles" 
        :key="article.id"
        :article="article"
      />
    </div>
  </div>
</template>
```

#### 2.2 第二阶段交付物
- 完整的文章CRUD功能
- 可拖拽排序的图文编辑器
- 文章预览功能
- 标签系统
- 权限控制（公开/好友/私密）

#### 2.3 验证测试用例
```
1. 创建文章：添加文本块和图片块，调整顺序
2. 预览文章：检查图文显示效果
3. 发布文章：验证标签是否正确保存
4. 查看文章列表：验证分页和筛选
5. 测试权限：用不同账号访问私密文章
6. 编辑文章：修改内容、顺序、权限
7. 删除文章：软删除验证
```

---

### 第三阶段：社交互动功能（约1000行代码）✅已完成
**目标**：实现关注、评论、点赞、私信功能

#### 3.1 阶段任务清单
- [x] 关注表设计和实现
- [x] 评论表设计和实现（支持二级评论）
- [x] 点赞表设计和实现
- [x] 私信表设计和实现
- [x] 关注/取消关注接口
- [x] 评论/回复接口
- [x] 点赞/取消点赞接口
- [x] 私信发送/接收接口
- [x] 前端关注按钮组件
- [x] 前端评论组件
- [x] 前端私信页面

#### 3.2 具体需求文档

##### 3.2.1 后端任务

**任务1：关注功能**
```java
// 接口定义
POST /api/follow/{userId}        // 关注用户
DELETE /api/follow/{userId}      // 取消关注
GET /api/follow/followers        // 我的粉丝列表
GET /api/follow/following        // 我的关注列表
GET /api/follow/status/{userId}  // 关注状态查询

// 业务规则
- 不能关注自己
- 不能重复关注
- 取消关注后更新互关状态
```

**任务2：评论功能**
```java
// 接口定义
POST /api/articles/{articleId}/comments
{
    "content": "评论内容",
    "parentId": null  // 如果是对评论的回复，传父评论ID
}

GET /api/articles/{articleId}/comments
- 返回评论树结构
- 支持分页

DELETE /api/comments/{commentId}
- 作者和管理员可删除

// 业务规则
- 评论长度1-500字
- 支持@用户（扩展功能）
- 删除评论同时删除子评论
```

**任务3：点赞功能**
```java
// 接口定义
POST /api/likes
{
    "targetId": 1,
    "targetType": "article"  // article/comment
}

DELETE /api/likes?targetId=1&targetType=article

GET /api/likes/status?targetId=1&targetType=article  // 查询当前用户是否点赞

// 业务规则
- 同一用户对同一内容只能点赞一次
- 取消点赞后更新计数
- 使用Redis缓存点赞状态
```

**任务4：私信功能**
```java
// 接口定义
POST /api/messages
{
    "toUserId": 2,
    "content": "私信内容"
}

GET /api/messages/conversations  // 会话列表
GET /api/messages?userId=2       // 与某用户的聊天记录
PUT /api/messages/read           // 标记已读

// WebSocket配置
@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig {
    // 配置STOMP协议
    // 私信发送到 /user/{userId}/message
}

// 业务规则
- 只有互关用户才能发送私信
- 频率限制：1分钟最多10条
- 消息存储到数据库
```

##### 3.2.2 前端任务

**任务1：关注按钮组件**
```vue
<!-- FollowButton.vue -->
<template>
  <el-button 
    :type="isFollowing ? 'info' : 'primary'"
    :loading="loading"
    @click="toggleFollow"
  >
    {{ isFollowing ? '已关注' : '关注' }}
    <span v-if="isMutual">（互关）</span>
  </el-button>
</template>

<script setup>
const props = defineProps({
  userId: Number
})

const isFollowing = ref(false)
const isMutual = ref(false)

const toggleFollow = async () => {
  if (isFollowing.value) {
    await unfollowUser(props.userId)
  } else {
    await followUser(props.userId)
  }
  // 更新状态
  checkFollowStatus()
}
</script>
```

**任务2：评论组件**
```vue
<!-- CommentList.vue -->
<template>
  <div class="comments">
    <!-- 评论输入框 -->
    <div class="comment-input">
      <el-input 
        v-model="newComment" 
        type="textarea" 
        placeholder="写下你的评论..."
      />
      <el-button @click="submitComment">发表评论</el-button>
    </div>
    
    <!-- 评论列表 -->
    <div v-for="comment in comments" :key="comment.id" class="comment-item">
      <div class="comment-header">
        <el-avatar :src="comment.user.avatar" />
        <span class="username">{{ comment.user.nickname }}</span>
        <span class="time">{{ formatTime(comment.createTime) }}</span>
      </div>
      <div class="comment-content">{{ comment.content }}</div>
      <div class="comment-actions">
        <el-button text @click="likeComment(comment.id)">
          <el-icon><Pointer /></el-icon>
          {{ comment.likeCount }}
        </el-button>
        <el-button text @click="replyTo(comment)">回复</el-button>
      </div>
      
      <!-- 回复列表 -->
      <div v-if="comment.replies" class="replies">
        <comment-list :comments="comment.replies" :articleId="articleId" />
      </div>
    </div>
  </div>
</template>
```

**任务3：私信页面**
```vue
<!-- Message.vue -->
<template>
  <div class="message-container">
    <!-- 会话列表 -->
    <div class="conversation-list">
      <div 
        v-for="conv in conversations" 
        :key="conv.userId"
        :class="['conversation-item', { active: currentUserId === conv.userId }]"
        @click="selectConversation(conv)"
      >
        <el-avatar :src="conv.avatar" />
        <div class="info">
          <div class="name">{{ conv.nickname }}</div>
          <div class="last-message">{{ conv.lastMessage }}</div>
        </div>
        <div v-if="conv.unreadCount" class="unread-badge">
          {{ conv.unreadCount }}
        </div>
      </div>
    </div>
    
    <!-- 聊天区域 -->
    <div class="chat-area">
      <div class="messages" ref="messageList">
        <div v-for="msg in messages" :key="msg.id" 
             :class="['message', { own: msg.fromUserId === currentUser.id }]">
          <div class="content">{{ msg.content }}</div>
          <div class="time">{{ formatTime(msg.createTime) }}</div>
        </div>
      </div>
      
      <!-- 输入区域 -->
      <div class="input-area">
        <el-input 
          v-model="messageInput" 
          @keyup.enter="sendMessage"
          :disabled="!canSendMessage"
        />
        <el-button type="primary" @click="sendMessage">发送</el-button>
      </div>
    </div>
  </div>
</template>
```

#### 3.3 第三阶段交付物
- 完整的关注系统
- 树形评论功能
- 点赞功能
- WebSocket实时私信
- 消息通知红点

#### 3.4 验证测试用例
```
1. 关注/取消关注功能测试
2. 互关后发送私信测试
3. 非互关尝试发送私信（应被阻止）
4. 文章评论和回复评论测试
5. 评论点赞测试
6. 私信实时接收测试
7. 未读消息提醒测试
```

---

### 第四阶段：首页和推荐算法（约800行代码）
**目标**：实现首页图文列表，点赞置顶算法，管理员统计面板

#### 4.1 阶段任务清单
- [ ] 首页图文列表接口（支持置顶）
- [ ] 点赞量统计和置顶算法
- [ ] 热门标签统计
- [ ] 管理员统计面板接口
- [ ] 用户数据统计
- [ ] 文章数据统计
- [ ] 互动数据统计
- [ ] 前端首页组件优化
- [ ] 管理员面板页面
- [ ] 数据可视化图表

#### 4.2 具体需求文档

##### 4.2.1 后端任务

**任务1：置顶算法实现**
```java
@Service
public class HomePageService {
    
    // 首页图文列表（带置顶逻辑）
    public Page<ArticleVO> getHomeArticles(int page, int size) {
        // 1. 获取置顶文章（最近7天点赞量前10%）
        List<Article> topArticles = getTopLikedArticles(7, 10);
        
        // 2. 获取普通文章（按时间倒序）
        Page<Article> normalArticles = getNormalArticles(page, size);
        
        // 3. 合并并返回
        return combineArticles(topArticles, normalArticles);
    }
    
    // 计算文章热度分数
    private double calculateHotScore(Article article) {
        // 热度算法 = 点赞数 * 0.5 + 评论数 * 0.3 + 浏览量 * 0.2
        // 时间衰减因子：7天内的文章权重更高
        double timeFactor = calculateTimeFactor(article.getCreateTime());
        return (article.getLikeCount() * 0.5 + 
                article.getCommentCount() * 0.3 + 
                article.getViewCount() * 0.2) * timeFactor;
    }
    
    // 定时任务：每小时更新一次热门文章缓存
    @Scheduled(cron = "0 0 * * * ?")
    public void refreshHotArticles() {
        List<Article> hotArticles = articleMapper.selectHotArticles(7, 100);
        redisTemplate.opsForValue().set("home:hot", hotArticles, 1, TimeUnit.HOURS);
    }
}
```

**任务2：统计面板接口**
```java
@RestController
@RequestMapping("/api/admin")
public class AdminController {
    
    @GetMapping("/stats/overview")
    public OverviewStats getOverviewStats() {
        return OverviewStats.builder()
            .userCount(userMapper.selectCount(null))
            .todayNewUsers(userMapper.selectTodayCount())
            .activeUsers(userMapper.selectActiveUsers(7))
            .articleCount(articleMapper.selectCount(null))
            .todayArticles(articleMapper.selectTodayCount())
            .commentCount(commentMapper.selectCount(null))
            .likeCount(likeMapper.selectCount(null))
            .build();
    }
    
    @GetMapping("/stats/trend")
    public TrendStats getTrendStats(@RequestParam String type, // user/article/comment
                                    @RequestParam int days) {
        // 返回过去N天的趋势数据
        List<DailyStats> dailyStats = statsMapper.selectDailyTrend(type, days);
        return TrendStats.builder()
            .dates(dailyStats.stream().map(DailyStats::getDate).collect(Collectors.toList()))
            .counts(dailyStats.stream().map(DailyStats::getCount).collect(Collectors.toList()))
            .build();
    }
    
    @GetMapping("/stats/top")
    public TopStats getTopStats() {
        return TopStats.builder()
            .topArticles(articleMapper.selectTopLikedArticles(30, 10))
            .topUsers(userMapper.selectTopActiveUsers(10))
            .topTags(tagMapper.selectTopUsedTags(10))
            .build();
    }
}
```

**任务3：缓存优化**
```java
@Service
public class CacheService {
    
    @Autowired
    private RedisTemplate<String, Object> redisTemplate;
    
    // 首页缓存（5分钟过期）
    public Page<ArticleVO> getCachedHomePage(int page, int size) {
        String key = "home:page:" + page + ":" + size;
        Page<ArticleVO> cached = (Page<ArticleVO>) redisTemplate.opsForValue().get(key);
        if (cached != null) {
            return cached;
        }
        
        Page<ArticleVO> pageData = homePageService.getHomeArticles(page, size);
        redisTemplate.opsForValue().set(key, pageData, 5, TimeUnit.MINUTES);
        return pageData;
    }
    
    // 标签缓存（12小时过期）
    public List<TagVO> getCachedHotTags() {
        String key = "tags:hot";
        List<TagVO> cached = (List<TagVO>) redisTemplate.opsForValue().get(key);
        if (cached != null) {
            return cached;
        }
        
        List<TagVO> tags = tagService.getHotTags(20);
        redisTemplate.opsForValue().set(key, tags, 12, TimeUnit.HOURS);
        return tags;
    }
}
```

##### 4.2.2 前端任务

**任务1：首页优化**
```vue
<!-- Home.vue 优化版 -->
<template>
  <div class="home">
    <!-- 置顶文章轮播 -->
    <el-carousel v-if="topArticles.length" height="300px">
      <el-carousel-item v-for="article in topArticles" :key="article.id">
        <div class="carousel-item" @click="goToArticle(article.id)">
          <img :src="article.coverImage" />
          <div class="title">{{ article.title }}</div>
        </div>
      </el-carousel-item>
    </el-carousel>
    
    <!-- 热门标签 -->
    <div class="hot-tags">
      <el-tag 
        v-for="tag in hotTags" 
        :key="tag.name"
        :type="selectedTag === tag.name ? 'primary' : 'info'"
        @click="filterByTag(tag.name)"
      >
        {{ tag.name }} ({{ tag.count }})
      </el-tag>
    </div>
    
    <!-- 文章列表 -->
    <div class="article-list">
      <article-card 
        v-for="article in articles" 
        :key="article.id"
        :article="article"
        :show-top-icon="article.isTop"
      />
    </div>
    
    <!-- 加载更多 -->
    <div v-if="hasMore" v-infinite-scroll="loadMore" class="loading">
      <el-icon><Loading /></el-icon> 加载中...
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getHomeArticles, getHotTags } from '@/api/article'

const articles = ref([])
const topArticles = ref([])
const hotTags = ref([])
const page = ref(1)
const hasMore = ref(true)

// 加载首页数据
const loadHomeData = async () => {
  const [articleRes, tagRes] = await Promise.all([
    getHomeArticles({ page: page.value }),
    getHotTags()
  ])
  
  // 分离置顶文章
  topArticles.value = articleRes.data.filter(a => a.isTop)
  articles.value = articleRes.data.filter(a => !a.isTop)
  hotTags.value = tagRes.data
}

// 无限滚动加载
const loadMore = async () => {
  if (!hasMore.value) return
  
  page.value++
  const res = await getHomeArticles({ page: page.value })
  if (res.data.length) {
    articles.value.push(...res.data.filter(a => !a.isTop))
  } else {
    hasMore.value = false
  }
}
</script>
```

**任务2：管理员面板**
```vue
<!-- AdminDashboard.vue -->
<template>
  <div class="admin-dashboard">
    <!-- 统计卡片 -->
    <el-row :gutter="20">
      <el-col :span="6" v-for="stat in overviewStats" :key="stat.label">
        <el-card class="stat-card">
          <div class="stat-icon" :style="{ background: stat.color }">
            <el-icon :size="30"><component :is="stat.icon" /></el-icon>
          </div>
          <div class="stat-content">
            <div class="stat-value">{{ stat.value }}</div>
            <div class="stat-label">{{ stat.label }}</div>
            <div class="stat-trend">
              <span :class="stat.trend > 0 ? 'up' : 'down'">
                {{ Math.abs(stat.trend) }}%
              </span> 较昨日
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 趋势图表 -->
    <el-row :gutter="20" class="mt-4">
      <el-col :span="16">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>数据趋势</span>
              <el-radio-group v-model="trendType" size="small">
                <el-radio-button label="user">用户</el-radio-button>
                <el-radio-button label="article">文章</el-radio-button>
                <el-radio-button label="comment">评论</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div ref="trendChart" style="height: 300px"></div>
        </el-card>
      </el-col>
      
      <el-col :span="8">
        <el-card>
          <template #header>
            <span>热门标签</span>
          </template>
          <div ref="tagChart" style="height: 300px"></div>
        </el-card>
      </el-col>
    </el-row>
    
    <!-- 热门文章和活跃用户 -->
    <el-row :gutter="20" class="mt-4">
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>热门文章</span>
          </template>
          <el-table :data="topArticles" stripe>
            <el-table-column prop="title" label="标题" />
            <el-table-column prop="likeCount" label="点赞" width="80" />
            <el-table-column prop="viewCount" label="浏览" width="80" />
          </el-table>
        </el-card>
      </el-col>
      
      <el-col :span="12">
        <el-card>
          <template #header>
            <span>活跃用户</span>
          </template>
          <el-table :data="topUsers" stripe>
            <el-table-column prop="nickname" label="昵称" />
            <el-table-column prop="articleCount" label="文章数" width="80" />
            <el-table-column prop="followerCount" label="粉丝" width="80" />
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import * as echarts from 'echarts'
import { getOverviewStats, getTrendStats, getTopStats } from '@/api/admin'

const trendType = ref('user')
const trendChart = ref(null)
const tagChart = ref(null)

// 初始化图表
onMounted(() => {
  initTrendChart()
  initTagChart()
})

// 监听类型变化
watch(trendType, () => {
  updateTrendChart()
})

// 趋势图表
const initTrendChart = async () => {
  const chart = echarts.init(trendChart.value)
  const data = await getTrendStats(trendType.value, 30)
  
  chart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: { data: data.dates },
    yAxis: { type: 'value' },
    series: [{
      name: trendType.value,
      type: 'line',
      data: data.counts,
      smooth: true,
      areaStyle: {}
    }]
  })
}

// 标签图表
const initTagChart = async () => {
  const chart = echarts.init(tagChart.value)
  const data = await getTopStats()
  
  chart.setOption({
    tooltip: { trigger: 'item' },
    series: [{
      type: 'pie',
      radius: ['40%', '70%'],
      data: data.topTags.map(tag => ({
        name: tag.name,
        value: tag.count
      }))
    }]
  })
}
</script>
```

#### 4.3 第四阶段交付物
- 带置顶算法的首页
- 热门标签展示
- 管理员统计面板
- 数据可视化图表
- 缓存优化

#### 4.4 验证测试用例
```
1. 发布新文章，验证是否进入普通列表
2. 给文章点赞，检查点赞数增加
3. 点赞量达到前10%，验证文章进入置顶区
4. 访问管理员面板，检查统计数据是否正确
5. 切换图表类型，验证数据更新
6. 测试缓存过期策略
```

---

### 第五阶段：个人中心和草稿箱（约800行代码）
**目标**：实现用户个人中心、文章管理、草稿箱功能

#### 5.1 阶段任务清单
- [ ] 个人资料编辑
- [ ] 头像上传
- [ ] 个人文章管理（修改/删除/权限重设）
- [ ] 草稿箱功能（自动保存）
- [ ] 我的收藏
- [ ] 我的粉丝/关注列表
- [ ] 账号安全设置
- [ ] 前端个人中心页面
- [ ] 前端草稿箱组件

#### 5.2 具体需求文档

##### 5.2.1 后端任务

**任务1：个人资料管理**
```java
@RestController
@RequestMapping("/api/user")
public class UserProfileController {
    
    @GetMapping("/profile")
    public UserProfileVO getProfile() {
        // 获取当前用户完整信息
        // 包含文章数、粉丝数、关注数等统计
    }
    
    @PutMapping("/profile")
    public void updateProfile(@Valid @RequestBody UpdateProfileRequest request) {
        // 更新昵称、简介、头像
        // 昵称唯一性校验
    }
    
    @PostMapping("/avatar")
    public String uploadAvatar(@RequestParam("file") MultipartFile file) {
        // 上传头像
        // 限制文件大小（2MB）
        // 返回头像URL
    }
    
    @PutMapping("/password")
    public void changePassword(@Valid @RequestBody ChangePasswordRequest request) {
        // 修改密码
        // 验证旧密码正确性
        // 新密码加密存储
    }
}
```

**任务2：文章管理**
```java
@RestController
@RequestMapping("/api/user/articles")
public class UserArticleController {
    
    @GetMapping
    public Page<ArticleVO> getMyArticles(@RequestParam int page,
                                         @RequestParam int size,
                                         @RequestParam(required = false) Integer status) {
        // 获取当前用户的文章列表
        // 支持按状态筛选（正常/已删除）
    }
    
    @PutMapping("/{id}")
    public void updateArticle(@PathVariable Long id,
                              @Valid @RequestBody ArticleRequest request) {
        // 修改文章
        // 校验文章所有权
    }
    
    @DeleteMapping("/{id}")
    public void deleteArticle(@PathVariable Long id) {
        // 软删除文章
    }
    
    @PutMapping("/{id}/permission")
    public void updatePermission(@PathVariable Long id,
                                 @RequestParam Integer permission) {
        // 修改文章权限
    }
    
    @PostMapping("/{id}/restore")
    public void restoreArticle(@PathVariable Long id) {
        // 恢复已删除文章
        // 仅在删除后30天内可恢复
    }
}
```

**任务3：草稿箱功能**
```java
@Service
public class DraftService {
    
    // 自动保存草稿
    public void autoSaveDraft(Long userId, DraftRequest request) {
        // 每5分钟自动保存一次
        // 每个用户最多保留10条草稿
        // 超过限制时删除最旧的草稿
    }
    
    // 草稿转文章
    @Transactional
    public Article publishFromDraft(Long draftId) {
        Draft draft = draftMapper.selectById(draftId);
        Article article = convertToArticle(draft);
        articleMapper.insert(article);
        
        // 保存图文块
        saveArticleBlocks(article.getId(), draft.getBlocks());
        
        // 删除草稿
        draftMapper.deleteById(draftId);
        
        return article;
    }
    
    // 定时清理过期草稿
    @Scheduled(cron = "0 0 2 * * ?") // 每天凌晨2点执行
    public void cleanExpiredDrafts() {
        // 删除30天未修改的草稿
        LocalDateTime expireTime = LocalDateTime.now().minusDays(30);
        draftMapper.deleteByAutoSaveTimeBefore(expireTime);
    }
}
```

**任务4：收藏功能**
```java
@RestController
@RequestMapping("/api/favorites")
public class FavoriteController {
    
    @PostMapping("/{articleId}")
    public void addFavorite(@PathVariable Long articleId) {
        // 收藏文章
        // 不能重复收藏
    }
    
    @DeleteMapping("/{articleId}")
    public void removeFavorite(@PathVariable Long articleId) {
        // 取消收藏
    }
    
    @GetMapping
    public Page<ArticleVO> getFavorites(@RequestParam int page,
                                        @RequestParam int size) {
        // 获取收藏列表
        // 按收藏时间倒序
    }
    
    @GetMapping("/check/{articleId}")
    public Boolean checkFavorite(@PathVariable Long articleId) {
        // 检查是否已收藏
    }
}
```

##### 5.2.2 前端任务

**任务1：个人中心页面**
```vue
<!-- Profile.vue -->
<template>
  <div class="profile">
    <!-- 个人信息卡片 -->
    <el-card class="profile-card">
      <div class="profile-header">
        <el-avatar :size="100" :src="userInfo.avatar">
          <img src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png"/>
        </el-avatar>
        
        <div class="profile-info">
          <h2>{{ userInfo.nickname }}</h2>
          <p class="bio">{{ userInfo.bio || '暂无简介' }}</p>
          
          <div class="stats">
            <div class="stat-item" @click="goToArticles">
              <div class="stat-value">{{ userInfo.articleCount }}</div>
              <div class="stat-label">文章</div>
            </div>
            <div class="stat-item" @click="goToFollowers">
              <div class="stat-value">{{ userInfo.followerCount }}</div>
              <div class="stat-label">粉丝</div>
            </div>
            <div class="stat-item" @click="goToFollowing">
              <div class="stat-value">{{ userInfo.followingCount }}</div>
              <div class="stat-label">关注</div>
            </div>
            <div class="stat-item" @click="goToFavorites">
              <div class="stat-value">{{ userInfo.favoriteCount }}</div>
              <div class="stat-label">收藏</div>
            </div>
          </div>
        </div>
        
        <div class="profile-actions">
          <el-button type="primary" @click="editProfile">编辑资料</el-button>
        </div>
      </div>
    </el-card>
    
    <!-- 标签页 -->
    <el-tabs v-model="activeTab" class="profile-tabs">
      <el-tab-pane label="我的文章" name="articles">
        <article-list :userId="userInfo.id" :editable="true" />
      </el-tab-pane>
      
      <el-tab-pane label="草稿箱" name="drafts">
        <draft-list />
      </el-tab-pane>
      
      <el-tab-pane label="收藏的文章" name="favorites">
        <article-list :favorites="true" />
      </el-tab-pane>
      
      <el-tab-pane label="账号设置" name="settings">
        <account-settings />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUserProfile } from '@/api/user'
import ArticleList from '@/components/article/ArticleList.vue'
import DraftList from '@/components/draft/DraftList.vue'
import AccountSettings from './AccountSettings.vue'

const userInfo = ref({})
const activeTab = ref('articles')

onMounted(async () => {
  userInfo.value = await getUserProfile()
})

const editProfile = () => {
  // 打开编辑资料对话框
}
</script>

<style scoped>
.stats {
  display: flex;
  gap: 20px;
  margin-top: 20px;
}

.stat-item {
  text-align: center;
  cursor: pointer;
}

.stat-value {
  font-size: 20px;
  font-weight: bold;
}

.stat-label {
  color: #909399;
  font-size: 14px;
}
</style>
```

**任务2：草稿箱组件**
```vue
<!-- DraftList.vue -->
<template>
  <div class="draft-list">
    <el-alert
      v-if="drafts.length === 0"
      title="暂无草稿"
      type="info"
      :closable="false"
      center
    />
    
    <el-card v-for="draft in drafts" :key="draft.id" class="draft-item">
      <div class="draft-header">
        <h3>{{ draft.title || '无标题' }}</h3>
        <span class="save-time">
          上次保存：{{ formatTime(draft.autoSaveTime) }}
        </span>
      </div>
      
      <div class="draft-content">
        <p class="preview">{{ draft.preview }}</p>
        <div class="tags">
          <el-tag v-for="tag in draft.tags" :key="tag" size="small">
            {{ tag }}
          </el-tag>
        </div>
      </div>
      
      <div class="draft-actions">
        <el-button type="primary" size="small" @click="continueEdit(draft.id)">
          继续编辑
        </el-button>
        <el-button size="small" @click="previewDraft(draft)">
          预览
        </el-button>
        <el-button size="small" @click="publishDraft(draft.id)">
          发布
        </el-button>
        <el-button size="small" type="danger" @click="deleteDraft(draft.id)">
          删除
        </el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getDrafts, deleteDraft, publishDraft } from '@/api/draft'
import { ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'

const drafts = ref([])
const router = useRouter()

onMounted(async () => {
  drafts.value = await getDrafts()
})

const continueEdit = (draftId) => {
  router.push(`/articles/edit?draftId=${draftId}`)
}

const publishDraft = async (draftId) => {
  try {
    await ElMessageBox.confirm('确定要发布这篇草稿吗？')
    const article = await publishDraft(draftId)
    ElMessage.success('发布成功')
    router.push(`/articles/${article.id}`)
  } catch (error) {
    // 用户取消操作
  }
}

const deleteDraft = async (draftId) => {
  try {
    await ElMessageBox.confirm('确定要删除这篇草稿吗？', '警告', {
      type: 'warning'
    })
    await deleteDraft(draftId)
    drafts.value = drafts.value.filter(d => d.id !== draftId)
    ElMessage.success('删除成功')
  } catch (error) {
    // 用户取消操作
  }
}
</script>
```

**任务3：自动保存功能**
```javascript
// useAutoSave.js - 自动保存组合式函数
import { ref, watch, onUnmounted } from 'vue'
import { saveDraft } from '@/api/draft'
import { debounce } from 'lodash-es'

export function useAutoSave(draftData, options = {}) {
  const {
    interval = 300000, // 5分钟
    debounceWait = 2000, // 防抖等待时间
    userId
  } = options
  
  const lastSaveTime = ref(null)
  const isSaving = ref(false)
  
  // 防抖保存函数
  const debouncedSave = debounce(async (data) => {
    if (!data.title && !data.content) return
    
    try {
      isSaving.value = true
      await saveDraft({
        userId,
        ...data,
        autoSaveTime: new Date()
      })
      lastSaveTime.value = new Date()
    } catch (error) {
      console.error('自动保存失败', error)
    } finally {
      isSaving.value = false
    }
  }, debounceWait)
  
  // 监听数据变化，触发防抖保存
  watch(draftData, (newData) => {
    debouncedSave(newData)
  }, { deep: true })
  
  // 定时保存
  let timer = null
  if (interval > 0) {
    timer = setInterval(() => {
      if (draftData.value && !isSaving.value) {
        debouncedSave(draftData.value)
      }
    }, interval)
  }
  
  // 组件卸载前保存一次
  onUnmounted(() => {
    if (draftData.value) {
      debouncedSave.flush()
    }
    if (timer) {
      clearInterval(timer)
    }
  })
  
  return {
    lastSaveTime,
    isSaving
  }
}
```

#### 5.3 第五阶段交付物
- 完整的个人中心
- 文章管理功能
- 草稿箱自动保存
- 收藏功能
- 头像上传

#### 5.4 验证测试用例
```
1. 修改个人资料，验证更新
2. 上传头像，检查裁剪和保存
3. 创建文章，不发布，等待自动保存
4. 查看草稿箱，检查自动保存的内容
5. 从草稿箱发布文章
6. 收藏文章，查看收藏列表
7. 删除文章，从回收站恢复
8. 修改文章权限
```

---

### 第六阶段：通知系统和性能优化（约600行代码）
**目标**：实现消息通知系统，进行性能优化和代码重构

#### 6.1 阶段任务清单
- [ ] 通知表设计和实现
- [ ] 通知触发机制（评论/点赞/关注/私信）
- [ ] 通知列表接口
- [ ] 标记已读/全部已读
- [ ] WebSocket实时推送
- [ ] 缓存优化（Redis）
- [ ] 数据库索引优化
- [ ] 代码重构和抽取公共组件
- [ ] 前端通知组件

#### 6.2 具体需求文档

##### 6.2.1 后端任务

**任务1：通知系统**
```java
@Entity
public class Notification {
    @Id
    private Long id;
    private Long userId;        // 接收者
    private String type;        // COMMENT/LIKE/FOLLOW/MESSAGE
    private String content;     // 通知内容
    private Long actorId;       // 触发者
    private String actorName;   // 触发者昵称
    private Long targetId;      // 目标ID
    private String targetType;  // ARTICLE/COMMENT
    private boolean isRead;
    private LocalDateTime createTime;
}

@Service
public class NotificationService {
    
    // 创建通知
    public void createNotification(NotificationRequest request) {
        Notification notification = new Notification();
        // 设置通知内容
        // 根据类型生成模板消息
        switch (request.getType()) {
            case "COMMENT":
                notification.setContent(request.getActorName() + "评论了你的文章");
                break;
            case "LIKE":
                notification.setContent(request.getActorName() + "点赞了你的文章");
                break;
            case "FOLLOW":
                notification.setContent(request.getActorName() + "关注了你");
                break;
        }
        
        notificationMapper.insert(notification);
        
        // WebSocket推送
        websocketService.sendToUser(request.getUserId(), notification);
        
        // Redis记录未读计数
        redisTemplate.opsForHash().increment(
            "notification:unread:" + request.getUserId(),
            "count",
            1
        );
    }
    
    // 获取通知列表
    public Page<NotificationVO> getNotifications(Long userId, int page, int size) {
        Page<Notification> notifications = notificationMapper.selectByUserId(userId, page, size);
        
        // 异步标记为已读（仅当是第一页时）
        if (page == 1) {
            markAsRead(userId);
        }
        
        return notifications.convert(this::toVO);
    }
    
    // 标记所有为已读
    @Transactional
    public void markAllAsRead(Long userId) {
        notificationMapper.markAllAsRead(userId);
        redisTemplate.opsForHash().delete("notification:unread:" + userId, "count");
    }
    
    // 获取未读计数
    public Long getUnreadCount(Long userId) {
        Object count = redisTemplate.opsForHash().get("notification:unread:" + userId, "count");
        if (count != null) {
            return Long.parseLong(count.toString());
        }
        
        Long dbCount = notificationMapper.selectUnreadCount(userId);
        redisTemplate.opsForHash().put("notification:unread:" + userId, "count", dbCount);
        return dbCount;
    }
}
```

**任务2：性能优化**
```java
@Configuration
public class PerformanceOptimizationConfig {
    
    // 1. 二级缓存配置
    @Bean
    public CacheManager cacheManager() {
        RedisCacheConfiguration config = RedisCacheConfiguration.defaultCacheConfig()
            .entryTtl(Duration.ofMinutes(30))
            .disableCachingNullValues()
            .serializeKeysWith(RedisSerializationContext.SerializationPair.fromSerializer(new StringRedisSerializer()))
            .serializeValuesWith(RedisSerializationContext.SerializationPair.fromSerializer(new GenericJackson2JsonRedisSerializer()));
        
        return RedisCacheManager.builder(redisConnectionFactory())
            .cacheDefaults(config)
            .withCacheConfiguration("articles", 
                RedisCacheConfiguration.defaultCacheConfig().entryTtl(Duration.ofHours(1)))
            .withCacheConfiguration("users",
                RedisCacheConfiguration.defaultCacheConfig().entryTtl(Duration.ofHours(2)))
            .withCacheConfiguration("tags",
                RedisCacheConfiguration.defaultCacheConfig().entryTtl(Duration.ofHours(12)))
            .build();
    }
    
    // 2. 数据库连接池优化
    @Bean
    @ConfigurationProperties(prefix = "spring.datasource.hikari")
    public HikariConfig hikariConfig() {
        HikariConfig config = new HikariConfig();
        config.setMaximumPoolSize(20);
        config.setMinimumIdle(5);
        config.setConnectionTimeout(30000);
        config.setIdleTimeout(600000);
        config.setMaxLifetime(1800000);
        config.setConnectionTestQuery("SELECT 1");
        return config;
    }
    
    // 3. 异步任务配置
    @Bean
    public ThreadPoolTaskExecutor taskExecutor() {
        ThreadPoolTaskExecutor executor = new ThreadPoolTaskExecutor();
        executor.setCorePoolSize(5);
        executor.setMaxPoolSize(10);
        executor.setQueueCapacity(100);
        executor.setThreadNamePrefix("async-");
        executor.initialize();
        return executor;
    }
}

@Service
public class OptimizedQueryService {
    
    // 批量查询优化
    public List<ArticleVO> getArticlesWithUserInfo(List<Long> articleIds) {
        // 1. 批量查询文章
        List<Article> articles = articleMapper.selectBatchIds(articleIds);
        
        // 2. 收集用户ID
        Set<Long> userIds = articles.stream()
            .map(Article::getUserId)
            .collect(Collectors.toSet());
        
        // 3. 批量查询用户信息（避免N+1问题）
        Map<Long, User> userMap = userMapper.selectBatchIds(userIds).stream()
            .collect(Collectors.toMap(User::getId, Function.identity()));
        
        // 4. 组装结果
        return articles.stream()
            .map(article -> {
                ArticleVO vo = convertToVO(article);
                vo.setUserInfo(userMap.get(article.getUserId()));
                return vo;
            })
            .collect(Collectors.toList());
    }
    
    // 使用Cursor流式处理大数据量
    public void exportArticles(OutputStream outputStream) {
        try (Cursor<Article> cursor = articleMapper.scanAllArticles()) {
            CSVWriter writer = new CSVWriter(new OutputStreamWriter(outputStream));
            cursor.forEach(article -> {
                String[] record = {
                    article.getId().toString(),
                    article.getTitle(),
                    article.getCreateTime().toString()
                };
                writer.writeNext(record);
            });
        }
    }
}
```

##### 6.2.2 前端任务

**任务1：通知组件**
```vue
<!-- NotificationBell.vue -->
<template>
  <el-badge :value="unreadCount" :hidden="unreadCount === 0" class="notification-bell">
    <el-dropdown trigger="click" @command="handleCommand">
      <el-icon :size="24"><Bell /></el-icon>
      
      <template #dropdown>
        <el-dropdown-menu>
          <div class="notification-header">
            <span>消息通知</span>
            <el-button 
              v-if="unreadCount > 0"
              text 
              size="small"
              @click="markAllAsRead"
            >
              全部已读
            </el-button>
          </div>
          
          <el-divider />
          
          <div class="notification-list" v-if="notifications.length">
            <div 
              v-for="notif in notifications" 
              :key="notif.id"
              class="notification-item"
              :class="{ unread: !notif.read }"
              @click="handleNotificationClick(notif)"
            >
              <el-avatar :size="32" :src="notif.actorAvatar" />
              <div class="content">
                <div class="message">{{ notif.content }}</div>
                <div class="time">{{ formatTime(notif.createTime) }}</div>
              </div>
            </div>
          </div>
          
          <div v-else class="empty-notifications">
            <el-empty description="暂无通知" :image-size="60" />
          </div>
          
          <el-divider />
          
          <div class="notification-footer">
            <el-link @click="goToAllNotifications">查看全部</el-link>
          </div>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </el-badge>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { getNotifications, getUnreadCount, markAllAsRead } from '@/api/notification'
import { useWebSocket } from '@/composables/useWebSocket'

const unreadCount = ref(0)
const notifications = ref([])

// WebSocket连接
const { onMessage } = useWebSocket()

// 监听新通知
onMessage('notification', (data) => {
  unreadCount.value++
  notifications.value.unshift(data)
  // 只保留最近20条
  if (notifications.value.length > 20) {
    notifications.value.pop()
  }
})

// 加载通知
const loadNotifications = async () => {
  const [count, list] = await Promise.all([
    getUnreadCount(),
    getNotifications({ page: 1, size: 10 })
  ])
  unreadCount.value = count
  notifications.value = list
}

// 标记全部已读
const handleMarkAllAsRead = async () => {
  await markAllAsRead()
  unreadCount.value = 0
  notifications.value.forEach(n => n.read = true)
}

onMounted(() => {
  loadNotifications()
  // 每30秒轮询未读计数
  const timer = setInterval(async () => {
    unreadCount.value = await getUnreadCount()
  }, 30000)
  
  onUnmounted(() => clearInterval(timer))
})
</script>

<style scoped>
.notification-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
}

.notification-list {
  max-height: 400px;
  overflow-y: auto;
}

.notification-item {
  display: flex;
  gap: 12px;
  padding: 12px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.notification-item:hover {
  background-color: #f5f7fa;
}

.notification-item.unread {
  background-color: #ecf5ff;
}

.content {
  flex: 1;
}

.message {
  font-size: 14px;
  margin-bottom: 4px;
}

.time {
  font-size: 12px;
  color: #909399;
}

.empty-notifications {
  padding: 20px;
}

.notification-footer {
  text-align: center;
  padding: 8px;
}
</style>
```

**任务2：代码重构 - 抽取公共组件**
```vue
<!-- 重构后的ArticleCard.vue（优化版） -->
<template>
  <el-card class="article-card" :body-style="{ padding: '0' }">
    <div class="card-content">
      <!-- 封面图 -->
      <div v-if="article.coverImage" class="cover" @click="goToDetail">
        <img :src="article.coverImage" :alt="article.title">
        <div v-if="article.isTop" class="top-tag">置顶</div>
      </div>
      
      <!-- 文章信息 -->
      <div class="info">
        <div class="title-wrapper">
          <h3 class="title" @click="goToDetail">{{ article.title }}</h3>
          <el-tag v-if="article.permission === 2" size="small" type="info">私密</el-tag>
          <el-tag v-else-if="article.permission === 1" size="small" type="warning">好友可见</el-tag>
        </div>
        
        <p class="summary">{{ article.summary || truncate(article.content, 100) }}</p>
        
        <!-- 用户信息 -->
        <div class="user-info">
          <el-avatar :size="24" :src="article.user.avatar" />
          <span class="username">{{ article.user.nickname }}</span>
          <span class="time">{{ formatTime(article.createTime) }}</span>
        </div>
        
        <!-- 标签 -->
        <div class="tags">
          <el-tag 
            v-for="tag in article.tags" 
            :key="tag"
            size="small"
            effect="plain"
            @click.stop="filterByTag(tag)"
          >
            {{ tag }}
          </el-tag>
        </div>
        
        <!-- 统计数据 -->
        <div class="stats">
          <span><el-icon><View /></el-icon> {{ article.viewCount }}</span>
          <span><el-icon><Pointer /></el-icon> {{ article.likeCount }}</span>
          <span><el-icon><ChatDotRound /></el-icon> {{ article.commentCount }}</span>
          
          <!-- 操作按钮（仅作者可见） -->
          <div v-if="showActions" class="actions">
            <el-button text @click.stop="editArticle">编辑</el-button>
            <el-button text type="danger" @click.stop="deleteArticle">删除</el-button>
          </div>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { formatTime } from '@/utils/format'
import { truncate } from '@/utils/string'

const props = defineProps({
  article: {
    type: Object,
    required: true
  },
  showActions: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['delete'])
const router = useRouter()

const goToDetail = () => {
  router.push(`/articles/${props.article.id}`)
}

const filterByTag = (tag) => {
  router.push({ path: '/', query: { tag } })
}

const editArticle = () => {
  router.push(`/articles/edit/${props.article.id}`)
}

const deleteArticle = () => {
  emit('delete', props.article.id)
}
</script>
```

#### 6.3 第六阶段交付物
- 实时消息通知
- 未读消息红点提醒
- 性能优化后的接口
- 重构的公共组件
- Redis缓存策略

#### 6.4 验证测试用例
```
1. 评论文章，验证是否收到通知
2. 点赞文章，验证通知
3. 关注用户，验证通知
4. WebSocket实时性测试
5. 未读计数准确性测试
6. 压力测试：100并发请求
7. 缓存命中率监控
8. N+1查询问题验证
```

---

## 三、各阶段依赖关系

```mermaid
graph TD
    A[第一阶段：项目骨架] --> B[第二阶段：文章核心]
    B --> C[第三阶段：社交互动]
    C --> D[第四阶段：首页推荐]
    B --> E[第五阶段：个人中心]
    C --> F[第六阶段：通知系统]
    D --> F
    E --> F
```

## 四、开发注意事项

### 4.1 通用规则
1. **每个阶段完成后必须提交可运行的代码**
2. **保持代码风格一致**
3. **关键业务逻辑要有单元测试**
4. **API接口要有文档注释**
5. **数据库变更要有迁移脚本**

### 4.2 常见问题规避
```
1. 避免在循环中查询数据库（N+1问题）
2. 文件上传要做类型和大小限制
3. 密码必须加密存储
4. 敏感信息不要返回给前端
5. 接口要做参数校验
6. 事务边界要清晰
7. 避免大事务
```

### 4.3 调试建议
```javascript
// 前端调试技巧
// 在main.js中添加
if (import.meta.env.DEV) {
  window.$pinia = pinia
  window.$router = router
}

// 后端调试
@Slf4j
@Aspect
@Component
public class LoggingAspect {
    @Around("@within(org.springframework.web.bind.annotation.RestController)")
    public Object logApi(ProceedingJoinPoint joinPoint) throws Throwable {
        long start = System.currentTimeMillis();
        Object result = joinPoint.proceed();
        log.info("{} 耗时: {}ms", joinPoint.getSignature().getName(), 
                 System.currentTimeMillis() - start);
        return result;
    }
}
```

## 五、交付标准

每个阶段完成后，需要满足以下标准才能进入下一阶段：

### 5.1 代码标准
- [ ] 通过ESLint/Checkstyle检查
- [ ] 核心代码注释率 > 30%
- [ ] 无严重bug
- [ ] API文档完整

### 5.2 功能标准
- [ ] 核心功能完整可用
- [ ] 边界情况有处理
- [ ] 错误提示友好
- [ ] 性能达标

### 5.3 测试标准
- [ ] 单元测试覆盖率 > 60%
- [ ] 核心接口有集成测试
- [ ] 主要业务流程测试通过

---

**文档版本**：1.0  
**最后更新**：2024-01  
**适用AI**：Claude/GPT-4/Copilot  
**总代码量预估**：约5400行  
**总开发周期**：6个阶段 × 4个会话 = 24个AI会话