/**
 * OEI（One Entity/Item）模组：将多个模组中的同类作物/种子统一替换为指定的标准物品
 *
 * @file oei.js
 * @module oei
 */

/**
 * 在高优先级数据阶段注入 OEI 物品替换表。
 * @param {Internal.HighPriorityDataEvent_} event - KubeJS 高优先级数据事件对象
 */
ServerEvents.highPriorityData(event => {
    event.addJson("oei:replacements/main.json", [
        // 番茄
        {
            "matchItems": [
            "#forge:crops/tomato"
            ],
            "resultItems": "farmersdelight:tomato"
        },
        // 烂番茄
        {
            "matchItems": [
            "farm_and_charm:rotten_tomato"
            ],
            "resultItems": "farmersdelight:rotten_tomato"
        },
        // 番茄种子
        {
            "matchItems": [
            "farm_and_charm:tomato_seeds",
            "#forge:seeds/tomato"
            ],
            "resultItems": "farmersdelight:tomato_seeds"
        },
        // 稻米
        {
            "matchItems": [
            "#forge:crops/rice"
            ],
            "resultItems": "farmersdelight:rice"
        },
        // 稻米穗
        {
            "matchItems": [
            "kaleidoscope_cookery:rice_panicle"
            ],
            "resultItems": "farmersdelight:rice_panicle"
        },
        // 稻米种子
        {
            "matchItems": [
            "kaleidoscope_cookery:wild_rice"
            ],
            "resultItems": "farmersdelight:rice"
        },
        // 洋葱
        {
            "matchItems": [
            "farm_and_charm:onion"
            ],
            "resultItems": "farmersdelight:onion"
        },
        // 草莓
        {
            "matchItems": [
            "neapolitan:strawberries"
            ],
            "resultItems": "farm_and_charm:strawberry"
        },
        // 草莓种子
        {
            "matchItems": [
            "neapolitan:strawberry_pips"
            ],
            "resultItems": "farm_and_charm:strawberry_seeds"
        },
        // 生菜
        {
            "matchItems": [
            "farm_and_charm:lettuce"
            ],
            "resultItems": "kaleidoscope_cookery:lettuce"
        },
        // 生菜种子
        {
            "matchItems": [
            "farm_and_charm:lettuce_seeds"
            ],
            "resultItems": "kaleidoscope_cookery:lettuce_seed"
        },
    ]);
});