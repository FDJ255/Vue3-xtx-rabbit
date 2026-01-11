import { ref, onMounted } from 'vue'
import { MemBerAPIS } from '@/apis/index'
import type { Order, OrderParams } from '@/types/index'

export const useUserOrder = () => {
  // tab列表
  const tabTypes = [
    { name: 'all', label: '全部订单' },
    { name: 'unpay', label: '待付款' },
    { name: 'deliver', label: '待发货' },
    { name: 'receive', label: '待收货' },
    { name: 'comment', label: '待评价' },
    { name: 'complete', label: '已完成' },
    { name: 'cancel', label: '已取消' },
  ]

  // 订单列表
  const orderList = ref<Order[]>()

  // 控制加载状态
  const loading = ref<boolean>(false)

  // 数据总条数
  const total = ref<number>(0)

  // 订单参数
  const params = ref<OrderParams>({
    orderState: 0, //交付状态 0:表示全部 1:表示未付款 2:表示待发货 3：待收货 4：待评价  等等
    page: 1, //第一页
    pageSize: 5, //每页显示5个数据
  })

  // 获取订单列表
  const getOrderList = async () => {
    loading.value = true
    const res = await MemBerAPIS.getUserOrder(params.value)

    orderList.value = res.result.items
    total.value = res.result.counts
    loading.value = false
  }

  // tab切换
  const tabChange = (type: number): void => {
    params.value.orderState = type
    params.value.page = 1
    getOrderList()
  }

  // 页数切换
  const pageChange = (page: number): void => {
    params.value.page = page
    getOrderList()
  }

  const fomartPayState = (payState: number) => {
    const stateMap: { [key: number]: string } = {
      1: '待付款',
      2: '待发货',
      3: '待收货',
      4: '待评价',
      5: '已完成',
      6: '已取消',
    }
    return stateMap[payState]
  }

  onMounted(() => getOrderList())

  return {
    loading,
    tabTypes,
    total,
    orderList,
    params,
    tabChange,
    pageChange,
    fomartPayState,
  }
}
