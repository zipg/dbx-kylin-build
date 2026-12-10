# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r10：剪贴板）

## 本版新增

- **GTK 剪贴板桥**：WebKitGTK 的异步剪贴板（`navigator.clipboard`）在无用户手势时一律 `NotAllowedError`，桌面壳不该受这个限制。现在 `copyToClipboard` 在壳内直接写 GTK 剪贴板（`text/html` + `text/plain` 双格式），复制结果集、复制 SQL、复制错误信息都更可靠。
- `--clipboard-test` 自检开关：写入 `text/html` + `text/plain` 并读回校验，用于排查剪贴板通道。

## 实测记录（麒麟 V10 SP1 aarch64）

| 检查 | 结果 |
| --- | --- |
| `dbx-desktop --clipboard-test` | 读回 `text="DBX_CLIP_PLAIN"`（写入成功并被自身读取）✓ |
| 探针页（WebKit 原生 API） | 无手势时 `writeText/write/readText` 全部 `NotAllowedError`；有按键手势时 `writeText OK` —— 佐证改用 GTK 桥的必要性 |

## 沿用

系统通知、跟随系统主题、多窗口、托盘、关闭确认、文件关联、`dbx://` 深链、单实例 + open-queue、0 标题栏、四边四角缩放、MCP stdio 面板、隐藏安全页/品牌/Docker 提示、随机口令、强制 NoProxy、软件渲染兜底。

## 已知限制

- 富文本「复制出去」在壳内已走 GTK 桥；「从外部粘贴进来」走 WebKit 原生 paste（用户手势）——图片粘贴到 AI 输入框尚未单独实测。
- 麒麟执行控制（KySec，默认 `exectl=2`）仍拦未签名二进制。
