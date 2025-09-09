<template>
    <div class="flex-1 p-8 bg-background">
        <div class="max-w-7xl mx-auto">

            <!-- 主要内容区域 -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <!-- 左侧：输入区域 -->
                <div class="space-y-6">
                    <!-- 文本输入卡片 -->
                    <UCard>
                        <template #header>
                            <div class="flex items-center gap-2">
                                <PenTool class="w-5 h-5 text-primary" />
                                <h3 class="text-lg font-semibold">描述你想要的素材</h3>
                            </div>
                        </template>
                        <div class="space-y-4">
                            <ImageTextInput v-model="settings.prompt" />
                            <ImageAssetTypeSelector @update:type="updateType" />
                            <ImageQuickTags @add-tag="handleAddTag" />
                            <ImageNegativePromptInput v-model="settings.negativePrompt" />
                        </div>
                    </UCard>

                    <!-- 样式设置卡片 -->
                    <!-- <UCard>
                        <template #header>
                            <div class="flex items-center gap-2">
                                <Palette class="w-5 h-5 text-primary" />
                                <h3 class="text-lg font-semibold">样式设置</h3>
                            </div>
                        </template>
                        <ImageStyleSelector
                            @update:style="updateStyle"
                            @update:color-scheme="updateColorScheme"
                            @update:size="updateSize"
                            @update:count="updateCount"
                            @update:seed="updateSeed"
                            @update:creativeness="updateCreativeness"
                        />
                    </UCard> -->

                    <!-- 生成按钮卡片 -->
                    <!-- <UCard>
                        <ImageGenerateButton
                            :can-generate="canGenerate"
                            :is-generating="isGenerating"
                            :generate-count="settings.count"
                            @generate="handleGenerate"
                            @apply-preset="applyPreset"
                        />
                    </UCard> -->
                </div>

                <!-- 右侧：预览区域 -->
                <div>
                    <UCard class="h-full">
                        <template #header>
                            <div class="flex items-center gap-2">
                                <Eye class="w-5 h-5 text-primary" />
                                <h3 class="text-lg font-semibold">预览</h3>
                            </div>
                        </template>
                        <!-- <ImagePreview
                            :images="generatedImages"
                            :is-generating="isGenerating"
                            :progress="progress"
                            @download="downloadImage"
                            @download-multiple="downloadMultiple"
                        /> -->
                    </UCard>
                </div>
            </div>

            <!-- 生成历史 -->
            <div class="mt-12">
                <UCard>
                    <template #header>
                        <div class="flex items-center gap-2">
                            <History class="w-5 h-5 text-primary" />
                            <h3 class="text-lg font-semibold">生成历史</h3>
                        </div>
                    </template>
                    <ImageHistory
                        ref="historyRef"
                        @load-item="loadHistoryItem"
                        @duplicate-item="duplicateHistoryItem"
                    />
                </UCard>
            </div>
        </div>

        <!-- 错误提示 -->
        <UNotifications />
    </div>
</template>

<script setup>
import { PenTool, Palette, Eye, History } from 'lucide-vue-next'

definePageMeta({
    layout: 'dashboard'
});

// 页面SEO
useHead({
    title: '像素游戏素材生成器 - WaliForge',
    meta: [
        { 
            name: 'description', 
            content: '使用AI生成高质量的像素艺术游戏素材，支持角色、道具、背景等多种素材类型' 
        }
    ]
});

// 响应式数据
const settings = ref({
    prompt: '',
    type: 'character',
    negativePrompt: '',
    style: '8bit',
    colorScheme: 'retro',
    size: '512x512',
    count: 1,
    seed: '',
    creativeness: 1.0
})

const generatedImages = ref([])
const isGenerating = ref(false)
const progress = ref(0)
const historyRef = ref()

// 计算属性
const canGenerate = computed(() => {
    return settings.value.prompt.trim().length > 0 && !isGenerating.value
})

// 方法
const updateType = (value) => {
    settings.value.type = value
}

const updateStyle = (value) => {
    settings.value.style = value
}

const updateColorScheme = (value) => {
    settings.value.colorScheme = value
}

const updateSize = (value) => {
    settings.value.size = value
}

const updateCount = (value) => {
    settings.value.count = value
}

const updateSeed = (value) => {
    settings.value.seed = value
}

const updateCreativeness = (value) => {
    settings.value.creativeness = value
}

const handleAddTag = (tag) => {
    if (!settings.value.prompt.includes(tag)) {
        if (settings.value.prompt) {
            settings.value.prompt += ', ' + tag
        } else {
            settings.value.prompt = tag
        }
    }
}

const applyPreset = (preset) => {
    // 应用预设配置
    Object.keys(preset).forEach(key => {
        if (settings.value.hasOwnProperty(key)) {
            settings.value[key] = preset[key]
        }
    })
    
    // 显示成功消息
    const toast = useToast()
    toast.add({
        title: '预设已应用',
        description: '参数设置已更新',
        color: 'green'
    })
}

