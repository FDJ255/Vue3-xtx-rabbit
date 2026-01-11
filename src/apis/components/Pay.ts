import request from '@/utils/request'
import type { ApiResponse } from '@/types'

export const PayAPIS = {
  getOrder(id: string): Promise<ApiResponse> {
    return request({
      url: `/member/order/${id}`,
    })
  },
}
