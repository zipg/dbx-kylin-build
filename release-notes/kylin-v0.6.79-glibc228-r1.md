# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（基线升级）

> GTK3 + WebKitGTK 4.0 原生外壳 + 静态 musl 后端。glibc ≤ 2.28 基线，不依赖 Tauri、不需要 `webkit2gtk-4.1`。

## 本版重点

- **基线升级到上游 v0.6.79**：前端源码、静态后端（`DBX_0.6.79_*-browser-static`）与本包同版本。
- **MCP 接入类型 tab 不再截断**：「HTTP服务」在壳内不再显示成「HTTP服…」（去掉 `truncate`，并让该 tab 不参与收缩）。
- 沿用 0.6.78 兼容线的全部修复：0 标题栏（窗口控件由前端绘制）、边缘拖拽缩放、工具栏点击、MCP stdio 面板、隐藏安全页/品牌/Docker 提示、随机口令（`DBX_DISABLE_PASSWORD_VIEWER=1`）。

## 相对上一版（0.6.78-r11）的差异

| 项 | 0.6.78-r11 | 0.6.79-r1 |
| --- | --- | --- |
| 上游基线 | v0.6.78 | **v0.6.79** |
| 静态后端 | 0.6.78 | 0.6.79 |
| MCP tab 截断 | 存在 | 已修 |
| 前端门禁 | PASS | PASS（572 js / 57 css） |

## 安装

```bash
sudo apt install -y libgtk-3-0 libwebkit2gtk-4.0-37 libsoup2.4-1
bash DBX-0.6.79-linux-<arch>-installer --dry-run   # 预演，不写盘
bash DBX-0.6.79-linux-<arch>-installer             # 安装（含桌面图标）
~/.local/share/com.dbx.desktop/app/uninstall       # 卸载（保留数据）
```

## 已知限制

- 麒麟执行控制（KySec，默认 `exectl=2`）会拒绝未签名二进制；正式分发前需解决签名/放行策略。
- 托盘、应用内自动更新、`dbx://` 深链、`.sql` 文件关联尚未接入。
- 界面偏好存在 WebView 本地存储，与浏览器 web 版不互通；连接/历史/SQL 等可指向同一 `DBX_DATA_DIR` 共用。
