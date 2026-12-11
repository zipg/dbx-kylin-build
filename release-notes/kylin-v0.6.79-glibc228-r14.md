# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r14）

## 修复

- **右键「在新窗口打开」点了没反应**：该菜单项走的是 `tabWindowTransfer.openTabInNewWindow`，其实现开头是 `if (!isTauriRuntime()) return;` —— 壳内静默返回。现在壳内改为派发应用自身的 detach 请求事件（`dbx:detach-tab-request`），复用已打通的壳开窗通道（handoff 存 localStorage、窗口经桥创建）。

## 沿用

r13 的全部修复：打开文件到前台、通知带图标与激活判据、双击顶栏最大化、对话框顶部可拖、can-detach-tabs 两处放开、文件上限 64MB 并提示、托盘多尺寸图标 + hicolor 主题注册。
