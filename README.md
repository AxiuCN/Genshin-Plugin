# Genshin-Plugin / 原神插件

> **现状（2026-12-08 起）**：本仓库**已**退化为 [Axiu-Plugin](https://github.com/AxiuCN/Axiu-Plugin) 的模型附属——`apps/` 已删除，`main` 只保留 `model/` 转发桩（9 个），命令全部由 Axiu 提供。
>
> **本仓库不再维护文档**：命令说明、账号体系、签到、抽卡等一律看 Axiu-Plugin 的 `docs/`；本仓库只留本 README 与 `AGENTS.md`。

## 是什么

TRSS-Yunzai v3 的原神 / 星铁 / 绝区零米游社数据层，提取自 [Miao-Yunzai](https://github.com/yoimiya-kokomi/Miao-Yunzai) 的 `plugins/genshin`，与官方**无公共提交历史**。

## 安装

请先安装含 `compat/` 的 Axiu-Plugin 3.x（发版前使用对应的 `dev` 候选版）到 `plugins/Axiu-Plugin`，目录名区分大小写。转发层无法独立运行。停机备份原 `plugins/genshin`、用户数据库及配置后，在 Yunzai 根目录执行：

```bash
git clone --depth=1 https://github.com/AxiuCN/Genshin-Plugin.git ./plugins/genshin/
```

> 分支用 `main`（`master` 是 2026-11-03 的旧分支，已停止更新）。
> 请恢复原 `config/` 后再启动。切换后原有抽卡模拟、充值记录、公告命令不再提供。回滚时停机并一并恢复原插件目录、配置和数据库。

## 文档在哪

| 想了解 | 去哪 |
|---|---|
| 命令归属、B 层删 `apps/` 的影响范围与处置结论 | Axiu-Plugin `docs/命令归属与B层删除范围.md` |
| 模型兼容契约（第三方按此形状调用） | Axiu-Plugin `docs/compat.md` |
| 其它（架构、配置、测试、签到、抽卡……） | Axiu-Plugin 的 `docs/` |

## 鸣谢与许可

- [Miao-Yunzai](https://github.com/yoimiya-kokomi/Miao-Yunzai) — 原始项目，本插件提取自此
- [TRSS-Yunzai](https://github.com/TimeRainStarSky/Yunzai) — 机器人框架

[GPL-3.0](./LICENSE) 本仓库继承原项目许可证。
