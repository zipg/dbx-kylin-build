# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r7：多窗口）

## 本版新增

- **多窗口能力**：外壳支持第二个/第三个窗口，每个窗口拥有独立 WebView，但**共享同一个 WebContext**（cookie 与登录态共享，不需要重新登录）。
  - 消息桥新增 `openWindow(label, url)` / `closeWindow(label)` / `focusWindow(label)`；
  - 二级窗口的关闭按钮只关自己，不会杀掉整个应用；
  - 命令行 `dbx-desktop --new-window=<url>` 可直接开第二个窗口（也用于验证）。
- **标签拖出成独立窗口**（前端补丁）：`openDetachedTabWindow` 在壳内改为走桥接开窗；原先 web 形态下空实现的「窗口交接」（`save/load/list/deleteDetachedTabHandoff`）改为 **localStorage 实现** —— 同源窗口共享，独立性窗口能拿到标签内容。

## 实测记录（麒麟 V10 SP1 aarch64）

| 场景 | 结果 |
| --- | --- |
| `dbx-desktop --new-window=http://127.0.0.1:47100/` | 出现两个 DBX 窗口：主窗口 1400×880 + 二级窗口 1100×720 ✓ |
| 二级窗口渲染 | 独立工具栏、独立窗口控件（最小化/最大化/关闭）✓ |
| 会话共享 | 二级窗口直接进入已登录界面，无登录页 ✓ |

## 沿用

托盘、关闭确认、文件关联、`dbx://` 深链、文件锁单实例 + open-queue、0 标题栏、四边四角缩放、MCP stdio 面板、隐藏安全页/品牌/Docker 提示、随机口令、强制 NoProxy、软件渲染兜底。

## 已知限制

- 「拖出标签」的端到端交互（拖拽手势 + 关闭后回填主窗口）需要人工点验；壳侧通道与数据交接已就绪。
- 插件浮窗（`plugin-floating-*`）复用同一套开窗能力，尚未单独验证。
- 麒麟执行控制（KySec，默认 `exectl=2`）仍拦未签名二进制。
- 系统通知、跟随系统主题、剪贴板富内容待后续批次。
