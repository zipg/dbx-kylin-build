# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r28）

## 新增：本地 PTY（终端类插件的基础能力）

- 壳内用 `portable-pty` 起本地 shell，桥接口：
  `__DBX_SHELL__.ptyCreate(id, cols, rows, command?)` / `ptyWrite` / `ptyResize` / `ptyClose`；
- 输出经 `window.__DBX_PTY_DATA__(id, base64)` 回传（mpsc → GTK 主线程，WebView 不能跨线程）；
- `--pty-test` 自检：起 `bash`、执行 `echo PTY_OK`、退出，全程打日志。

### 实测（麒麟 V10 SP1 aarch64）

```
PTY 输出: "\u{1b}]0;kylin@kylin-vm: ~\u{7}...$ "
PTY 输出: "echo PTY_OK\r\n"
PTY 输出: "PTY_OK\r\n"
PTY 输出: "exit\r\nexit\r\n"
```

说明 PTY 会话创建、写入、回显、退出都正常。

## 新增：`--plugin-debug` 诊断模式

把页面（含子框架）的 `console.error/warn`、`window.onerror`、`unhandledrejection`、`fetch` 失败
统一打到 `~/.local/share/com.dbx.desktop/data/shell-diagnostics.log`，用于定位插件页面卡在哪一步。

## 说明：「关于」页运行环境

- 不是写死：读 `/etc/os-release` 的 `PRETTY_NAME`，UOS 会显示 `UnionTech OS ...`；
- 架构取编译目标（`aarch64`/`x86_64`），版本取 build 标记。

## 插件终端（Local shell）现状

打开 `Local shell` 时 `--plugin-debug` 未捕获到任何插件页报错，说明插件 UI 很可能**没有真正执行**（或子框架拿不到桥）。
下一步：在壳里加“页面结构探针”（iframe 数量/地址/是否加载）确认 UI 是否挂载，再决定补 PTY 会话对接还是框架层修复。
