<template>
    <aside class="w-40 h-[calc(100vh-58px)] from-primary/10 to-background shadow-lg rounded-r-2xl flex flex-col py-8 px-4">
        <nav class="flex flex-col gap-2">
            <DashboardSidebarItem
                v-for="value in menus"
                :key="value.path"
                :name="value.name"
                :icon="value.icon"
                :path="value.path"
            />
        </nav>
        <div class="mt-auto text-xs text-gray-400 text-center pt-8">
            © 2024 WaliForge
        </div>
    </aside>
</template>

<script setup>
import { Image, Gamepad2, Music } from 'lucide-vue-next';
import CommonLogo from '@/components/Common/Logo.vue';

const menus = ref([
    {
        name: "图片",
        icon: Image,
        path: "/dashboard/image"
    },
    {
        name: "动画",
        icon: Gamepad2,
        path: "/dashboard/animation"
    },
    {
        name: "音乐",
        icon: Music,
        path: "/dashboard/music"
    }
]);
</script>