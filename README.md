# Personal Portfolio Page

一个 **ZCode Skill**：把一个人的资料生成一页式、可直接打开和部署的个人作品集网站。

适用于建筑师、设计师、摄影师、艺术家、独立工作室等创意职业。

## 在线示例

技能介绍站：<https://webvueblog.github.io/personal-portfolio-page/>

六个行业样例（均为演示内容）：

| 行业 | 方向 | 页面 |
|---|---|---|
| 程序员 | Drawing Set / 技术档案 | [software-engineer.html](https://webvueblog.github.io/personal-portfolio-page/examples/software-engineer.html) |
| 金融 | Editorial / 投资备忘 | [finance.html](https://webvueblog.github.io/personal-portfolio-page/examples/finance.html) |
| 产品经理 | Memo / 案例笔记 | [product-manager.html](https://webvueblog.github.io/personal-portfolio-page/examples/product-manager.html) |
| 建筑师 | Drawing Set / 图版 | [architect.html](https://webvueblog.github.io/personal-portfolio-page/examples/architect.html) |
| 摄影师 | Gallery / 画册 | [photographer.html](https://webvueblog.github.io/personal-portfolio-page/examples/photographer.html) |
| 室内设计师 | Editorial / 侧注 | [interior-designer.html](https://webvueblog.github.io/personal-portfolio-page/examples/interior-designer.html) |

示例中的人物、项目、奖项、业绩数据和联系方式均为演示内容，页脚已标注。

每个示例页都支持章节高亮、可分享的章节深链接和固定的「全部案例」返回入口；返回后落在示例区，而不是页面顶部。

## 它做什么

输入姓名、职业、城市、3–6 个项目、经历和联系方式，产出：

- 一个自包含的 `index.html`（内联 CSS/JS，可直接 `file://` 打开）
- 1440 / 768 / 390 响应式布局
- 无外部字体、图片、脚本依赖
- 键盘焦点、对比度、`prefers-reduced-motion` 等基础可访问性
- 没有照片时使用内联 SVG 图版或字排图版，不伪造图片
- 三种可运行模板：Drawing Set / Gallery / Editorial
- 内容模型、文案指南、QA 清单和交付前静态检查脚本

## 安装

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
│   └── self-test.mjs             # 检查器自测（干净页通过 / 坏页失败）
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
        └── assets/photographer/  # 摄影样例的本地图片
```

## 检查器

```bash
node scripts/check-portfolio.mjs docs/index.html
node scripts/self-test.mjs
```

检查器覆盖：外部资源、示例内容残留、图片 alt、锚点、重复 id、`user-scalable=no`、`transition: all`、focus-visible、reduced-motion、`type=module`、`fetch` 等。

示例页包含 `SAMPLE` 标记和演示人物，检查器会按预期报出示例内容；生成真实页面后应为 0 error。

## 设计原则

- 先有内容，再设计；不编造指标、奖项、客户
- 一个强调色、一个签名结构，其余保持安静
- 一页只做一件事：让人知道你是谁、做什么、如何联系
- 单文件、离线、可访问、可维护

## License

[MIT](LICENSE)
