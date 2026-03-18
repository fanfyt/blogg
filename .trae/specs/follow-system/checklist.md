# Checklist

## 阶段一：后端接口开发

- [ ] Task 1: FollowController 接口完善
  - [ ] GET /api/follows/following/{userId} - 获取关注列表（已存在）
  - [ ] GET /api/follows/followers/{userId} - 获取粉丝列表（已存在）
  - [ ] GET /api/follows/check-batch - 批量检查关注状态（新增）
  - [ ] POST /api/follows/batch-unfollow - 批量取消关注（新增）
  - [ ] POST /api/follows/follow-back/{userId} - 回关用户（新增）
  - [ ] DELETE /api/follows/remove-follower/{userId} - 移除粉丝（新增）

- [ ] Task 2: FollowService 服务层完善
  - [ ] batchCheckFollowStatus 方法实现
  - [ ] batchUnfollow 方法实现
  - [ ] followBack 方法实现
  - [ ] removeFollower 方法实现

## 阶段二：前端 API 开发

- [ ] Task 3: follow.js API 完善
  - [ ] getFollowingList(userId, params)
  - [ ] getFollowersList(userId, params)
  - [ ] batchCheckFollowStatus(userIds)
  - [ ] batchUnfollowUsers(userIds)
  - [ ] followBack(userId)
  - [ ] removeFollower(userId)

## 阶段三：前端页面开发

- [ ] Task 4: Following.vue 页面
  - [ ] 页面基础结构
  - [ ] 用户列表展示（头像、用户名、签名、关注时间）
  - [ ] 搜索框和搜索功能
  - [ ] 筛选下拉框（全部/互相关注/单相关注）
  - [ ] 复选框和全选功能
  - [ ] 批量取消关注按钮
  - [ ] 分页加载（滚动加载或点击加载）
  - [ ] 空状态提示（暂无关注）
  - [ ] 加载状态（loading 动画）
  - [ ] 操作确认对话框
  - [ ] Toast 提示（成功/失败）

- [ ] Task 5: Followers.vue 页面
  - [ ] 页面基础结构
  - [ ] 粉丝列表展示（头像、用户名、签名、状态）
  - [ ] 搜索框和搜索功能
  - [ ] 筛选下拉框（全部/已回关/未回关）
  - [ ] 回关按钮
  - [ ] 移除粉丝按钮
  - [ ] 已回关状态显示
  - [ ] 分页加载
  - [ ] 空状态提示（暂无粉丝）
  - [ ] 加载状态
  - [ ] 操作确认对话框
  - [ ] Toast 提示

- [ ] Task 6: 路由配置
  - [ ] /following 路由（Following 组件）
  - [ ] /followers 路由（Followers 组件）
  - [ ] 用户主页导航链接
  - [ ] 需要登录验证（meta.requiresAuth）

## 阶段四：测试与优化

- [ ] Task 7: 功能测试
  - [ ] 关注列表正常加载和显示
  - [ ] 粉丝列表正常加载和显示
  - [ ] 搜索功能正常（实时过滤）
  - [ ] 筛选功能正常
  - [ ] 批量取消关注功能正常
  - [ ] 单个取消关注功能正常
  - [ ] 回关功能正常
  - [ ] 移除粉丝功能正常
  - [ ] 分页加载正常
  - [ ] 空状态正常显示
  - [ ] 错误处理正常

- [ ] Task 8: 性能优化
  - [ ] 列表渲染优化（v-for key）
  - [ ] 搜索防抖（300ms）
  - [ ] 图片懒加载
  - [ ] API 请求优化（批量请求）
  - [ ] 组件按需加载

- [ ] Task 9: UI/UX 优化
  - [ ] 卡片样式美观
  - [ ] 悬停效果
  - [ ] 交互动画（关注/取消按钮）
  - [ ] 响应式布局（移动端适配）
  - [ ] 加载动画优化
  - [ ] Toast 位置优化

## 阶段五：文档更新

- [ ] Task 10: 文档更新
  - [ ] 开发记录.md - 添加关注系统完善章节
  - [ ] 待开发任务清单.md - 标记关注系统已完成
  - [ ] 使用说明（可选）

## 构建验证

- [ ] 后端编译通过（mvn compile）
- [ ] 前端构建成功（npm run build）
- [ ] 无 TypeScript 错误
- [ ] 无 ESLint 警告
