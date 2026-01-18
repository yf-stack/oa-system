# 国际化 (i18n) 实现文档

## 1. 概述
本项目完成了管理端前端的全链路国际化改造，支持中文和英文切换，并持久化存储用户语言偏好。同时配置了请求头以支持后端多语言响应。

## 2. 前端实现细节

### 2.1 核心依赖
- `vue-i18n`: ^8.x (Vue 2.x 兼容版本)
- `js-cookie`: 用于持久化存储语言选择

### 2.2 目录结构
- `src/lang/`: 存放语言资源文件 (`zh.js`, `en.js`) 及配置入口 (`index.js`)。
- `src/components/LangSelect/`: 语言切换组件。
- `src/utils/i18n.js`: 提供 `generateTitle` 方法用于菜单和面包屑的翻译。

### 2.3 状态管理 (Vuex)
在 `src/store/modules/app.js` 中维护了 `language` 状态：
- State: `language` (优先读取 Cookie，否则读取浏览器默认语言)
- Mutation: `SET_LANGUAGE` (更新 State 并写入 Cookie)
- Action: `setLanguage`

### 2.4 全局配置
- **main.js**: 引入 `i18n` 实例，并注入到 Vue 根实例中。配置 ElementUI 使用 `i18n.t` 进行翻译。
- **request.js**: HTTP 请求拦截器中添加 `Accept-Language` 头部，值为当前 Store 中的 `language`，确保后端返回对应语言的提示信息。
- **utils/index.js**: `parseTime` 和 `formatTime` 函数已改造，支持日期、星期和“刚刚/几分钟前”的本地化显示。
- **utils/get-page-title.js**: 浏览器标签页标题已支持国际化，默认显示项目名称。

### 2.5 组件改造
- **Navbar**: 集成了 `LangSelect` 组件。
- **Sidebar**: 修改 `SidebarItem.vue`，使用 `generateTitle` 方法翻译菜单标题。
  - **重要**: 动态菜单的翻译依赖于路由的 `path` 属性作为 Key。例如，路径为 `sysUser` 的菜单，会查找 `route.sysUser` 的翻译。
- **业务页面**: 
  - 所有静态文本（按钮、标签、表头）均已替换为 `$t('key')`。
  - `el-input` 的 `placeholder` 和 `el-tooltip` 的 `content` 已绑定翻译。
  - 删除确认框 (`$confirm`) 使用了翻译文本。

## 3. 后端集成指南 (Java/Spring Boot)

为了实现完整的全栈国际化，后端进行了以下适配：

### 3.1 资源文件
在 `service-oa/src/main/resources/i18n` 目录下维护资源文件：
- `messages.properties` (默认)
- `messages_zh_CN.properties` (中文)
- `messages_en_US.properties` (英文)

### 3.2 动态菜单适配
在 `SysMenuServiceImpl.java` 中，构建前端路由 (`RouterVo`) 时，`meta.title` 字段被设置为菜单的**路由路径 (Path)** 而不是中文名称。前端 `Sidebar` 组件通过这个 Path 在 `zh.js`/`en.js` 中查找对应的翻译。

### 3.3 统一返回结果适配
- `Result` 类和 `ResponseUtil` 已集成 `MessageUtils`。
- `MessageUtils` 工具类通过 `LocaleContextHolder.getLocale()` 获取当前请求的语言环境（解析 `Accept-Language` 头），并从 `MessageSource` 中获取对应消息。

## 4. 如何添加新翻译

1.  **前端**:
    - 在 `src/lang/zh.js` 和 `src/lang/en.js` 中添加对应的 Key-Value。
    - 在 Vue 组件中使用 `{{ $t('key') }}` 或 `:label="$t('key')"`。
    - 如果是新菜单，确保 `route` 下有以菜单 `path` 命名的 Key。

2.  **后端**:
    - 在 `service-oa/src/main/resources/i18n` 下的 properties 文件中添加 Key-Value。
    - 在代码中使用 `MessageUtils.get("key")` 获取消息。

## 5. 验证测试

1.  **启动**: 
    - 后端: `service-oa` (端口 8800/8801)
    - 前端: `npm run dev`
2.  **检查**:
    - 点击右上角语言图标，切换中英文。
    - 验证：菜单栏、面包屑、表格内容、日期时间、浏览器标题是否变化。
    - 验证：后端返回的成功/失败提示是否随语言变化。
