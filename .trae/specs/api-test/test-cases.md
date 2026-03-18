# 博客系统接口测试用例

**测试时间**: 2026-03-08  
**测试人员**: AI Assistant  
**测试环境**: 本地开发环境  
**后端地址**: http://localhost:8080  
**前端地址**: http://localhost:5173

---

## 一、认证模块测试 (Auth)

### TC-AUTH-001: 用户注册
- **接口**: POST /api/auth/register
- **请求**:
```json
{
  "email": "test@test.com",
  "nickname": "测试用户",
  "password": "123456"
}
```
- **预期**: 返回成功，包含用户信息
- **状态**: ⏳ 待测试

### TC-AUTH-002: 用户登录
- **接口**: POST /api/auth/login
- **请求**:
```json
{
  "email": "test@test.com",
  "password": "123456"
}
```
- **预期**: 返回成功，包含 token
- **状态**: ⏳ 待测试

### TC-AUTH-003: Token 验证
- **接口**: GET /api/auth/verify
- **Header**: Authorization: Bearer {token}
- **预期**: 返回用户信息
- **状态**: ⏳ 待测试

---

## 二、文章模块测试 (Article)

### TC-ARTICLE-001: 创建文章
- **接口**: POST /api/articles
- **Header**: Authorization: Bearer {token}
- **请求**:
```json
{
  "title": "测试文章",
  "summary": "文章摘要",
  "content": "文章内容",
  "tags": ["测试", "博客"]
}
```
- **预期**: 返回成功，包含文章 ID
- **状态**: ⏳ 待测试

### TC-ARTICLE-002: 获取文章详情
- **接口**: GET /api/articles/{id}
- **预期**: 返回文章详情
- **状态**: ⏳ 待测试

### TC-ARTICLE-003: 更新文章
- **接口**: PUT /api/articles/{id}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-ARTICLE-004: 删除文章
- **接口**: DELETE /api/articles/{id}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

---

## 三、首页模块测试 (Home)

### TC-HOME-001: 首页文章列表
- **接口**: GET /api/home/articles?page=1&size=10
- **预期**: 返回分页文章列表
- **状态**: ⏳ 待测试

### TC-HOME-002: 热门标签
- **接口**: GET /api/home/tags/hot
- **预期**: 返回热门标签列表
- **状态**: ⏳ 待测试

---

## 四、用户资料测试 (UserProfile)

### TC-USER-001: 获取当前用户资料
- **接口**: GET /api/user/profile
- **Header**: Authorization: Bearer {token}
- **预期**: 返回当前用户信息
- **状态**: ⏳ 待测试

### TC-USER-002: 更新用户资料
- **接口**: PUT /api/user/profile
- **Header**: Authorization: Bearer {token}
- **请求**:
```json
{
  "nickname": "新昵称",
  "bio": "个性签名"
}
```
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-USER-003: 上传头像
- **接口**: POST /api/user/avatar
- **Header**: Authorization: Bearer {token}
- **Content-Type**: multipart/form-data
- **预期**: 返回头像 URL
- **状态**: ⏳ 待测试

### TC-USER-004: 修改密码
- **接口**: PUT /api/user/password
- **Header**: Authorization: Bearer {token}
- **请求**:
```json
{
  "oldPassword": "123456",
  "newPassword": "654321"
}
```
- **预期**: 返回成功
- **状态**: ⏳ 待测试

---

## 五、评论模块测试 (Comment)

### TC-COMMENT-001: 添加评论
- **接口**: POST /api/comments/article/{articleId}
- **Header**: Authorization: Bearer {token}
- **请求**:
```json
{
  "content": "这是评论内容"
}
```
- **预期**: 返回成功，包含评论 ID
- **状态**: ⏳ 待测试

### TC-COMMENT-002: 获取文章评论
- **接口**: GET /api/comments/article/{articleId}
- **预期**: 返回评论列表
- **状态**: ⏳ 待测试

