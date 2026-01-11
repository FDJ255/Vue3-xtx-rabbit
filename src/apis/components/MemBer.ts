import request from '@/utils/request'
import type { ApiResponse, PaginationResponse, Order } from '@/types'
export const MemBerAPIS = {
  // 猜你喜欢商品
  getLikeListAPI({ limit = 4 }): Promise<ApiResponse> {
    return request({
      url: '/goods/relevant',
      params: {
        limit,
      },
    })
  },

  // 我的订单
  getUserOrder(params: object): Promise<ApiResponse<PaginationResponse<Order>>> {
    return request({
      url: '/member/order',
      params,
    })
  },
}
