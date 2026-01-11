import { onMounted, ref } from 'vue'
import { MemBerAPIS } from '@/apis/index'
export function useUserInfo() {
  const likeList = ref()

  // 获取猜你喜欢列表
  const getLikeList = async (): Promise<void> => {
    const res = await MemBerAPIS.getLikeListAPI({ limit: 4 })
    likeList.value = res.result
    console.log(res)
  }

  onMounted(() => getLikeList())

  return { likeList }
}
