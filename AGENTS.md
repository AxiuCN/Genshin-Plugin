# AGENTS.md

本仓库已进入**退役流程**：只减不增。目标形态是 Axiu-Plugin 的 `model/` 转发层，命令全部由 [Axiu-Plugin](https://github.com/AxiuCN/Axiu-Plugin) 提供。

## 现状

- 活跃分支 **`main`**；`master` 停在 2026-11-03，不要往它上面做事。
- **B 层已落地（2026-12-08）**：`apps/` 已删除，`model/` 只剩 9 个转发桩（`gsCfg` / `user` / `gachaLog` / `base` + `mys/{NoteUser,MysUser,MysApi,MysInfo,DailyCache}`），实现全在 Axiu `compat/`。
- 本仓库**不维护文档**：`docs/` 已随退役删除（`docs/private/` 仍是不入库的本机笔记），所有说明在 Axiu-Plugin 的 `docs/`。
- 施工图（哪条命令删掉后还有没有人回答、类与命令怎么分档）在 Axiu-Plugin `docs/命令归属与B层删除范围.md`。

## 硬约束

1. **不加命令** — 不新建 `apps/*.js`、不新增 rule、不扩命令行为；`apps/` 只会被删。
2. **不写文档** — 除了本文件与 `README.md`，不在本仓库新增任何 `.md`。
3. **`model/` 形状冻结** — 第三方（miao-plugin 等）按 genshin 的形状 import；B 层改成转发 Axiu `compat/` 时，类名与方法签名不得变。
4. **不做 merge / subtree** — 与官方零公共祖先；确需取上游改动时按提交挑文件（`git fetch miao` 后逐文件采用）。
5. **不执行 git 操作** — 提交由维护者完成；助手只提供摘要（`prefix: 中文描述` + 每条一行的 `- ` 列表）。
6. **临时文件** — 只写系统临时目录；不碰运行实例，不改框架。
7. **日志** — `logger.info/warn/error`，无 `logger.debug`；排查用临时日志验证后必须还原。

## 要做的事

按 Axiu-Plugin `docs/命令归属与B层删除范围.md` 第 5 节（处置结论）推进：A 类由 Axiu 补、B 类由 Axiu 与 miao 分担、C 类不迁移；同步推进时在本仓库只做「删」。
