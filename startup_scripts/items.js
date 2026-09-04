// 注册物品

// 注册创造模式标签页
StartupEvents.registry('creative_mode_tab', event => {
    event.create('culinary_journey')
        .displayName(Component.translatable('itemGroup.culinary_journey'))
        .icon(() => Item.of('culinary_journey:culinary_journey_icon'))
})

// 注册占位图标物品
StartupEvents.registry('item', event => {
    event.create('culinary_journey_icon')
        .texture('farmersdelight:item/tomato')
})
