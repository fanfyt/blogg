# Tasks

- [x] Task 1: 完善草稿保存接口 - 支持自动保存场景
  - [x] Subtask 1.1: 修改 DraftController 添加 isAutoSave 参数支持
  - [x] Subtask 1.2: 修改 DraftService 实现自动保存逻辑
  - [x] Subtask 1.3: 添加自动保存时间戳更新

- [x] Task 2: 实现前端自动保存功能
  - [x] Subtask 2.1: 在 ArticleEdit.vue 中添加定时器（30 秒）
  - [x] Subtask 2.2: 实现自动保存逻辑（调用 draft API）
  - [x] Subtask 2.3: 显示保存状态提示（保存中/已保存）
  - [x] Subtask 2.4: 清理定时器（组件卸载时）

- [x] Task 3: 实现离开页面提示
  - [x] Subtask 3.1: 监听路由变化（beforeRouteLeave）
  - [x] Subtask 3.2: 检测未保存的修改
  - [x] Subtask 3.3: 显示确认对话框
  - [x] Subtask 3.4: 根据用户选择执行保存或离开

- [ ] Task 4: 实现草稿恢复功能
  - [ ] Subtask 4.1: 进入编辑页时检测是否存在草稿
  - [ ] Subtask 4.2: 显示恢复草稿提示对话框
  - [ ] Subtask 4.3: 实现草稿恢复逻辑
  - [ ] Subtask 4.4: 实现放弃草稿逻辑

- [ ] Task 5: 完善草稿箱管理页面
  - [ ] Subtask 5.1: 添加多选功能（复选框）
  - [ ] Subtask 5.2: 实现批量删除功能
  - [ ] Subtask 5.3: 实现批量发布功能
  - [ ] Subtask 5.4: 添加搜索框（按标题搜索）
  - [ ] Subtask 5.5: 添加时间筛选（最近 7 天/30 天/全部）

# Task Dependencies
- [Task 2] depends on [Task 1]
- [Task 3] depends on [Task 2]
- [Task 4] depends on [Task 1]
- [Task 5] depends on [Task 1]
