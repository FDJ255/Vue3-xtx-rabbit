// 初始化项目样式
import '@/styles/common.scss'

import { createApp } from 'vue'

import App from './App.vue'

// pinia状态管理工具插件
import { createPinia } from 'pinia'

// vueroter4路由插件
import router from './router'

// Pinia-plus持久化插件
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

// 全局指令注册
import { lazyPlugin } from '@/directives/lazyPlugin'

// 全局通用组件注册
import { componentPlugin } from '@/directives/componentPlugin'

// PWA插件离线访问
import { registerSW } from 'virtual:pwa-register'

// 注册 Service Worker
registerSW({
  onOfflineReady() {
    console.log('应用已准备离线访问')
    // 这里可以添加提示用户应用已可离线访问的逻辑
  },
  onNeedRefresh() {
    console.log('应用有新内容可用，需要刷新')
    // 这里可以添加提示用户有更新的逻辑
  },
  onRegisterError(error) {
    console.error('Service Worker 注册失败', error)
  },
})

const app = createApp(App)

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

app.use(router)
app.use(lazyPlugin)
app.use(componentPlugin)
app.use(pinia)

app.mount('#app')
