# Changelog

格式参考 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [Semantic Versioning](https://semver.org/lang/zh-CN/)。

## [1.0.0] — 2026-12-06

首个公开版本。

### Added

- 三个可运行模板：Drawing Set、Gallery、Editorial
- 六个行业示例：程序员、金融、产品经理、建筑师、摄影师、室内设计师
- 技能介绍站与 GitHub Pages 展示
- 内容模型、文案指南、QA 清单
- 零依赖 checker、自测脚本、批量检查脚本
- 示例页的章节高亮、深链接和固定返回入口
- 摄影样例的 AVIF 响应式图片与 JPEG fallback
- 贡献指南、行为准则、安全策略和素材说明

### Changed

- checker 允许站外普通链接，只拦截会被页面加载的外部资源
- 产品经理示例统一归入 Editorial 方向
- README 明确适用范围、质量检查、示例数据和图片版权

### Fixed

- 深链接刷新时被浏览器滚动恢复覆盖
- 章节边界处高亮错位
- 固定返回按钮遮挡页脚
- 移动端导航、焦点和点击区域问题
