# Realtime Resume

> 纯前端 Markdown 简历编辑器 — 所见即所得，矢量 PDF 导出，自包含 HTML 存档，零后端零构建。

## 项目简介

Realtime Resume 是一个开箱即用的纯前端简历编辑器。左侧 Markdown 编辑，右侧 A4 实时预览，支持智能分页、多模板切换、35 套配色方案、排版自定义、背景色选择、智能 H2 图标、SVG 纹理背景。编辑完成后可导出矢量 PDF 或保存为自包含 HTML 文件（内嵌全部状态，离线可恢复编辑）。

**核心设计理念：**

- **零后端** — 纯静态文件，部署到任意 HTTP 服务器即可
- **零构建** — 浏览器原生 ES Module + importmap，无 webpack/vite
- **所见即所得** — 预览即最终输出，PDF 导出与屏幕显示像素级一致
- **模板插件化** — 模板即插件，新增模板只需一个文件 + 一行 import
- **数据自主** — 草稿存 localStorage，存档下载到本地，不依赖任何云服务

## 核心功能特性

### Markdown 实时编辑

- **CodeMirror 6 编辑器** — 语法高亮、行号、代码折叠
- **快捷键** — `Ctrl+B` 加粗、`Ctrl+I` 斜体、`Ctrl+K` 链接、`Ctrl+Shift+T` 表格、`Ctrl+Shift+\`` 代码块
- **自动草稿** — 编辑内容实时保存到 localStorage，刷新不丢失

### A4 智能分页

- **累积测量法** — 逐块测量高度，精确填充每页，最小化留白
- **列表拆分** — `<ul>`/`<ol>` 按 `<li>` 边界跨页拆分，每个片段保留完整结构
- **原子块** — `<p>`、`<h2>`、`.r-entry-head` 等不可拆分元素，放不下则整体推到下一页
- **无文字切割** — 永远不会在文字中间断行分页

### 实时预览

- **iframe 隔离渲染** — 预览在独立 iframe 中运行，CSS 互不干扰
- **三层 CSS 注入** — 基础布局 → 配色变量 → 模板样式，层次清晰
- **自动缩放** — 预览区自动适配 iframe 宽度，始终完整显示

### 模板系统

- **插件架构** — 每个模板是独立 ES Module，通过 `registerTemplate()` 自注册
- **内置 2 套模板**：
  - **色块标题** — 顶部彩色横幅 + SVG 纹理背景 + 智能图标
  - **时间线** — 简洁下划线标题 + 右上角照片定位
- **模板开发接口** — 提供 `transformBody()`、`contactHTML()`、`photoHTML()` 等共享工具函数

### 配色方案

- **35 套预设** — 跨 7 个色系：暖色、冷色、中性、莫兰迪、高对比度、低饱和度、深色模式
- **背景色独立切换** — 每个色系提供 4 种背景色选项（默认 + 3 种备选）
- **SVG 纹理背景** — 色块标题模板的 header 背景根据色系自动生成科技感纹理（aurora / circuit / wave / noise / mesh / dotgrid）

### 排版自定义

- **全下拉框 UI** — 无滑块，精确选择，体验友好
- **7 项可调参数**：
  - 字体家族（JetBrains Mono / Fira Code / 思源黑体 / 系统 / 宋体 / 衬线）
  - 正文字号（12-18px）
  - 行间距（1.4-2.2）
  - 字间距（0-1.0px）
  - 段间距（0-16px）
  - 内容边距（12-40px，控制左右像素间距）
  - 对齐方式（两端对齐 / 左对齐）
- **内置字体** — JetBrains Mono、Fira Code、Noto Sans SC 本地 woff2 加载，无需联网

### 智能 H2 图标

- **10 类关键词匹配** — 教育、工作、项目、技能、荣誉、证书、科研、论文、自我评价、联系方式
- **自动识别** — 根据二级标题文字内容自动插入对应 SVG 图标
- **图标指南** — 工具栏提供图标对照表弹窗

### PDF 导出

- **浏览器原生打印** — 利用 `window.print()` + CSS `@page`，矢量文字不模糊
- **WYSIWYG** — 预览中的分页与 PDF 导出完全一致
- **背景色保留** — `print-color-adjust: exact` 确保配色打印不丢失
- **图片不拉伸** — 导出时自动锁定图片宽高比

### 自包含存档

- **单文件存档** — 保存为单个 `.html` 文件，内嵌全部 CSS + JS + Markdown 源码 + 个人信息 + 配色 + 照片
- **离线恢复** — 加载存档文件可恢复全部编辑状态，继续修改
- **状态序列化** — JSON 安全转义，无 XSS 风险

### 分屏编辑

- **可拖拽分割条** — 编辑器与预览区比例自由调节
- **双标签页** — Markdown 编辑 / 个人信息表单切换

## 技术栈

