<template>
    <div>
        <!-- 头部操作栏 -->
        <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2">
                <UBadge v-if="history.length > 0" variant="outline">{{ history.length }} 项</UBadge>
            </div>
            <div class="flex items-center gap-2">
                <UButton
                    v-if="history.length > 0"
                    size="sm"
                    variant="outline"
                    @click="exportHistory"
                >
                    <FileDown class="w-4 h-4 mr-1" />
                    导出
                </UButton>
                <UButton
                    v-if="history.length > 0"
                    size="sm"
                    variant="outline"
                    color="red"
                    @click="clearHistory"
                >
                    <Trash2 class="w-4 h-4 mr-1" />
                    清空
                </UButton>
            </div>
        </div>

        <div v-if="history.length === 0" class="text-center py-12 text-muted-foreground">
            <Clock class="w-12 h-12 mx-auto mb-4 opacity-50" />
            <p>暂无生成历史</p>
            <p class="text-sm mt-1">生成的图片会在这里显示</p>
        </div>

        <div v-else class="space-y-4">
            <!-- 筛选和排序 -->
            <div class="flex items-center gap-4 pb-4 border-b">
                <USelectMenu
                    v-model="sortBy"
                    :options="sortOptions"
                    placeholder="排序方式"
                    class="w-40"
                />
                <USelectMenu
                    v-model="filterType"
                    :options="typeOptions"
                    placeholder="筛选类型"
                    class="w-40"
                />
                <div class="ml-auto text-sm text-muted-foreground">
                    共 {{ filteredHistory.length }} 项
                </div>
            </div>

            <!-- 历史记录列表 -->
            <div class="space-y-3 max-h-96 overflow-y-auto">
                <div
                    v-for="item in paginatedHistory"
                    :key="item.id"
                    class="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    @click="loadHistoryItem(item)"
                >
                    <!-- 缩略图 -->
                    <div class="flex-shrink-0">
                        <div class="w-16 h-16 bg-background rounded-lg border overflow-hidden">
                            <img
                                v-if="item.images && item.images.length > 0"
                                :src="item.images[0].url"
                                :alt="item.prompt"
                                class="w-full h-full object-cover"
                            />
                            <div v-else class="w-full h-full flex items-center justify-center text-muted-foreground">
                                <Image class="w-6 h-6" />
                            </div>
                        </div>
                    </div>

                    <!-- 内容信息 -->
                    <div class="flex-1 min-w-0">
                        <div class="flex items-start justify-between mb-2">
                            <p class="font-medium text-sm line-clamp-2">{{ item.prompt }}</p>
                            <div class="flex items-center gap-1 text-xs text-muted-foreground ml-2">
                                <Calendar class="w-3 h-3" />
                                {{ formatDate(item.createdAt) }}
                            </div>
                        </div>

                        <div class="flex items-center gap-4 text-xs text-muted-foreground">
                            <div class="flex items-center gap-1">
                                <Tag class="w-3 h-3" />
                                {{ getTypeLabel(item.type) }}
                            </div>
                            <div class="flex items-center gap-1">
                                <Palette class="w-3 h-3" />
                                {{ getStyleLabel(item.style) }}
                            </div>
                            <div class="flex items-center gap-1">
                                <Image class="w-3 h-3" />
                                {{ item.images?.length || 0 }}张
                            </div>
                            <div v-if="item.size" class="flex items-center gap-1">
                                <Maximize class="w-3 h-3" />
                                {{ item.size }}
                            </div>
                        </div>
                    </div>

                    <!-- 操作按钮 -->
                    <div class="flex items-center gap-1">
                        <UButton
                            size="sm"
                            variant="ghost"
                            @click.stop="duplicateItem(item)"
                        >
                            <Copy class="w-4 h-4" />
                        </UButton>
                        <UButton
                            size="sm"
                            variant="ghost"
                            @click.stop="deleteItem(item.id)"
                        >
                            <Trash2 class="w-4 h-4" />
                        </UButton>
                    </div>
                </div>
            </div>

            <!-- 分页 -->
            <div v-if="totalPages > 1" class="flex justify-center pt-4">
                <UPagination
                    v-model="currentPage"
                    :page-count="pageSize"
                    :total="filteredHistory.length"
                />
            </div>
        </div>
    </div>
</template>

<script setup>
import { 
    History, Clock, Calendar, Tag, Palette, Image, 
    Maximize, Copy, Trash2, FileDown
} from 'lucide-vue-next'

