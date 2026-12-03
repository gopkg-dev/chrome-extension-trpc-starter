# 🚀 浏览器扩展开发模板 (Plasmo + tRPC + React Query)

一个现代化的浏览器扩展开发模板，集成了 Plasmo、tRPC 和 React Query，帮助你更快地构建类型安全的浏览器扩展。

[English](README.md) | 简体中文

> [!IMPORTANT]
> 此模板已停止维护。
> 新建浏览器扩展时，推荐使用新一代开发框架 [WXT](https://github.com/wxt-dev/wxt)。它支持基于文件的入口、热更新以及 Manifest V2 和 V3。

## ✨ 为什么选择这个模板？

* **类型安全**: 基于 tRPC 的端到端类型安全
* **现代开发体验**: 支持热重载、自动刷新等现代开发特性
* **久经考验的技术栈**: 精心挑选的最佳实践技术组合
* **开箱即用**: 预配置了所有必要的工具和最佳实践
* **精美的 UI**: 集成了 shadcn/ui 组件库，提供精美的用户界面

## 🔧 技术栈

* **核心技术**:
  * [Plasmo](https://www.plasmo.com/) - 现代浏览器扩展开发框架
  * [React](https://react.dev/) - 用户界面构建库
  * [TailwindCSS](https://tailwindcss.com/) - 实用优先的 CSS 框架
  * [shadcn/ui](https://ui.shadcn.com/) - 高质量可定制 React 组件
* **类型安全和数据管理**:
  * [tRPC](https://trpc.io/) - 端到端类型安全 API
  * [TanStack Query](https://tanstack.com/query/latest) - 强大的数据请求和异步状态管理
  * [trpc-browser](https://github.com/janek26/trpc-browser) - 浏览器扩展类型安全消息接口

## 📁 模板结构

```
src/
├── background/   # 后台服务工作进程
├── components/   # 可复用 UI 组件
├── contents/     # 内容脚本
├── hooks/       # 自定义 React Hooks
├── lib/         # 工具函数和配置
├── tabs/        # 扩展标签页
├── popup.tsx    # 扩展弹出窗口
├── options.tsx  # 扩展选项页面
└── style.css    # 全局样式
```

## 🚀 快速开始

### 环境要求

- Node.js 16.14.x 或更高版本
- macOS、Windows 或 Linux 操作系统
- pnpm（强烈推荐）

### 使用模板

1. 克隆此仓库或使用模板创建
2. 安装依赖:
```bash
pnpm install
```

3. 启动开发服务器:
```bash
pnpm dev
```

4. 加载扩展:
   - 打开 Chrome: `chrome://extensions/`
   - 启用 "开发者模式"
   - 点击 "加载已解压的扩展程序" 并选择 `build/chrome-mv3-dev` 目录

### 开发命令

```bash
# 启动开发服务器（支持热重载）
pnpm dev

# 构建生产版本
pnpm build

# 打包扩展
pnpm package
```

### 自定义模板

#### 添加 UI 组件
使用 CLI 添加新的 shadcn/ui 组件:
```bash
pnpm dlx shadcn@latest add <组件名称>
# 示例: pnpm dlx shadcn@latest add button
```

#### 修改扩展权限
编辑 `package.json` 中的 `manifest` 部分来修改权限:
```json
"manifest": {
  "host_permissions": ["https://*/*"],
  "permissions": []
}
```

## 🏗️ 生产构建

1. 构建扩展:
```bash
pnpm build
```

2. 在 `build` 目录中找到生产就绪的扩展
3. 打包以供商店提交:
```bash
pnpm package
```

## 🌐 浏览器兼容性

官方支持的浏览器：
- ✅ Chrome/Chromium (Manifest V3) - 默认目标
- ✅ Firefox (Manifest V2)
- ✅ Firefox (Manifest V3) - 实验性支持
- ✅ Edge (Manifest V3)
- ✅ Brave (Manifest V3)
- ✅ Opera (Manifest V3)
- ⚠️ Safari (Manifest V3) - 需要使用 [safari-web-extension-converter](https://developer.apple.com/documentation/safariservices/safari_web_extensions/converting_a_web_extension_for_safari)

所有基于 Chromium 的浏览器都可以通过各自的 MV3 目标来构建：
```bash
pnpm build --target=edge-mv3
pnpm build --target=brave-mv3
pnpm build --target=opera-mv3
```

对于 Safari 开发，使用 `--target=safari-mv3` 构建，然后使用 Safari Web Extension 转换工具进行转换。

## 📄 许可证

[MIT 许可证](LICENSE) - 欢迎自由使用此模板！ 