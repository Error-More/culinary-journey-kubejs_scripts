/**
 * 物品注册：定义模组的创造模式标签页与占位图标物品。
 *
 * @file items.js
 * @module items
 */

/**
 * 修改 KubeJS 的创造模式标签页内容。
 * @param {Internal.ModifyCreativeTabEvent_} event - KubeJS 创造模式标签修改事件对象
 */
StartupEvents.modifyCreativeTab('kubejs:tab', event => {
    event.icon = Item.of('culinary_journey:tcj_icon')
    event.displayName = Component.translatable('itemGroup.culinary_journey')
    event.remove(Ingredient.of('culinary_journey:tcj_icon'))
})

/**
 * 注册一个占位的图标物品，用于在创造模式标签页上展示模组图标。
 * @param {Internal.RegistryEventJS_<'item'>} event - KubeJS 物品注册事件对象
 */
StartupEvents.registry('item', event => {
    event.create('culinary_journey:tcj_icon')
        .texture('culinary_journey:item/tcj')
})
