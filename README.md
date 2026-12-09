# dbx-kylin-build（临时构建仓）

把 DBX 装进低 glibc 信创桌面（银河麒麟 V10 SP1 / 统信 UOS 20）的兼容包构建仓。

- `shell/`：GTK3 + WebKitGTK 4.0 外壳（独立 workspace，链接 4.0/soup2，glibc 2.31 基线）
- `dist-kylin/`：WebKit 2.38 降级后的前端产物（color-mix 静态化、MQ4 改写、解析期门禁已过）
- `package.sh` / `installer.sh`：便携包 + 自解压安装器 + SHA256 + ELF 门禁
- 后端不在此仓构建：直接取上游 `DBX_<ver>_<arch>-browser-static.tar.gz` 里的静态 musl `dbx-web-bin`

正式适配代码在 `zipg/dbx` 的 `feat/kylin-compat` 分支，此仓只用于产出可测包。
