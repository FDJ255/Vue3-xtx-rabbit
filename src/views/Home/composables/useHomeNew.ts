import { onMounted, ref } from 'vue'
import { HomeAPIs } from '@/apis/index'

export const useHomeNew = () => {

  // 新鲜好物商品列表
  const newList = ref()

  const getNewList = async (): Promise<void> => {
    const res = await HomeAPIs.getHomeNewList()
    newList.value = res.result
  }

  onMounted(() => {
    getNewList()
  })

  return {
    newList,
  }
}
