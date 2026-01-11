import ImgView from '@/components/ImgView/index.vue'
import XtxSku from '@/components/XtxSku/index.vue'
import type { App } from 'vue'
// 将通用组件封装成插件 —— 实现全局组件注册(main.ts项目入口进行导入和注册使用) —— 全局组件无需在需要的地方导入和注册，可以直接使用
export const componentPlugin = {
  install(app: App) {
    // app.component('组件名字'，组件配置对象)
    app.component('XtxImageView', ImgView)
    app.component('XtxSku', XtxSku)
  },
}
