<template>
    <div>
        <!-- 操作按钮栏 -->
        <div v-if="images.length > 0" class="flex items-center justify-end gap-2 mb-4">
            <UButton
                size="xs"
                variant="outline"
                @click="downloadSelected"
                :disabled="selectedImages.length === 0"
            >
                <Download class="w-4 h-4 mr-1" />
                下载选中
            </UButton>
            <UButton
                size="xs"
                variant="outline"
                @click="downloadAll"
            >
                <Download class="w-4 h-4 mr-1" />
                全部下载
            </UButton>
        </div>

        <!-- 内容区域 -->
        <div class="min-h-96">
            <!-- 生成状态 -->
            <div v-if="isGenerating" class="flex flex-col items-center justify-center h-96">
                <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                <p class="text-muted-foreground mb-2">正在生成图片...</p>
                <div class="w-full max-w-xs">
                    <UProgress :value="progress" />
                    <p class="text-xs text-center mt-1">{{ progressText }}</p>
                </div>
            </div>

            <!-- 空状态 -->
            <div v-else-if="images.length === 0" class="flex flex-col items-center justify-center h-96 text-muted-foreground">
                <Image class="w-16 h-16 mb-4 opacity-50" />
                <p class="text-lg font-medium mb-2">还没有生成图片</p>
                <p class="text-sm">设置参数并点击生成按钮开始创作</p>
            </div>

            <!-- 图片网格 -->
            <div v-else class="grid grid-cols-2 gap-4">
                <div
                    v-for="(image, index) in images"
                    :key="image.id || index"
                    class="relative group cursor-pointer"
                    @click="toggleSelection(image)"
                >
                    <!-- 图片容器 -->
                    <div class="aspect-square bg-background rounded-lg overflow-hidden border-2 transition-all duration-200"
                         :class="[
                             selectedImages.includes(image) 
                                 ? 'border-primary shadow-lg' 
                                 : 'border-border hover:border-primary/50'
                         ]">
                        <img
                            :src="image.url"
                            :alt="image.prompt"
                            class="w-full h-full object-cover transition-transform duration-200 group-hover:scale-105"
                            @load="onImageLoad"
                            @error="onImageError"
                        />
                    </div>

                    <!-- 选中指示器 -->
                    <div
                        v-if="selectedImages.includes(image)"
                        class="absolute top-2 right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center"
                    >
                        <Check class="w-4 h-4" />
                    </div>

                    <!-- 悬停操作 -->
                    <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-lg flex items-center justify-center">
                        <div class="flex gap-2">
                            <UButton
                                size="sm"
                                variant="ghost"
                                class="text-white hover:text-primary"
                                @click.stop="openFullscreen(image)"
                            >
                                <Maximize class="w-4 h-4" />
                            </UButton>
                            <UButton
                                size="sm"
                                variant="ghost"
                                class="text-white hover:text-primary"
                                @click.stop="downloadSingle(image)"
                            >
                                <Download class="w-4 h-4" />
                            </UButton>
                        </div>
                    </div>

                    <!-- 图片信息 -->
                    <div class="mt-2 px-1">
                        <p class="text-xs text-muted-foreground line-clamp-2">{{ image.prompt }}</p>
                        <div class="flex justify-between items-center mt-1">
                            <span class="text-xs text-muted-foreground">{{ image.size }}</span>
                            <span class="text-xs text-muted-foreground">{{ formatDate(image.createdAt) }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- 全屏预览模态框 -->
        <UModal v-model="showFullscreen">
            <div class="p-4">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="text-lg font-semibold">图片预览</h3>
                    <UButton
                        variant="ghost"
                        size="sm"
                        @click="showFullscreen = false"
                    >
                        <X class="w-4 h-4" />
                    </UButton>
                </div>
                <div v-if="fullscreenImage" class="text-center">
                    <img
                        :src="fullscreenImage.url"
                        :alt="fullscreenImage.prompt"
                        class="max-w-full max-h-96 mx-auto rounded-lg"
                    />
                    <div class="mt-4 text-left">
                        <p class="text-sm font-medium mb-2">提示词：</p>
                        <p class="text-sm text-muted-foreground mb-4">{{ fullscreenImage.prompt }}</p>
                        <div class="flex justify-center">
                            <UButton @click="downloadSingle(fullscreenImage)">
                                <Download class="w-4 h-4 mr-2" />
                                下载图片
                            </UButton>
                        </div>
                    </div>
                </div>
            </div>
        </UModal>
    </div>
</template>

<script setup>
import { Eye, Download, Image, Check, Maximize, X } from 'lucide-vue-next'

// 组件props
const props = defineProps({
    images: {
        type: Array,
        default: () => []
    },
    isGenerating: {
        type: Boolean,
        default: false
    },
    progress: {
        type: Number,
        default: 0
    }
})

// 组件事件
const emit = defineEmits(['download', 'download-multiple'])

// 响应式数据
const selectedImages = ref([])
const showFullscreen = ref(false)
const fullscreenImage = ref(null)
const progressText = ref('准备中...')

// 计算属性
const formatDate = (date) => {
    if (!date) return ''
    return new Date(date).toLocaleString('zh-CN', {
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    })
}

// 监听进度变化
watch(() => props.progress, (newProgress) => {
    if (newProgress < 25) {
        progressText.value = '准备中...'
    } else if (newProgress < 50) {
        progressText.value = '生成中...'
    } else if (newProgress < 75) {
        progressText.value = '优化中...'
    } else if (newProgress < 100) {
        progressText.value = '完善中...'
    } else {
        progressText.value = '完成!'
    }
})

// 方法
const toggleSelection = (image) => {
    const index = selectedImages.value.findIndex(img => img.id === image.id)
    if (index > -1) {
        selectedImages.value.splice(index, 1)
    } else {
        selectedImages.value.push(image)
    }
}

const downloadSingle = (image) => {
    emit('download', image)
}

const downloadSelected = () => {
    if (selectedImages.value.length > 0) {
        emit('download-multiple', selectedImages.value)
    }
}

const downloadAll = () => {
    if (props.images.length > 0) {
        emit('download-multiple', props.images)
    }
}

const openFullscreen = (image) => {
    fullscreenImage.value = image
    showFullscreen.value = true
}

const onImageLoad = () => {
    // 图片加载成功处理
}

const onImageError = (event) => {
    // 图片加载错误处理
    console.error('图片加载失败:', event.target.src)
    event.target.src = '/placeholder-image.png' // 使用占位符
}

// 清空选择
const clearSelection = () => {
    selectedImages.value = []
}

// 全选
const selectAll = () => {
    selectedImages.value = [...props.images]
}

// 暴露方法给父组件
defineExpose({
    clearSelection,
    selectAll
})
</script>

<style scoped>
.line-clamp-2 {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}
</style>