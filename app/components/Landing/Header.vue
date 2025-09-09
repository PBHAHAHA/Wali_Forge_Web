<template>
    <header class="sticky top-0 z-50 w-full border-b border-gray-200 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div class="container mx-auto px-8 flex h-16 items-center justify-between">
        <div class="flex items-center gap-2">
          <Gamepad2 class="h-8 w-8 text-primary" />
          <span class="text-xl font-bold">WaliForge</span>
        </div>

        <nav class="hidden md:flex items-center gap-6">
          <a href="#generator" class="text-sm font-medium hover:text-primary transition-colors">
            生成器
          </a>
          <a href="#features" class="text-sm font-medium hover:text-primary transition-colors">
            功能特色
          </a>
          <a href="#gallery" class="text-sm font-medium hover:text-primary transition-colors">
            素材库
          </a>
          <a href="#pricing" class="text-sm font-medium hover:text-primary transition-colors">
            定价
          </a>
        </nav>

        <div class="flex items-center gap-4">
          <UButton variant="ghost" size="sm" class="hidden md:inline-flex">
            登录
          </UButton>
          <UButton size="sm">
            <NuxtLink to="/dashboard">开始创作</NuxtLink>
          </UButton>
          <UButton variant="ghost" size="icon" class="md:hidden">
            <Menu class="h-5 w-5" />
          </UButton>
        </div>
      </div>
    </header>
</template>

<script setup>
import { Gamepad2 } from 'lucide-vue-next';
</script>