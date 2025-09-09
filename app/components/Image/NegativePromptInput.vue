<template>
    <div>
        <label class="block text-sm font-medium mb-2">排除内容（可选）</label>
        <UTextarea
            v-model="negativePrompt"
            placeholder="例如：模糊、低质量、变形..."
            :rows="2"
            class="w-full"
            @input="updateNegativePrompt"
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
const negativePrompt = ref(props.modelValue)

// 监听外部数据变化
watch(() => props.modelValue, (newValue) => {
    negativePrompt.value = newValue
})

// 方法
const updateNegativePrompt = () => {
    emit('update:modelValue', negativePrompt.value)
}
</script>