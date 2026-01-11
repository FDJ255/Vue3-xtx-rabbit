import { CategoryAPIs } from '@/apis/index'
import { ref, onMounted } from 'vue'
import { onBeforeRouteUpdate, useRoute } from 'vue-router'

export function useCategory() {
  const route = useRoute()

  // 获取分类页中的全部数据
  const categoryList = ref()

  const getCategoryList = async (id = route.params.id as string): Promise<void> => {
    const res = await CategoryAPIs.getCategoryList(id)
    categoryList.value = res.result
  }

  onMounted(() => {
    getCategoryList()
  })
/*
（1）组件路由守卫 —— 解决组件复用导致组价生命周期无法使用问题
（2）原因：当访问相同组件时(即使路由参数不同),组件不会销毁后重建，而是进行组件复用(即组件缓存),从而导致生命周期无法使用
（3）解决：刷新页面时，调用onMounted生命周期函数,之后同组件下路由改变，这执行回调函数
 (4) 可以使用onBeforeRouteUpdate钩子函数解决，或watch监听$route对象
*/
  onBeforeRouteUpdate(to => {
    getCategoryList(to.params.id as string)
  })

  return {
    categoryList,
    getCategoryList,
  }
}
