<template>
    <div>
        <label class="block text-sm font-medium mb-2">素材类型</label>
        <USelectMenu
            v-model="selectedType"
            :options="assetTypes"
            placeholder="选择素材类型"
            @update:model-value="updateType"
        />
    </div>
</template>

<script setup>
// 组件事件
const emit = defineEmits(['update:type'])

// 响应式数据
const selectedType = ref(null)

// 素材类型选项
const assetTypes = [
    { label: '角色/人物', value: 'character' },
    { label: '道具/物品', value: 'item' },
    { label: '武器/装备', value: 'weapon' },
    { label: '建筑/结构', value: 'building' },
    { label: '环境/背景', value: 'environment' },
    { label: '界面/UI', value: 'ui' },
    { label: '特效/魔法', value: 'effect' }
]

// 方法
const updateType = () => {
    emit('update:type', selectedType.value)
}

// 初始化默认值
onMounted(() => {
    selectedType.value = assetTypes[0]
    updateType()
})
</script>