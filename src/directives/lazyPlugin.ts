/*
（1）封装成插件，在main.ts文件入口导入注册，进行初始化使用
*/

// 定义懒加载插件
import { useIntersectionObserver } from '@vueuse/core'

import type { App } from 'vue'

export const lazyPlugin = {
  install(app: App) {
    // 懒加载指令逻辑
    app.directive('img-lazy', {
      mounted(el: HTMLImageElement, binding: { value: string }) {
        // binding: binding.value  指令等于号后面绑定的表达式的值  图片url
        const { stop } = useIntersectionObserver(el, ([entry]) => {
          if (!entry) return
          const { isIntersecting } = entry
          if (isIntersecting) {
            // 进入视口区域
            el.src = binding.value
            // 一旦监听完毕调用方法关闭监听器 —— 防抖
            stop()
          }
        })
      },
    })
  },
}
