import { onMounted, ref } from 'vue'
import { SubCategoryAPIS } from '@/apis'
import { useRoute } from 'vue-router'

export function useCategoryList() {
  const route = useRoute()
  // 存储子分类列表 —— 面包屑
  const SubCategoryLists = ref()

  // 获取子分类列表
  const getSubCategoryList = async (): Promise<void> => {
    const res = await SubCategoryAPIS.getSubCategotyList(route.params.id as string)
    SubCategoryLists.value = res.result
  }
  onMounted(() => {
    getSubCategoryList()
  })
  return { SubCategoryLists }
}
