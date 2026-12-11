# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r25）

## 修复：「设置 → 关于」显示 Web 版 / 架构未知

壳启动时把真实运行环境注入页面（`window.__DBX_SHELL_INFO__`）：

- 运行环境：桌面端
- 操作系统：读 `/etc/os-release` 的 `PRETTY_NAME`（如 `Kylin Linux Advanced Server V10 (SP1)`）
- 架构：`aarch64` / `x86_64`（编译目标）
- 版本：build 标记（如 `kylin-v0.6.79-glibc228-r25`）

前端 `buildAppSupportInfoRows` 优先采用该信息。

## 终端插件（SSH）排查结论

`io.dbx.ssh` **不是纯网页插件**：清单里 `"transport": "stdio-framed"`、`"executable": "bin/linux-arm64/dbx-plugin-ssh"` —— 它是自带原生二进制的 sidecar（所以「测试连接」能成功，说明后端已能拉起它）。

因此「local shell 渲染不出终端」不是 PTY 的问题，而是**插件 UI 与 sidecar 之间的数据通道**（Tauri 侧 `plugin_ui_protocol`）在壳内缺失。正确做法是补这层通道，PTY 只对“需要本地 shell 的纯网页插件”有用。

## 下一步

1. 壳内实现插件 UI ↔ sidecar 的 stdio 转发通道（覆盖所有原生插件，不止 SSH）；
2. PTY（`portable-pty`）作为补充能力，给纯网页终端类插件用。
