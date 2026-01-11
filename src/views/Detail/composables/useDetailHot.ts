import { onMounted, ref } from 'vue'
import { DetailAPIS } from '@/apis/index'

import { useRoute } from 'vue-router'

export function useDetailHost(type: number) {
  const route = useRoute()

  // 存储24小时热榜或周热榜数据
  const DetailHotList = ref()

  const getDetailHotList = async () => {
    const res = await DetailAPIS.fetchHotGoods({
      id: route.params.id as string,
      type: type, //   1: '24小时热榜',  2: '周热榜',
      limit: 3,
    })
    DetailHotList.value = res.result
  }

  onMounted(() => {
    getDetailHotList()
  })

  return {
    DetailHotList,
  }
}
