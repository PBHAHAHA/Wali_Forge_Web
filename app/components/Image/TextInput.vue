<template>
    <div>
        <label class="block text-sm font-medium mb-2">素材描述</label>
        <UTextarea
            v-model="prompt"
            placeholder="例如：一个8位像素风格的勇士角色，手持银色长剑，穿着蓝色铠甲..."
            :rows="4"
            class="w-full"
            @input="updatePrompt"
        />
    </div>
</template>

<script setup>
// 组件props
const props = defineProps({
    modelValue: {
        type: String,
        default: ''
    }
})

// 组件事件
const emit = defineEmits(['update:modelValue'])

// 响应式数据
const prompt = ref(props.modelValue)

// 监听外部数据变化
watch(() => props.modelValue, (newValue) => {
    prompt.value = newValue
})

// 方法
const updatePrompt = () => {
    emit('update:modelValue', prompt.value)
}
</script>