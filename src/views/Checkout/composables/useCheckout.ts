import { CheckOutAPIS } from '@/apis/index'
import { onMounted, ref } from 'vue'
import router from '@/router/index'
import { useCartStore } from '@/stores'
import type { GoodSkuType } from '@/types'

export function useCheckout() {
  const CartStore = useCartStore()

  // 控制地址切换
  const toggleFlag = ref(false)

  // 订单对象
  const checkInfo = ref()

  // 地址对象 —— 真正渲染的地址
  const curAddress = ref()

  //记录选择切换时的地址 —— 中间媒介
  const activeAddress = ref()

  // 获取订单详情
  const getCheckInfo = async () => {
    const res = await CheckOutAPIS.getOrderPre()
    checkInfo.value = res.result
    curAddress.value = res.result.userAddresses.find(item => item.isDefault === 0)
    activeAddress.value = curAddress.value
  }

  // 记录选择时的地址信息
  const switchAddress = (item: object) => {
    activeAddress.value = item
  }

  // 确认切换按钮 —— 确认选择地址则切换，否则不切换并关闭弹层
  const ConfirmAddress = () => {
    if (activeAddress.value) {
      curAddress.value = activeAddress.value
      toggleFlag.value = false
    } else {
      toggleFlag.value = false
    }
  }

  // 取消切换按钮
  const CancelAddress = () => {
    toggleFlag.value = false
    activeAddress.value = curAddress.value
  }

  // 提交订单
  const createOrder = async () => {
    const res = await CheckOutAPIS.PostOrderPre({
      deliveryTimeType: 1,
      payType: 1,
      payChannel: 1,
      buyerMessage: '',
      goods: checkInfo.value.goods.map((item: GoodSkuType) => {
        return {
          skuId: item.skuId,
          count: item.count,
        }
      }),
      addressId: curAddress.value.id,
    })

    // 通过获取订单ID —— 跳转支付页面
    router.push({
      path: '/pay',
      query: {
        id: res.result?.id,
      },
    })

    // 提交订单 —— 清空购物车
    CartStore.clearCart()
  }

  onMounted(() => {
    getCheckInfo()
  })

  return {
    checkInfo,
    curAddress,
    activeAddress,
    toggleFlag,
    switchAddress,
    ConfirmAddress,
    CancelAddress,
    createOrder,
  }
}
