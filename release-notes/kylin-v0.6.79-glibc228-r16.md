# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r16）

## 修复：右键「在新窗口打开」真正可用

三个问题串在一起，逐个修掉：

1. **点了没反应**：菜单走 `tabWindowTransfer.openTabInNewWindow`，实现开头 `if (!isTauriRuntime()) return;` → 壳内静默返回。现在壳内改派应用自身的 detach 请求事件，复用已打通的壳开窗通道。
2. **新窗口显示整个应用**：`resolveWindowContext()` 在非 Tauri 环境一律返回「主窗口」，`?dbxDetachedTab=` 被忽略。现在壳内也会解析，独立窗口只渲染对应标签（内容经 localStorage handoff 传入）。
3. **标签在两处重复 / 残留 Tauri 报错**：独立窗口开出后自动关闭主窗口的同名标签；并注入无害的 `__TAURI_INTERNALS__` stub，消除 `undefined is not an object (evaluating 'window.__TAURI_INTERNALS__.invoke')` 提示。

## 实测记录（麒麟 V10 SP1 aarch64，r15 验证 1–2，r16 补齐 3）

| 步骤 | 结果 |
| --- | --- |
| 右键 `small.sql` → 「在新窗口打开」 | 出现 1100×720 独立窗口 ✓ |
| 独立窗口内容 | 只有 `small.sql` 一个标签，SQL 内容完整 ✓ |
| 主窗口 | 标签被收走（r16） |

## 已知限制

- 独立窗口顶部「返回主窗口」按钮依赖 Tauri 的窗口迁移协议，壳内尚未接通（下一步补：BroadcastChannel 把标签送回主窗口）。
