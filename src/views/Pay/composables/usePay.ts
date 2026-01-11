import { PayAPIS } from '@/apis/index'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

export function usePay() {
  const route = useRoute()

  // 订单详情信息
  const payInfo = ref()

  // 获取订单详情信息
  const getPayInfo = async () => {
    const res = await PayAPIS.getOrder(route.query.id as string)
    payInfo.value = res.result
  }

  // 跳转支付
  const baseURL = 'http://pcapi-xiaotuxian-front-devtest.itheima.net/'
  const backURL = 'http://127.0.0.1:5173/paycallback'
  const redirectUrl = encodeURIComponent(backURL)
  const payUrl = `${baseURL}pay/aliPay?orderId=${route.query.id}&redirect=${redirectUrl}`

  onMounted(() => getPayInfo())
  return {
    payInfo,
    payUrl,
  }
}
