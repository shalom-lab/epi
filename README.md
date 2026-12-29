# EpiLab

<div align="center">

<img src="logo.svg" alt="EpiLab 四格表标志" width="112" />

**流行病学交互实验室 · 拖动对照组风险，看懂 OR、RR 和风险差**

[在线实验](https://shalom-lab.github.io/epi/#or-rr) · [离线文件](EpiLab.html) · [部署记录](https://github.com/shalom-lab/epi/actions/workflows/pages.yml)

[![Pages](https://github.com/shalom-lab/epi/actions/workflows/pages.yml/badge.svg)](https://github.com/shalom-lab/epi/actions/workflows/pages.yml)
[![单文件离线版](https://img.shields.io/badge/offline-single%20HTML-0a7d6e)](EpiLab.html)
[![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)](https://vite.dev/)

</div>

**比值比（OR）是 2，暴露组的风险就是对照组的 2 倍吗？** 如果对照组风险是 1%，相对风险（RR）约为 1.98。把对照组风险调到 50%，同一个 OR 对应的 RR 就只有约 1.33。

EpiLab 面向流行病学课堂和自学。在「OR 与 RR」模块中，你可以拖动滑条或直接输入数值，观察两张联动图，再对照 2 × 2 四格表和它的转置表，查看 RR、RD 和 OR 的计算过程。

[![EpiLab 实验界面，左侧为两张联动图，中间为参数、原表和转置表，右侧为读图说明和公式](public/preview.png)](https://shalom-lab.github.io/epi/#or-rr)

## 🧪 固定 OR，只改变对照组风险

1. [打开实验](https://shalom-lab.github.io/epi/#or-rr)，在「比值比 OR」输入框填入 **2**，按回车确认。
2. 在「对照组风险 p₀」输入框依次填入 `0.01`、`0.20`、`0.50` 和 `0.80`，按回车确认。
3. 看图 A 中暴露组风险 p₁ 与虚线的距离，再看图 B 中 RR 与水平虚线 OR 的距离。

| 对照组风险 p₀ | 暴露组风险 p₁ | 相对风险 RR | 风险差 RD（百分点） |
| ---: | ---: | ---: | ---: |
| 0.01 | 0.02 | 1.98 | +0.98 |
| 0.20 | 0.33 | 1.67 | +13.33 |
| 0.50 | 0.67 | 1.33 | +16.67 |
| 0.80 | 0.89 | 1.11 | +8.89 |

这四次读数里，**RR 一直向 1 靠近，RD 却先增大、再减小**。RR 回答「风险是几倍」，RD 回答「风险相差多少个百分点」。

点「重置」可回到截图中的默认值。输入 OR = 6.03、p₀ = 0.123 时，页面显示 p₁ = 0.46、RR = 3.73、RD = +33.52 个百分点。

## 🔎 对照原表与转置表

原表按行列出暴露组和对照组，每行概率之和为 1。转置后，两组改排在列上，每列概率之和为 1。**行列交换，比较方向不变**，因此两张表底部的三个指标始终一致。

以 OR = 2、p₀ = 0.20 为例，分数线上方是暴露组，下方是对照组。

| 指标 | 暴露组 | 对照组 | 表底结果 |
| --- | ---: | ---: | --- |
| RR · 风险相除 | 0.33 | 0.20 | 1.67 倍 |
| RD · 风险相减 | 0.33 | 0.20 | +13.33 个百分点 |
| OR · 事件比值相除 | 0.50 | 0.25 | 2.00 倍 |

风险输入支持三位小数，结果按原始值计算后保留两位。上例中，暴露组风险为 1/3，页面显示为 0.33。用 1/3 除以 0.20 得到约 1.67，直接用 0.33 相除则会得到 1.65。接近端点的概率会用 `<0.01` 或 `>0.99` 区别于真正的 0 或 1。

## 📊 课堂演示与离线使用

| 想做什么 | 操作 |
| --- | --- |
| 比较两个位置 | 点击任一图固定选点，再将鼠标移到另一处。两张图会同步显示预览，移开后恢复选点读数。 |
| 突出一条曲线 | 点击图例切换曲线或参考线。收起左侧导航和右侧「说明」可给图表更多空间。 |
| 保存到课件 | 点击「导出图表」，将双图、选中值、原表、转置表和表底计算明细一起保存为 SVG 矢量图。 |
| 分享给同学 | 点击「分享」复制在线实验链接。链接打开默认参数，保留当前结果可用「导出图表」。 |
| 无网授课 | 打开 [EpiLab.html](EpiLab.html)，在 GitHub 文件页点击 **Download raw file**，用浏览器打开下载的 HTML 即可，无需安装依赖。 |

## 📐 公式与读图边界

本页按暴露状态分组，p₀ 是未暴露组（对照组）的事件风险，p₁ 是暴露组的事件风险。

| 读数 | 计算方式 | 图中位置 |
| --- | --- | --- |
| 暴露组风险 p₁ | `OR × p₀ / (1 − p₀ + OR × p₀)` | 图 A 的绿色实线 |
| 相对风险 RR | `p₁ / p₀` | 图 B 的蓝色实线，水平虚线表示设定的 OR |
| 风险差 RD | `p₁ − p₀` | 图 A 实线与参考线的纵坐标之差，乘以 100 后用百分点表示 |
| 比值比 OR | `[p₁ / (1 − p₁)] / [p₀ / (1 − p₀)]` | 图 B 的水平虚线 |

- **四格表**显示组内概率。缺少各组样本量，无法据此计算病例数或置信区间。
- **研究设计**影响读数的解释。队列研究可比较暴露组与未暴露组的发病风险。病例对照研究按病例与对照分组，通常无法直接估计发病风险。用 OR 换算 RR 还需要相应人群的 p₀。
- **端点**按连续极限显示。p₀ = 0 时，RR 的分母为 0，页面显示「未定义」。p₀ 为 0 或 1 时，无法从该四格表反推 OR。

## 🛠️ 本地开发与发布

使用 Node.js 22.12 或更高的 22.x 版本和 npm。项目采用 React 19、Vite 8 和 Tailwind CSS 4。

```bash
git clone https://github.com/shalom-lab/epi.git
cd epi
npm ci
npm run dev
```

打开终端中显示的本地地址，默认进入 `#or-rr`。运行 `npm run build` 构建，运行 `npm run preview` 预览构建结果。

| 文件 | 用途 |
| --- | --- |
| [src/modules/or-rr/](src/modules/or-rr/) | 计算、联动图表、参数、四格表与 SVG 导出 |
| [src/modules/registry.js](src/modules/registry.js) | 注册模块的路由标识、标题、图标、页面和初始状态 |
| [logo.svg](logo.svg) | 页面、标签页和 README 共用的四格标志，支持深浅配色 |
| [vite.config.js](vite.config.js) | 通过 `vite-plugin-singlefile` 内联脚本、样式和图标，生成离线文件 |

构建会将同一份 HTML 写入 `dist/index.html`、`dist/404.html` 和仓库根目录的 `EpiLab.html`。修改应用后请重新构建，将更新后的离线文件随源码一起提交。

推送到 `main` 后，[GitHub Actions](.github/workflows/pages.yml) 会安装依赖、构建并将 `dist/` 发布到 GitHub Pages。

---

<div align="center">

**把 OR 调到 0.5，RR 会从哪一侧靠近 1？**

[回到 EpiLab 验证](https://shalom-lab.github.io/epi/#or-rr)

</div>
