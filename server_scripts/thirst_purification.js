// Thirst - 接管纯度净化配方

const FURNACE = { time: 200, xp: 0.35 }
const CAMPFIRE = { time: 300, xp: 0.35 }

const FURNACE_INPUT_PURITY = [1, 2]
const CAMPFIRE_INPUT_PURITY = [2]

const ORIGINAL_RECIPES = [
    'thirst:water_bucket_from_smelting_purfied',
    'thirst:water_bottle_from_smelting_purified',
    'thirst:terracotta_water_bowl_from_smelting_purified',
    'thirst:water_bucket_from_campfire_purified',
    'thirst:water_bottle_from_campfire_cooking_purified',
    'thirst:terracotta_water_bowl_from_campfire_cooking_purified'
]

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

function ingredientOf(container, purities) {
    return purities.map(p => ({
        type: 'forge:nbt',
        item: container.item,
        nbt: container.nbt(p)
    }))
}

ServerEvents.recipes(event => {
    ORIGINAL_RECIPES.forEach(id => event.remove({ id: id }))

    CONTAINERS.forEach(container => {
        event.custom({
            type: 'minecraft:smelting',
            ingredient: ingredientOf(container, FURNACE_INPUT_PURITY),
            result: container.result,
            experience: FURNACE.xp,
            cookingtime: FURNACE.time
        }).id(`kubejs:thirst/${container.key}_from_smelting_purified`)

        event.custom({
            type: 'minecraft:campfire_cooking',
            ingredient: ingredientOf(container, CAMPFIRE_INPUT_PURITY),
            result: container.result,
            experience: CAMPFIRE.xp,
            cookingtime: CAMPFIRE.time
        }).id(`kubejs:thirst/${container.key}_from_campfire_cooking_purified`)
    })
})
