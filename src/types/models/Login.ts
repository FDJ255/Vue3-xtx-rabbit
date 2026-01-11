// 用户登录信息类型接口
export interface UserInformation {
  id: string
  account: string
  mobile: string
  token: string
  avatar: string
  nickname: string
  gender: string
  birthday: string
  cityCode: string
  provinceCode: string
  profession: string
}

// 合并购物车类型接口
export interface MergeCartLists {
  skuId: string
  selected: string
  count: number
}
