# Contributing

感谢你愿意改进 Personal Portfolio Page。这个仓库有两个身份：一个 ZCode skill，以及一个可公开浏览的示例站。改动应该同时经得起这两件事的检验。

## 本地检查

只需要 Node.js 18+，没有运行时依赖，也不需要 `npm install`。

```bash
npm test
```

它会运行：

- `scripts/self-test.mjs` — checker 必须接受干净页面，拒绝坏页面和未清理的示例内容
- `scripts/check-all.mjs` — 三个模板和七个展示页必须通过结构与可访问性检查

单独检查一个页面：

```bash
node scripts/check-portfolio.mjs path/to/index.html
node scripts/check-portfolio.mjs assets/portfolio-template.html --allow-sample
```

`--allow-sample` 只用于仓库里故意保留演示内容的模板和示例页。新增真实页面时不要加这个参数。

## 可以贡献什么

- 修复模板中的响应式、可访问性、语义或兼容性问题
- 改进 checker 的规则和自测
- 修正文档、文案或示例中的事实错误
- 增加新的行业样例，但必须和现有三个方向之一对应，或先开 issue 讨论新方向
- 性能优化，尤其是图片、CLS、键盘操作和减少动效

## 设计约束

- 不引入外部字体、CSS 框架、JS 框架、CDN 或构建步骤
- 生成页面必须能从 `file://` 直接打开
- 不伪造人物、项目、业绩、奖项或客户
- 示例中的名字、项目和数据必须是虚构的，并在页脚标注
- 保持一个强调色、一个签名结构；不要用更多装饰解决结构问题
- 文案要具体、平实，不使用“赋能、匠心、空间叙事、passionate、seamless”等空话
- 图片必须拥有再分发权利，或使用可替代的 SVG/字排图版
- 新图片提供 AVIF/WebP 与 JPEG fallback，写清 `width`/`height`、`alt` 和加载策略

## 修改模板时

1. 三个模板都检查一遍，确认改动没有破坏另外两个方向。
2. 在 1440、768、390 px 下看第一屏、横向溢出、锚点、焦点顺序和 reduced-motion。
3. 跑 `npm test`。
4. 如果改了 checker，补一个自测用例：既要有通过样例，也要有失败样例。
5. PR 中说明改了什么、为什么、怎么验证的；视觉改动附截图。

## 提交与 PR

- 一个 PR 解决一个主题，避免把重构、视觉改版和文案修改混在一起。
- 提交信息用清楚的祈使句，例如 `fix: keep gallery captions readable`。
- 不要提交个人信息、真实客户资料、未授权照片、密钥或本地绝对路径。
- 大型改动（新方向、新模板、checker 规则重构）请先开 issue 说明范围。

## 行为

参与本项目即表示你同意遵守 [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md)。安全问题请按 [SECURITY.md](SECURITY.md) 私下报告，不要公开提交可利用细节。
