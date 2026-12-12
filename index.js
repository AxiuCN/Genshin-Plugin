/**
 * Genshin-Plugin —— B 层：只剩模型转发桩
 *
 * 命令层已并入 Axiu-Plugin（apps/ 已移除），本插件只负责让 `model/**` 这两条路径继续可被
 * 框架 runtime、ZZZ-Plugin、TianRu-plugin、abyss-queue 等按 genshin 的形状 import 到。
 * 实现全部在 Axiu-Plugin 的 `compat/`，契约见 Axiu-Plugin `docs/compat.md`。
 */

logger.info('----Genshin-Plugin（转发门面）----')
try {
  await import('../Axiu-Plugin/compat/mys/mysInfo.js')
  logger.info('[Genshin-Plugin] 模型已加载，命令由 Axiu-Plugin 提供')
} catch (err) {
  logger.error(`[Genshin-Plugin] 模型加载失败（${err.code || err.name}）。请安装含 compat 的 Axiu-Plugin 3.x 到 plugins/Axiu-Plugin，检查目录大小写及框架依赖后重启`)
}

/** 不注册任何命令 */
export const apps = {}
