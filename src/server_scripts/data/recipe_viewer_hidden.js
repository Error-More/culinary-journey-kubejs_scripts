/**
 * 在配方查看器（REI / JEI / EMI）中隐藏指定物品，避免无关/刷屏条目。
 *
 * 等价于 c/tags/items/hidden_from_recipe_viewers.json 数据包，
 * 使用 JS 写以便添加注释、提高可读性。
 */
ServerEvents.tags('item', event => {
  // 整合包图标占位物品
  event.add('c:hidden_from_recipe_viewers', 'culinary_journey:tcj_icon')
})
