# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r13）

## 本版修复（对应你提的 6 条）

1. **退出拦截范围**：应用自身对「未保存 SQL / AI 运行中 / 后台任务运行中」都会拦。SQL 类是否拦取决于设置「退出时的未保存 SQL」——默认「保留草稿」所以不拦（内容会保留，重启仍在）。想看确认改成「退出前询问是否保存」。
2. **用 DBX 打开 SQL 后应用到前台**：派发打开目标前 `window.present()`。
3. **超大文件不再静默失败**：上限 32MB → **64MB**，超限派发 `too-large` 事件，前端弹提示（`文件名 > 64MB`）。上限存在是因为内容要经 WebKit JS 字符串进入编辑器，单文档内存是内容的多倍。
4. **多窗口入口**：`can-detach-tabs` 之前只改了一处，标签右键菜单仍是 false。现在两处都放开，「在新窗口打开」可见（拖标签同源）。
5. **双击顶栏最大化/还原**：拖动改为「移动超过 6px 才 begin_move_drag」，不再吞掉第二次点击；对话框顶部拖拽条在壳内也渲染，拖动由统一监听接管。
6. **通知判据更可靠**：壳通过 focus-in/out 同步 `__DBX_SHELL_ACTIVE__`，窗口不在前台就发通知；通知带 `dbx` 图标（主题图标）。

## 自检

```bash
dbx-desktop --notify-test
dbx-desktop --clipboard-test
dbx-desktop --new-window=http://127.0.0.1:47100/
```

## 测试文件（VM 上已备）

`~/sql-tests/`：small.sql、medium-2000.sql、large-5mb.sql、huge-over-32mb.sql（45MB，现在超过 64MB 才拦，所以这个能打开；如需验证超限提示，再造一个 >64MB 的）
