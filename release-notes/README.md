# Release notes（每个版本一份）

命名规则：`<release-tag>.md`，例如 `kylin-v0.6.78-glibc228-r11.md`。

`build.yml` 的 publish 步骤会：

1. 找 `release-notes/<tag>.md`，存在就作为 Release 正文；
2. 不存在则生成一份兜底说明（并在日志里警告）——**不允许空 note**；
3. 重复运行时用 `gh release edit --notes-file` 覆盖正文，保证 note 与资产同步更新。

新增版本的流程：先在 `release-notes/` 写一份，再触发 `build.yml`（`tag` 输入与文件名一致）。