### TC-COMMENT-003: 删除评论
- **接口**: DELETE /api/comments/{commentId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

---

## 六、评论点赞测试 (CommentLike)

### TC-COMMENTLIKE-001: 点赞评论
- **接口**: POST /api/comments/{commentId}/like
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-COMMENTLIKE-002: 取消点赞
- **接口**: DELETE /api/comments/{commentId}/like
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-COMMENTLIKE-003: 批量检查点赞状态
- **接口**: GET /api/comments/likes/batch?commentIds=1,2,3
- **Header**: Authorization: Bearer {token}
- **预期**: 返回点赞状态
- **状态**: ⏳ 待测试

---

## 七、点赞模块测试 (Like)

### TC-LIKE-001: 点赞文章
- **接口**: POST /api/v1/likes/article/{articleId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-LIKE-002: 取消点赞
- **接口**: DELETE /api/v1/likes/article/{articleId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-LIKE-003: 检查点赞状态
- **接口**: GET /api/v1/likes/status/article/{articleId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回点赞状态
- **状态**: ⏳ 待测试

---

## 八、收藏模块测试 (Favorite)

### TC-FAVORITE-001: 收藏文章
- **接口**: POST /api/favorites/{articleId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-FAVORITE-002: 取消收藏
- **接口**: DELETE /api/favorites/{articleId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-FAVORITE-003: 检查收藏状态
- **接口**: GET /api/favorites/check/{articleId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回收藏状态
- **状态**: ⏳ 待测试

---

## 九、关注模块测试 (Follow)

### TC-FOLLOW-001: 关注用户
- **接口**: POST /api/follow/{userId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-FOLLOW-002: 取消关注
- **接口**: DELETE /api/follow/{userId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-FOLLOW-003: 获取关注列表
- **接口**: GET /api/follow/following/page?page=1&size=10
- **Header**: Authorization: Bearer {token}
- **预期**: 返回关注列表
- **状态**: ⏳ 待测试

### TC-FOLLOW-004: 获取粉丝列表
- **接口**: GET /api/follow/followers/page?page=1&size=10
- **Header**: Authorization: Bearer {token}
- **预期**: 返回粉丝列表
- **状态**: ⏳ 待测试

### TC-FOLLOW-005: 批量取消关注
- **接口**: POST /api/follow/batch-unfollow
- **Header**: Authorization: Bearer {token}
- **请求**:
```json
{
  "userIds": [1, 2, 3]
}
```
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-FOLLOW-006: 回关用户
- **接口**: POST /api/follow/follow-back/{userId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-FOLLOW-007: 移除粉丝
- **接口**: DELETE /api/follow/remove-follower/{userId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

---

## 十、草稿模块测试 (Draft)

### TC-DRAFT-001: 保存草稿
- **接口**: POST /api/drafts
- **Header**: Authorization: Bearer {token}
- **请求**:
```json
{
  "title": "草稿标题",
  "summary": "草稿摘要",
  "content": "草稿内容",
  "tags": ["测试"]
}
```
- **预期**: 返回成功，包含草稿 ID
- **状态**: ⏳ 待测试

### TC-DRAFT-002: 获取草稿
- **接口**: GET /api/drafts/{draftId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回草稿详情
- **状态**: ⏳ 待测试

### TC-DRAFT-003: 删除草稿
- **接口**: DELETE /api/drafts/{draftId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-DRAFT-004: 发布草稿
- **接口**: POST /api/drafts/{draftId}/publish
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

---

## 十一、搜索模块测试 (Search)

### TC-SEARCH-001: 搜索文章
- **接口**: GET /api/search?q=关键词&type=article&page=1&size=10
- **预期**: 返回搜索结果
- **状态**: ⏳ 待测试

### TC-SEARCH-002: 热门搜索
- **接口**: GET /api/search/hot
- **预期**: 返回热门搜索关键词
- **状态**: ⏳ 待测试

### TC-SEARCH-003: 搜索建议
- **接口**: GET /api/search/suggest?q=测
- **预期**: 返回搜索建议
- **状态**: ⏳ 待测试

### TC-SEARCH-004: 获取搜索历史
- **接口**: GET /api/search/history
- **Header**: Authorization: Bearer {token}
- **预期**: 返回搜索历史列表
- **状态**: ⏳ 待测试

---

## 十二、通知模块测试 (Notification)

### TC-NOTIFICATION-001: 获取通知列表
- **接口**: GET /api/notifications?page=1&size=20
- **Header**: Authorization: Bearer {token}
- **预期**: 返回通知列表
- **状态**: ⏳ 待测试

### TC-NOTIFICATION-002: 获取未读数量
- **接口**: GET /api/notifications/unread-count
- **Header**: Authorization: Bearer {token}
- **预期**: 返回未读数量
- **状态**: ⏳ 待测试

### TC-NOTIFICATION-003: 标记已读
- **接口**: PUT /api/notifications/read
- **Header**: Authorization: Bearer {token}
- **请求**:
```json
{
  "notificationIds": [1, 2, 3]
}
```
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-NOTIFICATION-004: 全部已读
- **接口**: PUT /api/notifications/read-all
- **Header**: Authorization: Bearer {token}
- **预期**: 返回成功
- **状态**: ⏳ 待测试

---

## 十三、私信模块测试 (Message)

### TC-MESSAGE-001: 发送私信
- **接口**: POST /api/messages
- **Header**: Authorization: Bearer {token}
- **请求**:
```json
{
  "targetUserId": 2,
  "content": "你好"
}
```
- **预期**: 返回成功
- **状态**: ⏳ 待测试

### TC-MESSAGE-002: 获取会话列表
- **接口**: GET /api/messages/conversations
- **Header**: Authorization: Bearer {token}
- **预期**: 返回会话列表
- **状态**: ⏳ 待测试

### TC-MESSAGE-003: 获取会话消息
- **接口**: GET /api/messages/conversation/{userId}
- **Header**: Authorization: Bearer {token}
- **预期**: 返回消息列表
- **状态**: ⏳ 待测试

### TC-MESSAGE-004: 标记已读
- **接口**: PUT /api/messages/read
- **Header**: Authorization: Bearer {token}
- **请求**:
```json
{
  "conversationUserId": 2
}
```
- **预期**: 返回成功
- **状态**: ⏳ 待测试

---

## 十四、文件上传测试 (FileUpload)

### TC-UPLOAD-001: 上传图片
- **接口**: POST /api/upload/image
- **Header**: Authorization: Bearer {token}
- **Content-Type**: multipart/form-data
- **预期**: 返回图片 URL
- **状态**: ⏳ 待测试

### TC-UPLOAD-002: 上传视频
- **接口**: POST /api/upload/video
- **Header**: Authorization: Bearer {token}
- **Content-Type**: multipart/form-data
- **预期**: 返回视频 URL
- **状态**: ⏳ 待测试

---

## 十五、管理后台测试 (Admin)

### TC-ADMIN-001: 统计概览
- **接口**: GET /api/admin/stats/overview
- **Header**: Authorization: Bearer {adminToken}
- **预期**: 返回统计数据
- **状态**: ⏳ 待测试

### TC-ADMIN-002: 趋势统计
- **接口**: GET /api/admin/stats/trend
- **Header**: Authorization: Bearer {adminToken}
- **预期**: 返回趋势数据
- **状态**: ⏳ 待测试

### TC-ADMIN-003: 排行榜
- **接口**: GET /api/admin/stats/top
- **Header**: Authorization: Bearer {adminToken}
- **预期**: 返回排行榜数据
- **状态**: ⏳ 待测试

---

## 测试总结

**测试用例总数**: 60+  
**已完成**: 0  
**通过率**: 待统计

---

**文档维护**: 测试过程中实时更新  
**最后更新**: 2026-03-08