// 组件事件
const emit = defineEmits(['load-item', 'duplicate-item'])

// 响应式数据
const history = ref([])
const sortBy = ref({ label: '最新优先', value: 'newest' })
const filterType = ref({ label: '全部类型', value: 'all' })
const currentPage = ref(1)
const pageSize = 10

// 排序选项
const sortOptions = [
    { label: '最新优先', value: 'newest' },
    { label: '最旧优先', value: 'oldest' },
    { label: '名称 A-Z', value: 'name-asc' },
    { label: '名称 Z-A', value: 'name-desc' }
]

// 类型筛选选项
const typeOptions = [
    { label: '全部类型', value: 'all' },
    { label: '角色/人物', value: 'character' },
    { label: '道具/物品', value: 'item' },
    { label: '武器/装备', value: 'weapon' },
    { label: '建筑/结构', value: 'building' },
    { label: '环境/背景', value: 'environment' },
    { label: '界面/UI', value: 'ui' },
    { label: '特效/魔法', value: 'effect' }
]

// 计算属性
const filteredHistory = computed(() => {
    let filtered = [...history.value]
    
    // 类型筛选
    if (filterType.value.value !== 'all') {
        filtered = filtered.filter(item => item.type === filterType.value.value)
    }
    
    // 排序
    switch (sortBy.value.value) {
        case 'newest':
            filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            break
        case 'oldest':
            filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
            break
        case 'name-asc':
            filtered.sort((a, b) => a.prompt.localeCompare(b.prompt))
            break
        case 'name-desc':
            filtered.sort((a, b) => b.prompt.localeCompare(a.prompt))
            break
    }
    
    return filtered
})

const paginatedHistory = computed(() => {
    const start = (currentPage.value - 1) * pageSize
    const end = start + pageSize
    return filteredHistory.value.slice(start, end)
})

const totalPages = computed(() => {
    return Math.ceil(filteredHistory.value.length / pageSize)
})

// 工具方法
const formatDate = (date) => {
    const now = new Date()
    const diffTime = Math.abs(now - new Date(date))
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return '今天'
    if (diffDays === 2) return '昨天'
    if (diffDays <= 7) return `${diffDays}天前`
    
    return new Date(date).toLocaleDateString('zh-CN')
}

const getTypeLabel = (type) => {
    const option = typeOptions.find(opt => opt.value === type)
    return option ? option.label : type
}

const getStyleLabel = (style) => {
    const styleMap = {
        '8bit': '8位风格',
        '16bit': '16位风格',
        '32bit': '32位风格',
        'modern': '现代像素'
    }
    return styleMap[style] || style
}

// 方法
const loadHistoryItem = (item) => {
    emit('load-item', item)
}

const duplicateItem = (item) => {
    emit('duplicate-item', item)
}

const deleteItem = (itemId) => {
    if (confirm('确定要删除这项历史记录吗？')) {
        history.value = history.value.filter(item => item.id !== itemId)
        saveHistory()
    }
}

const clearHistory = () => {
    if (confirm('确定要清空所有历史记录吗？此操作不可恢复。')) {
        history.value = []
        saveHistory()
    }
}

const exportHistory = () => {
    const dataStr = JSON.stringify(history.value, null, 2)
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr)
    
    const exportFileDefaultName = `wali-forge-history-${new Date().toISOString().split('T')[0]}.json`
    
    const linkElement = document.createElement('a')
    linkElement.setAttribute('href', dataUri)
    linkElement.setAttribute('download', exportFileDefaultName)
    linkElement.click()
}

// 数据持久化
const loadHistory = () => {
    try {
        const stored = localStorage.getItem('wali-forge-history')
        if (stored) {
            history.value = JSON.parse(stored)
        }
    } catch (error) {
        console.error('加载历史记录失败:', error)
    }
}

const saveHistory = () => {
    try {
        localStorage.setItem('wali-forge-history', JSON.stringify(history.value))
    } catch (error) {
        console.error('保存历史记录失败:', error)
    }
}

// 添加新的历史记录
const addHistoryItem = (item) => {
    const historyItem = {
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        ...item
    }
    history.value.unshift(historyItem)
    saveHistory()
}

// 生命周期
onMounted(() => {
    loadHistory()
})

// 暴露方法
defineExpose({
    addHistoryItem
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