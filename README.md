# 小兔鲜儿商城

一个基于 Vue 3 + TypeScript + Element Plus 构建的企业级电商前端项目。

## 项目简介

小兔鲜儿商城是一个现代化的电商平台前端项目，采用 Vue 3 组合式 API 和 TypeScript 开发，提供了完整的电商购物体验，包括商品浏览、购物车、订单结算、支付和会员中心等功能。

## 技术栈

- **前端框架**: Vue 3
- **构建工具**: Vite
- **开发语言**: TypeScript
- **状态管理**: Pinia
- **路由管理**: Vue Router 4
- **UI组件库**: Element Plus
- **HTTP客户端**: Axios
- **样式处理**: SCSS
- **代码规范**: ESLint + Prettier

## 项目结构

```
src/
├── apis/              # API 接口定义
├── assets/            # 静态资源
├── components/        # 公共组件
├── directives/        # 自定义指令
├── hooks/            # 组合式函数
├── router/           # 路由配置
├── stores/           # 状态管理
├── styles/           # 全局样式
├── types/            # TypeScript 类型定义
├── utils/            # 工具函数
└── views/            # 页面组件
```

## 功能特性

### 核心功能

- **用户认证系统**
  - 登录/登出
  - 权限控制
  - Token 自动刷新

- **商品系统**
  - 首页推荐
  - 商品分类
  - 商品详情
  - 商品搜索

- **购物车系统**
  - 添加/删除商品
  - 修改数量
  - 选择/取消选择
  - 价格计算

- **订单系统**
  - 订单结算
  - 订单支付
  - 订单状态跟踪

- **会员中心**
  - 个人信息管理
  - 订单查询
  - 地址管理

### 技术特性

- **性能优化**
  - 路由懒加载
  - 组件按需加载
  - 图片压缩
  - 代码分割

- **开发体验**
  - TypeScript 类型支持
  - 组件自动导入
  - 代码格式化
  - ESLint 代码规范

- **用户体验**
  - 页面缓存
  - 加载状态
  - 错误处理
  - PWA 支持

## 环境要求

- Node.js >= 20.19.0 或 >= 22.12.0
- npm >= 8.0.0

## 快速开始

### 安装依赖

```bash
npm install
```

### 环境配置

1. 复制环境配置文件

```bash
cp .env.example .env.local
```

2. 修改 `.env.local` 文件中的配置项，如 API 地址等

### 开发环境运行

```bash
npm run dev
```

### 生产环境构建

```bash
npm run build
```

### 构建分析

```bash
npm run build:analyze
```

### 代码格式化

```bash
npm run format
```

### 代码检查

```bash
npm run lint
```

## 环境变量

| 变量名 | 描述 | 默认值 |
|--------|------|--------|
| VUE_APP_BASE_URL | API 基础地址 | http://pcapi-xiaotuxian-front-devtest.itheima.net |
| VUE_APP_TITLE | 应用标题 | 小兔鲜儿 |
| VUE_APP_VERSION | 应用版本 | 1.0.0 |
| VUE_APP_TIMEOUT | API 请求超时时间(ms) | 15000 |

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 项目规范

### 代码规范

本项目使用 ESLint + Prettier 进行代码规范检查和格式化：

- 使用 TypeScript 进行类型检查
- 使用 Prettier 进行代码格式化
- 使用 ESLint 检查代码质量问题

### Git 提交规范

提交信息格式：

```
<type>: <description>

<body>

<footer>
```

Type 类型：

- feat: 新功能
- fix: 修复问题
- docs: 文档更新
- style: 代码格式修改
- refactor: 代码重构
- perf: 性能优化
- test: 测试相关
- chore: 构建工具或依赖管理
- ci: CI 配置
- revert: 回滚之前的提交

## 组件开发规范

### 组件命名

- 使用 PascalCase 命名组件
- 组件文件名与组件名保持一致

```typescript
// 正确
import MyComponent from './MyComponent.vue'

// 错误
import myComponent from './myComponent.vue'
```

### 组件结构

```vue
<template>
  <!-- 模板内容 -->
</template>

<script setup lang="ts">
  // 导入语句
  import { ref } from 'vue'

  // Props 定义
  interface Props {
    // 属性定义
  }

  // Emits 定义
  interface Emits {
    // 事件定义
  }

  // 组件逻辑
</script>

<style scoped>
  /* 样式定义 */
</style>
```

## API 开发规范

### 接口请求

- 使用 `/src/utils/request.ts` 中的 request 实例发送请求
- 统一错误处理
- 请求/响应拦截

### API 文档

- 在 `/src/apis` 目录下按模块组织 API
- 使用 TypeScript 类型定义接口参数和响应

## 状态管理规范

- 使用 Pinia 进行状态管理
- 按模块划分 store
- 使用持久化插件保存关键状态

## 路由规范

- 使用 Vue Router 4
- 路由按功能模块划分
- 使用路由守卫进行权限控制

## 样式规范

- 使用 SCSS 预处理器
- 使用 Element Plus 的设计变量
- 遵循 BEM 命名规范

## 部署

### 静态资源部署

```bash
npm run build
```

构建产物位于 `dist` 目录，可直接部署到静态服务器。

### Nginx 配置示例

```nginx
server {
  listen 80;
  server_name your-domain.com;
  root /path/to/dist;
  index index.html;

  # 处理路由
  location / {
    try_files $uri $uri/ /index.html;
  }

  # API 代理
  location /dev {
    proxy_pass http://backend-api-server;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}
```

## 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 提交 Pull Request

## 许可证

本项目基于 MIT 许可证开源 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 联系方式

如有问题或建议，请通过以下方式联系：

- 提交 Issue
- 发送邮件至：your-email@example.com
