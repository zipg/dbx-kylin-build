# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r6：系统托盘）

## 本版新增

- **系统托盘（StatusNotifierItem）**：面板出现 DBX 图标，左键点击唤起主窗口；右键菜单提供「显示主窗口 / 退出 DBX」。退出同样走应用内关闭确认（未保存 SQL、AI、后台任务会先提示）。
- 实现用纯 Rust `ksni`（底层 dbus），**不依赖 libappindicator 开发头文件**，因此构建环境与麒麟/UOS 自带的旧版 `libappindicator3` 解耦；图标取自包内 `share/icons/dbx.png`（转 ARGB32），加载失败退回主题图标名。

## 实测记录（麒麟 V10 SP1 aarch64）

- 面板 watcher（`org.kde.StatusNotifierWatcher`）已收录本实例的 SNI 项：`StatusNotifierItem-<pid>-1` ✓
- `org.kde.StatusNotifierItem.Activate` 调用返回成功 ✓
- 菜单路径 `Menu` 属性 = `/MenuBar`（dbusmenu 已导出）✓

## 沿用

关闭确认、文件关联（.sql/.db）、`dbx://` 深链、文件锁单实例 + open-queue 转交、0 标题栏、四边四角缩放、MCP stdio 面板、隐藏安全页/品牌/Docker 提示、随机口令、强制 NoProxy、软件渲染兜底。

## 已知限制

- 托盘默认行为：关闭窗口 = 走确认后退出（不隐藏到托盘）；如需「关闭到托盘」可加一个设置项或菜单切换。
- 麒麟执行控制（KySec，默认 `exectl=2`）仍拦未签名二进制。
- 多窗口、系统通知、跟随系统主题、剪贴板富内容待后续批次。
