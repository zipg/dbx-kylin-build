# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r19）

## 重要回退

r18 注入的 `__TAURI_INTERNALS__` stub 是**错误修复**：`isTauriRuntime()` 正是判断这个对象是否存在，伪造它会让整个应用走进 Tauri 分支——
表现就是启动弹出「数据安全升级」向导、且状态检查失败（`statusFailed`，因为 Tauri 的 `invoke` 返回 undefined）。

r19 撤销该 stub，恢复「壳内 = 非 Tauri」的正确语义。

## 复现与结论（用于后续排查）

用同一份数据目录副本 + 已知口令单独起 `dbx-web-bin`，`GET /api/migration/status` 返回：

```json
{"migrationId":"secret-store-v1","state":"not_required","needsMigration":false,
 "keyRecoveryRequired":false,"encryptedRecordCount":90,"keyStatus":"ready","connectionCount":76}
```

说明**数据本身不需要迁移**，向导完全是由 stub 误判平台引起的。

## 「在新窗口打开」现状

r15–r17 已打通：右键 → 独立窗口（1100×720，只含该标签）→ 主窗口收走源标签。
独立窗口内偶发一条 `window.__TAURI_INTERNALS__.invoke` 报错提示，不影响使用，待定点消除。
