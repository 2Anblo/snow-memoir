# Velorah — 技术规格

## 依赖 (Dependencies)

### 运行时 (Runtime)

| 包名 | 版本 | 用途 |
|------|------|------|
| react | ^19.0.0 | UI 框架 |
| react-dom | ^19.0.0 | DOM 渲染 |
| tailwindcss | ^4.0.0 | 样式方案 |
| @tailwindcss/vite | ^4.0.0 | Tailwind Vite 插件 |
| typescript | ^5.7.0 | 类型系统 |
| @types/react | ^19.0.0 | React 类型定义 |
| @types/react-dom | ^19.0.0 | ReactDOM 类型定义 |
| vite | ^6.0.0 | 构建工具 |
| @vitejs/plugin-react | ^4.4.0 | Vite React 插件 |

> 无额外动画库 — fade-rise 动画为纯 CSS keyframes，无需 GSAP 或 Framer Motion。

### 开发依赖 (devDependencies)

| 包名 | 版本 | 用途 |
|------|------|------|
| @types/node | ^22.0.0 | Node.js 类型定义 |

### 字体加载 (CDN)

Google Fonts 通过 `<link>` 在 `index.html` 中加载：
- **Instrument Serif** (weight 400) — display 字体
- **Inter** (weight 400, 500) — body 字体

---

## 组件清单

### Layout 组件

| 组件 | 来源 | 说明 |
|------|------|------|
| Navbar | 自定义 | 顶部导航栏：logo + nav links + CTA。logo 文字"Velorah®"使用 `<sup>` 渲染 ® 符号。nav links 在移动端 (`<md`) 隐藏，桌面端显示。复用于所有页面。 |

### 页面 Section

| Section | 说明 |
|---------|------|
| HeroSection | 全屏 hero：背景视频 + 导航栏 + H1 标题 + 副标题 + CTA 按钮。单页唯一 section。 |

### 独立页面

| 页面 | 路由 | 说明 |
|------|------|------|
| HomePage | `/` | 单页，仅包含 HeroSection |

---

## 动画实现表

| 动画 | 库 | 实现方式 | 复杂度 |
|------|------|---------|--------|
| fade-rise (keyframes) | 纯 CSS | `@keyframes fade-rise` + 三个 utility class (`.animate-fade-rise`, `.animate-fade-rise-delay`, `.animate-fade-rise-delay-2`)，stagger 0s / 0.2s / 0.4s | 低 |
| Nav link hover | 纯 CSS | `transition-colors` + `hover:text-foreground` | 低 |
| CTA button hover scale | 纯 CSS | `transition-transform` + `hover:scale-[1.03]` | 低 |
| Video background | HTML5 `<video>` | 原生 `autoPlay loop muted playsInline`，无 JS 控制 | 低 |
| Liquid glass 效果 | 纯 CSS | `.liquid-glass` class + `::before` 伪元素实现折射边框 | 低 |

---

## 状态与逻辑

### 无状态组件

本项目为纯展示型单页，所有组件均为无状态函数组件。不需要：
- useState / useReducer
- useContext
- 路由状态（单页）
- 视频控制逻辑（原生 autoplay）

### 数据流

无数据流。组件层级扁平：

```
App → HomePage → HeroSection → [video, Navbar, h1, subtext, CTA]
```

---

## 关键架构决策

1. **纯 CSS 动画，不引入动画库** — 仅有一个 fade-rise keyframe + hover transition，原生 CSS 即可覆盖全部需求，引入 GSAP/Framer Motion 属于过度设计。

2. **Liquid glass 使用全局 CSS** — `::before` 伪元素、`-webkit-mask`、`-webkit-mask-composite` 等属性无法通过 Tailwind utility 表达，需在全局 CSS（`index.css`）中定义 `.liquid-glass` 类。

3. **单文件页面结构** — 仅有一个页面和一个 section，无需路由库（react-router）。App 直接渲染 HomePage。

4. **视频作为 HeroSection 内部元素** — video 标签不抽离为独立组件，直接内嵌在 HeroSection 中。无交互逻辑，无需抽象。