| 模块 | 选型 | 说明 |
|------|------|------|
| 编辑器 | CodeMirror 6 | 语法高亮、快捷键、多语言支持 |
| Markdown 解析 | marked@12 | GFM 语法、表格、代码块 |
| XSS 防护 | DOMPurify@3 | HTML 消毒，白名单标签属性 |
| 分页引擎 | 原生 DOM API | 累积测量 + 列表拆分，无虚拟 DOM |
| PDF 导出 | 浏览器原生 `print()` | CSS `@page` + `print-color-adjust` |
| 字体加载 | Blob URL | woff2 转 Base64 嵌入 iframe |
| 模块系统 | ES Module + importmap | 浏览器原生，无构建步骤 |
| 构建 | 无 | 零配置，零依赖（开发时） |

## 快速开始

### 方式一：启动脚本（macOS）

双击 `start.command` 文件，自动启动服务器并打开浏览器。

### 方式二：命令行

```bash
cd realtime-resume
python3 -m http.server 9092
# 浏览器打开 http://localhost:9092
```

> ES Module 需要 HTTP 服务器，不能直接用 `file://` 打开。

### 方式三：任意静态服务器

```bash
# npx
npx serve .

# 或 Node.js
node -e "require('http').createServer((q,s)=>{s.end(require('fs').readFileSync('.'+q.url))}).listen(3000)"

# 或 Nginx
scp -r ./* user@server:/var/www/resume/
```

### 部署

纯静态文件，上传到任意静态托管即可：

```bash
# GitHub Pages / Vercel / Netlify / Cloudflare Pages
# 直接推送或拖拽上传，无需构建
```

## 使用说明

### Markdown 约定

```markdown
# 姓名
求职意向 / 头衔

## 教育背景                    ← 二级标题 = 模块标题（自动匹配图标）

### 深圳大学 · 本科             ← 三级标题 = 经历标题
2019.09 - 2023.06              ← 紧跟标题的日期行（自动识别为时间）

- GPA 3.8 / 4.0                ← 列表项自由流动跨页
- 核心课程：数据结构、机器学习

## 工作经历

### 某公司 · 算法实习生
2025.03 - 2025.09

- 负责 CTR 预估模型特征工程
- AUC 提升 **+1.4%**           ← 支持 **加粗**、*斜体*、`代码`、[链接](url)
```

### 个人信息表单

切换到「个人信息」标签页填写：
- 姓名、头衔、照片（支持粘贴 Base64）
- 联系方式（电话、邮箱、城市、微信、GitHub 等，可勾选显隐）

### 排版面板

点击工具栏「排版」按钮，通过下拉框调整：
- 字体家族、字号、行间距、字间距、段间距
- **内容边距** — 控制正文左右距 A4 边界的像素距离（12-40px）
- 对齐方式

### 配色面板

点击工具栏「配色」按钮：
- 选择 35 套配色方案之一
- 底部「背景色搭配」选择该色系的 4 种背景色

### 保存与导出

- **保存网页** — 下载自包含 `.html` 文件（内嵌全部状态）
- **加载** — 选择已保存的 `.html` 文件恢复编辑
- **导出 PDF** — 浏览器打印对话框选「另存为 PDF」，纸张 A4，边距「无」，勾选「背景图形」

## 项目结构

```
realtime-resume/
├── index.html                      # 应用入口（importmap + 布局）
├── start.command                    # macOS 启动脚本
├── LICENSE                         # MIT
├── package.json                    # 仅 dev 依赖（playwright）
│
├── styles/
│   └── app.css                      # 编辑器 UI 样式（工具栏/弹窗/分屏）
│
├── vendor/                         # 本地化第三方依赖
│   ├── marked.js                   # marked@12 ESM bundle
│   ├── dompurify.js                # DOMPurify@3 ESM bundle
│   └── fonts/                      # 内置 woff2 字体
│       ├── JetBrainsMono-Regular.woff2
│       ├── JetBrainsMono-Bold.woff2
│       ├── FiraCode-Regular.woff2
│       └── NotoSansSC-Regular.woff2
│
└── src/                             # 源码（ES Module）
    ├── main.js                      # 入口装配
    ├── state.js                     # 全局状态 + 观察者模式
    ├── store.js                     # 存档/加载/草稿
    ├── icons.js                     # SVG 图标库
    │
    ├── editor/
    │   ├── md-editor.js             # CodeMirror 6 封装
    │   └── shortcuts.js             # Markdown 快捷键
    │
    ├── render/
    │   ├── markdown.js              # marked + DOMPurify 渲染
    │   ├── preview.js               # iframe 预览 + 分页调度
    │   └── resume-css.js            # 注入 iframe 的基础 CSS
    │
    ├── pagination/
    │   ├── units.js                 # A4 尺寸常量
    │   └── paginate.js              # 累积测量分页引擎
    │
    ├── templates/
    │   ├── registry.js              # 模板注册中心
    │   ├── _shared.js               # transformBody + 共享渲染工具
    │   ├── _template.js             # 新模板骨架文件
    │   ├── colorblock.js            # 模板：色块标题
    │   ├── timeline.js              # 模板：时间线
    │   ├── h2-icons.js              # H2 智能图标映射
    │   └── textures.js              # 配色纹理生成器
    │
    ├── export/
    │   ├── pdf.js                   # 原生打印 PDF 导出
    │   └── image-policy.js           # 图片宽高比锁定
    │
    ├── theme/
    │   ├── presets.js               # 35 套配色 + 字体 + 背景色选项
    │   └── fonts.js                 # Blob URL 字体加载器
    │
    └── ui/
        ├── toolbar.js               # 工具栏 + 弹窗逻辑
        ├── split-view.js            # 可拖拽分屏
        ├── template-picker.js       # 模板选择器
        └── info-form.js              # 个人信息表单
```

