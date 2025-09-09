<template>
    <div>
        <NuxtLink
            :to="props.path"
            class="group block transition-colors duration-200"
        >
            <div
                class="flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200
                       hover:bg-primary/10 hover:text-primary cursor-pointer
                       active:bg-primary/20"
            >
                <component
                    :is="props.icon"
                    class="w-6 h-6 transition-colors duration-200 group-hover:text-primary text-gray-500"
                />
                <span
                    class="text-base font-medium transition-colors duration-200 group-hover:text-primary"
                >
                    {{ props.name }}
                </span>
            </div>
        </NuxtLink>
    </div>
</template> 

<script setup>
const props = defineProps({
    name: {
        type: String,
        required: true
    },
    icon: {
        type: Object,
        required: true
    },
    path: {
        type: String,
        required: true
    }
});
</script>