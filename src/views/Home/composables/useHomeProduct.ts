import { ref, onMounted } from 'vue'
import { HomeAPIs } from '@/apis/index'

export function useHomeProduct() {
  // 获取商品列表
  const ProductList = ref()

  const getProductList = async (): Promise<void> => {
    const res = await HomeAPIs.getHomeProductList()
    ProductList.value = res.result
  }

  onMounted(() => {
    getProductList()
  })

  return {
    ProductList,
  }
}
