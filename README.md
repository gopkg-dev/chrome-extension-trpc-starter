# 🚀 Browser Extension Template with Plasmo + tRPC + React Query

A modern, type-safe browser extension starter template that helps you build extensions faster. This template combines the power of Plasmo, tRPC, and React Query to provide a robust foundation for your browser extension projects.

English | [简体中文](README_zh.md)

> [!IMPORTANT]
> This template is no longer maintained.
> For new browser extension projects, we recommend [WXT](https://github.com/wxt-dev/wxt), a next-generation framework with file-based entrypoints, hot module replacement, and support for Manifest V2 and V3.

## ✨ Why Use This Template?

* **Type Safety**: Built-in end-to-end type safety with tRPC
* **Modern Development**: Hot reload, automatic reloading, and modern development experience
* **Battle-tested Stack**: Carefully selected technology stack for optimal development
* **Ready to Use**: Pre-configured with essential tools and best practices
* **Beautiful UI**: Integrated with shadcn/ui for stunning user interfaces

## 🔧 Tech Stack

* **Core**:
  * [Plasmo](https://www.plasmo.com/) - Modern framework for building browser extensions
  * [React](https://react.dev/) - UI library for building user interfaces
  * [TailwindCSS](https://tailwindcss.com/) - Utility-first CSS framework
  * [shadcn/ui](https://ui.shadcn.com/) - High-quality, customizable React components
* **Type Safety & Data Management**:
  * [tRPC](https://trpc.io/) - End-to-end typesafe APIs
  * [TanStack Query](https://tanstack.com/query/latest) - Powerful data fetching and async state management
  * [trpc-browser](https://github.com/janek26/trpc-browser) - Type-safe messaging interface for browser extensions

## 📁 Template Structure

```
src/
├── background/   # Background service workers
├── components/   # Reusable UI components
├── contents/     # Content scripts
├── hooks/       # Custom React hooks
├── lib/         # Utility functions and configurations
├── tabs/        # Extension tabs
├── popup.tsx    # Extension popup
├── options.tsx  # Extension options page
└── style.css    # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js 16.14.x or later
- macOS, Windows, or Linux
- pnpm (Strongly Recommended)

### Using This Template

1. Clone this repository or use it as a template
2. Install dependencies:
```bash
pnpm install
```

3. Start development:
```bash
pnpm dev
```

4. Load the extension:
   - Chrome: Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked" and select the `build/chrome-mv3-dev` directory

### Development Commands

```bash
# Start development server with hot reload
pnpm dev

# Build for production
pnpm build

# Package the extension
pnpm package
```

### Customizing the Template

#### Adding UI Components
Add new shadcn/ui components using the CLI:
```bash
pnpm dlx shadcn@latest add <component-name>
# Example: pnpm dlx shadcn@latest add button
```

#### Modifying Extension Permissions
Edit the `manifest` section in `package.json` to modify permissions:
```json
"manifest": {
  "host_permissions": ["https://*/*"],
  "permissions": []
}
```

## 🏗️ Building for Production

1. Build the extension:
```bash
pnpm build
```

2. Find your production-ready extension in the `build` directory
3. Package for store submission:
```bash
pnpm package
```

## 🌐 Browser Compatibility

Officially supported browsers:
- ✅ Chrome/Chromium (Manifest V3) - Default target
- ✅ Firefox (Manifest V2)
- ✅ Firefox (Manifest V3) - Experimental
- ✅ Edge (Manifest V3)
- ✅ Brave (Manifest V3)
- ✅ Opera (Manifest V3)
- ⚠️ Safari (Manifest V3) - Requires [safari-web-extension-converter](https://developer.apple.com/documentation/safariservices/safari_web_extensions/converting_a_web_extension_for_safari)

All Chromium-based browsers are supported through their respective MV3 targets:
```bash
pnpm build --target=edge-mv3
pnpm build --target=brave-mv3
pnpm build --target=opera-mv3
```

For Safari development, build with `--target=safari-mv3` and use the Safari Web Extension converter tool.

## 📄 License

[MIT License](LICENSE) - Feel free to use this template for your projects!