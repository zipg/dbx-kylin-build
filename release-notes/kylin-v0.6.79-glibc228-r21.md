# DBX 0.6.79 · 麒麟 V10 / UOS 兼容包（r21）

## 插件中心 / 插件详情（来自实机反馈）

| 现象 | 修复 |
| --- | --- |
| 顶部三个 tab 第一个显示成「插件…」 | 去掉 `truncate`，改 `whitespace-nowrap`（市场 / 已安装 / 设置三项都不再截断） |
| 详情页 4 个 tab 文案贴在一起（「权限与兼容性」紧贴左右） | `TabsList` 加 `gap-1`，按钮加 `px-2` 与 `whitespace-nowrap` |
| 点「源码仓库」「主页」无反应 | 这些按钮在壳内走 `window.open(target,"_blank")`，而外壳未处理 WebKit 的新窗口请求。现在外壳监听 `create`：http(s) 链接交系统浏览器打开，同源地址开二级窗口 |

## 待评估

- 插件「终端」创建 local shell 后 SSH 界面不渲染：这类插件依赖原生 PTY（Tauri 侧命令），壳内尚未提供该宿主能力，需要单独做一版 PTY 桥（评估中）。
