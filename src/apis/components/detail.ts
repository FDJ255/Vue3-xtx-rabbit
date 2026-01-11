import request from '@/utils/request'
import type { ApiResponse } from '@/types'
export const DetailAPIS = {
  getDetail(goodsId: string): Promise<ApiResponse> {
    return request({
      url: '/goods',
      params: {
        id: goodsId,
      },
    })
  },
  fetchHotGoods({
    id,
    type,
    limit,
  }: {
    id: string
    type: number
    limit: number
  }): Promise<ApiResponse> {
    return request({
      url: '/goods/hot',
      params: {
        id,
        type,
        limit,
      },
    })
  },
}
