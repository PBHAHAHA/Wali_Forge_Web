<template>
    <div class="text-center">
            <UButton
                :loading="isGenerating"
                :disabled="!canGenerate || isGenerating"
                size="xl"
                class="w-full"
                @click="handleGenerate"
            >
                <Wand2 class="w-5 h-5 mr-2" />
                {{ isGenerating ? '生成中...' : '生成图片' }}
            </UButton>
            
            <div class="mt-4 text-sm text-muted-foreground">
                <p v-if="!canGenerate" class="text-amber-600">
                    <AlertCircle class="w-4 h-4 inline mr-1" />
                    请先输入描述内容
                </p>
                <p v-else class="flex items-center justify-center gap-2">
                    <Zap class="w-4 h-4" />
                    每次生成消耗 {{ estimatedCost }} 积分
                </p>
            </div>

            <!-- 快速预设 -->
            <div class="mt-6">
                <label class="block text-sm font-medium mb-2">快速预设</label>
                <div class="grid grid-cols-1 gap-2">
                    <UButton
                        v-for="preset in quickPresets"
                        :key="preset.name"
                        variant="outline"
                        size="sm"
                        class="text-left justify-start"
                        @click="applyPreset(preset)"
                    >
                        <component :is="preset.icon" class="w-4 h-4 mr-2 flex-shrink-0" />
                        <div>
                            <div class="font-medium">{{ preset.name }}</div>
                            <div class="text-xs text-muted-foreground">{{ preset.description }}</div>
                        </div>
                    </UButton>
                </div>
            </div>
    </div>
</template>

<script setup>
import { Wand2, AlertCircle, Zap, User, Sword, Shield, Gem, TreePine, Sparkles } from 'lucide-vue-next'

// 组件props
const props = defineProps({
    canGenerate: {
        type: Boolean,
        default: false
    },
    isGenerating: {
        type: Boolean,
        default: false
    },
    generateCount: {
        type: Number,
        default: 1
    }
})

// 组件事件
const emit = defineEmits(['generate', 'apply-preset'])

// 计算消耗积分
const estimatedCost = computed(() => {
    return props.generateCount * 2 // 假设每张图2积分
})

// 快速预设
const quickPresets = [
    {
        name: '英雄角色',
        description: '经典RPG英雄角色设计',
        icon: User,
        settings: {
            prompt: '一个勇敢的像素风格英雄角色，穿着盔甲，手持武器，8位像素艺术风格',
            type: 'character',
            style: '8bit',
            colorScheme: 'retro'
        }
    },
    {
        name: '魔法武器',
        description: '闪闪发光的魔法武器',
        icon: Sword,
        settings: {
            prompt: '一把发光的魔法剑，有着蓝色的光芒和符文装饰，像素艺术风格',
            type: 'weapon',
            style: '16bit',
            colorScheme: 'neon'
        }
    },
    {
        name: '盾牌道具',
        description: '防御型装备道具',
        icon: Shield,
        settings: {
            prompt: '一面坚固的骑士盾牌，有着金属光泽和纹章图案，像素艺术',
            type: 'item',
            style: '16bit',
            colorScheme: 'natural'
        }
    },
    {
        name: '宝石道具',
        description: '珍贵的宝石和宝物',
        icon: Gem,
        settings: {
            prompt: '闪闪发光的红宝石，有着多面切割和光线反射，像素艺术风格',
            type: 'item',
            style: '32bit',
            colorScheme: 'neon'
        }
    },
    {
        name: '森林场景',
        description: '自然环境背景',
        icon: TreePine,
        settings: {
            prompt: '茂密的像素风格森林场景，有着高大的树木和阳光透过树叶的效果',
            type: 'environment',
            style: '16bit',
            colorScheme: 'natural'
        }
    },
    {
        name: '魔法特效',
        description: '华丽的魔法效果',
        icon: Sparkles,
        settings: {
            prompt: '璀璨的魔法光芒特效，紫色和蓝色的能量波纹，像素艺术风格',
            type: 'effect',
            style: '32bit',
            colorScheme: 'neon'
        }
    }
]

// 方法
const handleGenerate = () => {
    if (props.canGenerate && !props.isGenerating) {
        emit('generate')
    }
}

const applyPreset = (preset) => {
    emit('apply-preset', preset.settings)
}
</script>