/**
 * Genshin-Plugin —— B 层：只剩模型转发桩
 *
 * 命令层已并入 Axiu-Plugin（apps/ 已移除），本插件只负责让 `model/**` 这两条路径继续可被
 * 框架 runtime、ZZZ-Plugin、TianRu-plugin、abyss-queue 等按 genshin 的形状 import 到。
 * 实现全部在 Axiu-Plugin 的 `compat/`，契约见 Axiu-Plugin `docs/compat.md`。
 */

logger.info('----Genshin-Plugin（转发门面）----')
logger.info('[Genshin-Plugin] 已退化为 Axiu-Plugin 的模型转发层，命令由 Axiu-Plugin 提供')

/** 不注册任何命令 */
export const apps = {}
