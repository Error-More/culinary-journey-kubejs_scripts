/**
 * Thirst 模组整合：接管其“纯度净化”配方，移除原版配方并改用 KubeJS 自定义熔炉/营火配方重新注册。
 * 净化规则：
 *  - 输入纯度 1、2 时，烧制后纯度 +1；
 *  - 输入纯度达到上限（3）时，烧制后清除 Purity 标签，得到纯净水。
 *
 * @file thirst_purification.js
 * @module thirst_purification
 */

/** 净化达到该纯度后，烧制时清除 Purity 标签。 @type {number} */
const MAX_PURITY = 3

/** 熔炉净化配方参数：烹饪时间与经验。 @type {{time: number, xp: number}} */
const FURNACE = { time: 200, xp: 0.35 }
/** 营火净化配方参数：烹饪时间与经验。 @type {{time: number, xp: number}} */
const CAMPFIRE = { time: 300, xp: 0.35 }

/** 熔炉可净化的输入纯度等级。 @type {number[]} */
const FURNACE_INPUT_PURITY = [1, 2, 3]
/** 营火可净化的输入纯度等级。 @type {number[]} */
const CAMPFIRE_INPUT_PURITY = [2, 3]

/** 需要被移除的原版 Thirst 净化配方 ID 列表。 @type {string[]} */
const ORIGINAL_RECIPES = [
    'thirst:water_bucket_from_smelting_purfied',
    'thirst:water_bottle_from_smelting_purified',
    'thirst:terracotta_water_bowl_from_smelting_purified',
    'thirst:water_bucket_from_campfire_purified',
    'thirst:water_bottle_from_campfire_cooking_purified',
    'thirst:terracotta_water_bowl_from_campfire_cooking_purified'
]

/**
 * 受净化的水容器定义表，包含钥匙、物品 ID、纯度 NBT 生成函数与产出结果（基础）。
 * @type {Array<{
 *     key: string,
 *     item: string,
 *     nbt: (purity: number) => string,
 *     result: { item: string, nbt?: Object }
 * }>}
 */
const CONTAINERS = [
    {
        key: 'water_bucket',
        item: 'minecraft:water_bucket',
        nbt: p => `{Purity:${p}}`,
        result: { item: 'minecraft:water_bucket' }
    },
    {
        key: 'water_bottle',
        item: 'minecraft:potion',
        nbt: p => `{Potion:'minecraft:water',Purity:${p}}`,
        result: { item: 'minecraft:potion', nbt: { Potion: 'minecraft:water' } }
    },
    {
        key: 'terracotta_water_bowl',
        item: 'thirst:terracotta_water_bowl',
        nbt: p => `{Purity:${p}}`,
        result: { item: 'thirst:terracotta_water_bowl' }
    }
]

/**
 * 根据容器定义与输入纯度，计算烧制后的产出结果：
 * 未达上限则纯度 +1，达到上限则清除 Purity 标签（保留基础 NBT）。
 * @param {{ key: string, item: string, nbt: (purity: number) => string, result: { item: string, nbt?: Object } }} container
 *     容器定义对象
 * @param {number} purity - 输入水容器的纯度等级
 * @returns {{ item: string, nbt?: Object }} 产出结果对象
 */
function resultOf(container, purity) {
    const base = container.result
    if (purity >= MAX_PURITY) {
        return base // 达到上限：保留基础 NBT 并清除 Purity
    }
    const nbt = Object.assign({}, base.nbt, { Purity: purity + 1 })
    return { item: base.item, nbt: nbt }
}

/**
 * 注册接管后的 Thirst 净化配方。
 * 为每个容器、每种输入纯度分别生成熔炉与营火配方，并应用各自的产出结果。
 * @param {Internal.RecipesEventJS} event - KubeJS 配方事件对象
 */
ServerEvents.recipes(event => {
    ORIGINAL_RECIPES.forEach(id => event.remove({ id: id }))

    CONTAINERS.forEach(container => {
        FURNACE_INPUT_PURITY.forEach(p => {
            event.custom({
                type: 'minecraft:smelting',
                ingredient: { type: 'forge:nbt', item: container.item, nbt: container.nbt(p) },
                result: resultOf(container, p),
                experience: FURNACE.xp,
                cookingtime: FURNACE.time
            }).id(`kubejs:thirst/${container.key}_from_smelting_purified_${p}`)
        })

        CAMPFIRE_INPUT_PURITY.forEach(p => {
            event.custom({
                type: 'minecraft:campfire_cooking',
                ingredient: { type: 'forge:nbt', item: container.item, nbt: container.nbt(p) },
                result: resultOf(container, p),
                experience: CAMPFIRE.xp,
                cookingtime: CAMPFIRE.time
            }).id(`kubejs:thirst/${container.key}_from_campfire_cooking_purified_${p}`)
        })
    })
})
