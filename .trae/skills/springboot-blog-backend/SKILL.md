---
name: "springboot-blog-backend"
description: "Spring Boot博客后端开发技能。Invoke when user needs to develop blog backend features, create REST APIs, or manage database entities."
---

# Spring Boot 博客后端开发技能

本技能提供全面的 Spring Boot 博客后端开发指导，包括认证、文章管理、评论、点赞、关注、通知和搜索功能。

## 项目结构

```
blog-back/src/main/java/com/liang/syslogin/
├── config/          # 配置类
├── controller/      # REST API 控制器
├── dto/             # 数据传输对象
├── entity/          # 数据库实体
├── exception/       # 自定义异常
├── mapper/          # MyBatis 映射器
├── security/        # JWT 认证
└── service/        # 业务逻辑服务
```

## 技术栈

| 组件 | 版本 | 用途 |
|------|------|------|
| Spring Boot | 3.1.5 | 核心框架 |
| Spring Security | 6.1.5 | 认证授权 |
| MyBatis-Plus | 3.5.4 | ORM框架 |
| JJWT | 0.11.5 | JWT令牌 |
| SQLite/MySQL | - | 数据库 |
| Redis | 3.1.5 | 缓存 |

## 核心功能

### 1. 认证与授权
- 基于 JWT 的身份认证
- 基于角色的访问控制（USER, ADMIN）
- 邮箱验证支持

### 2. 文章管理
- 文章的增删改查
- 草稿保存与自动保存
- 权限级别（公开、私有、仅好友）
- 标签支持

### 3. 社交功能
- 评论与嵌套回复
- 文章和评论的点赞/取消点赞
- 关注/取消关注用户
- 收藏夹功能

### 4. 通知系统
- 系统通知
- 评论/回复通知
- 点赞通知
- 关注通知
- 私信功能

### 5. 搜索功能
- 文章全文搜索
- 搜索历史记录

## 数据库表

核心表：
- `user` - 用户账户
- `article` - 博客文章
- `article_block` - 富内容块
- `comment` - 评论
- `like` - 点赞记录
- `follow` - 关注关系
- `favorite` - 收藏
- `notification` - 通知
- `message` - 私信

## API 端点

### 认证
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `POST /api/auth/logout` - 用户登出

### 文章
- `GET /api/articles` - 获取文章列表
- `GET /api/articles/{id}` - 获取文章详情
- `POST /api/articles` - 创建文章
- `PUT /api/articles/{id}` - 更新文章
- `DELETE /api/articles/{id}` - 删除文章

### 评论
- `GET /api/comments/article/{articleId}` - 获取评论
- `POST /api/comments` - 添加评论
- `DELETE /api/comments/{id}` - 删除评论

### 社交
- `POST /api/follows/{userId}` - 关注用户
- `DELETE /api/follows/{userId}` - 取消关注
- `GET /api/follows/followers/{userId}` - 获取粉丝
- `GET /api/follows/following/{userId}` - 获取关注列表

### 通知
- `GET /api/notifications` - 获取通知列表
- `PUT /api/notifications/{id}/read` - 标记已读

## 开发流程

1. 在 `entity/` 包中创建实体类
2. 在 `mapper/` 包中创建映射器接口
3. 创建服务接口和实现类
4. 创建包含 REST 端点的控制器
5. 添加适当的安全配置
6. 编写单元测试

## 最佳实践

- 使用 DTO 进行请求/响应映射
- 使用注解实现适当的验证
- 使用服务层处理业务逻辑
- 实现适当的错误处理
- 为频繁访问的数据添加 Redis 缓存
- 使用 WebSocket 实现实时通知
