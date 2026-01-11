import request from '@/utils/request'
import type { CartLists, ApiResponse, GoodSkuType, MerCart } from '@/types'
export const CartAPIS = {
  // 加入购物车
  MemberCart(goods: GoodSkuType) {
    return request({
      url: 'member/cart',
      method: 'post',
      data: {
        skuId: goods.skuId,
        count: goods.count,
      },
    })
  },

  // 获取购物车商品列表
  GetMemberCart(): Promise<ApiResponse<CartLists>> {
    return request({
      url: '/member/cart',
    })
  },

  // 删除购物车商品
  DeleteMemberCart(skuId: string): Promise<ApiResponse> {
    return request({
      url: '/member/cart',
      method: 'DELETE',
      data: {
        ids: [skuId],
      },
    })
  },

  // 合并服务器购物车和本地购物车
  MergeCart(data: MerCart) {
    return request({
      url: '/member/cart/merge',
      method: 'POST',
      data,
    })
  },
}
