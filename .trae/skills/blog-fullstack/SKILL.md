---
name: "blog-fullstack"
description: "博客全栈开发技能。Invoke when user needs to work on full-stack blog development, integrate frontend with backend, or deploy the blog application."
---

# 博客全栈开发技能

本技能提供全面的 Spring Boot 后端和 Vue 前端结合的博客全栈开发指导。

## 项目架构

```
blog/
├── blog-back/              # Spring Boot 后端
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/liang/syslogin/
│   │       └── resources/
│   │           ├── mapper/          # MyBatis XML 映射器
│   │           ├── db/migration/  # 数据库迁移
│   │           └── application*.yml # 环境配置
│   └── pom.xml
│
├── blog-front/             # Vue 前端
│   └── front-cli/
│       ├── src/
│       │   ├── api/        # API 模块
│       │   ├── components/ # Vue 组件
│       │   └── views/      # 页面视图
│       └── package.json
│
└── docs/                   # 文档
    └── development-plans/  # 开发进度
```

## 开发环境

### 前置要求
- JDK 17+
- Node.js 18+
- Maven 3.8+
- SQLite (开发) / MySQL (生产)

### 后端启动
```bash
cd blog-back
./mvnw spring-boot:run
# 访问: http://localhost:8080
```

### 前端启动
```bash
cd blog-front/front-cli
npm install
npm run dev
# 访问: http://localhost:5173
```

## 配置

### 后端配置
- `application.yml` - 主配置
- `application-dev.yml` - 开发环境设置
- `application-prod.yml` - 生产环境设置

主要配置项：
- 服务器端口
- 数据库连接
- Redis 连接
- JWT 密钥
- 文件上传路径

### 前端配置
- `.env.development` - 开发环境变量
- `.env.production` - 生产环境变量
- `vite.config.js` - Vite 配置
- `config.js` - 应用配置

## 集成要点

### API 通信
- 前端使用 Axios 发送 HTTP 请求
- 后端提供 RESTful API
- JWT 令牌用于身份认证
- CORS 配置解决跨域问题

### 文件上传
- 图片上传到 `public/uploads/`
- 头像路径: `uploads/avatars/`
- 后端处理文件存储和 URL 生成

### WebSocket
- 通过 WebSocket 实现实时通知
- `WebSocketConfig.java` - 服务端配置
- `useWebSocket.js` - 前端组合式函数

## 数据库设计

### 核心表
| 表名 | 描述 |
|------|------|
| user | 用户账户 |
| article | 博客文章 |
| article_block | 富内容 |
| comment | 评论 |
| follow | 关注关系 |
| like | 点赞记录 |
| favorite | 收藏 |
| notification | 通知 |
| message | 私信 |
| tag | 文章标签 |

### 迁移脚本
- 位置: `src/main/resources/db/migration/`
- 命名规范: `V{版本号}__{描述}.sql`

## 安全实现

### 后端安全
- JWT 认证过滤器
- Spring Security 配置
- 密码加密 (BCrypt)
- SQL 注入防护 (MyBatis-Plus)
- XSS 防护

### 前端安全
- 令牌存储在 localStorage
- 请求 Authorization 头
- 输入清理

## 性能优化

### 后端
- Redis 缓存热点数据
- 数据库索引
- 连接池
- 大列表分页

### 前端
- 路由懒加载
- 图片懒加载
- 组件缓存
- 资源压缩 (Vite)

## 部署

### 构建后端
```bash
cd blog-back
./mvnw clean package -DskipTests
java -jar target/*.jar
```

### 构建前端
```bash
cd blog-front/front-cli
npm run build
# 输出在 dist/ 文件夹
```

### 生产环境检查清单
1. 数据库改为 MySQL
2. 配置 Redis
3. 设置安全的 JWT 密钥
4. 启用 HTTPS
5. 配置文件上传路径
6. 设置反向代理 (Nginx)
7. 配置生产域名的 CORS

## 开发流程

### 1. 后端开发
- 创建 entity → mapper → service → controller
- 如需安全配置则添加
- 编写单元测试

### 2. 前端开发
- 创建 API 模块
- 构建组件
- 与后端集成

### 3. 集成
- 测试 API 端点
- 修复 CORS 问题
- 验证认证流程

### 4. 测试
- 后端单元测试
- 前端组件测试
- 端到端测试

## 错误处理

### 后端错误
- 自定义异常类
- 全局异常处理器
- 标准化的错误响应 (ApiResponse)
- 错误码 (1000-6999)

### 前端错误
- Axios 拦截器
- 加载状态
- 错误提示
- 重试机制

## 监控与日志

### 后端日志
- Logback 配置
- 错误日志 `logs/error.log`
- 操作日志 `logs/operation.log`

### 健康检查
- `/actuator/health` - 健康端点
- 数据库连接检查
- Redis 连接检查

## 常见问题与解决方案

### CORS 问题
- 在后端配置 `CorsConfig.java`
- 在配置中添加允许的源

### JWT 令牌问题
- 验证令牌过期时间
- 检查令牌刷新逻辑
- 验证请求中的令牌

### 数据库问题
- 检查迁移脚本
- 验证连接设置
- 审查 SQL 查询性能

### 构建问题
- 清除 node_modules 重新构建
- 检查环境变量
- 验证 Maven 依赖
