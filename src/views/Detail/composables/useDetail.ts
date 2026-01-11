import { onMounted, ref } from 'vue'
import { DetailAPIS } from '@/apis/index'
import { useRoute } from 'vue-router'

// 获取商品详情信息
export function useDetail() {
  const route = useRoute()

  // 存储商品详情信息
  const detailList = ref()

  const getDetailList = async (): Promise<void> => {
    const res = await DetailAPIS.getDetail(route.params.id as string)

    detailList.value = res.result
  }

  onMounted(() => {
    getDetailList()
  })

  return { detailList }
}
