# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r8：系统通知 + 跟随系统主题）

## 本版新增

- **系统通知**：窗口不在前台（最小化/切走）时，应用内的 toast 会同步发一条系统通知——后台导出/传输完成、失败提示都能在面板上看到。实现是桥接 `notify(title, body)` → GNotification；页面内提示照旧显示，不冲突。
- **跟随系统主题（验证通过，无需改代码）**：WebKitGTK 2.38 会把 GTK 的深色主题映射成 `prefers-color-scheme: dark`，应用设置里的「跟随系统」直接生效。
- 新增 `--notify-test` 自检开关：启动即发一条系统通知，用于排查桌面通知服务是否正常。

## 实测记录（麒麟 V10 SP1 aarch64）

| 检查 | 结果 |
| --- | --- |
| `dbx-desktop --notify-test` + `dbus-monitor` 抓包 | 捕获到 `org.freedesktop.Notifications.Notify` 调用 ✓ |
| 外壳日志 | `系统通知自检已发送` ✓ |
| `GTK_THEME=Adwaita:dark` 启动 | 整个界面转深色（工具栏、侧栏、编辑器一致）✓ |

## 沿用

多窗口（含 `--new-window`）、托盘、关闭确认、文件关联、`dbx://` 深链、文件锁单实例 + open-queue、0 标题栏、四边四角缩放、MCP stdio 面板、隐藏安全页/品牌/Docker 提示、随机口令、强制 NoProxy、软件渲染兜底。

## 已知限制

- 通知依赖桌面通知服务（UKUI 自带）；无通知服务的精简桌面下静默失败，不影响应用。
- 麒麟执行控制（KySec，默认 `exectl=2`）仍拦未签名二进制。
- 剪贴板富内容（图片粘贴）待验证/适配。
