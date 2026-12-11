# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r15）

## 修复

- **右键「在新窗口打开」点了没反应**（r14）：该菜单走 `tabWindowTransfer.openTabInNewWindow`，实现开头 `if (!isTauriRuntime()) return;`，壳内静默返回。现在壳内改为派发应用自身的 detach 请求事件，复用已打通的壳开窗通道。
- **新窗口显示整个应用而不是单个标签**（r15）：`resolveWindowContext()` 在非 Tauri 环境一律返回「主窗口」，导致 `?dbxDetachedTab=` 被忽略。现在壳内也会解析该参数，独立窗口只渲染对应标签，内容经 localStorage handoff 传入。

## 实测记录（麒麟 V10 SP1 aarch64）

| 步骤 | 结果 |
| --- | --- |
| 右键标签 → 「在新窗口打开」 | 出现第二个窗口（1100×720）✓ |
| 窗口数量 | 主窗口 + 独立窗口 = 2 ✓ |
