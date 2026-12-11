# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r23）

## 版本可核对

窗口标题现在带 build 标记：**`DBX · kylin-v0.6.79-glibc228-r23`**。
`dbx-desktop --version` 同样输出该标记。装错版本一眼可见。

## 本版修复（承接 r22）

- **独立窗口可拖动**：头部拖动改走壳的 `begin_move_drag`（桥新增 `moveWindow`），不再依赖 Tauri 事件。
- **「返回主窗口」报 `windowLabel` 未定义**：变量名笔误已修（改为 `windowContext.windowLabel`）。
- **右键「在新窗口打开」重复开窗**：只分离被点的那个标签。
- **外链**：`target=_blank`（插件页「源码仓库/主页」）现在交系统浏览器打开。

## 排查开关

壳会在启动日志里记录每条桥消息类型：

```bash
grep 桥消息 ~/.local/share/com.dbx.desktop/data/shell-diagnostics.log   # 若已写入
# 或直接看进程输出：
~/.local/share/com.dbx.desktop/app/bin/dbx-desktop 2>&1 | grep 桥消息
```

拖动窗口时应出现 `桥消息: move` / `桥消息: drag`，点关闭应出现 `桥消息: close`。没有就说明前端没触发到桥。

## 说明

r22 的安装包在某次下载中被截断（33MB/65MB），会导致「装了但没变」。r23 已校验 SHA256 后再安装。
