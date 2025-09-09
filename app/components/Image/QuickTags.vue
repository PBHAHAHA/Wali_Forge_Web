<template>
    <div>
        <label class="block text-sm font-medium mb-2">快速标签</label>
        <div class="flex flex-wrap gap-2">
            <UButton
                v-for="tag in quickTags"
                :key="tag"
                size="xs"
                variant="outline"
                @click="addTag(tag)"
                class="text-xs"
            >
                {{ tag }}
            </UButton>
        </div>
    </div>
</template>

<script setup>
// 组件事件
const emit = defineEmits(['add-tag'])

// 快速标签
const quickTags = [
    '8位像素风格', '16位像素风格', '可爱风格', '暗黑风格',
    'medieval', 'sci-fi', 'fantasy', 'modern',
    '动作姿态', '静态', '侧视角', '正面视角',
    '简单背景', '透明背景', '高对比度', '柔和色彩'
]

// 方法
const addTag = (tag) => {
    emit('add-tag', tag)
}
</script>