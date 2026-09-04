// 注册物品

// 修改 KubeJS 的创造模式标签页
StartupEvents.modifyCreativeTab('kubejs:tab', event => {
    event.icon = Item.of('culinary_journey:tcj_icon')
    event.displayName = Component.translatable('itemGroup.culinary_journey')
    event.remove(Ingredient.of('culinary_journey:tcj_icon'))
})

// 注册占位图标物品
StartupEvents.registry('item', event => {
    event.create('culinary_journey:tcj_icon')
        .texture('culinary_journey:item/tcj')
})