const handleGenerate = async () => {
    if (!canGenerate.value) return
    
    isGenerating.value = true
    progress.value = 0
    
    try {
        // 构建提示词
        const fullPrompt = buildFullPrompt()
        
        // 模拟进度更新
        const progressInterval = setInterval(() => {
            if (progress.value < 90) {
                progress.value += Math.random() * 15
            }
        }, 500)
        
        // 调用AI生成API
        const images = await generateImages(fullPrompt)
        
        // 清除进度更新
        clearInterval(progressInterval)
        progress.value = 100
        
        // 更新生成的图片
        generatedImages.value = images
        
        // 添加到历史记录
        if (historyRef.value) {
            historyRef.value.addHistoryItem({
                prompt: settings.value.prompt,
                type: settings.value.type,
                style: settings.value.style,
                colorScheme: settings.value.colorScheme,
                size: settings.value.size,
                images: images
            })
        }
        
        // 显示成功消息
        const toast = useToast()
        toast.add({
            title: '生成完成',
            description: `成功生成 ${images.length} 张图片`,
            color: 'green'
        })
        
    } catch (error) {
        console.error('生成图片失败:', error)
        
        const toast = useToast()
        toast.add({
            title: '生成失败',
            description: error.message || '生成图片时发生错误，请稍后重试',
            color: 'red'
        })
    } finally {
        isGenerating.value = false
        progress.value = 0
    }
}

const buildFullPrompt = () => {
    let prompt = settings.value.prompt
    
    // 添加样式信息
    const styleMap = {
        '8bit': '8-bit pixel art style',
        '16bit': '16-bit pixel art style', 
        '32bit': '32-bit pixel art style',
        'modern': 'modern pixel art style'
    }
    
    const colorSchemeMap = {
        'retro': 'retro color palette',
        'neon': 'neon colors',
        'pastel': 'pastel colors',
        'dark': 'dark theme colors',
        'natural': 'natural earth tones',
        'ocean': 'ocean blue colors'
    }
    
    prompt += `, ${styleMap[settings.value.style]}, ${colorSchemeMap[settings.value.colorScheme]}`
    
    // 添加质量提示
    prompt += ', high quality pixel art, clean lines, crisp edges'
    
    return prompt
}

const generateImages = async (prompt) => {
    // 这里应该调用实际的AI图像生成API
    // 目前使用模拟数据
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const mockImages = []
    for (let i = 0; i < settings.value.count; i++) {
        mockImages.push({
            id: `img_${Date.now()}_${i}`,
            url: `https://picsum.photos/seed/${Date.now()}_${i}/512/512`,
            prompt: settings.value.prompt,
            size: settings.value.size,
            createdAt: new Date().toISOString()
        })
    }
    
    return mockImages
    
    /*
    // 实际API调用示例：
    const response = await $fetch('/api/generate-image', {
        method: 'POST',
        body: {
            prompt: prompt,
            negative_prompt: settings.value.negativePrompt,
            size: settings.value.size,
            count: settings.value.count,
            seed: settings.value.seed || undefined,
            guidance_scale: settings.value.creativeness
        }
    })
    
    return response.images
    */
}

const downloadImage = (image) => {
    downloadFile(image.url, `pixel-art-${image.id}.png`)
}

const downloadMultiple = (images) => {
    images.forEach(image => {
        setTimeout(() => {
            downloadImage(image)
        }, Math.random() * 1000)
    })
}

const downloadFile = async (url, filename) => {
    try {
        const response = await fetch(url)
        const blob = await response.blob()
        const objectUrl = URL.createObjectURL(blob)
        
        const link = document.createElement('a')
        link.href = objectUrl
        link.download = filename
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        
        URL.revokeObjectURL(objectUrl)
    } catch (error) {
        console.error('下载失败:', error)
        const toast = useToast()
        toast.add({
            title: '下载失败',
            description: '无法下载图片，请稍后重试',
            color: 'red'
        })
    }
}

const loadHistoryItem = (item) => {
    // 加载历史记录项到当前设置
    settings.value = {
        ...settings.value,
        ...item
    }
    
    // 如果有图片，也加载到预览
    if (item.images && item.images.length > 0) {
        generatedImages.value = item.images
    }
    
    const toast = useToast()
    toast.add({
        title: '历史记录已加载',
        description: '参数和图片已恢复',
        color: 'blue'
    })
}

const duplicateHistoryItem = (item) => {
    // 复制历史记录项到当前设置（但不包括图片）
    const { images, createdAt, id, ...settingsOnly } = item
    settings.value = {
        ...settings.value,
        ...settingsOnly
    }
    
    const toast = useToast()
    toast.add({
        title: '参数已复制',
        description: '可以重新生成相似的图片',
        color: 'blue'
    })
}
</script>