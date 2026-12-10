# DBX 0.6.78 · 麒麟 V10 / UOS 兼容包（r11）

> GTK3 + WebKitGTK 4.0 原生外壳 + 静态 musl 后端。glibc ≤ 2.28 基线，不依赖 Tauri、不需要 `webkit2gtk-4.1`。

## 本版修复

- **窗口边缘可拖拽缩放了**：无边框窗口缺少窗口管理器热区，r11 用前端把手 + WebKit 消息桥把 8 个方向（四边四角）转成 GTK `begin_resize_drag`。拖动四边/四角即生效，最大化和全屏下自动禁用。
- **工具栏按钮/窗口按钮点击恢复**：工具栏整体是拖拽区，r9 的拖动监听会把 press 抢走；现在只对非交互元素启动拖动（`button/a/input/select/label/[role=button]` 全部放行）。
- **「设置 → MCP」的本地 stdio 面板恢复显示**：该面板原本只在 Tauri 桌面端出现，壳内被当成 web 版隐藏。stdio 本来就是桌面能力，现按桌面端处理。
- **隐藏「设置 → 安全」页**：壳内口令是每次启动随机生成、只在内存中的一次性口令，界面改密码不会生效，保留只会误导。
- **隐藏更新弹窗里的 Docker 提示**（`docker compose pull …`）：桌面壳没有 docker 部署概念，后续由自有构建产物承担更新。
- **隐藏左上角 DBX 品牌图标**：那是 web 版独有元素，桌面壳重复展示没有意义（工具栏现在直接从「新建连接」开始）。
- **窗口控件改为前端渲染**：去掉了我自绘的 30px 标题栏，`− □ ×` 由应用工具栏右侧绘制（与官方 Tauri Linux 版一致），拖动经 `data-tauri-drag-region` → 消息桥。

## 修复史（重要）

- **r8 修掉了全局白屏**：r3 里「隐藏退出登录」的补丁在模板中直接用了 `window`，Vue 编译成 `_ctx.window`（undefined）后抛 `TypeError`，Vue 吞掉异常并中断整棵子树渲染 —— 表现为窗口正常、内容全白。r8 改为在 setup 里取 `isEmbeddedShell` 常量。
- **r6 起**：`--disable-gpu` / `--safe-mode` 软件渲染兜底（DMABUF、合成器、llvmpipe、沙箱），加载完成 10s 未渲染或 20s 未完成加载时自动记录并切换。
- **r5 起**：改用桌面专用端口段 `47100–47199`，并把选中端口写入 `data/shell-port` 复用，彻底避开 dbx-web 默认的 4224。

## 已知限制

- 麒麟执行控制（KySec）开启时（默认 `exectl=2`）会拒绝未签名二进制，安装前需放行或走签名/包管理器路径。
- 托盘图标、应用内自动更新、`dbx://` 深链、`.sql` 文件关联尚未接入。
- 界面偏好（主题、面板宽度、标签页）存在 WebView 的 localStorage / IndexedDB，与浏览器 web 版不互通；连接、历史、SQL 等服务端数据可共用（指向同一 `DBX_DATA_DIR`）。

## 安装

```bash
# 依赖（麒麟/UOS 一般已预装）
sudo apt install -y libgtk-3-0 libwebkit2gtk-4.0-37 libsoup2.4-1

# 预演：只打印影响清单，不写盘
bash DBX-0.6.78-linux-<arch>-installer --dry-run

# 安装（含桌面图标；--no-desktop-icon 可关闭）
bash DBX-0.6.78-linux-<arch>-installer

# 卸载（保留数据目录）
~/.local/share/com.dbx.desktop/app/uninstall
```

- 便携包：`tar -xzf DBX-0.6.78-linux-<arch>-kylin.tar.gz && ./DBX/bin/dbx-desktop`
- 校验：`sha256sum -c SHA256SUMS-<arch>.txt`
- 排障：`~/.local/share/com.dbx.desktop/data/shell-diagnostics.log`、`render-report.txt`

## 产物

| 文件 | 架构 | 说明 |
| --- | --- | --- |
| `DBX-0.6.78-linux-amd64-kylin.tar.gz` | x86_64 | 便携包 |
| `DBX-0.6.78-linux-amd64-installer` | x86_64 | 自解压安装器 |
| `DBX-0.6.78-linux-aarch64-kylin.tar.gz` | aarch64 | 便携包（飞腾/鲲鹏/麒麟 ARM） |
| `DBX-0.6.78-linux-aarch64-installer` | aarch64 | 自解压安装器 |
| `SHA256SUMS-*.txt` | — | 校验和 |
