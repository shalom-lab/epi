# EpiLab

<div align="center">

<img src="logo.svg" alt="EpiLab logo" width="128" />

**流行病学交互实验室 · 把比值比、相对风险和风险差放进同一张图里看**

[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![Pages](https://github.com/shalom-lab/epi/actions/workflows/pages.yml/badge.svg)](https://github.com/shalom-lab/epi/actions/workflows/pages.yml)
[![Offline](https://img.shields.io/badge/offline-single%20HTML-0a7d6e)](EpiLab.html)

</div>

EpiLab 是一个面向教学与自学的流行病学交互实验室。当前模块 **OR 与 RR** 固定同一个比值比，拖动对照组风险，即时看到暴露组风险、相对风险和风险差如何一起变化。

开发时是模块化的 React 应用；发布时打成一份可离线打开的 `EpiLab.html`。

## ✨ 功能特性

### 📈 OR 与 RR
- **双图联动**：暴露组风险与相对风险共用横坐标，点选、悬停同步
- **实时读数**：OR、p₀、p₁、RR、RD 与按暴露分组的 2 × 2 四格表
- **术语分开写**：队列研究用暴露组 / 对照组，病例对照研究用病例组 / 对照组

### 🖥️ 实验室界面
- **一屏仪表盘**：宽屏下锁定视口，图表、参数、结果和说明同屏出现
- **可折叠侧栏**：左侧模块导航、右侧说明都可以收起
- **图表导出**：把当前双图、选中值和四格表保存为 SVG

## 🚀 快速开始

离线使用：直接用浏览器打开仓库里的 `EpiLab.html`，无需联网。

本地开发：

```bash
npm install
npm run dev
```

浏览器访问开发服务器提示的地址，默认进入 `#or-rr`。

## 📦 构建单文件

```bash
npm run build
```

构建会生成：

- `dist/index.html`：内联后的单文件
- `dist/404.html`：GitHub Pages 回退页
- `EpiLab.html`：同一份文件的发布副本

单文件导出使用 [`vite-plugin-singlefile`](https://github.com/richardtallent/vite-plugin-singlefile)，把脚本和样式写进一份 HTML。

## 🚢 GitHub Pages 与 CI/CD

推送到 `main` 后，GitHub Actions 会自动安装依赖、构建，并发布到 GitHub Pages。

工作流文件：`.github/workflows/pages.yml`

[在线使用 EpiLab](https://shalom-lab.github.io/epi/) · [查看部署记录](https://github.com/shalom-lab/epi/actions/workflows/pages.yml)

本应用使用 hash 路由，资源全部内联，因此项目页和离线单文件都可以直接打开。

## 📖 使用指南

1. 用滑条或常用值设定 **比值比 OR**
2. 拖动 **对照组风险 p₀**，或直接点击图中位置
3. 对照右侧读数，观察 RR 如何随 p₀ 靠近 1
4. 需要公式和两种研究的叫法时，打开右侧说明

默认值是 OR = 6.03、p₀ = 0.123，对应 p₁ = 0.4582、RR = 3.725、RD = +33.52 个百分点。

## 🛠️ 开发

```text
src/
  layout/          侧栏、顶栏、页面骨架
  modules/or-rr/   OR 与 RR 模块
  components/      Logo、面板、按钮
```

后续模块与 **OR与RR** 并列注册到 `src/modules/registry.js` 即可。

技术栈：React 19、Vite 8、Tailwind CSS 4。

## ⚠️ 说明

- 本页四格表给出的是组内概率，没有两组人数，因此不能推算病例数或置信区间
- 病例对照研究一般不能直接估计发病风险；若另外知道未暴露人群发病风险，仍可用本页关系把 OR 转成 RR

---

<div align="center">

**如果这个实验室对您有帮助，欢迎继续把它用在课堂上。**

EpiLab · 流行病学交互实验室

</div>
