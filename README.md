# Personal Portfolio Page

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Showcase](https://img.shields.io/badge/showcase-live-121418)](https://webvueblog.github.io/personal-portfolio-page/)

一个 **ZCode Skill**：把姓名、经历和项目，变成一页能直接打开、部署和分享的个人作品集。

它不是“填字段套模板”。技能会先判断内容结构，再选设计方向，最后用检查器验证可访问性、离线可用性和内容残留。输出是一个自包含的 HTML 文件，没有构建步骤，也没有远程依赖。

![Portfolio Engine 展示页](docs/assets/preview.jpg)

## 为什么值得用

- **三种真实方向，不是三套配色。** Drawing Set 用图纸和编号组织技术证据；Gallery 让图像占满画面；Editorial 用版面和侧注讲决策与案例。
- **一个文件就能交付。** CSS、JS、SVG 全部内联；没有字体 CDN、框架或构建步骤。双击能打开，扔到任何静态托管也能用。
- **有内容底线。** 不编造指标、奖项、客户和履历；缺资料就留空或标记，不拿假内容填版面。
- **有交付前检查。** 自带零依赖 checker，检查外部资源、示例内容、`alt`、锚点、重复 id、焦点、减少动效等；checker 本身也有自测。
- **不止创意职业。** 建筑师、摄影师、设计师、工程师、产品经理、研究员、金融从业者都能用；方向由证据形态决定，不由职位名决定。

## 在线示例

技能介绍站：<https://webvueblog.github.io/personal-portfolio-page/>

六个行业样例（人物、项目、业绩与联系方式均为演示内容）：

| 行业 | 方向 | 页面 |
|---|---|---|
| 程序员 | Drawing Set / 技术档案 | [software-engineer.html](https://webvueblog.github.io/personal-portfolio-page/examples/software-engineer.html) |
| 金融 | Editorial / 投资备忘 | [finance.html](https://webvueblog.github.io/personal-portfolio-page/examples/finance.html) |
| 产品经理 | Editorial / 决策笔记 | [product-manager.html](https://webvueblog.github.io/personal-portfolio-page/examples/product-manager.html) |
| 建筑师 | Drawing Set / 图版 | [architect.html](https://webvueblog.github.io/personal-portfolio-page/examples/architect.html) |
| 摄影师 | Gallery / 画册 | [photographer.html](https://webvueblog.github.io/personal-portfolio-page/examples/photographer.html) |
| 室内设计师 | Editorial / 侧注 | [interior-designer.html](https://webvueblog.github.io/personal-portfolio-page/examples/interior-designer.html) |

每个示例页都支持章节高亮、可分享的章节深链接和固定的「全部案例」返回入口；返回后落在示例区，而不是页面顶部。

## 它产出什么

- 一个自包含的 `index.html`（内联 CSS/JS/SVG，可直接 `file://` 打开）
- 1440 / 768 / 390 响应式布局
- 无外部字体、脚本、样式表或远程图片
- 键盘焦点、对比度、`prefers-reduced-motion` 等基础可访问性
- 没有照片时使用内联 SVG 图版或字排图版，不伪造图片
- 三种可运行模板：Drawing Set / Gallery / Editorial
- 内容模型、文案指南、QA 清单和交付前静态检查脚本

## 安装

需要 Node.js 18+（仅用于运行检查器；生成页面本身不需要 Node）。

把整个目录放到 ZCode 的 skill 目录：

```bash
cp -R personal-portfolio-page ~/.agents/skills/
```

或直接克隆：

```bash
git clone https://github.com/webVueBlog/personal-portfolio-page.git ~/.agents/skills/personal-portfolio-page
```

然后对 ZCode 说：

```text
用 personal-portfolio-page 给我做一个作品集
```

也可以说「帮我做一个建筑师个人网站」「把我的简历变成作品集页面」。

## 质量检查

仓库零依赖，不需要 `npm install`：

```bash
npm test          # checker 自测 + 全部模板和示例页检查
npm run check     # 只检查模板和示例页
node scripts/check-portfolio.mjs <你的页面>.html
```

`--allow-sample` 只用于仓库内保留演示内容的模板和示例页：

```bash
node scripts/check-portfolio.mjs assets/portfolio-template.html --allow-sample
```

真实生成的页面必须不带这个参数通过，否则说明演示内容没有清理干净。

检查器覆盖：外部资源、示例内容残留、图片 `alt` / 尺寸 / 加载策略、锚点、重复 id、`user-scalable=no`、`transition: all`、focus-visible、reduced-motion、`type=module`、`fetch`、`target="_blank"` 的 `rel` 等。

## 目录

```text
personal-portfolio-page/
├── SKILL.md                      # 技能定义、工作流、硬性规则
├── assets/
│   ├── portfolio-template.html   # Drawing Set 模板
│   ├── portfolio-gallery.html    # Gallery 模板
│   └── portfolio-editorial.html  # Editorial 模板
├── references/
│   ├── design-directions.md      # 三种设计方向与设计令牌
│   ├── content-model.md          # 内容字段、JSON 示例、章节顺序
│   ├── copy-guide.md             # 文案语气、公式、反例
│   └── qa-checklist.md           # 视觉/技术/内容/响应式检查
├── scripts/
│   ├── check-portfolio.mjs       # 交付前静态检查
│   ├── check-all.mjs             # 模板与示例页批量检查
│   └── self-test.mjs             # 检查器自测
└── docs/
    ├── index.html                # 技能介绍站（GitHub Pages 首页）
    ├── gallery.html              # 旧链接，重定向到 examples/photographer.html
    ├── editorial.html            # 旧链接，重定向到 examples/interior-designer.html
    └── examples/
        ├── software-engineer.html
        ├── finance.html
        ├── product-manager.html
        ├── architect.html
        ├── photographer.html
        ├── interior-designer.html
        └── assets/photographer/  # 摄影样例（AVIF + JPEG fallback）
```

## 适合谁

- 需要个人主页、作品集、studio/about 页面的人
- 有 3–6 个真实项目，想把简历变成可阅读案例的人
- 想要一个能直接部署、不依赖框架和 CDN 的静态页面的人
- 需要把“设计判断”沉淀成可复用流程的团队

## 不适合谁

- 需要 CMS、登录、后台编辑、多语言路由的站点
- 需要博客列表、评论、搜索或数据库的项目
- 没有真实项目资料，只想批量生成占位页面的场景

## 开源与贡献

- 贡献指南：[CONTRIBUTING.md](CONTRIBUTING.md)
- 行为准则：[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)
- 安全策略：[SECURITY.md](SECURITY.md)
- 变更记录：[CHANGELOG.md](CHANGELOG.md)
- 第三方素材与演示数据说明：[NOTICE.md](NOTICE.md)

## 示例数据与图片

示例中的人物、项目、奖项、业绩数据和联系方式均为虚构演示内容，页脚已标注。摄影样例的图片版权归原权利人所有，不在 MIT 许可范围内；如果你不持有再分发权利，请在部署前替换。详见 [NOTICE.md](NOTICE.md)。

## License

代码与文档采用 [MIT](LICENSE)。示例图片和第三方素材除外。
