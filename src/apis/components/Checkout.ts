import request from '@/utils/request'
import type { ApiResponse, CheckoutLists, SubmitOrder } from '@/types'

export const CheckOutAPIS = {
  // 获取订单页面
  getOrderPre(): Promise<ApiResponse<CheckoutLists>> {
    return request({
      url: '/member/order/pre',
    })
  },

  // 提交订单
  PostOrderPre(data: object): Promise<ApiResponse<SubmitOrder>> {
    return request({
      url: '/member/order',
      method: 'POST',
      data,
    })
  },
}
