import { onMounted, ref } from 'vue'
import { HomeAPIs } from '@/apis/index'

export const useHomeHot = () => {
  // 人气推荐商品列表
  const hotList = ref()

  const getHotList = async (): Promise<void> => {
    const res = await HomeAPIs.getHomeHotList()
    hotList.value = res.result
  }

  onMounted(() => {
    getHotList()
  })

  return {
    hotList,
  }
}
