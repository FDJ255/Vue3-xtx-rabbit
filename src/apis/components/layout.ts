import request from '@/utils/request'
import type { ApiResponse, CategoryNavType } from '@/types/index'

export const LayoutAPIs = {
  /**
   * 获取导航分类数据
   * @returns 返回Promise，解析为ApiResponse<CategoryNavType[]>类型
   *
   *
   * 1. ApiResponse<CategoryNavType[]> 的作用：
    （1）确保API返回的数据符合特定结构
    （2）如果数据不符合结构，TypeScript会在编译时报错
    （3）它定义了最终返回的数据格式：包含code、msg和result属性

    2.Promise<ApiResponse<CategoryNavType[]>> 的作用：
    （1）表示这是一个异步操作，不会立即返回结果 —— 需要等待服务器发生完整数据
    （2）最终会返回符合 ApiResponse<CategoryNavType[]> 类型的数据
    （3）如果不加Promise，类型定义就不准确或者短时间内返回的数据为空值，会导致使用方式错误
   */
  getCategoryHead(): Promise<ApiResponse<CategoryNavType[]>> {
    return request({
      url: '/home/category/head',
      method: 'get',
    })
  },
}
