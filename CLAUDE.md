# CLAUDE.md

此文件为 Claude Code (claude.ai/code) 在该代码库中工作时提供指导。

## 常用命令

### 开发相关
- `npm run dev` - 启动开发服务器，访问 http://localhost:3000
- `npm run build` - 构建生产版本
- `npm run preview` - 预览生产构建
- `npm run generate` - 生成静态站点
- `npm install` - 安装依赖（pnpm-lock.yaml 表明使用 pnpm）

## 项目架构

这是一个基于 **Nuxt 4** 的应用，支持 TypeScript 并使用 **Nuxt UI** 组件库。

### 核心技术栈
- **Nuxt 4** - Vue.js 框架
- **Vue 3** - 前端框架
- **Nuxt UI** - 组件库（包含 Tailwind CSS）
- **TypeScript** - 类型检查
- **Lucide Vue** - 图标库

### 项目结构

**App 目录结构：**
```
app/
├── app.vue                 # 根组件，包含 NuxtLayout 和 UApp 包装器
├── assets/css/main.css     # 全局样式，导入 Tailwind 和 Nuxt UI
├── layouts/
│   ├── landing.vue         # 着陆页布局，包含 LandingHeader
│   └── dashboard.vue       # 仪表板布局，包含 DashboardHeader 和 DashboardSidebar
├── pages/
│   ├── index.vue          # 首页（使用 'landing' 布局）
│   └── dashboard/
│       └── index.vue      # 仪表板页面（使用 'dashboard' 布局）
└── components/
    ├── Landing/
    │   └── Header.vue
    ├── Dashboard/
    │   ├── Header.vue
    │   ├── Sidebar.vue
    │   └── SidebarItem.vue
    └── Common/
        └── Logo.vue
```

### 布局系统
- 使用 `definePageMeta({ layout: 'layoutName' })` 指定布局
- **landing 布局**：用于营销/着陆页面，包含头部和容器
- **dashboard 布局**：用于应用页面，包含头部和侧边栏导航

### 配置说明
- **默认启用 SSR**（nuxt.config.ts 中 ssr: true）
- **预渲染** 配置了 `/dashboard` 路由
- **CSS**：在 main.css 中使用自定义 Tailwind 主题和圆角变量
- **路由**：标准的基于文件的路由，无哈希模式

### 组件约定
- 使用 **Nuxt UI** 组件（如 `<UButton>`、`<UApp>`）
- 组件自动导入已启用
- 组件命名遵循目录中的 PascalCase 规范

### TypeScript 配置
- 使用 Nuxt 内置的 TypeScript 配置
- 引用 .nuxt 目录中的多个 tsconfig 文件

## 文生图模块架构

### 页面结构
- **主页面**: `app/pages/dashboard/image/index.vue`
  - 整合所有组件，管理状态和API调用
  - 响应式布局：左侧输入区域，右侧预览区域

### 核心组件
- **ImageTextInput**: 文本输入和素材类型选择
  - 支持快速标签添加
  - 负面提示词输入
  - 素材类型分类（角色、道具、武器等）

- **ImageStyleSelector**: 像素风格和参数设置  
  - 4种像素风格（8bit、16bit、32bit、现代）
  - 6种颜色方案（复古、霓虹、柔和等）
  - 高级设置：生成数量、随机种子、创意程度

- **ImagePreview**: 图片预览和管理
  - 网格展示生成的图片
  - 支持单张/批量下载
  - 全屏预览功能
  - 生成进度显示

- **ImageGenerateButton**: 生成控制和快速预设
  - 6个预设配置（英雄角色、魔法武器等）
  - 生成状态管理
  - 积分消耗显示

- **ImageHistory**: 生成历史管理
  - 本地存储历史记录
  - 筛选和排序功能
  - 历史记录加载和复制
  - 批量导出功能

### 功能特性
- **智能提示词构建**: 自动添加像素艺术风格描述
- **进度跟踪**: 实时显示生成进度
- **本地持久化**: 历史记录保存在 localStorage
- **错误处理**: Toast 消息提示和错误处理
- **下载功能**: 支持单张和批量下载
- **响应式设计**: 适配不同屏幕尺寸

### API 集成准备
- 预留了实际 AI API 调用接口
- 当前使用模拟数据进行测试
- 支持参数：prompt, negative_prompt, size, count, seed, guidance_scale