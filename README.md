# 智能金融对话平台 - 部署指南

## 项目概述

本项目是一个基于MiniMax API的智能金融对话平台，支持多AI Agent交叉比对分析。界面风格参考MiniMax Agent交互界面，采用深色主题设计。

## 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| React | 19.x | 前端框架 |
| TypeScript | 5.6.x | 类型安全 |
| Vite | 6.x | 构建工具 |
| Tailwind CSS | 4.x | 样式框架 |
| Zustand | 5.x | 状态管理 |
| Lucide React | 图标库 | 现代图标 |

## 快速开始

### 1. 安装依赖

```bash
cd financial-ai-platform
npm install
```

### 2. 配置API密钥

首次使用时，需要在界面设置中配置MiniMax API密钥：

1. 登录 [MiniMax开放平台](https://platform.minimax.chat/)
2. 进入"开发者中心" → "API密钥"
3. 创建新密钥并复制
4. 在应用中粘贴密钥和Group ID

### 3. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:5173 查看应用。

### 4. 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist` 目录。

## 项目结构

```
src/
├── components/       # React组件
│   ├── AgentPanel/   # Agent选择面板
│   ├── ChatInterface/# 主对话界面
│   ├── ChatMessage/  # 消息展示组件
│   └── SettingsModal/# 设置弹窗
├── services/         # API服务层
│   └── api.ts        # MiniMax API封装
├── store/            # Zustand状态管理
│   └── index.ts      # 全局状态
├── types/            # TypeScript类型定义
│   └── index.ts      # 接口和类型
└── index.css         # 全局样式
```

## 功能特性

### 金融专家套组

平台包含5位专业的金融AI专家：

1. **市场趋势分析师** - 技术分析、趋势判断
2. **风险评估专家** - 风险识别、对冲策略
3. **投资组合优化师** - 资产配置、再平衡
4. **财务报表解读师** - 财报分析、估值分析
5. **宏观策略分析师** - 经济周期、政策解读

### 多Agent交叉比对

- 支持同时启用多个AI专家
- 自动聚合分析结果
- 智能识别观点分歧

## 部署到Vercel

### 方法一：通过GitHub连接（推荐）

1. **创建GitHub仓库**

```bash
# 初始化git仓库
git init
git add .
git commit -m "Initial commit"
```

2. **推送到GitHub**

在GitHub创建新仓库，然后：

```bash
git remote add origin https://github.com/用户名/financial-ai-platform.git
git push -u origin main
```

3. **在Vercel中导入**

- 访问 [vercel.com](https://vercel.com)
- 点击 "Add New" → "Project"
- 选择 "Import Git Repository"
- 选择刚创建的GitHub仓库
- Framework Preset选择 "Vite"
- 点击 "Deploy"

### 方法二：使用Vercel CLI

```bash
# 安装Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
cd financial-ai-platform
vercel

# 生产环境部署
vercel --prod
```

## 环境变量配置

在Vercel中配置以下环境变量：

| 变量名 | 说明 | 必需 |
|--------|------|------|
| MINIMAX_API_KEY | MiniMax API密钥 | 是 |
| MINIMAX_GROUP_ID | Group ID | 是 |

配置路径：Project Settings → Environment Variables

## 域名配置

### 绑定自定义域名

1. 在Vercel项目设置中选择 "Domains"
2. 输入你的域名（如：ai.example.com）
3. 在你的域名DNS服务商处添加记录：

```
类型: CNAME
名称: ai (或 @)
值: cname.vercel-dns.com
```

### DNS配置示例

| 类型 | 名称 | 值 | TTL |
|------|------|-----|-----|
| CNAME | ai | cname.vercel-dns.com | 自动 |
| CNAME | www | cname.vercel-dns.com | 自动 |

## 常见问题

### Q: API调用失败怎么办？

A: 请检查：
1. API密钥是否正确配置
2. 账户余额是否充足
3. 网络连接是否正常

### Q: 如何添加新的AI专家？

A: 在 `src/store/index.ts` 中的 `FINANCIAL_AGENTS` 数组添加新Agent。

### Q: 支持移动端吗？

A: 是的，界面已适配移动端，但建议在桌面端使用以获得最佳体验。

## 开发指南

### 添加新组件

1. 在 `src/components/` 下创建新目录
2. 编写 `index.tsx` 组件文件
3. 在需要的地方导入使用

### 修改样式

全局样式在 `src/index.css` 中定义，使用Tailwind CSS类名。

### 状态管理

使用Zustand进行状态管理，Store定义在 `src/store/index.ts`。

## 许可证

MIT License

## 更新日志

### v1.0.0 (2026-05-09)
- 初始版本发布
- 支持5位金融AI专家
- 多Agent交叉比对功能
- MiniMax API集成

---

**作者**: MiniMax Agent
**创建日期**: 2026-05-09
