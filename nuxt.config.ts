// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  
  // 解决SPA模式下刷新页面404问题
  ssr: true,
  
  // 如果你需要SPA模式，可以启用以下配置
  // ssr: false,
  
  // 路由配置
  router: {
    options: {
      hashMode: false
    }
  },
  
  // 生产环境下的回退配置
  nitro: {
    prerender: {
      routes: ['/dashboard']
    }
  }
})
