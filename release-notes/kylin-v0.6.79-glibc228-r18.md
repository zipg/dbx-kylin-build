# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r17）

## 「在新窗口打开」完整链路

| 问题 | 修复 |
| --- | --- |
| 点了没反应 | 菜单走 `tabWindowTransfer.openTabInNewWindow`，其实现 `if (!isTauriRuntime()) return;` → 壳内静默返回。改为派发应用自身的 detach 请求，复用壳开窗通道 |
| 新窗口显示整个应用 | `resolveWindowContext()` 非 Tauri 环境一律返回「主窗口」，忽略 `?dbxDetachedTab=`。现在壳内也解析，独立窗口只渲染对应标签 |
| 主窗口标签残留 | 独立窗口开出后关闭源标签（含文件标签） |
| 独立窗口报 `__TAURI_INTERNALS__.invoke` 错 | 注入无害 stub（壳内没有 Tauri；r18 修正注入顺序） |

## 实测（麒麟 V10 SP1 aarch64，r16/r17）

- 右键 `small.sql` → 「在新窗口打开」：出现 1100×720 独立窗口，**只有该标签**，SQL 内容完整，无报错提示 ✓
- 主窗口：标签被收走（r17）✓

## 已知限制

- 独立窗口顶部「返回主窗口」按钮仍依赖 Tauri 的窗口迁移协议，壳内未接通（下一步：BroadcastChannel 把标签送回主窗口）。

## r18 追加

- 修正 `__TAURI_INTERNALS__` stub 的注入顺序：原先插在外壳标记脚本之前，执行时标记尚未设置，等于没生效；现在并入标记脚本内部。
- 独立窗口开出后收走主窗口的源标签（含文件标签）。
