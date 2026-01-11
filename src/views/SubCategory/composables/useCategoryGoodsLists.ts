import { onMounted, ref} from 'vue'
import { SubCategoryAPIS } from '@/apis'
import { useRoute } from 'vue-router'

export function useCategoryGoodsLists() {
  const route = useRoute()

  // 存储子分类商品列表
  const SubCategoryGoodsLists = ref()

  // 分类商品列表查询条件
  const GoodsQuery = ref({
    categoryId: route.params.id, // 分类ID
    page: 1, // 当前页码
    pageSize: 20, // 每页显示数量
    sortField: 'publishTime', // 排序字段 publishTime-最新产品，orderNum-最高人气，evaluateNum-评论最多
  })

  // 获取子分类商品列表
  const SubCategoryGoodsListAll = async (): Promise<void> => {
    const res = await SubCategoryAPIS.getSubCategoryGoodsList(GoodsQuery.value)
    SubCategoryGoodsLists.value = res.result.items
  }

  // 切换tab
  const tabChange = () => {
    GoodsQuery.value.page = 1
    SubCategoryGoodsListAll()
  }

  // infinite-scroll 无限加载  - 加载更多数据
  const disabled = ref(false)
  const load = async () => {
    // 获取下一页的数据
    GoodsQuery.value.page++
    const res = await SubCategoryAPIS.getSubCategoryGoodsList(GoodsQuery.value)
    SubCategoryGoodsLists.value = [...SubCategoryGoodsLists.value, ...res.result.items]
    // 加载完毕 停止监听
    if (res.result.items.length === 0) {
      disabled.value = true
    }
  }

  onMounted(() => {
    SubCategoryGoodsListAll()
  })

  return { SubCategoryGoodsLists, GoodsQuery, tabChange, load, disabled }
}
