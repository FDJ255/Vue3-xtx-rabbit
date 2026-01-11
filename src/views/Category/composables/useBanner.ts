
import { HomeAPIs } from '@/apis/index'
import { ref, onMounted } from 'vue'

export function useBanner() {

  // 分类页轮播图数据
  const CategoryBannerList = ref()

  const getHomeBanner = async (): Promise<void> => {
    const res = await HomeAPIs.getHomeBanner('2')
    CategoryBannerList.value = res.result
  }

  onMounted(() => {
    getHomeBanner()
  })

  return {
    CategoryBannerList,
  }
}
