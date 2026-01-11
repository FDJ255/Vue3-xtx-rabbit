import request from '@/utils/request'
import type { ApiResponse, BannerList, HomeNewType, HomeHotType, HomeListType } from '@/types/index'

export const HomeAPIs = {
  getHomeBanner(query: string = '1'): Promise<ApiResponse<BannerList>> {
    return request({
      url: '/home/banner',
      params: {
        distributionSite: query,
      },
    })
  },

  getHomeNewList(query = 4): Promise<ApiResponse<HomeNewType>> {
    return request({
      url: '/home/new',
      params: {
        limit: query,
      },
    })
  },

  getHomeHotList(): Promise<ApiResponse<HomeHotType>> {
    return request({
      url: '/home/hot',
    })
  },

  getHomeProductList(query = 10): Promise<ApiResponse<HomeListType>> {
    return request({
      url: '/home/goods',
      params: {
        limit: query,
      },
    })
  },
}
