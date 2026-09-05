/**
 * Thirst 模组整合：用“数据包覆盖”方式，把模组里产出 Purity:3（纯净）的
 * 烧制/营火配方，替换为“移除 Purity 标签”的版本。
 *
 * 等价于 thirst\recipes\ 数据包，
 * 使用 JS 写以便添加注释、提高可读性。
 */

// 需要覆盖的配方清单。
const PURIFIED_RECIPES = [
  // —— 水桶：熔炉 ——
  {
    id: 'water_bucket_from_smelting_purfied',
    type: 'minecraft:smelting',
    inputs: [
      { item: 'minecraft:water_bucket', nbt: '{Purity:1}' },
      { item: 'minecraft:water_bucket', nbt: '{Purity:2}' }
    ],
    result: 'minecraft:water_bucket',
    resultNbt: null,
    time: 200
  },
  // —— 水桶：营火 ——
  {
    id: 'water_bucket_from_campfire_purified',
    type: 'minecraft:campfire_cooking',
    inputs: [
      { item: 'minecraft:water_bucket', nbt: '{Purity:2}' }
    ],
    result: 'minecraft:water_bucket',
    resultNbt: null,
    time: 300
  },
  // —— 水瓶：熔炉——
  {
    id: 'water_bottle_from_smelting_purified',
    type: 'minecraft:smelting',
    inputs: [
      { item: 'minecraft:potion', nbt: "{Potion:'minecraft:water',Purity:1}" },
      { item: 'minecraft:potion', nbt: "{Potion:'minecraft:water',Purity:2}" }
    ],
    result: 'minecraft:potion',
    resultNbt: { Potion: 'minecraft:water' },
    time: 200
  },
  // —— 水瓶：营火 ——
  {
    id: 'water_bottle_from_campfire_cooking_purified',
    type: 'minecraft:campfire_cooking',
    inputs: [
      { item: 'minecraft:potion', nbt: "{Potion:'minecraft:water',Purity:2}" }
    ],
    result: 'minecraft:potion',
    resultNbt: { Potion: 'minecraft:water' },
    time: 300
  },
  // —— 陶碗水：熔炉 ——
  {
    id: 'terracotta_water_bowl_from_smelting_purified',
    type: 'minecraft:smelting',
    inputs: [
      { item: 'thirst:terracotta_water_bowl', nbt: '{Purity:1}' },
      { item: 'thirst:terracotta_water_bowl', nbt: '{Purity:2}' }
    ],
    result: 'thirst:terracotta_water_bowl',
    resultNbt: null,
    time: 200
  },
  // —— 陶碗水：营火 ——
  {
    id: 'terracotta_water_bowl_from_campfire_cooking_purified',
    type: 'minecraft:campfire_cooking',
    inputs: [
      { item: 'thirst:terracotta_water_bowl', nbt: '{Purity:2}' }
    ],
    result: 'thirst:terracotta_water_bowl',
    resultNbt: null,
    time: 300
  }
]

// 用同 ID 的自定义配方覆盖模组原配方。
ServerEvents.recipes(event => {
  PURIFIED_RECIPES.forEach(r => {
    event.remove({ id: `thirst:${r.id}` })
    event.custom({
      id: `thirst:${r.id}`,
      type: r.type,
      ingredient: r.inputs.map(i => ({
        type: 'forge:nbt',
        item: i.item,
        nbt: i.nbt
      })),
      result: r.resultNbt
        ? { item: r.result, nbt: r.resultNbt }
        : { item: r.result },
      experience: 0.35,
      cookingtime: r.time
    })
  })
})
