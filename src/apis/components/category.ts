import request from '@/utils/request'
import type { AllCategoryGoods, ApiResponse } from '@/types'
export const CategoryAPIs = {
  getCategoryList(goodsID: string): Promise<ApiResponse<AllCategoryGoods>> {
    return request({
      url: '/category',
      params: {
        id: goodsID,
      },
    })
  },
}
