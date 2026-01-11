import { HomeAPIs } from '@/apis/index'
import { onMounted, ref } from 'vue'

export const useHomeBanner = () => {
  // 存储轮播图数据
  const BannerList = ref()

  // 获取轮播图数据
  const getBanner = async (): Promise<void> => {
    const res = await HomeAPIs.getHomeBanner()
    BannerList.value = res.result
  }

  onMounted(() => {
    getBanner()
  })

  return {
    BannerList
  }
}
