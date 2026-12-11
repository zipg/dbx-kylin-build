# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r26）

## 修复：「关于」仍显示 Web 版 / 架构未知

r25 的注入时机错了：`window.__DBX_SHELL_INFO__` 在 `load_uri` **之前**用 `run_javascript` 写，那时文档还没建立，脚本被直接丢弃。

r26 改成 **DocumentStart 的 UserScript**（和消息桥同一机制），保证页面脚本运行时变量已存在；同时数据源改为 `getAppSupportInfo()`（About 所有消费者的入口）。

预期显示：
- 运行环境：桌面端
- 操作系统：`/etc/os-release` 的 PRETTY_NAME
- 架构：aarch64
- 版本：build 标记
