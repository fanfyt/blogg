# 草稿箱管理完善 Spec

## Why
当前草稿箱功能已实现基础接口和页面，但需要完善自动保存、草稿恢复、批量管理等实用功能，提升用户体验和创作效率。

## What Changes
- 实现文章编辑页的自动保存功能（每 30 秒）
- 实现离开页面时的草稿保存提示
- 实现草稿恢复功能（检测本地草稿）
- 完善草稿箱管理页面（批量操作、搜索筛选）
- 添加草稿版本管理（可选）

## Impact
- 受影响文件：
  - `blog-front/front-cli/src/views/ArticleEdit.vue` - 集成自动保存
  - `blog-front/front-cli/src/views/Drafts.vue` - 完善管理功能
  - `blog-front/front-cli/src/api/draft.js` - 添加自动保存接口
  - `blog-back/src/main/java/com/liang/syslogin/controller/DraftController.java` - 完善接口

## ADDED Requirements

### Requirement: 自动保存功能
系统应在用户编辑文章时自动保存草稿，防止数据丢失。

#### Scenario: 定时自动保存
- **WHEN** 用户在编辑文章
- **AND** 距离上次保存超过 30 秒
- **THEN** 系统自动保存当前编辑内容到草稿箱
- **THEN** 显示"已保存"提示

#### Scenario: 离开页面提示
- **WHEN** 用户尝试离开编辑页面
- **AND** 有未保存的修改
- **THEN** 弹出确认对话框提示保存
- **THEN** 用户可选择保存后离开或直接离开

### Requirement: 草稿恢复功能
系统应能检测并提示用户恢复未完成的草稿。

#### Scenario: 检测本地草稿
- **WHEN** 用户进入文章编辑页
- **AND** 存在未完成的草稿
- **THEN** 弹出提示询问是否恢复草稿
- **THEN** 用户可选择恢复或放弃草稿

### Requirement: 草稿箱管理完善
草稿箱页面应提供完善的管理功能。

#### Scenario: 批量操作
- **WHEN** 用户在草稿箱页面
- **THEN** 可选择多个草稿
- **THEN** 可批量删除选中的草稿
- **THEN** 可批量发布选中的草稿

#### Scenario: 草稿搜索
- **WHEN** 用户在草稿箱页面
- **THEN** 可按标题搜索草稿
- **THEN** 可按创建时间筛选草稿

## MODIFIED Requirements

### Requirement: 草稿保存接口
原草稿保存接口需要支持自动保存场景。

**修改内容**：
- 添加 `isAutoSave` 参数标识是否为自动保存
- 自动保存时不显示提示信息
- 自动保存时更新草稿的 `updateTime` 字段

## REMOVED Requirements
无
