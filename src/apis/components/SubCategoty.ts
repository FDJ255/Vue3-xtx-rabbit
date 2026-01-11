import request from '@/utils/request'
import type { ApiResponse, SubCategoryGoodsList } from '@/types'
export const SubCategoryAPIS = {
  getSubCategotyList(id: string): Promise<ApiResponse> {
    return request({
      url: '/category/sub/filter',
      params: {
        id,
      },
    })
  },
  getSubCategoryGoodsList(data: object): Promise<ApiResponse<SubCategoryGoodsList>> {
    return request({
      url: '/category/goods/temporary',
      method: 'POST',
      data,
    })
  },
}
