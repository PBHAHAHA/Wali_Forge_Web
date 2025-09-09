<template>
    <div class="space-y-6">
            <!-- 像素风格选择 -->
            <div>
                <label class="block text-sm font-medium mb-3">像素风格</label>
                <div class="grid grid-cols-2 gap-3">
                    <div
                        v-for="style in pixelStyles"
                        :key="style.value"
                        @click="selectStyle(style.value)"
                        class="cursor-pointer border rounded-lg p-3 transition-all duration-200"
                        :class="[
                            selectedStyle === style.value
                                ? 'border-primary bg-primary/10'
                                : 'border-border hover:border-primary/50'
                        ]"
                    >
                        <div class="text-center">
                            <div class="text-sm font-medium">{{ style.label }}</div>
                            <div class="text-xs text-muted-foreground mt-1">{{ style.description }}</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 颜色方案 -->
            <div>
                <label class="block text-sm font-medium mb-3">颜色方案</label>
                <div class="grid grid-cols-3 gap-2">
                    <div
                        v-for="scheme in colorSchemes"
                        :key="scheme.value"
                        @click="selectColorScheme(scheme.value)"
                        class="cursor-pointer border rounded-lg p-2 transition-all duration-200 text-center"
                        :class="[
                            selectedColorScheme === scheme.value
                                ? 'border-primary bg-primary/10'
                                : 'border-border hover:border-primary/50'
                        ]"
                    >
                        <div class="flex justify-center mb-1">
                            <div class="flex gap-1">
                                <div
                                    v-for="color in scheme.colors"
                                    :key="color"
                                    class="w-3 h-3 rounded-full border border-gray-300"
                                    :style="{ backgroundColor: color }"
                                ></div>
                            </div>
                        </div>
                        <div class="text-xs">{{ scheme.label }}</div>
                    </div>
                </div>
            </div>

            <!-- 图片尺寸 -->
            <div>
                <label class="block text-sm font-medium mb-3">图片尺寸</label>
                <USelectMenu
                    v-model="selectedSize"
                    :options="imageSizes"
                    @update:model-value="selectSize"
                />
            </div>

            <!-- 高级设置 -->
            <UAccordion :items="[{
                label: '高级设置',
                icon: 'i-lucide-chevron-right',
                defaultOpen: false,
                slot: 'advanced'
            }]">
                <template #advanced>
                    <div class="space-y-4">
                        <!-- 生成数量 -->
                        <div>
                            <label class="block text-sm font-medium mb-2">生成数量</label>
                            <URange
                                v-model="generateCount"
                                :min="1"
                                :max="4"
                                :step="1"
                                @update:model-value="updateCount"
                            />
                            <div class="text-xs text-muted-foreground mt-1">{{ generateCount }} 张图片</div>
                        </div>

                        <!-- 随机种子 -->
                        <div>
                            <label class="block text-sm font-medium mb-2">随机种子</label>
                            <div class="flex gap-2">
                                <UInput
                                    v-model="seed"
                                    placeholder="留空随机生成"
                                    class="flex-1"
                                    @input="updateSeed"
                                />
                                <UButton
                                    size="sm"
                                    variant="outline"
                                    @click="generateRandomSeed"
                                >
                                    随机
                                </UButton>
                            </div>
                        </div>

                        <!-- 引导强度 -->
                        <div>
                            <label class="block text-sm font-medium mb-2">创意程度</label>
                            <URange
                                v-model="creativeness"
                                :min="0.1"
                                :max="2.0"
                                :step="0.1"
                                @update:model-value="updateCreativeness"
                            />
                            <div class="text-xs text-muted-foreground mt-1">
                                {{ creativeness }}（{{ creativeness < 0.8 ? '严格遵循' : creativeness < 1.2 ? '平衡' : '更多创意' }}）
                            </div>
                        </div>
                    </div>
                </template>
            </UAccordion>
    </div>
</template>

<script setup>
import { Palette } from 'lucide-vue-next'

// 组件事件
const emit = defineEmits([
    'update:style', 
    'update:colorScheme', 
    'update:size', 
    'update:count', 
    'update:seed',
    'update:creativeness'
])

// 响应式数据
const selectedStyle = ref('8bit')
const selectedColorScheme = ref('retro')
const selectedSize = ref({ label: '512x512 (标准)', value: '512x512' })
const generateCount = ref(1)
const seed = ref('')
const creativeness = ref(1.0)

// 像素风格选项
const pixelStyles = [
    {
        label: '8位风格',
        value: '8bit',
        description: '经典复古像素风'
    },
    {
        label: '16位风格',
        value: '16bit',
        description: '更多细节和色彩'
    },
    {
        label: '32位风格',
        value: '32bit',
        description: '高质量像素艺术'
    },
    {
        label: '现代像素',
        value: 'modern',
        description: '现代像素艺术风格'
    }
]

// 颜色方案
const colorSchemes = [
    {
        label: '复古',
        value: 'retro',
        colors: ['#8B956D', '#C4C3A8', '#FFC09F', '#FFB5A7']
    },
    {
        label: '霓虹',
        value: 'neon',
        colors: ['#FF006E', '#8338EC', '#3A86FF', '#06FFA5']
    },
    {
        label: '柔和',
        value: 'pastel',
        colors: ['#FFB5C0', '#C7CEEA', '#A8E6CF', '#FFEAA7']
    },
    {
        label: '暗黑',
        value: 'dark',
        colors: ['#2C2C2C', '#4A4A4A', '#6B73FF', '#9B59B6']
    },
    {
        label: '自然',
        value: 'natural',
        colors: ['#8FBC8F', '#DEB887', '#CD853F', '#A0522D']
    },
    {
        label: '海洋',
        value: 'ocean',
        colors: ['#0077BE', '#4FC3F7', '#81C784', '#FFF176']
    }
]

// 图片尺寸选项
const imageSizes = [
    { label: '256x256 (小)', value: '256x256' },
    { label: '512x512 (标准)', value: '512x512' },
    { label: '768x768 (大)', value: '768x768' },
    { label: '1024x1024 (超大)', value: '1024x1024' },
    { label: '512x768 (竖直)', value: '512x768' },
    { label: '768x512 (水平)', value: '768x512' }
]

// 方法
const selectStyle = (style) => {
    selectedStyle.value = style
    emit('update:style', style)
}

const selectColorScheme = (scheme) => {
    selectedColorScheme.value = scheme
    emit('update:colorScheme', scheme)
}

const selectSize = () => {
    emit('update:size', selectedSize.value.value)
}

const updateCount = () => {
    emit('update:count', generateCount.value)
}

const updateSeed = () => {
    emit('update:seed', seed.value)
}

const updateCreativeness = () => {
    emit('update:creativeness', creativeness.value)
}

const generateRandomSeed = () => {
    seed.value = Math.floor(Math.random() * 1000000).toString()
    updateSeed()
}

// 初始化
onMounted(() => {
    emit('update:style', selectedStyle.value)
    emit('update:colorScheme', selectedColorScheme.value)
    emit('update:size', selectedSize.value.value)
    emit('update:count', generateCount.value)
    emit('update:creativeness', creativeness.value)
})
</script>