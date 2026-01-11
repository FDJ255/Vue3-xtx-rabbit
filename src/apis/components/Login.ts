import request from '@/utils/request'
import type { ApiResponse, UserInformation } from '@/types/index'

export const LoginAPIS = {
  PostLogin(data: object): Promise<ApiResponse<UserInformation>> {
    return request({
      url: '/api/login',
      method: 'post',
      data,
    })
  },
}