## 配置与自定义

### 新增模板

3 步完成：

1. 复制 `src/templates/_template.js` → `src/templates/mytemplate.js`
2. 填写 `id`、`name`、`css`、`render()`
3. 在 `src/main.js` 加一行 `import './templates/mytemplate.js'`

```js
import { registerTemplate } from './registry.js';
import { transformBody, contactHTML, photoHTML, esc } from './_shared.js';
import { insertH2Icons } from './h2-icons.js';

const css = `
.rv.mytemplate { padding:20px var(--rv-content-padding,20px); }
.rv.mytemplate h2 { /* 模块标题样式 */ }
.rv.mytemplate .r-entry-head { /* 经历标题样式 */ }
`;

function render(mdHTML, ctx) {
  const { personal, scheme } = ctx;
  const { name, subtitle, body } = transformBody(mdHTML);
  const bodyWithIcons = insertH2Icons(body);
  return `<div class="rv mytemplate">
    <div class="r-header">
      ${photoHTML(personal)}
      <div class="r-name">${esc(name || personal.name)}</div>
      <div class="r-title">${esc(subtitle || personal.title)}</div>
      ${contactHTML(personal)}
    </div>
    ${bodyWithIcons}
  </div>`;
}

registerTemplate({
  id: 'mytemplate',
  name: '我的模板',
  description: '模板描述',
  thumbnail: '<svg viewBox="0 0 120 80">...</svg>',
  css,
  render,
  pageConfig: { padding: { top: 20, right: 20, bottom: 20, left: 20 } },
});
```

### 新增配色方案

在 `src/theme/presets.js` 的 `COLOR_SCHEMES` 数组中添加：

```js
{
  id: 'my-color',
  name: '我的配色',
  group: '冷色系',           // 暖色系/冷色系/中性色系/莫兰迪色系/高对比度/低饱和度/深色模式
  primary: '#1B4D7E',       // 主色（标题、图标、链接）
  secondary: '#4A90C2',     // 辅色（header 背景混合）
  bg: '#F0F5F9',            // 默认背景色
  text: '#1A2B3A',          // 正文文字色
  accent: '#5BA3D0',        // 点缀色（纹理粒子）
}
```

### 新增背景色选项

在 `src/theme/presets.js` 的 `BG_OPTIONS` 中为对应色系添加：

```js
'冷色系': [
  { id: 'default', name: '冰灰蓝', color: '#F0F5F9' },
  { id: 'white',   name: '纯白',   color: '#FFFFFF' },
  // 新增：
  { id: 'custom',  name: '自定义', color: '#E8F0FE' },
],
```

### CSS 变量系统

所有排版通过 `--rv-*` CSS 变量控制，可在排版面板中实时调整：

| 变量 | 默认值 | 说明 |
|------|--------|------|
| `--rv-font-family` | JetBrains Mono | 字体家族 |
| `--rv-font-size` | 15px | 正文字号 |
| `--rv-line-height` | 1.8 | 行间距 |
| `--rv-letter-spacing` | 0.3px | 字间距 |
| `--rv-p-spacing` | 8px | 段间距 |
| `--rv-content-padding` | 20px | 内容左右边距 |
| `--rv-text-align` | justify | 对齐方式 |
| `--rv-primary` | #1B4D7E | 主色 |
| `--rv-secondary` | #4A90C2 | 辅色 |
| `--rv-bg` | #F0F5F9 | 背景色 |
| `--rv-text-color` | #1A2B3A | 正文色 |
| `--rv-accent` | #5BA3D0 | 点缀色 |

### 分页器行为

分页器直接处理模板渲染后的 DOM 子元素：

- `<ul>`/`<ol>`：按 `<li>` 边界拆分，每个片段保留相同的 class 和属性
- 其他元素（`<p>`、`<table>`、`<pre>`、`<h2>`、`.r-entry-head`）：原子单元，放不下则推到下一页
- 模板开发者无需了解分页细节，只需确保内容是标准 HTML 块级元素

## 浏览器兼容

Chrome 89+ / Firefox 93+ / Safari 15+ / Edge 89+

（需 ES Module + `importmap` 支持）

## 安全设计

- **XSS 防护** — Markdown 渲染后经 DOMPurify 消毒，白名单标签属性
- **HTML 转义** — 模板中所有用户输入经 `esc()` / `escAttr()` 转义
- **iframe 隔离** — 预览在独立 iframe 中运行，CSS/JS 互不干扰
- **图片安全** — 导出时锁定宽高比，防止拉伸变形

## License

MIT
